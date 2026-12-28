# Run with: python -m unittest discover -s tests
import contextlib
import io
import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'scripts'))
import update_mac_vendors as mac  # noqa: E402

HEADER = 'Registry,Assignment,Organization Name,Organization Address\r\n'
LISTS = {
    'oui.csv': 'MA-L,00000C,"Cisco Systems, Inc",San Jose US\r\n'
               'MA-L,080030,ROYAL MELBOURNE INST OF TECH,AU\r\nMA-L,080030,CERN,CH\r\n'
               'MA-L,8C1F64,IEEE Registration Authority,US\r\n',
    'mam.csv': 'MA-M,741AE09,Private,\r\n',
    'oui36.csv': 'MA-S,8C1F6476B,"Wherible  GPS, Inc. ",US\r\n',
    'iab.csv': 'IAB,0050C2000,T.L.S. Corp.,US\r\n',
    'cid.csv': 'CID,8A34BC,Fiberworks AS,NO\r\n',
}


def entry(prefix, vendor, block, date):
    return {'macPrefix': prefix, 'vendorName': vendor, 'private': False, 'blockType': block, 'lastUpdate': date}


class UpdateMacVendors(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.folder = Path(folder.name)
        self.output = self.folder / 'db.json'
        for name, rows in LISTS.items():
            self.save(name, HEADER + rows)

    def save(self, name, text):
        (self.folder / name).write_bytes(text.encode())

    def run_script(self):
        with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(io.StringIO()):
            return mac.main(['--source-dir', str(self.folder), '--output', str(self.output)])

    def result(self):
        return {e['macPrefix']: e for e in json.loads(self.output.read_text(encoding='utf-8'))}

    def test_writes_the_format_the_page_loads(self):
        self.assertEqual(self.run_script(), 0)
        found = self.result()
        self.assertEqual(list(found), ['00:00:0C', '00:50:C2:00:0', '08:00:30', '74:1A:E0:9',
                                       '8A:34:BC', '8C:1F:64', '8C:1F:64:76:B'])
        date = found['8C:1F:64:76:B']['lastUpdate']
        self.assertRegex(date, r'^\d{4}/\d\d/\d\d$')
        self.assertEqual(found['8C:1F:64:76:B'], entry('8C:1F:64:76:B', 'Wherible GPS, Inc.', 'MA-S', date))
        self.assertEqual(found['08:00:30']['vendorName'], 'CERN / ROYAL MELBOURNE INST OF TECH')

    def test_date_kept_until_the_vendor_changes(self):
        self.output.write_text(json.dumps([
            entry('00:00:0C', 'CISCO SYSTEMS, INC.', 'MA-L', '2015/11/17'),
            entry('08:00:30', 'CERN', 'MA-L', '2018/10/12'),
            entry('8A:34:BC', 'Someone Else', 'CID', '2016/02/25')]))
        self.assertEqual(self.run_script(), 0)
        found = self.result()
        self.assertEqual(found['00:00:0C']['lastUpdate'], '2015/11/17')
        self.assertEqual(found['08:00:30']['lastUpdate'], '2018/10/12')
        self.assertNotEqual(found['8A:34:BC']['lastUpdate'], '2016/02/25')

    def test_bad_download_leaves_the_file_alone(self):
        self.assertEqual(self.run_script(), 0)
        before = self.output.read_bytes()
        for bad in ('<html>Blocked</html>', HEADER, HEADER + 'MA-L,00000C,Cut o',
                    HEADER + LISTS['oui.csv'].split('\r\n')[0]):
            self.save('oui.csv', bad)
            self.assertEqual(self.run_script(), 1, bad)
            self.assertEqual(self.output.read_bytes(), before)


if __name__ == '__main__':
    unittest.main()
