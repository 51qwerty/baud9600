<!--
.. title: DHCP Option 52
.. slug: dhcp-option53_ipv6capwap
.. date: 2025-12-26 15:00:00 UTC
.. tags: networking, calculator, tool
.. category:
.. link:
.. description: DHCP Option 52 - Networking reference article
.. type: text
-->

### विस्तृत विन्यास

कृपया ध्यान दें, यह कॉन्फ़िगरेशन मानता है कि सिस्टम पहले से ही विक्रेता परिनियोजन दस्तावेज़ीकरण का पालन करते हुए कॉन्फ़िगर किए गए हैं।

#### Cisco IOS स्विच: DHCP सर्वर

```sh
configure terminal

ipv6 dhcp pool [pool name]

address prefix [IPv6-prefix] lifetime [TTL in seconds 5 to 4294967295 OR infinite]

link-address [IPv6-prefix]

vendor-specific [Vendor ID]

suboption [number 1-65535] [IPv6 Address or ASCII text or HEX string *dependant on option used*]

  * विकल्प 52 के लिए
  * suboption 52 [array of IPv6 Controller Addresses seperated by , or ; ]

end
```

उपरोक्त कॉन्फ़िगरेशन मानता है कि एक इंटरफ़ेस को DHCP अनुरोधों का उत्तर देने के लिए पहले ही कॉन्फ़िगर किया जा चुका है।

#### Windows सर्वर 2008 - 2012: DHCP सर्वर

DHCP प्रबंधक खोलें

IPv6 पर राइट क्लिक करें

"प्रीडिफाइंड विकल्प सेट करें" चुनें

"विकल्प वर्ग" से "DHCP मानक विकल्प" चुनें और "जोड़ें" पर क्लिक करें

"विकल्प प्रकार" विंडो में

  * नए विकल्प के लिए एक नाम दर्ज करें (उदाहरण: capwap-ac-v6)
  * डेटा प्रकार को "IPv6 Address" पर सेट करें
  * कोड "52" दर्ज करें
  * "ठीक है" और "ठीक है" पर क्लिक करें

नए विकल्प को एक दायरे को असाइन करने के लिए

  * IPv6 दायरा का विस्तार करें
  * "दायरा विकल्प" पर राइट क्लिक करें
  * "विकल्प कॉन्फ़िगर करें" चुनें
    * दायरा विकल्प विंडो में
    * उपलब्ध विकल्प सूची - विकल्प "00052 capwap-ac-v6" चुनें
    * "नया IPv6 पता" फ़ील्ड में प्राथमिक, द्वितीयक, तृतीयक नियंत्रकों के लिए MGMT IPv6 पते दर्ज करें।
    * जोड़ें पर क्लिक करें

#### Linux ISC (BIND के निर्माता) DHCP सर्वर

"dhcpd6.conf" खोलें

नया विकल्प परिभाषित करें

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

IPv6 दायरे का पता लगाएँ

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

DHCPv6 सेवा पुनरारंभ करें

```sh
service isc-dhcp-server6 restart