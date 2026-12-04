/**
 * sidebar.js — Baud 9600 sidebar interactions
 *
 * Handles:
 *  1. Desktop collapse/expand toggle (‹ button in topbar)
 *  2. Mobile hamburger open/close drawer
 *  3. Category expand/collapse in the tree (click nav-cat-label)
 *  4. Persist sidebar collapsed state in localStorage
 *
 * No dependencies. Loads at end of <body> in base.html.
 * Works with baud9600-layout.css classes:
 *   body.sidebar-collapsed  → desktop collapsed state
 *   body.sidebar-open       → mobile drawer open state
 *   .nav-sub-list.open      → expanded category sub-list
 */

(function () {
  'use strict';

  /* ── Storage key ──────────────────────────────────────── */
  var STORAGE_KEY = 'b9600_sidebar_collapsed';

  /* ── Element refs ─────────────────────────────────────── */
  var body          = document.body;
  var collapser     = document.getElementById('sidebarCollapser');
  var hamburger     = document.getElementById('sidebarHamburger');
  var backdrop      = document.getElementById('sidebarBackdrop');
  var catLabels     = document.querySelectorAll('.nav-cat-label');

  /* ── 1. Restore persisted collapse state ──────────────── */
  if (localStorage.getItem(STORAGE_KEY) === 'true') {
    body.classList.add('sidebar-collapsed');
    updateCollapserIcon(true);
  }

  /* ── 2. Desktop collapse toggle ───────────────────────── */
  if (collapser) {
    collapser.addEventListener('click', function () {
      var isCollapsed = body.classList.toggle('sidebar-collapsed');
      localStorage.setItem(STORAGE_KEY, isCollapsed);
      updateCollapserIcon(isCollapsed);
      collapser.setAttribute('aria-label', isCollapsed ? 'Expand sidebar' : 'Collapse sidebar');
    });
  }

  function updateCollapserIcon(collapsed) {
    if (!collapser) return;
    var icon = collapser.querySelector('.collapser-icon');
    if (icon) icon.textContent = collapsed ? '\u203A' : '\u2039'; /* › or ‹ */
  }

  /* ── 3. Mobile hamburger ──────────────────────────────── */
  if (hamburger) {
    hamburger.addEventListener('click', openSidebar);
  }
  if (backdrop) {
    backdrop.addEventListener('click', closeSidebar);
  }

  function openSidebar() {
    body.classList.add('sidebar-open');
    backdrop && backdrop.classList.add('visible');
    hamburger && hamburger.setAttribute('aria-expanded', 'true');
  }

  function closeSidebar() {
    body.classList.remove('sidebar-open');
    backdrop && backdrop.classList.remove('visible');
    hamburger && hamburger.setAttribute('aria-expanded', 'false');
  }

  /* Close drawer on Escape key */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && body.classList.contains('sidebar-open')) {
      closeSidebar();
    }
  });

  /* Close drawer when a nav link is clicked (navigates away) */
  var navLinks = document.querySelectorAll('.site-sidebar .nav-tool a');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth < 768) closeSidebar();
    });
  });

  /* ── 4. Category expand/collapse ──────────────────────── */
  /*
   * Each .nav-cat-label has data-toggle="nav-sub-{n}" pointing to the
   * matching .nav-sub-list id.
   *
   * On desktop collapsed mode, clicking a category label navigates to the
   * hub page (follows the <a> href). On expanded mode it toggles the sub-list
   * AND navigates. We only intercept the toggle; navigation is native.
   */
  catLabels.forEach(function (label) {
    var targetId = label.getAttribute('data-toggle');
    var subList  = targetId ? document.getElementById(targetId) : null;
    var catItem  = label.closest('.nav-cat');

    if (!subList || !catItem) return;

    label.addEventListener('click', function (e) {
      /* On collapsed desktop sidebar, don't toggle — let the link navigate */
      if (body.classList.contains('sidebar-collapsed') && window.innerWidth >= 768) return;

      /* On mobile/tablet we want to toggle without navigating for now
         (user taps the arrow area). If they click the label text, navigate. */
      var isArrowClick = e.target.classList.contains('nav-cat-arrow');

      if (isArrowClick) {
        e.preventDefault();
        toggleCat(catItem, subList, label);
      } else {
        /* Let link navigate, but also expand the sub-list */
        subList.classList.add('open');
        catItem.classList.add('active');
        label.setAttribute('aria-expanded', 'true');
      }
    });
  });

  function toggleCat(catItem, subList, label) {
    var isOpen = subList.classList.contains('open');
    if (isOpen) {
      subList.classList.remove('open');
      catItem.classList.remove('active');
      label.setAttribute('aria-expanded', 'false');
    } else {
      /* Optionally close other open categories for accordion behaviour.
         Comment out the block below to allow multiple categories open at once. */
      document.querySelectorAll('.nav-sub-list.open').forEach(function (el) {
        el.classList.remove('open');
      });
      document.querySelectorAll('.nav-cat.active').forEach(function (el) {
        el.classList.remove('active');
        var lbl = el.querySelector('.nav-cat-label');
        if (lbl) lbl.setAttribute('aria-expanded', 'false');
      });

      subList.classList.add('open');
      catItem.classList.add('active');
      label.setAttribute('aria-expanded', 'true');
    }
  }

  /* ── 5. data-initial attribute for collapsed icon letters ─
     The CSS uses content: attr(data-initial) on .nav-cat-label
     to show the first letter of each category when collapsed.
     We set these from the .nav-cat-name text at runtime. */
  document.querySelectorAll('.nav-cat-label').forEach(function (label) {
    var nameEl = label.querySelector('.nav-cat-name');
    if (nameEl) {
      label.setAttribute('data-initial', nameEl.textContent.trim()[0]);
    }
  });

})();
