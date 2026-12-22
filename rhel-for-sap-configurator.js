// rhel-for-sap-configurator.js: Show resources, subscriptions,
//   repositories, and commands for running SAP on RHEL
// Author: Bernd Finger (bfinger@redhat.com)
//
// v1.0: initial version
//       Sun 10 May 2020
// v1.1: performed some corrections to the Resources section
//       Sun 10 May 2020
// v1.2: added RHEL kernel versions and end of support dates
//       Mon 11 May 2020
// v1.3: typo corrections; display POWER hardware platform types for SAP HANA
//       Tue 12 May 2020
// v1.4: added HANA 1.0; minor corrections
//       Thu 14 May 2020
// v1.5: added gcc versions for HANA 2.0 and HANA 1.0
//       Thu 14 May 2020
// v1.5.1: added RHEL HA document to the "Resources:" section
//       Sat 13 Jun 2020
// v1.5.2: added required minimum RHEL kernel versions for SAP HANA to the "RHEL x.y:" line
//       Sat 13 Jun 2020
// v1.5.3: added cloud repo names
//       Tue 25 Jun 2020
// v1.5.4: SAP note 2235581 v.59; auto-select "no Cloud" in case "Cloud" is not available
//       Mon 29 Jun 2020
// v1.5.5: SAP note 2235581 v.59: HANA 2 SPS05
//       Tue 07 Jul 2020
// v1.5.6: no need to use eus for SAP NW on RHEL 7
//       Tue 08 Jul 2020
// v1.5.7: added RHEL 7.7
//       Mon 28 Jul 2020
// v1.5.8: added gcc for RHEL; changed min required due to SAP note 2812427
//       Mon 28 Jul 2020
// v1.5.9: implemented the recent changes to SAP note 2378962
//       Fri 21 Aug 2020
// v1.5.10: implemented the recent changes to SAP note 2378962
//       Wed 16 Sep 2020
// v1.5.11: implemented the recent changes to SAP note 2378962
//       Wed 07 Oct 2020
// v1.5.12: SAP HANA on RHEL 8.2 support, plus some other updates
//       Thu 28 Jan 2021
// v1.5.13: SAP note 2378962: last SPS05 is now rev 054
//       Mon 08 Feb 2021
// v1.5.14: SAP HANA on RHEL 7.9 support
//       Thu 12 Feb 2021
// v1.5.15: Added more text to 6.10 and 7.9 eus and e4s repos; fixed incorrect HANA 2 SPS04 string and remove e4s from repo names for RHEL 7.9
//       Mon 15 Feb 2021
// v1.5.16: Modified the last released HANA 2 revisions; also display compat-sap-c++-* install requirements; prepared for RHEL 8.4
//       Tue 18 May 2021
// v1.5.17: Minor fix for the correct RHEL 8.4 GA kernel
//       Tue 18 May 2021
// v1.5.18: SAP note 2378962: last SPS05 is now rev 056. Enabled the button "7.8".
//       Tue 06 Jul 2021
// v1.5.19: Improved the usage text
//       Tue 06 Jul 2021
// v1.5.20: SAP note 2235581: Support for SAP HANA on RHEL 8.4 on x86_64
//       Fri Jul 30 2021
// v1.5.21: SAP note 2378962: last SPS05 rev is now 057. Last SPS04 rev is 048.06.
//       Wed Sep 01 2021
// v1.5.22: SAP note 2235581: Support for SAP HANA on RHEL 8.4 on ppc64le; modified EOSL dates
//       Wed Sep 29 2021
// v1.5.23: SAP note 2378962: last SPS05 rev is now 058.
//       Thu Oct 14 2021
// v1.5.24: added RHEL 8.5
//       Wed Nov 10 2021
// v1.5.25: SAP note 2378962: last SPS05 rev is now 059.
//       Fri Nov 19 2021
// v1.5.26: SAP note 2378962: SPS06 rev 060 is available.
//       Mon Dec 06 2021
// v1.5.27: SAP note 2378962: last SPS05 rev is now 059.01.
//       Thu Jan 20 2022
// v1.5.28: SAP note 2378962 (new version 90): last SPS06 rev is now 061.
//       Thu Feb 16 2022
// v1.5.29: Fixed wrong HA repo names and removed some nonexistent HA repos in RHEL 6 and RHEL 7.
//       Mon Mar 21 2022
// v1.5.30: SAP note 2378962: last SPS05 rev is now 059.02.
//       Thu Mar 31 2022
// v1.5.31: SAP note 2378962: last SPS06 rev is now 062.
//       Thu May 05 2022
// v1.5.32: SAP note 2378962: last SPS05 rev is now 059.03.
//       Wed May 11 2022
// v1.5.33: Added RHEL 8.6.
//       Wed May 11 2022
// v1.5.34: Modified the kernel version for RHEL 8.6.
//       Mon May 16 2022
// v1.5.35: SAP note 2378962: last SPS06 rev is now 063, and last SPS05 rev is now 059.04.
//       Thu Jul 07 2022
// v1.5.36: Added comments about code sections; support for RHEL 8.6 x86_64
//       Mon Aug 15 2022
// v1.5.37: SAP note 2378962: last SPS06 rev is now 064.
//       Wed Aug 17 2022
// v1.5.38: Removed subscription-manager commands for last RHEL minor releases
//       Thu Sep 01 2022
// v1.5.39: SAP note 2378962: last SPS05 rev is now 059.05.
//       Fri Sep 16 2022
// v1.5.40: SAP note 2378962: last SPS06 rev is now 065.
//       Fri Oct 28 2022
// v1.5.41: SAP note 2378962: last SPS05 rev is now 059.06.
//       Thu Nov 10 2022
// v1.5.42: Added RHEL 8.7, 9.0, 9.1; support for RHEL 8.6 ppc64le; add --disable="*"
//       Mon Dec 12 2022
// v1.5.43: SAP note 2378962: last SPS06 rev is now 066.
//       Thu Dec 22 2022
// v1.5.44: SAP notes 2235581 and 3108302: SAP HANA support for RHEL 9
//       Fri Jan 27 2023
// v1.5.45: Fix compat-sap-c++ statements for HANA on RHEL 9
//       Fri Feb 17 2023
// v1.5.46: Replace "gcc" by "GCC"; some changes to variable assignments
//       Fri Feb 17 2023
// v1.5.47: SAP note 2378962: last SPS06 rev is now 067. Last SPS05 rev is now 059.07.
//       Tue Mar 21 2023
// v1.5.48: SAP note 2378962: support for HANA on RHEL 9 on ppc64le; SPS07 is out; some changes to the latest supported HANA SPS levels
//       Fri Apr 14 2023
// v1.5.49: Added RHEL 9.2.
//       Mon May 15 2023
// v1.5.50: Added RHEL 8.8.
//       Mon May 16 2023
// v1.5.51: SAP note 2378962: last SPS06 rev is 067.01.
//       Fri May 26 2023
// v1.5.52: SAP note 2378962: last HANA SPS05 rev is 59.09. Last SPS06 rev is 067.03. Last SPS07 rev is 072.
//       Fri Sep 01 2023
// v1.5.53: SAP note 2235581: support for HANA on RHEL 8.8 on x86_64 and ppc64le; introduce some dicts
//       Fri Sep 08 2023
// v1.5.54: SAP note 2378962: last HANA SPS05 rev is 59.10.
//       Wed Sep 13 2023
// v1.5.55: SAP note 2378962: last HANA SPS07 rev is 073.
//       Thu Nov 02 2023
// v1.5.56: SAP note 2378962: last HANA SPS07 rev is 074. Corrected a typo in the SPS string for SPS07.
//       Thu Nov 16 2023
// v1.5.57: SAP note 2378962: last HANA SPS05 rev is 59.11. Added RHEL 8.9 and RHEL 9.3.
//       Tue Dec 05 2023
// v1.5.58: SAP note 2235581: support for HANA on RHEL 9.2 on x86_64 and ppc64le, use me.sap.com instead of launchpad in URLs
//       Mon Dec 11 2023
// v1.6: Added selector for repo types, last HANA SPS06: 067.04.
//       Wed Dec 13 2023
// v1.6.1: Some fixes in the repo type switch handling
//       Thu Dec 14 2023
// v1.6.2: SAP note 2378962: last HANA SPS07 rev is now 075.
//       Wed Dec 20 2023
// v1.6.3: SAP note 2378962: last HANA SPS07 rev is now 076, last HANA SPS05 rev is now 059.12.
//       Thu Mar 07 2024
// v1.6.4: SAP note 2378962: last HANA SPS07 rev is now 077
//       Wed Apr 03 2024
// v1.6.5: SAP note 2378962: last HANA SPS07 rev is now 078, last HANA SPS05 rev is now 059.13.
//       Wed Jun 05 2024
// v1.6.6: Added RHEL 9.4 and RHEL 8.10.
//       Wed Jun 05 2024
// v1.6.7: SAP note 2378962: last HANA SPS07 rev is now 079, last HANA SPS05 rev is now 059.14.
//       Wed Jul 31 2024
// v1.6.8: SAP note 2235581: support for HANA on RHEL 9.4 on x86_64 and ppc64le
//       Mon Aug 26 2024
// v1.6.9: SAP note 2235581: support for HANA on RHEL 8.10 on x86_64 and ppc64le
//       Tue Sep 10 2024
// v1.6.10: SAP note 2378962: last HANA SPS07 rev is now 079.01
//       Mon Oct 21 2024
// v1.6.11: SAP note 2235581: support for HANA SPS08 on RHEL 9
//       Thu Nov 28 2024
// v1.6.12: fixed E4S description for RHEL 9.4
//       Thu Nov 28 2024
// v1.6.13: SAP note 2378962: last HANA SPS08 rev is now 081.00, last HANA SPS05 rev is now 059.15.
//       Thu Dec 12 2024
// v1.6.14: SAP note 2378962: last HANA SPS08 rev is 082.00, last HANA SPS07 rev is 079.02, last HANA SPS05 rev is now 059.16.
//       Mon Feb 10 2025
// v1.6.15: SAP note 2378962: last HANA SPS08 rev is 083.00, last HANA SPS07 rev is 079.03.
//       Mon Mar 17 2025
// v1.6.16: SAP note 2378962: last HANA SPS08 rev is 084.00, last HANA SPS05 rev is 059.17.
//       Tue Apr 01 2025
// v1.7.0: New RHEL releases 10.0 and 9.6. SAP note 2378962: last HANA SPS08 rev is 085.00, last HANA SPS07 rev is 079.04.
//       Wed May 21 2025
// v1.8.0: SAP note 2378962: last HANA SPS07 rev is 079.05.
//       Thu Jun 12 2025
// v1.9.0: SAP note 2378962: last HANA SPS05 rev is 059.18.
//       Wed Jun 18 2025
// v1.9.1: Bug fix for wrong link to SAP note 3108302
//       Wed Jul 09 2025
// v1.10.0: SAP note 2378962: last HANA SPS08 rev is 086.00.
//       Wed Jul 09 2025
// v1.11.0: SAP note 2235581: support for HANA on RHEL 9.6 on x86_64 and ppc64le
//       Mon Aug 18 2025
// v1.12.0: SAP note 2378962: last HANA SPS07 rev is 079.06.
//       Thu Aug 28 2025
// v1.13.0: SAP note 2378962: last HANA SPS08 rev is 087.00.
//       Thu Sep 04 2025
// v1.14.0: SAP note 2378962: last HANA SPS05 rev is 059.19.
//       Thu Sep 11 2025
// v1.15.0: SAP note 2378962: last HANA SPS08 rev is 088.00, last HANA SPS07 rev is 079.07
//       Mon Nov 03 2025
// v1.16.0: SAP note 2378962: last HANA SPS05 rev is 059.20.
//       Mon Dec 22 2025
// v1.17.0: SAP note 2378962: last HANA SPS08 rev is 089.00, last HANA SPS07 rev is 079.08
//       Thu Jan 08 2026
// v1.18.0: SAP note 2235581: support for HANA on RHEL 10.2 on x86_64 and ppc64le
//       Thu Feb 05 2026
// v1.18.1: Added missing RHEL information for SAP NetWeaver on RHEL 9.4+ and 10.1
//       Thu Feb 05 2026
// v1.19.0: SAP note 2378962: last HANA SPS08 rev is 089.01.
//       Thu Feb 12 2026
// v1.19.1: Some "Support ends" -> "Support ended" changes
//       Tue Feb 17 2026
// v1.20.0: SAP note 2378962: last HANA SPS07 rev is 079.09.
//       Wed Apr 01 2026
// v1.21.0: SAP note 2378962: last HANA SPS08 rev is 089.02.
//       Wed Apr 14 2026
// v1.22.0: SAP note 2378962: last HANA SPS08 rev is 089.03. Support duration for RHEL modified after 31-May-2026 has passed.
//       Mon Jun 08 2026
// v1.23.0: SAP note 2378962: last HANA SPS07 rev is 079.10. Add RHEL 10.2 and 9.8.
//       Thu Jun 25 2026
// v1.23.1: Fix some RHEL 10 related infos and links
//       Thu Jun 25 2026
// v1.23.2: Fix some more RHEL 10 related infos
//       Thu Jun 25 2026
// v1.24.0: SAP note 2378962: last HANA SPS08 rev is 089.04.
//       Mon Aug 03 2026
// v1.25.0: SAP note 2378962: last HANA SPS08 rev is 089.05.
//       Tue Sep 15 2026
// v1.26.0: SAP note 2378962: last HANA SPS07 rev is 079.11.
//       Mon Oct 26 2026
// v1.26.1: Various bug fixes
//       Tue Oct 27 2026
// v1.26.2: Most contents of idResources now defined as a var
//       Tue Oct 27 2026
// v1.27.0: SAP note 2235581: support for HANA on RHEL 10.2 on x86_64 and ppc64le
//       Tue Oct 27 2026
// v1.27.1: RHEL 10.2 is now the default selection for the RHEL release.
//       Tue Oct 27 2026
// v1.28.0: SAP note 2378962: last HANA SPS08 rev is 089.06.
//       Wed Nov 04 2026
// v1.29.0: SAP note 2378962: last HANA SPS07 rev is 079.12. Add RHEL 10.3 and 9.9.
//       Mon Dec 07 2026
// v1.29.1: Some layout and design changes
//       Mon Dec 07 2026
// v1.29.2: Fix SAP note link for minimum required RHEL 9 kernel version
//       The Dec 08 2026
// v1.30.0: SAP note 2235581: support for HANA on RHEL 9.8 on x86_64 and ppc64le; code optimizations
//       The Dec 10 2026
// v1.31.0: SAP note 2378962: last HANA SPS08 rev is 089.07.
//       The Dec 16 2026
// v1.32.0: Restructuring part 1, to prepare for adding max. Python and Ansible versions
//       The Dec 18 2026
// v2.0.0: Also display the highest Ansible and Python package version for many RHEL minor releases
//       The Dec 18 2026
// v2.0.1: Also display the highest Ansible and Python package version for RHEL 10.3 and 9.9
//       The Dec 22 2026

function displaySelections() { // used for debugging
   var elem = document.getElementsByName('sapSelect');
   for(i = 0; i < elem.length; i++) {
     if(elem[i].checked)
     document.getElementById("result1").innerHTML = "SAP: "+elem[i].value;
   }
   elem = document.getElementsByName('archSelect');
   for(i = 0; i < elem.length; i++) {
     if(elem[i].checked)
     document.getElementById("result2").innerHTML = "Arch: "+elem[i].value;
   }
   elem = document.getElementsByName('rhelSelect');
   for(i = 0; i < elem.length; i++) {
     if(elem[i].checked)
     document.getElementById("result3").innerHTML = "RHEL: "+elem[i].value;
   }
   elem = document.getElementsByName('haSelect');
   for(i = 0; i < elem.length; i++) {
     if(elem[i].checked)
     document.getElementById("result4").innerHTML = "HA: "+elem[i].value;
   }
   elem = document.getElementsByName('repoTypeSelect');
   for(i = 0; i < elem.length; i++) {
     if(elem[i].checked)
     document.getElementById("result5").innerHTML = "Repo Type: "+elem[i].value;
   }
   elem = document.getElementsByName('cloudSelect');
   for(i = 0; i < elem.length; i++) {
     if(elem[i].checked)
     document.getElementById("result6").innerHTML = "Cloud: "+elem[i].value;
   }
}

function displayResults() {
   disable_all_repos_before_enabling = "--disable=\"*\" \\</br>";
   _haRepo = "<br><br>";
   _haText = "<br><br>";
   _baseos="-baseos";
   _appstream="-appstream";
   _sap_solutions="-sap-solutions";
   _sap_netweaver="-sap-netweaver";
   rhel_for_sap_solutions_subscription = {
      "x86_64": "Red Hat Enterprise Linux for SAP Solutions",
      "ppc64le": "Red Hat Enterprise Linux for SAP Solutions for Power, LE"
   };
   last_hana2_sps03 = "HANA 2.0 SPS03 rev 37.07";
   last_hana2_sps04 = "HANA 2.0 SPS04 rev 48.06";
   last_hana2_sps05 = "HANA 2.0 SPS05 rev 59.20";
   last_hana2_sps06 = "HANA 2.0 SPS06 rev 67.04";
   last_hana2_sps07 = "HANA 2.0 SPS07 rev 79.12";
   last_hana2_sps08 = "HANA 2.0 SPS08 rev 89.07";
   resources_nw_rhel6 = "<a href=\"https://access.redhat.com/solutions/1544043\">Red Hat KB 1544043</a> - How to subscribe RHEL 6/7 system to RHEL for SAP Channel?" + "<br>" +
"<a href=\"https://me.sap.com/notes/1496410\">SAP note 1496410</a> - Red Hat Enterprise Linux 6.x: Installation and Upgrade" + "<br>" +
"<a href=\"https://me.sap.com/notes/2247020\">SAP note 2247020</a> - SAP HANA DB: Recommended OS settings for RHEL 6.7" + "<br>";
   resources_nw_rhel7 = "<a href=\"https://access.redhat.com/solutions/3075991\">Red Hat KB 3075991</a> - How to subscribe SAP HANA systems to the Update Services for SAP Solutions" + "<br>" +
"<a href=\"https://me.sap.com/notes/2002167\">SAP note 2002167</a> - Red Hat Enterprise Linux 7.x: Installation and Upgrade" + "<br>" +
"<a href=\"https://me.sap.com/notes/2292690\">SAP note 2292690</a> - SAP HANA DB: Recommended OS settings for RHEL 7" + "<br>";
   resources_nw_rhel8 = "<a href=\"https://me.sap.com/notes/2772999\">SAP note 2772999</a> - Red Hat Enterprise Linux 8.x: Installation and Configuration" + "<br>";
   resources_nw_rhel9 = "<a href=\"https://me.sap.com/notes/3108316\">SAP note 3108316</a> - Red Hat Enterprise Linux 9.x: Installation and Configuration" + "<br>";
   resources_nw_rhel10 = "<a href=\"https://me.sap.com/notes/3562909\">SAP note 3562909</a> - Red Hat Enterprise Linux 10.x: Installation and Configuration" + "<br>";
   resources_hana_x_rhel6 = "";
   resources_hana_x_rhel7 = "";
   resources_hana_p_rhel7 = "";
   resources_hana_x_rhel8 = "<a href=\"https://access.redhat.com/solutions/4714781\">Red Hat KB 4714781</a> - How to subscribe to Update Services for SAP Solutions on RHEL 8 and RHEL 9" + "<br>" +
                 "<a href=\"https://me.sap.com/notes/2772999\">SAP note 2772999</a> - Red Hat Enterprise Linux 8.x: Installation and Configuration" + "<br>" +
                 "<a href=\"https://me.sap.com/notes/2777782\">SAP note 2777782</a> - SAP HANA DB: Recommended OS settings for RHEL 8" + "<br>";
   resources_hana_p_rhel8 = "<a href=\"https://access.redhat.com/solutions/4714781\">Red Hat KB 4714781</a> - How to subscribe to Update Services for SAP Solutions on RHEL 8 and RHEL 9" + "<br>" +
                 "<a href=\"https://me.sap.com/notes/2055470\">SAP note 2055470</a> - HANA on POWER Planning and Installation Specifics - Central Note" + "<br>" +
                 "<a href=\"https://me.sap.com/notes/2772999\">SAP note 2772999</a> - Red Hat Enterprise Linux 8.x: Installation and Configuration" + "<br>" +
                 "<a href=\"https://me.sap.com/notes/2777782\">SAP note 2777782</a> - SAP HANA DB: Recommended OS settings for RHEL 8" + "<br>";
   resources_hana_x_rhel9 = "<a href=\"https://access.redhat.com/solutions/4714781\">Red Hat KB 4714781</a> - How to subscribe to Update Services for SAP Solutions on RHEL 8 and RHEL 9" + "<br>" +
                 "<a href=\"https://me.sap.com/notes/3108316\">SAP note 3108316</a> - Red Hat Enterprise Linux 9.x: Installation and Configuration" + "<br>" +
                 "<a href=\"https://me.sap.com/notes/3108302\">SAP note 3108302</a> - SAP HANA DB: Recommended OS settings for RHEL 9" + "<br>";
   resources_hana_p_rhel9 = "<a href=\"https://access.redhat.com/solutions/4714781\">Red Hat KB 4714781</a> - How to subscribe to Update Services for SAP Solutions on RHEL 8 and RHEL 9" + "<br>" +
                 "<a href=\"https://me.sap.com/notes/2055470\">SAP note 2055470</a> - HANA on POWER Planning and Installation Specifics - Central Note" + "<br>" +
                 "<a href=\"https://me.sap.com/notes/3108316\">SAP note 3108316</a> - Red Hat Enterprise Linux 9.x: Installation and Configuration" + "<br>" +
                 "<a href=\"https://me.sap.com/notes/3108302\">SAP note 3108302</a> - SAP HANA DB: Recommended OS settings for RHEL 9" + "<br>";
   resources_hana_x_rhel10 = "<a href=\"https://access.redhat.com/solutions/4714781\">Red Hat KB 4714781</a> - How to subscribe to Update Services for SAP Solutions on RHEL 8 and RHEL 9" + "<br>" +
                 "<a href=\"https://me.sap.com/notes/3562909\">SAP note 3562909</a> - Red Hat Enterprise Linux 10.x: Installation and Configuration" + "<br>" +
                 "<a href=\"https://me.sap.com/notes/3562919\">SAP note 3562919</a> - SAP HANA DB: Recommended OS settings for RHEL 10" + "<br>";
   resources_hana_p_rhel10 = "<a href=\"https://access.redhat.com/solutions/4714781\">Red Hat KB 4714781</a> - How to subscribe to Update Services for SAP Solutions on RHEL 8 and RHEL 9" + "<br>" +
                 "<a href=\"https://me.sap.com/notes/2055470\">SAP note 2055470</a> - HANA on POWER Planning and Installation Specifics - Central Note" + "<br>" +
                 "<a href=\"https://me.sap.com/notes/3562909\">SAP note 3562909</a> - Red Hat Enterprise Linux 10.x: Installation and Configuration" + "<br>" +
                 "<a href=\"https://me.sap.com/notes/3562919\">SAP note 3562919</a> - SAP HANA DB: Recommended OS settings for RHEL 10" + "<br>";
   resources_ha = "<a href=\"https://access.redhat.com/articles/4079981\">Red Hat KB 4079981</a> - Supported HA Scenarios for SAP HANA, SAP S/4HANA, and SAP Netweaver" + "<br>";
   e4s_80 = "E4S available";
   e4s_81 = "E4S available";
   e4s_82 = "E4S available";
   e4s_83 = "E4S not available";
   e4s_84 = "E4S available";
   e4s_85 = "E4S not available";
   e4s_86 = "E4S available";
   e4s_87 = "E4S not available";
   e4s_88 = "E4S available";
   e4s_89 = "E4S not available";
   e4s_810 = "E4S not available and not required";
   e4s_90 = "E4S available";
   e4s_91 = "E4S not available";
   e4s_92 = "E4S available";
   e4s_93 = "E4S not available";
   e4s_94 = "E4S available";
   e4s_95 = "E4S not available";
   e4s_96 = "E4S available";
   e4s_97 = "E4S not available";
   e4s_98 = "E4S available";
   e4s_99 = "E4S not available";
   e4s_100 = "E4S available";
   e4s_101 = "E4S not available";
   e4s_102 = "E4S available";
   e4s_103 = "E4S not available";
   end_of_support_80  = "ended December 31, 2020";
   end_of_support_81  = "ended November 30, 2023";
   end_of_support_82  = "ended April 30, 2024";
   end_of_support_83  = "ended April 30, 2021";
   end_of_support_84  = "ended May 31, 2025";
   end_of_support_85  = "ended April 30, 2022";
   end_of_support_86  = "ended May 31, 2026";
   end_of_support_87  = "ended April 30, 2023";
   end_of_support_88  = "ends May 31, 2027";
   end_of_support_89  = "ended April 30, 2024";
   end_of_support_810 = "ends May 31, 2029";
   end_of_support_90  = "ended May 31, 2026";
   end_of_support_91  = "ended April 30, 2023";
   end_of_support_92  = "ends May 31, 2027";
   end_of_support_93  = "ended April 30, 2024";
   end_of_support_94  = "ends April 30, 2028";
   end_of_support_95  = "ended April 30, 2025";
   end_of_support_96  = "ends May 31, 2029";
   end_of_support_97  = "ended April 30, 2026";
   end_of_support_98  = "ends May 31, 2030";
   end_of_support_99  = "ends April 30, 2027";
   end_of_support_100 = "ends May 31, 2029";
   end_of_support_101 = "ended April 30, 2026";
   end_of_support_102 = "ends May 31, 2030";
   end_of_support_103 = "ends April 30, 2027";
   rhel_sap = {
      "8": {
         "gcc": "8",
         "sap_note_number_hana": "2777782",
         "0": {
            "initial_version": "4.18.0-80",
            "max_python_version": "[not determined]",
            "max_ansible_version": "[not determined]",
            "end_of_support": "December 31, 2020",
            "support": "ended",
            "e4s": "available",
            "min_version_for_hana": {
               "x86_64": "4.18.0-80",
               "ppc64le": "4.18.0-80.15.1.el8_0"
            }
         },
         "1": {
            "initial_version": "4.18.0-147",
            "max_python_version": "[not determined]",
            "max_ansible_version": "[not determined]",
            "end_of_support": "December 31, 2020",
            "support": "ended",
            "e4s": "available",
            "min_version_for_hana": {
               "x86_64": "4.18.0-80",
               "ppc64le": "4.18.0-80.15.1.el8_0"
            }
         },
         "2": {
            "initial_version": "4.18.0-193",
            "max_python_version": "[not determined]",
            "max_ansible_version": "[not determined]",
            "end_of_support": "April 30, 2024",
            "support": "ended",
            "e4s": "available",
            "min_version_for_hana": {
               "x86_64": "4.18.0-193.40.1.el8_2",
               "ppc64le": "4.18.0-193.40.1.el8_2"
            }
         },
         "3": {
            "initial_version": "4.18.0-240",
            "max_python_version": "[not determined]",
            "max_ansible_version": "[not determined]",
            "end_of_support": "April 30, 2021",
            "support": "ended",
            "e4s": "not available",
            "min_version_for_hana": {
               "x86_64": "N/A",
               "ppc64le": "N/A"
            }
         },
         "4": {
            "initial_version": "4.18.0-305",
            "max_python_version": "3.9.2-2.module+el8.4.0+22379+dcc60181.4",
            "max_ansible_version": "2.9.27-1.el8ae",
            "end_of_support": "May 31, 2025",
            "support": "ended",
            "e4s": "available",
            "min_version_for_hana": {
               "x86_64": "4.18.0-305.3.1.el8_4",
               "ppc64le": "4.18.0-305.17.1.el8_4"
            }
         },
         "5": {
            "initial_version": "4.18.0-348",
            "max_python_version": "[not determined]",
            "max_ansible_version": "[not determined]",
            "end_of_support": "April 30, 2022",
            "support": "ended",
            "e4s": "not available",
            "min_version_for_hana": {
               "x86_64": "N/A",
               "ppc64le": "N/A"
            }
         },
         "6": {
            "initial_version": "4.18.0-372.9.1",
            "max_python_version": "3.9.7-2.module+el8.6.0+23509+173bdf95.5",
            "max_ansible_version": "2.12.2-4.el8_6",
            "end_of_support": "May 31, 2026",
            "support": "ended",
            "e4s": "available",
            "min_version_for_hana": {
               "x86_64": "4.18.0-372.9.1.el8",
               "ppc64le": "4.18.0-372.32.1.el8_6"
            }
         },
         "7": {
            "initial_version": "4.18.0-425.3.1",
            "max_python_version": "[not determined]",
            "max_ansible_version": "[not determined]",
            "end_of_support": "April 30, 2023",
            "support": "ended",
            "e4s": "not available",
            "min_version_for_hana": {
               "x86_64": "N/A",
               "ppc64le": "N/A"
            }
         },
         "8": {
            "initial_version": "4.18.0-477.10.1.el8_8",
            "max_python_version": "3.9.16-1.module+el8.8.0+23491+7a06a3e6.5",
            "max_ansible_version": "2.14.2-4.el8_8",
            "end_of_support": "May 31, 2027",
            "support": "ends",
            "e4s": "available",
            "min_version_for_hana": {
               "x86_64": "4.18.0-477.13.1.el8_8",
               "ppc64le": "4.18.0-477.13.1.el8_8"
            }
         },
         "9": {
            "initial_version": "4.18.0-513.5.1.el8_9",
            "max_python_version": "[not determined]",
            "max_ansible_version": "[not determined]",
            "end_of_support": "April 30, 2024",
            "support": "ended",
            "e4s": "not available",
            "min_version_for_hana": {
               "x86_64": "N/A",
               "ppc64le": "N/A"
            }
         },
         "10": {
            "initial_version": "4.18.0-553.el8_10",
            "max_python_version": "3.12.16-2.el8_10",
            "max_ansible_version": "2.16.3-5.el8_10",
            "end_of_support": "May 31, 2029",
            "support": "ends",
            "e4s": "not available",
            "min_version_for_hana": {
               "x86_64": "4.18.0-553.16.1.el8_10",
               "ppc64le": "4.18.0-553.16.1.el8_10"
            }
         }
      },
      "9": {
         "gcc": "11",
         "sap_note_number_hana": "3108302",
         "0": {
            "initial_version": "5.14.0-70.13.1.el9_0",
            "max_python_version": "[not determined]",
            "max_ansible_version": "[not determined]",
            "end_of_support": "May 31, 2026",
            "support": "ended",
            "e4s": "available",
            "min_version_for_hana": {
               "x86_64": "5.14.0-70.22.1.el9_0",
               "ppc64le": "5.14.0-70.43.1.el9_0"
            }
         },
         "1": {
            "initial_version": "5.14.0-162.6.1.el9_1",
            "max_python_version": "[not determined]",
            "max_ansible_version": "[not determined]",
            "end_of_support": "April 30, 2023",
            "support": "ended",
            "e4s": "not available",
            "min_version_for_hana": {
               "x86_64": "N/A",
               "ppc64le": "N/A"
            }
         },
         "2": {
            "initial_version": "5.14.0-284.11.1.el9_2",
            "max_python_version": "3.9.16-1.el9_2.16",
            "max_ansible_version": "2.14.2-5.el9_2",
            "end_of_support": "May 31, 2027",
            "support": "ends",
            "e4s": "available",
            "min_version_for_hana": {
               "x86_64": "5.14.0-284.25.1.el9_2",
               "ppc64le": "5.14.0-284.25.1.el9_2"
            }
         },
         "3": {
            "initial_version": "5.14.0-362.8.1.el9_3",
            "max_python_version": "[not determined]",
            "max_ansible_version": "[not determined]",
            "end_of_support": "April 30, 2024",
            "support": "ended",
            "e4s": "not available",
            "min_version_for_hana": {
               "x86_64": "N/A",
               "ppc64le": "N/A"
            }
         },
         "4": {
            "initial_version": "5.14.0-427.13.1.el9_4",
            "max_python_version": "3.9.18-3.el9_4.15",
            "max_ansible_version": "2.14.14-1.el9_4.1",
            "end_of_support": "April 30, 2028",
            "support": "ends",
            "e4s": "available",
            "min_version_for_hana": {
               "x86_64": "5.14.0-427.16.1.el9_4",
               "ppc64le": "5.14.0-427.16.1.el9_4"
            }
         },
         "5": {
            "initial_version": "5.14.0-503.11.1.el9_5",
            "max_python_version": "[not determined]",
            "max_ansible_version": "[not determined]",
            "end_of_support": "April 30, 2025",
            "support": "ended",
            "e4s": "not available",
            "min_version_for_hana": {
               "x86_64": "N/A",
               "ppc64le": "N/A"
            }
         },
         "6": {
            "initial_version": "5.14.0-570.12.1.el9_6",
            "max_python_version": "3.9.21-2.el9_6.8",
            "max_ansible_version": "2.14.18-1.el9_6.1",
            "end_of_support": "May 31, 2029",
            "support": "ends",
            "e4s": "available",
            "min_version_for_hana": {
               "x86_64": "5.14.0-570.17.1.el9_6",
               "ppc64le": "5.14.0-570.17.1.el9_6"
            }
         },
         "7": {
            "initial_version": "5.14.0-611.5.1.el9_7",
            "max_python_version": "[not determined]",
            "max_ansible_version": "[not determined]",
            "end_of_support": "April 30, 2026",
            "support": "ended",
            "e4s": "not available",
            "min_version_for_hana": {
               "x86_64": "N/A",
               "ppc64le": "N/A"
            }
         },
         "8": {
            "initial_version": "5.14.0-687.5.1.el9_8",
            "max_python_version": "3.9.25-7.el9_8.6",
            "max_ansible_version": "2.14.18-3.el9_8.1",
            "end_of_support": "May 31, 2030",
            "support": "ends",
            "e4s": "available",
            "min_version_for_hana": {
               "x86_64": "5.14.0-687.64.1.el9_8",
               "ppc64le": "5.14.0-687.64.1.el9_8"
            }
         },
         "9": {
            "initial_version": "5.14.0-741.14.1.el9_9",
            "max_python_version": "3.9.25-17.el9_9.1",
            "max_ansible_version": "2.14.18-5.el9",
            "end_of_support": "April 30, 2027",
            "support": "ended",
            "e4s": "not available",
            "min_version_for_hana": {
               "x86_64": "N/A",
               "ppc64le": "N/A"
            }
         },
      },
      "10": {
         "gcc": "14",
         "sap_note_number_hana": "3108302",
         "0": {
            "initial_version": "6.12.0-55.9.1.el10_0",
            "max_python_version": "3.12.9-2.el10_0.13",
            "max_ansible_version": "2.16.14-1.el10_0.1",
            "end_of_support": "May 31, 2029",
            "support": "ends",
            "e4s": "available",
            "min_version_for_hana": {
               "x86_64": "6.12.0-55.30.1.el10_0",
               "ppc64le": "6.12.0-55.30.1.el10_0"
            }
         },
         "1": {
            "initial_version": "6.12.0-124.8.1.el10_1",
            "max_python_version": "[not determined]",
            "max_ansible_version": "[not determined]",
            "end_of_support": "April 30, 2026",
            "support": "ended",
            "e4s": "not available",
            "min_version_for_hana": {
               "x86_64": "N/A",
               "ppc64le": "N/A"
            }
         },
         "2": {
            "initial_version": "6.12.0-211.7.1.el10_2",
            "max_python_version": "3.12.15-1.el10_2.2",
            "max_ansible_version": "2.16.16-2.el10_2.1",
            "end_of_support": "May 31, 2030",
            "support": "ends",
            "e4s": "available",
            "min_version_for_hana": {
               "x86_64": "6.12.0-211.63.1.el10_2",
               "ppc64le": "6.12.0-211.63.1.el10_2"
            }
         },
         "3": {
            "initial_version": "6.12.0-264.9.1.el10_3",
            "max_python_version": "3.12.16-3.el10_3",
            "max_ansible_version": "2.16.19-2.el10",
            "end_of_support": "April 30, 2027",
            "support": "ends",
            "e4s": "not available",
            "min_version_for_hana": {
               "x86_64": "N/A",
               "ppc64le": "N/A"
            }
         },
      }
   };

   rhel_kernel = {
      "8.0": {
         "gcc": "8",
         "initial_version": "4.18.0-80",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "December 31, 2020",
         "support": "ended",
         "e4s": "available",
         "sap_note_number_hana": "2777782",
         "min_version_for_hana": {
            "x86_64": "4.18.0-80",
            "ppc64le": "4.18.0-80.15.1.el8_0"
         }
      },
      "8.1": {
         "gcc": "8",
         "initial_version": "4.18.0-147",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "November 30, 2023",
         "support": "ended",
         "e4s": "available",
         "sap_note_number_hana": "2777782",
         "min_version_for_hana": {
            "x86_64": "4.18.0-147.5.1.el8_1",
            "ppc64le": "4.18.0-147.5.1.el8_1"
         }
      },
      "8.2": {
         "gcc": "8",
         "initial_version": "4.18.0-193",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "April 30, 2024",
         "support": "ended",
         "e4s": "available",
         "sap_note_number_hana": "2777782",
         "min_version_for_hana": {
            "x86_64": "4.18.0-193.40.1.el8_2",
            "ppc64le": "4.18.0-193.40.1.el8_2"
         }
      },
      "8.3": {
         "gcc": "8",
         "initial_version": "4.18.0-240",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "April 30, 2021",
         "support": "ended",
         "e4s": "not available",
         "sap_note_number_hana": "2777782",
         "min_version_for_hana": {
            "x86_64": "N/A",
            "ppc64le": "N/A"
         }
      },
      "8.4": {
         "gcc": "8",
         "initial_version": "4.18.0-305",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "May 31, 2025",
         "support": "ended",
         "e4s": "available",
         "sap_note_number_hana": "2777782",
         "min_version_for_hana": {
            "x86_64": "4.18.0-305.3.1.el8_4",
            "ppc64le": "4.18.0-305.17.1.el8_4"
         }
      },
      "8.5": {
         "gcc": "8",
         "initial_version": "4.18.0-348",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "April 30, 2022",
         "support": "ended",
         "e4s": "not available",
         "sap_note_number_hana": "2777782",
         "min_version_for_hana": {
            "x86_64": "N/A",
            "ppc64le": "N/A"
         }
      },
      "8.6": {
         "gcc": "8",
         "initial_version": "4.18.0-372.9.1",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "May 31, 2026",
         "support": "ended",
         "e4s": "available",
         "sap_note_number_hana": "2777782",
         "min_version_for_hana": {
            "x86_64": "4.18.0-372.9.1.el8",
            "ppc64le": "4.18.0-372.32.1.el8_6"
         }
      },
      "8.7": {
         "gcc": "8",
         "initial_version": "4.18.0-425.3.1",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "April 30, 2023",
         "support": "ended",
         "e4s": "not available",
         "sap_note_number_hana": "2777782",
         "min_version_for_hana": {
            "x86_64": "N/A",
            "ppc64le": "N/A"
         }
      },
      "8.8": {
         "gcc": "8",
         "initial_version": "4.18.0-477.10.1.el8_8",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "May 31, 2027",
         "support": "ends",
         "e4s": "available",
         "sap_note_number_hana": "2777782",
         "min_version_for_hana": {
            "x86_64": "4.18.0-477.13.1.el8_8",
            "ppc64le": "4.18.0-477.13.1.el8_8"
         }
      },
      "8.9": {
         "gcc": "8",
         "initial_version": "4.18.0-513.5.1.el8_9",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "April 30, 2024",
         "support": "ended",
         "e4s": "not available",
         "sap_note_number_hana": "2777782",
         "min_version_for_hana": {
            "x86_64": "N/A",
            "ppc64le": "N/A"
         }
      },
      "8.10": {
         "gcc": "8",
         "initial_version": "4.18.0-553.el8_10",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "May 31, 2029",
         "support": "ends",
         "e4s": "not available",
         "sap_note_number_hana": "2777782",
         "min_version_for_hana": {
            "x86_64": "4.18.0-553.16.1.el8_10",
            "ppc64le": "4.18.0-553.16.1.el8_10"
         }
      },
      "9.0": {
         "gcc": "11",
         "initial_version": "5.14.0-70.13.1.el9_0",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "May 31, 2026",
         "support": "ended",
         "e4s": "available",
         "sap_note_number_hana": "3108302",
         "min_version_for_hana": {
            "x86_64": "5.14.0-70.22.1.el9_0",
            "ppc64le": "5.14.0-70.43.1.el9_0"
         }
      },
      "9.1": {
         "gcc": "11",
         "initial_version": "5.14.0-162.6.1.el9_1",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "April 30, 2023",
         "support": "ended",
         "e4s": "not available",
         "sap_note_number_hana": "3108302",
         "min_version_for_hana": {
            "x86_64": "N/A",
            "ppc64le": "N/A"
         }
      },
      "9.2": {
         "gcc": "11",
         "initial_version": "5.14.0-284.11.1.el9_2",
         "max_python_version": "3.9.16-1.el9_2.16",
         "max_ansible_version": "2.14.2-5.el9_2",
         "end_of_support": "May 31, 2027",
         "support": "ends",
         "e4s": "available",
         "sap_note_number_hana": "3108302",
         "min_version_for_hana": {
            "x86_64": "5.14.0-284.25.1.el9_2",
            "ppc64le": "5.14.0-284.25.1.el9_2"
         }
      },
      "9.3": {
         "gcc": "11",
         "initial_version": "5.14.0-362.8.1.el9_3",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "April 30, 2024",
         "support": "ended",
         "e4s": "not available",
         "sap_note_number_hana": "3108302",
         "min_version_for_hana": {
            "x86_64": "N/A",
            "ppc64le": "N/A"
         }
      },
      "9.4": {
         "gcc": "11",
         "initial_version": "5.14.0-427.13.1.el9_4",
         "max_python_version": "3.9.18-3.el9_4.15",
         "max_ansible_version": "2.14.14-1.el9_4.1",
         "end_of_support": "April 30, 2028",
         "support": "ends",
         "e4s": "available",
         "sap_note_number_hana": "3108302",
         "min_version_for_hana": {
            "x86_64": "5.14.0-427.16.1.el9_4",
            "ppc64le": "5.14.0-427.16.1.el9_4"
         }
      },
      "9.5": {
         "gcc": "11",
         "initial_version": "5.14.0-503.11.1.el9_5",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "April 30, 2025",
         "support": "ended",
         "e4s": "not available",
         "sap_note_number_hana": "3108302",
         "min_version_for_hana": {
            "x86_64": "N/A",
            "ppc64le": "N/A"
         }
      },
      "9.6": {
         "gcc": "11",
         "initial_version": "5.14.0-570.12.1.el9_6",
         "max_python_version": "3.9.21-2.el9_6.8",
         "max_ansible_version": "2.14.18-1.el9_6.1",
         "end_of_support": "May 31, 2029",
         "support": "ends",
         "e4s": "available",
         "sap_note_number_hana": "3108302",
         "min_version_for_hana": {
            "x86_64": "5.14.0-570.17.1.el9_6",
            "ppc64le": "5.14.0-570.17.1.el9_6"
         }
      },
      "9.7": {
         "gcc": "11",
         "initial_version": "5.14.0-611.5.1.el9_7",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "April 30, 2026",
         "support": "ended",
         "e4s": "not available",
         "sap_note_number_hana": "3108302",
         "min_version_for_hana": {
            "x86_64": "N/A",
            "ppc64le": "N/A"
         }
      },
      "9.8": {
         "gcc": "11",
         "initial_version": "5.14.0-687.5.1.el9_8",
         "max_python_version": "3.9.25-7.el9_8.6",
         "max_ansible_version": "2.14.18-3.el9_8.1",
         "end_of_support": "May 31, 2030",
         "support": "ends",
         "e4s": "available",
         "sap_note_number_hana": "3108302",
         "min_version_for_hana": {
            "x86_64": "5.14.0-687.64.1.el9_8",
            "ppc64le": "5.14.0-687.64.1.el9_8"
         }
      },
      "9.9": {
         "gcc": "11",
         "initial_version": "5.14.0-741.14.1.el9_9",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "April 30, 2027",
         "support": "ended",
         "e4s": "not available",
         "sap_note_number_hana": "3108302",
         "min_version_for_hana": {
            "x86_64": "N/A",
            "ppc64le": "N/A"
         }
      },
      "10.0": {
         "gcc": "14",
         "initial_version": "6.12.0-55.9.1.el10_0",
         "max_python_version": "3.12.9-2.el10_0.13",
         "max_ansible_version": "2.16.14-1.el10_0.1",
         "end_of_support": "May 31, 2029",
         "support": "ends",
         "e4s": "available",
         "sap_note_number_hana": "3562919",
         "min_version_for_hana": {
            "x86_64": "6.12.0-55.30.1.el10_0",
            "ppc64le": "6.12.0-55.30.1.el10_0"
         }
      },
      "10.1": {
         "gcc": "14",
         "initial_version": "6.12.0-124.8.1.el10_1",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "April 30, 2026",
         "support": "ended",
         "e4s": "not available",
         "sap_note_number_hana": "3562919",
         "min_version_for_hana": {
            "x86_64": "N/A",
            "ppc64le": "N/A"
         }
      },
      "10.2": {
         "gcc": "14",
         "initial_version": "6.12.0-211.7.1.el10_2",
         "max_python_version": "3.12.15-1.el10_2.2",
         "max_ansible_version": "2.16.16-2.el10_2.1",
         "end_of_support": "May 31, 2030",
         "support": "ends",
         "e4s": "available",
         "sap_note_number_hana": "3562919",
         "min_version_for_hana": {
            "x86_64": "6.12.0-211.63.1.el10_2",
            "ppc64le": "6.12.0-211.63.1.el10_2"
         }
      },
      "10.3": {
         "gcc": "14",
         "initial_version": "6.12.0-264.9.1.el10_3",
         "max_python_version": "N/A",
         "max_ansible_version": "N/A",
         "end_of_support": "April 30, 2027",
         "support": "ends",
         "e4s": "not available",
         "sap_note_number_hana": "3562919",
         "min_version_for_hana": {
            "x86_64": "N/A",
            "ppc64le": "N/A"
         }
      }
   };
   gcc5_compat_sap_req = "<a href=\"https://me.sap.com/notes/2338763\">GCC 5</a> ---&gt; <a href=\"https://me.sap.com/notes/3057467\">Install compat-sap-c++-5</a>";
   gcc6_compat_sap_req = "<a href=\"https://me.sap.com/notes/2455582\">GCC 6</a> ---&gt; <a href=\"https://me.sap.com/notes/3057467\">Install compat-sap-c++-6</a>";
   gcc7_compat_sap_req = "<a href=\"https://me.sap.com/notes/2593824\">GCC 7</a> ---&gt; <a href=\"https://me.sap.com/notes/3057467\">Install compat-sap-c++-7</a>";
   gcc7_compat_sap_not_req = "<a href=\"https://me.sap.com/notes/2593824\">GCC 7</a> ---&gt; <a href=\"https://me.sap.com/notes/3057467\">No compat-sap-c++* required</a>";
   gcc9_compat_sap_req = "<a href=\"https://me.sap.com/notes/2886607\">GCC 9</a> ---&gt; <a href=\"https://me.sap.com/notes/3057467\">Install compat-sap-c++-9</a>";
   gcc9_compat_sap_not_req = "<a href=\"https://me.sap.com/notes/2886607\">GCC 9</a> ---&gt; <a href=\"https://me.sap.com/notes/3057467\">No compat-sap-c++-* required</a>";
   gcc10_compat_sap_req = "<a href=\"https://me.sap.com/notes/3018133\">GCC 10</a> ---&gt; <a href=\"https://me.sap.com/notes/3057467\">Install compat-sap-c++-10</a>";
   gcc10_compat_sap_not_req = "<a href=\"https://me.sap.com/notes/3018133\">GCC 10</a> ---&gt; <a href=\"https://me.sap.com/notes/3057467\">No compat-sap-c++-* required</a>";
   gcc11_compat_sap_req = "<a href=\"https://me.sap.com/notes/3216146\">GCC 11</a> ---&gt; <a href=\"https://me.sap.com/notes/3057467\">Install compat-sap-c++-11</a>";
   gcc11_compat_sap_not_req = "<a href=\"https://me.sap.com/notes/3216146\">GCC 11</a> ---&gt; <a href=\"https://me.sap.com/notes/3057467\">No compat-sap-c++-* required</a>";
   gcc13_compat_sap_req = "<a href=\"https://me.sap.com/notes/3449186\">GCC 13</a> ---&gt; <a href=\"https://me.sap.com/notes/3057467\">Install compat-sap-c++-13</a>";
   gcc13_compat_sap_not_req = "<a href=\"https://me.sap.com/notes/3449186\">GCC 13</a> ---&gt; <a href=\"https://me.sap.com/notes/3057467\">No compat-sap-c++-* required</a>";
//   getArchIndex()
//   getRHELIndex()
//   getSAPIndex()
//   getHAIndex()
//   vSAP=document.getElementById("sapSelect").value;
   var elem = document.getElementsByName('sapSelect');
   for(i = 0; i < elem.length; i++) {
     if(elem[i].checked) vSAP=elem[i].value;
   }
   elem = document.getElementsByName('archSelect');
   for(i = 0; i < elem.length; i++) {
     if(elem[i].checked) vArch=elem[i].value;
   }
   if (typeof vArch === 'undefined') return;
   if (vArch == "x86_64") {vArch7 = "server"}
   else if (vArch == "ppc64le") {vArch7 = "for-power-le"}
   else if (vArch == "ppc64") {vArch7 = "for-power"}
   else if (vArch == "s390x") {vArch7 = "for-system-z"}
//  alert ("vArch = " + vArch + "; vArch7 = " + vArch7);
   elem = document.getElementsByName('rhelSelect');
   for(i = 0; i < elem.length; i++) {
     if(elem[i].checked) vRHEL=elem[i].value;
   }
   var vRHELmajor = vRHEL.split(".")[0];
   var vRHELminor = vRHEL.split(".")[1];
//  alert ("vRHELmajor = " + vRHELmajor);
   elem = document.getElementsByName('haSelect');
   for(i = 0; i < elem.length; i++) {
     if(elem[i].checked) vHA=elem[i].value;
   }
   elem = document.getElementsByName('repoTypeSelect');
   for(i = 0; i < elem.length; i++) {
     if(elem[i].checked) vRepoType=elem[i].value;
   }
//   alert ("vRepoType = " + vRepoType);
   elem = document.getElementsByName('cloudSelect');
   for(i = 0; i < elem.length; i++) {
     if(elem[i].checked) vCloud=elem[i].value;
   }
   elem = document.getElementsByName('disableSelect');
   for(i = 0; i < elem.length; i++) {
     if(elem[i].checked) vDisable=elem[i].value;
   }
//   vArch=document.getElementById("archSelect").value;
//   vRHEL=document.getElementById("rhelSelect").value;
//   vHA=document.getElementById("haSelect").value;
   document.getElementById("idRemarks").innerHTML = "<br><br>";
   document.getElementById("idResources").innerHTML = "<br><br><br><br><br>";
   document.getElementById("titleRHEL").innerHTML = "RHEL " + vRHEL + ": ";
   document.getElementById("idRHEL").innerHTML = "";
   document.getElementById("titleRepos").innerHTML = "Repositories:";
   document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
   document.getElementById("titleCommands").innerHTML = "Commands:";
   document.getElementById("id_ppc64le").disabled = false;
   document.getElementById("id_ppc64").disabled = false;
   document.getElementById("id_s390x").disabled = false;
   document.getElementById("id_65").disabled = false;
   document.getElementById("id_66").disabled = false;
   document.getElementById("id_67").disabled = false;
   document.getElementById("id_610").disabled = false;
   document.getElementById("id_72").disabled = false;
   document.getElementById("id_78").disabled = false;
   document.getElementById("id_80").disabled = false;
   document.getElementById("id_81").disabled = false;
   document.getElementById("id_82").disabled = false;
   document.getElementById("id_83").disabled = false;
   document.getElementById("id_84").disabled = false;
   document.getElementById("id_85").disabled = false;
   document.getElementById("id_86").disabled = false;
   document.getElementById("id_87").disabled = false;
   document.getElementById("id_88").disabled = false;
   document.getElementById("id_89").disabled = false;
   document.getElementById("id_810").disabled = false;
   document.getElementById("id_90").disabled = false;
   document.getElementById("id_91").disabled = false;
   document.getElementById("id_92").disabled = false;
   document.getElementById("id_93").disabled = false;
   document.getElementById("id_94").disabled = false;
   document.getElementById("id_95").disabled = false;
   document.getElementById("id_96").disabled = false;
   document.getElementById("id_97").disabled = false;
   document.getElementById("id_98").disabled = false;
   document.getElementById("id_99").disabled = false;
   document.getElementById("id_100").disabled = false;
   document.getElementById("id_101").disabled = false;
   document.getElementById("id_102").disabled = false;
   document.getElementById("id_103").disabled = false;
   document.getElementById("id_Cloud_on").disabled = false;
   if (vArch == "ppc64le") {
      document.getElementById("id_72").disabled = true;
      document.getElementById("id_Cloud_on").disabled = true;
      document.getElementById("id_Cloud_off").checked = true;
   }
   if (vSAP == "SAP HANA 1.0") {
// HANA 1.0
//      document.getElementById("id_Repo_type_e4s").checked = true;
//      document.getElementById("id_Repo_type_eus").checked = false;
//      document.getElementById("id_Repo_type_normal").checked = false;
      document.getElementById("id_ppc64").disabled = true;
      document.getElementById("id_ppc64le").disabled = true;
      document.getElementById("id_s390x").disabled = true;
      document.getElementById("id_x86_64").checked = true;
      document.getElementById("id_80").disabled = true;
      document.getElementById("id_81").disabled = true;
      document.getElementById("id_82").disabled = true;
      document.getElementById("id_83").disabled = true;
      document.getElementById("id_84").disabled = true;
      document.getElementById("id_85").disabled = true;
      document.getElementById("id_86").disabled = true;
      document.getElementById("id_87").disabled = true;
      document.getElementById("id_88").disabled = true;
      document.getElementById("id_89").disabled = true;
      document.getElementById("id_810").disabled = true;
      document.getElementById("id_90").disabled = true;
      document.getElementById("id_91").disabled = true;
      document.getElementById("id_92").disabled = true;
      document.getElementById("id_93").disabled = true;
      document.getElementById("id_94").disabled = true;
      document.getElementById("id_95").disabled = true;
      document.getElementById("id_96").disabled = true;
      document.getElementById("id_97").disabled = true;
      document.getElementById("id_98").disabled = true;
      document.getElementById("id_99").disabled = true;
      document.getElementById("id_100").disabled = true;
      document.getElementById("id_101").disabled = true;
      document.getElementById("id_102").disabled = true;
      document.getElementById("id_103").disabled = true;
      if (vRHELmajor == "6") {
// HANA 1.0 RHEL 6.x
         document.getElementById("id_Cloud_on").disabled = true;
         document.getElementById("id_Cloud_off").checked = true;
         document.getElementById("idResources").innerHTML = resources_nw_rhel6;
         document.getElementById("idSubscription").innerHTML = "<a href=\"https://access.redhat.com/solutions/3082481\">" + rhel_for_sap_solutions_subscription[vArch] + "</a>";
         document.getElementById("idSubsriptionManagerReleaseSet").innerHTML =
         "subscription-manager release --set=" + vRHEL;
         if (vRHEL == "6.5") {
// HANA 1.0 RHEL 6.5
            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 1.0 up to SPS11</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2021789\">Latest rev: HANA 1.0 SPS11 rev 112.07</a>." + "<br>" +
"HANA 1.0 <b>SPS11</b>: GCC version unknown. <a href=\"https://me.sap.com/notes/3057467\">No package compat-sap-c++-* required.</a><br>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.4</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL6\">Kernel Version: 2.6.32-431</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Life_Cycle_Dates\">E4S not available; end of Maintenance Support 2 November 30, 2020; end of Extended Life-cycle Support June 30, 2024</a>";
         }
         if (vRHEL == "6.6") {
// HANA 1.0 RHEL 6.6
            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 1.0 up to SPS11</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2021789\">Latest rev: HANA 1.0 SPS11 rev 112.07</a>." + "<br>" +
"HANA 1.0 <b>SPS11</b>: GCC version unknown. <a href=\"https://me.sap.com/notes/3057467\">No package compat-sap-c++-* required.</a><br>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.4</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL6\">Kernel Version: 2.6.32-504</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Life_Cycle_Dates\">E4S not available; end of Maintenance Support 2 November 30, 2020; end of Extended Life-cycle Support June 30, 2024</a>";
         }
         if (vRHEL == "6.7") {
// HANA 1.0 RHEL 6.7
            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 1.0 SPS11 and newer</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2021789\">Latest rev: HANA 1.0 SPS12 rev 122.35</a>." + "<br>" +
"HANA 1.0 <b>SPS12</b>: GCC 4 ---&gt; <a href=\"https://me.sap.com/notes/3057467\">No package compat-sap-c++-* required.</a><br>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.4</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL6\">Kernel Version: 2.6.32-573</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Life_Cycle_Dates\">E4S not available; end of Maintenance Support 2 November 30, 2020; end of Extended Life-cycle Support June 30, 2024</a>";
         }
         if (vRHEL == "6.10") {
// HANA 1.0 RHEL 6.10
            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 1.0 SPS12 rev 122.23 and newer</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2021789\">Latest rev: HANA 1.0 SPS12 rev 122.35</a>." + "<br>" +
"HANA 1.0 <b>SPS12</b>: GCC 4 ---&gt; <a href=\"https://me.sap.com/notes/3057467\">No package compat-sap-c++-* required.</a><br>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.4</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL6\">Kernel Version: 2.6.32-754</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Life_Cycle_Dates\">E4S and EUS not available and not required; end of Maintenance Support 2 November 30, 2020; end of Extended Life-cycle Support June 30, 2024</a>";
            document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
         }
         if (vDisable == "yes") {
            _disableRepoText = disable_all_repos_before_enabling;
         }
         else {
            _disableRepoText = "";
         }
         if (vHA == "HA") {
            document.getElementById("idResources").innerHTML += resources_ha +
"<br>";
            _haRepo = "<br>" + "rhel-ha-for-rhel-6-server-rpms" + "<br>";
            _haText = " \\<br>" + "--enable=\"" + "rhel-ha-for-rhel-6-server-rpms" + "\"";
         }
         else {
            document.getElementById("idResources").innerHTML +=
"<br>" +
"<br>";
         }
         document.getElementById("idRepos").innerHTML =
           "rhel-6-server-rpms" + "<br>" +
           "rhel-sap-hana-for-rhel-6-server-rpms" + "<br>" +
           "rhel-scalefs-for-rhel-6-server-rpms" +
           _haRepo +
           "<br>";
         document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
           "subscription-manager repos \\<br>" + _disableRepoText +
           "--enable=\"" + "rhel-6-server-rpms" + "\" \\<br>" +
           "--enable=\"" + "rhel-sap-hana-for-rhel-6-server-rpms" + "\"" + "<br>" +
           "--enable=\"" + "rhel-scalefs-for-rhel-6-server-rpms" + "\"" +
           _haText;
      }
      else if (vRHELmajor == "7") {
// HANA 1.0 RHEL 7.x
         _exs="e4s";
         document.getElementById("idResources").innerHTML = resources_nw_rhel7;
         document.getElementById("idSubscription").innerHTML = "<a href=\"https://access.redhat.com/solutions/3082481\">" + rhel_for_sap_solutions_subscription[vArch] + "</a>";
         document.getElementById("idSubsriptionManagerReleaseSet").innerHTML =
         "subscription-manager release --set=" + vRHEL;
         if (vRHEL == "7.2") {
// HANA 1.0 RHEL 7.2
            document.getElementById("id_Repo_type_e4s").disabled = false;
            document.getElementById("id_Repo_type_eus").disabled = false;
            document.getElementById("id_Cloud_on").disabled = true;
            document.getElementById("id_Cloud_off").checked = true;
            vCloud = "no Cloud";
            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 1.0 SPS12</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2021789\">Latest rev: HANA 1.0 SPS12 rev 122.35</a>." + "<br>" +
"HANA 1.0 <b>SPS12</b>: GCC 4 ---&gt; <a href=\"https://me.sap.com/notes/3057467\">No package compat-sap-c++-* required.</a><br>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-327</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S available; support for EUS ended November 30, 2017; support for E4S ended November 30, 2019</a>";
         }
         else if (vRHEL == "7.3") {
// HANA 1.0 RHEL 7.3
            document.getElementById("id_Repo_type_e4s").disabled = false;
            document.getElementById("id_Repo_type_eus").disabled = false;
            document.getElementById("id_Cloud_on").disabled = true;
            document.getElementById("id_Cloud_off").checked = true;
            vCloud = "no Cloud";
            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 1.0 SPS12</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2021789\">Latest rev: HANA 1.0 SPS12 rev 122.35</a>." + "<br>" +
"HANA 1.0 <b>SPS12</b>: GCC 4 ---&gt; <a href=\"https://me.sap.com/notes/3057467\">No package compat-sap-c++-* required.</a><br>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-327</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S available; support for EUS ended November 30, 2017; support for E4S ended November 30, 2019</a>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-514</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">E4S available; support ended November 30, 2020</a>";
         }
         else if (vRHEL == "7.4") {
// HANA 1.0 RHEL 7.4
            document.getElementById("id_Repo_type_e4s").disabled = false;
            document.getElementById("id_Repo_type_eus").disabled = false;
            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 1.0 SPS12 rev 122.14 and newer</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2021789\">Latest rev: HANA 1.0 SPS12 rev 122.35</a>." + "<br>" +
"HANA 1.0 <b>SPS12</b>: GCC 4 ---&gt; <a href=\"https://me.sap.com/notes/3057467\">No package compat-sap-c++-* required.</a><br>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-693</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">E4S available; support ended August 31, 2021</a>";
         }
         else if (vRHEL == "7.5") {
// HANA 1.0 RHEL 7.5
            _exs="eus";
            document.getElementById("id_Repo_type_e4s").disabled = true;
//            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 1.0 SPS12 rev 122.19 and newer</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2021789\">Latest rev: HANA 1.0 SPS12 rev 122.35</a>." + "<br>" +
"HANA 1.0 <b>SPS12</b>: GCC 4 ---&gt; <a href=\"https://me.sap.com/notes/3057467\">No package compat-sap-c++-* required.</a><br>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-862</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not available; support for EUS ended April 30, 2020</a>";
         }
         else if (vRHEL == "7.6") {
// HANA 1.0 RHEL 7.6
            _exs="eus";
            _exs="e4s";
            document.getElementById("id_Repo_type_e4s").disabled = false;
            document.getElementById("id_Repo_type_eus").disabled = false;
            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 1.0 SPS12 rev 122.23 and newer</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2021789\">Latest rev: HANA 1.0 SPS12 rev 122.35</a>." + "<br>" +
"HANA 1.0 <b>SPS12</b>: GCC 4 ---&gt; <a href=\"https://me.sap.com/notes/3057467\">No package compat-sap-c++-* required.</a><br>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-957</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">E4S available; support ended October 31, 2022</a>";
         }
         else if (vRHEL == "7.7") {
// HANA 1.0 RHEL 7.7
            document.getElementById("id_Repo_type_e4s").disabled = false;
            document.getElementById("id_Repo_type_eus").disabled = false;
            document.getElementById("id_Cloud_on").disabled = true;
            document.getElementById("id_Cloud_off").checked = true;
            vCloud = "no Cloud";
            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 1.0 SPS12 rev 122.30 and newer</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2021789\">Latest rev: HANA 1.0 SPS12 rev 122.35</a>." + "<br>" +
"HANA 1.0 <b>SPS12</b>: GCC 4 ---&gt; <a href=\"https://me.sap.com/notes/3057467\">No package compat-sap-c++-* required.</a><br>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-1062</a>. " +
"<a href=\"https://me.sap.com/notes/2292690\">Minimum required: 3.10.0-1062.21.1</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">E4S available; support ended August 30, 2023</a>";
         }
         else if (vRHEL == "7.9") {
// HANA 1.0 RHEL 7.9
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("id_Cloud_on").disabled = true;
            document.getElementById("id_Cloud_off").checked = true;
            vCloud = "no Cloud";
            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 1.0 SPS12 rev 122.33 and newer</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2021789\">Latest rev: HANA 1.0 SPS12 rev 122.35</a>." + "<br>" +
"HANA 1.0 <b>SPS12</b>: GCC 4 ---&gt; <a href=\"https://me.sap.com/notes/3057467\">No package compat-sap-c++-* required.</a><br>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-1160</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Life_Cycle_Dates\">E4S and EUS not available and not required; end of Maintenance Support June 30, 2024; end of Extended Life-cycle Support TBD</a>";
            document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
         }
         if (vDisable == "yes") {
            _disableRepoText = disable_all_repos_before_enabling;
         }
         else {
            _disableRepoText = "";
         }
         if (vCloud == "no Cloud") {
            _rhui=""
         }
         else {
            _rhui="-rhui"
         }
         if (vHA == "HA") {
            document.getElementById("idResources").innerHTML += resources_ha +
"<br>";
            _ha = "rhel-ha-for-rhel-7-server-" + _exs + _rhui + "-rpms";
            if (vRHEL == "7.9") {
               _ha = "rhel-ha-for-rhel-7-server" + _rhui + "-rpms" + _rhui_ext;
            }
            _haRepo = "<br>" + _ha + "<br>";
            _haText = " \\<br>" + "--enable=\"" + _ha + "\"";
         }
         else {
            document.getElementById("idResources").innerHTML +=
"<br>" +
"<br>";
         }
         if (vCloud == "no Cloud") {
            document.getElementById("idRepos").innerHTML =
              "rhel-7-server-" + _exs + "-rpms" + "<br>" +
              "rhel-sap-hana-for-rhel-7-server-" + _exs + "-rpms" +
              _haRepo +
              "<br><br>";
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
              "subscription-manager repos \\<br>" + _disableRepoText +
              "--enable=\"" + "rhel-7-server-" + _exs + "-rpms" + "\" \\<br>" +
              "--enable=\"" + "rhel-sap-hana-for-rhel-7-server-" + _exs + "-rpms" + "\"" +
              _haText;
            if (vRHEL == "7.9") {
               document.getElementById("idRepos").innerHTML =
                 "rhel-7-server-rpms" + "<br>" +
                 "rhel-sap-hana-for-rhel-7-server-rpms" +
                 _haRepo +
                 "<br><br>";
               document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
                 "subscription-manager repos \\<br>" + _disableRepoText +
                 "--enable=\"" + "rhel-7-server-rpms" + "\" \\<br>" +
                 "--enable=\"" + "rhel-sap-hana-for-rhel-7-server-rpms" + "\"" +
                 _haText;
            }
         }
         else {
            if (vRHEL == "7.5") {
// HANA 1.0 RHEL 7.5, cloud
               document.getElementById("id_Repo_type_e4s").disabled = true;
//               document.getElementById("id_Repo_type_normal").checked = true;
               document.getElementById("idRepos").innerHTML =
                 "rhel-7-server" + _rhui + "-eus-rpms" + "<br>" +
                 "rhel-7-server" + _rhui + "-eus-optional-rpms" + "<br>" +
                 "rhel-7-server" + _rhui + "-eus-supplementary-rpms" + "<br>" +
                 "rhel-sap-for-rhel-7-server-eus"  + _rhui + "-rpms" + "<br>" +
                 "rhel-sap-hana-for-rhel-7-server-eus" + _rhui + "-rpms" +
                 _haRepo;
               document.getElementById("titleCommands").innerHTML = "";
               document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
               document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
            }
// HANA 1.0 RHEL 7.4 or 7.6, cloud
            else { // vRHEL == "7.4" OR vRHEL == "7.6"
               document.getElementById("idRepos").innerHTML =
                 "rhel-7-server-e4s" + _rhui + "-rpms" + "<br>" +
                 "rhel-7-server-e4s-optional" + _rhui + "-rpms" + "<br>" +
//               "rhel-7-server-e4s-supplementary" + _rhui + "-rpms" + "<br>" +
                 "rhel-sap-for-rhel-7-server" + _rhui + "-e4s-rpms" + "<br>" +
                 "rhel-sap-hana-for-rhel-7-server" + _rhui + "-e4s-rpms" +
                 _haRepo;
               document.getElementById("titleCommands").innerHTML = "";
               document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
               document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
            }
         }
         if (vRHEL == "7.8") {
// HANA 1.0 RHEL 7.8, cloud
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("id_Cloud_on").disabled = true;
            document.getElementById("id_Cloud_off").checked = true;
            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 1.0 is not supported for RHEL " + vRHEL + "</a>" + "<br><br>";
            document.getElementById("idResources").innerHTML = "<br><br><br><br><br>";
            document.getElementById("idSubscription").innerHTML = "";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-1127</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Maintenance_Support_2_Phase\">E4S and EUS not available; support ended at RHEL 7.9 release date, 3QCY20</a>";
            document.getElementById("titleRepos").innerHTML = vSAP + " is not supported for RHEL " + vRHEL + ".";
            document.getElementById("titleCommands").innerHTML = "";
            document.getElementById("idRepos").innerHTML = "";
            document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
         }
      }
   }
   else if (vSAP == "SAP HANA 2.0") {
// HANA 2.0
//      document.getElementById("id_Repo_type_e4s").checked = true;
//      document.getElementById("id_Repo_type_eus").checked = false;
//      document.getElementById("id_Repo_type_normal").checked = false;
      document.getElementById("id_ppc64").disabled = true;
      document.getElementById("id_s390x").disabled = true;
      document.getElementById("id_65").disabled = true;
      document.getElementById("id_66").disabled = true;
      document.getElementById("id_67").disabled = true;
      document.getElementById("id_610").disabled = true;
      if (vArch == "ppc64" || vArch == "s390x") {
         document.getElementById("titleRepos").innerHTML = vSAP + " is not supported on " + vArch + ".";
         document.getElementById("titleCommands").innerHTML = "";
         document.getElementById("idSubscription").innerHTML = "";
         document.getElementById("idRepos").innerHTML = "";
         document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
         document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
      }
      else {
         if (vRepoType != "-e4s" && vRepoType != "-eus") {
            document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "(check with \"subscription-manager release\" to confirm that the release lock is unset)";
         }
         else {
            document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "subscription-manager release --set=" + vRHEL;
         }
// HANA 2.0 RHEL 6.5, 6.6, 6.7, 6.10:
         if (vRHEL == "6.5" ||
             vRHEL == "6.6" ||
             vRHEL == "6.7" ||
             vRHEL == "6.10") {
            document.getElementById("id_ppc64le").disabled = true;
            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 is not supported for RHEL " + vRHEL + "</a>" + "<br><br>";
            document.getElementById("idResources").innerHTML = "<br><br><br><br><br>";
            document.getElementById("idSubscription").innerHTML = "";
            document.getElementById("idRHEL").innerHTML = "";
            document.getElementById("titleRepos").innerHTML = vSAP + " is not supported for RHEL " + vRHEL + ".";
            document.getElementById("titleCommands").innerHTML = "";
            document.getElementById("idRepos").innerHTML = "";
            document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
         }
         else if (vRHEL == "7.2" ||
                  vRHEL == "7.3" ||
                  vRHEL == "7.4" ||
                  vRHEL == "7.6" ||
                  vRHEL == "7.7" ||
                  vRHEL == "7.9") {
            document.getElementById("id_Repo_type_e4s").disabled = false;
            document.getElementById("id_Repo_type_eus").disabled = false;
// HANA 2.0 RHEL 7.2, 7.3, 7.4, 7.6, 7.7, 7.9
            document.getElementById("idRHEL").innerHTML = "E4S available";
            document.getElementById("idSubscription").innerHTML = "<a href=\"https://access.redhat.com/solutions/3082481\">" + rhel_for_sap_solutions_subscription[vArch] + "</a>";
            if (vArch == "x86_64") {
               document.getElementById("idResources").innerHTML =
"<a href=\"https://access.redhat.com/solutions/3075991\">Red Hat KB 3075991</a> - How to subscribe SAP HANA systems to the Update Services for SAP Solutions" + "<br>" +
"<a href=\"https://me.sap.com/notes/2002167\">SAP note 2002167</a> - Red Hat Enterprise Linux 7.x: Installation and Upgrade" + "<br>" +
"<a href=\"https://me.sap.com/notes/2292690\">SAP note 2292690</a> - SAP HANA DB: Recommended OS settings for RHEL 7" + "<br>";
// HANA 2.0 x86_64 RHEL 7
               if (vRHEL == "7.2") {
// HANA 2.0 x86_64 RHEL 7.2
                  document.getElementById("id_Cloud_on").disabled = true;
                  document.getElementById("id_Cloud_off").checked = true;
                  vCloud = "no Cloud";
                  _rhui_ext = "";
                  document.getElementById("id_ppc64le").disabled = true;
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 up to HANA 2.0 SPS03</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps03 + "</a>." + "<br>" +
"HANA 2.0 <b>SPS01</b>: " + gcc5_compat_sap_req + ". <b>SPS02</b> and <b>SPS03</b>: " + gcc6_compat_sap_req + ".<br>";
                  document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-327</a>. " +
"<a href=\"https://me.sap.com/notes/2292690\">Minimum required: 3.10.0-327.62.4.el7</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">E4S available; support ended November 30, 2019</a>";
               }
               else if (vRHEL == "7.3") {
// HANA 2.0 x86_64 RHEL 7.3
                  document.getElementById("id_Cloud_on").disabled = true;
                  document.getElementById("id_Cloud_off").checked = true;
                  vCloud = "no Cloud";
                  _rhui_ext = "";
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS02 rev 21 and newer, up to HANA 2.0 SPS03</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps03 + "</a>." + "<br>" +
"HANA 2.0 <b>SPS02</b> and <b>SPS03</b>: " + gcc6_compat_sap_req + ".<br>";
                  document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-514</a>. " +
"<a href=\"https://me.sap.com/notes/2292690\">Minimum required: 3.10.0-514.36.5.el7</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">E4S available; support ended November 30, 2020</a>";
               }
               else if (vRHEL == "7.4") {
// HANA 2.0 x86_64 RHEL 7.4
                  if (vCloud == "no Cloud") {
                     _rhui_ext = "";
                  }
                  else {
                     _rhui_ext = "";
//               _rhui_ext = "__7_DOT_4__x86_64";
                  }
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS02 rev 23 and newer, up to HANA 2.0 SPS04</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps04 + "</a>." + "<br>" +
"HANA 2.0 <b>SPS02</b> and <b>SPS03</b>: " + gcc6_compat_sap_req + ". <b>SPS04</b>: " + gcc7_compat_sap_req + ".<br>";
                  document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-693</a>. " +
"<a href=\"https://me.sap.com/notes/2812427\">Minimum required: 3.10.0-693.58.1</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">E4S available; support ended August 31, 2021</a>";
               }
               else if (vRHEL == "7.6") {
// HANA 2.0 x86_64 RHEL 7.6
                  if (vCloud == "no Cloud") {
                     _rhui_ext = "";
                  }
                  else {
                     _rhui_ext = "";
//                     _rhui_ext = "__7_DOT_6__x86_64";
                  }
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS03 rev 36 and newer, up to HANA 2.0 SPS05</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps05 + "</a>." + "<br>" +
"HANA 2.0 <b>SPS03</b>: " + gcc6_compat_sap_req + ". <b>SPS04</b>: " + gcc7_compat_sap_req + ". <b>SPS05</b>: " + gcc9_compat_sap_req + ".<br>";
                  document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-957</a>. " +
"<a href=\"https://me.sap.com/notes/2812427\">Minimum required: 3.10.0-957.35.1</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">E4S available; support ended October 31, 2022</a>";
               }
               else if (vRHEL == "7.7") {
// HANA 2.0 x86_64 RHEL 7.7
                  document.getElementById("id_Cloud_on").disabled = true;
                  document.getElementById("id_Cloud_off").checked = true;
                  vCloud = "no Cloud";
                  _rhui_ext = "";
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS04 rev 48 and newer, up to HANA 2.0 SPS05</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps05 + "</a>." + "<br>" +
"HANA 2.0 <b>SPS04</b>: " + gcc7_compat_sap_req + ". <b>SPS05</b>: " + gcc9_compat_sap_req + ".<br>";
                  document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-1062</a>. " +
"<a href=\"https://me.sap.com/notes/2292690\">Minimum required: 3.10.0-1062.21.1</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">E4S available; support ended August 30, 2023</a>";
               }
               else if (vRHEL == "7.9") {
// HANA 2.0 x86_64 RHEL 7.9 part 1
                  document.getElementById("id_Repo_type_e4s").disabled = true;
                  document.getElementById("id_Repo_type_eus").disabled = true;
                  document.getElementById("id_Repo_type_normal").checked = true;
                  document.getElementById("id_Cloud_on").disabled = true;
                  document.getElementById("id_Cloud_off").checked = true;
                  vCloud = "no Cloud";
                  _rhui_ext = "";
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS05 only, starting with rev 54</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps05 + "</a>." + "<br>" +
"HANA 2.0 <b>SPS05</b>: " + gcc9_compat_sap_req + ".<br>";
                  document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-1160</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Life_Cycle_Dates\">E4S and EUS not available and not required; end of Maintenance Support June 30, 2024; end of Extended Life-cycle Support TBD</a>";
                  document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
               }
               if (vDisable == "yes") {
                  _disableRepoText = disable_all_repos_before_enabling;
               }
               else {
                  _disableRepoText = "";
               }
               if (vCloud == "no Cloud") {
                   _rhui=""
               }
               else {
                   _rhui="-rhui"
               }
               if (vHA == "HA") {
                  document.getElementById("idResources").innerHTML += resources_ha +
"<br>";
                  _ha = "rhel-ha-for-rhel-7-server" + vRepoType + _rhui + "-rpms" + _rhui_ext;
                  if (vRHEL == "7.9") {
                     _ha = "rhel-ha-for-rhel-7-server" + _rhui + "-rpms" + _rhui_ext;
                  }
                  _haRepo = "<br>" + _ha + "<br>";
                  _haText = " \\<br>" + "--enable=\"" + _ha + "\"";
               }
               else {
                  document.getElementById("idResources").innerHTML +=
"<br>" +
"<br>";
               }
               if (vCloud == "no Cloud") {
                  document.getElementById("idRepos").innerHTML =
                    "rhel-7-server" + vRepoType + "-rpms" + "<br>" +
                    "rhel-sap-hana-for-rhel-7-server" + vRepoType + "-rpms" +
                    _haRepo +
                    "<br><br>";
                  document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
                    "subscription-manager repos \\<br>" + _disableRepoText +
                    "--enable=\"" + "rhel-7-server" + vRepoType + "-rpms" + "\" \\<br>" +
                    "--enable=\"" + "rhel-sap-hana-for-rhel-7-server" + vRepoType + "-rpms" + "\"" +
                    _haText;
                  if (vRHEL == "7.9") {
                     document.getElementById("idRepos").innerHTML =
                       "rhel-7-server-rpms" + "<br>" +
                       "rhel-sap-hana-for-rhel-7-server-rpms" +
                       _haRepo +
                       "<br><br>";
                     document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
                       "subscription-manager repos \\<br>" + _disableRepoText +
                       "--enable=\"" + "rhel-7-server-rpms" + "\" \\<br>" +
                       "--enable=\"" + "rhel-sap-hana-for-rhel-7-server-rpms" + "\"" +
                       _haText;
                  }
               }
               else {
                  document.getElementById("idRepos").innerHTML =
                  "rhel-7-server" + vRepoType + _rhui + "-rpms" + "<br>" +
                  "rhel-7-server" + vRepoType + "-optional" + _rhui + "-rpms" + "<br>" +
//                 "rhel-7-server-e4s-supplementary" + _rhui + "-rpms" + "<br>" +
                  "rhel-sap-for-rhel-7-server" + _rhui + vRepoType + "-rpms" + "<br>" +
                  "rhel-sap-hana-for-rhel-7-server" + _rhui + vRepoType + "-rpms" +
                  _haRepo;
                  document.getElementById("titleCommands").innerHTML = "";
                  document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
                  document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
               }
            }
            else if (vArch == "ppc64le") {
// HANA 2.0 ppc64le RHEL 7
               document.getElementById("idResources").innerHTML =
"<a href=\"https://access.redhat.com/solutions/3075991\">Red Hat KB 3075991</a> - How to subscribe SAP HANA systems to the Update Services for SAP Solutions" + "<br>" +
"<a href=\"https://me.sap.com/notes/2055470\">SAP note 2055470</a> - HANA on POWER Planning and Installation Specifics - Central Note" + "<br>" +
"<a href=\"https://me.sap.com/notes/2002167\">SAP note 2002167</a> - Red Hat Enterprise Linux 7.x: Installation and Upgrade" + "<br>" +
"<a href=\"https://me.sap.com/notes/2292690\">SAP note 2292690</a> - SAP HANA DB: Recommended OS settings for RHEL 7" + "<br>";
               if (vRHEL == "7.2") {
// HANA 2.0 ppc64le RHEL 7.2
                  document.getElementById("id_ppc64le").disabled = true;
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 is not supported for RHEL " + vRHEL + " on " + vArch + "</a>" + "<br><br>";
                  document.getElementById("idResources").innerHTML = "<br><br><br><br><br>";
                  document.getElementById("idSubscription").innerHTML = "";
                  document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-327</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">E4S available; support ended November 30, 2019</a>";
                  document.getElementById("titleRepos").innerHTML = vSAP + " is not supported for RHEL " + vRHEL + " on " + vArch + ".";
                  document.getElementById("titleCommands").innerHTML = "";
                  document.getElementById("idRepos").innerHTML = "";
                  document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
                  document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
               }
               else {
                  if (vRHEL == "7.3") {
// HANA 2.0 ppc64le RHEL 7.3
                     document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS02 rev 21 and newer, up to HANA 2.0 SPS03</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps03 + "</a>." + "<br>" +
"<a href=\"https://me.sap.com/notes/2055470\">Only on POWER8</a>. " +
"HANA 2.0 <b>SPS02</b> and <b>SPS03</b>: " + gcc6_compat_sap_req + ".<br>";
                     document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-514</a>. " +
"<a href=\"https://me.sap.com/notes/2292690\">Minimum required: 3.10.0-514.36.5.el7</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">E4S available; support ended November 30, 2020</a>";
                  }
                  else if (vRHEL == "7.4") {
// HANA 2.0 ppc64le RHEL 7.4
                     document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS02 rev 23 and newer, up to HANA 2.0 SPS04</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps04 + "</a>." + "<br>" +
"<a href=\"https://me.sap.com/notes/2055470\">Only on POWER8</a>. " +
"HANA 2.0 <b>SPS02</b> and <b>SPS03</b>: " + gcc6_compat_sap_req + ". <b>SPS04</b>: " + gcc7_compat_sap_req + ".<br>";
                     document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-693</a>. " +
"<a href=\"https://me.sap.com/notes/2812427\">Minimum required: 3.10.0-693.58.1</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">E4S available; support ended August 31, 2021</a>";
                  }
                  else if (vRHEL == "7.6") {
// HANA 2.0 ppc64le RHEL 7.6
                     document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS03 rev 36 and newer, up to HANA 2.0 SPS05</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps05 + "</a>." + "<br>" +
"<a href=\"https://me.sap.com/notes/2055470\">Only on POWER8</a>. " +
"HANA 2.0 <b>SPS03</b>: " + gcc6_compat_sap_req + ". <b>SPS04</b>: " + gcc7_compat_sap_req + ". <b>SPS05</b>: " + gcc9_compat_sap_req + ".<br>";
                     document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-957</a>. " +
"<a href=\"https://me.sap.com/notes/2812427\">Minimum required: 3.10.0-957.35.1</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">E4S available; support ended October 31, 2022</a>";
                  }
                  else if (vRHEL == "7.7") {
// HANA 2.0 ppc64le RHEL 7.7
                     document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS04 rev 48 and newer, up to HANA 2.0 SPS05</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps05 + "</a>." + "<br>" +
"<a href=\"https://me.sap.com/notes/2055470\">Only on POWER8</a>. " +
"HANA 2.0 <b>SPS04</b>: " + gcc7_compat_sap_req + ". <b>SPS05</b>: " + gcc9_compat_sap_req + ".<br>";
                     document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-1062</a>. " +
"<a href=\"https://me.sap.com/notes/2292690\">Minimum required: 3.10.0-1062.26.1</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">E4S available; support ended August 30, 2023</a>";
                  }
                  else if (vRHEL == "7.9") {
// HANA 2.0 ppc64le RHEL 7.9 part 1
                     document.getElementById("id_Repo_type_e4s").disabled = true;
                     document.getElementById("id_Repo_type_eus").disabled = true;
                     document.getElementById("id_Repo_type_normal").checked = true;
                     document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS05 only, starting with rev 54</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps05 + "</a>." + "<br>" +
"<a href=\"https://me.sap.com/notes/2055470\">Only on POWER8</a>. " +
"HANA 2.0 <b>SPS05</b>: " + gcc9_compat_sap_req + ".<br>";
                     document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-1160</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Life_Cycle_Dates\">E4S and EUS not available and not required; end of Maintenance Support June 30, 2024; end of Extended Life-cycle Support TBD</a>";
                  }
                  if (vDisable == "yes") {
                     _disableRepoText = disable_all_repos_before_enabling;
                  }
                  else {
                     _disableRepoText = "";
                  }
                  if (vHA == "HA") {
                     document.getElementById("idResources").innerHTML += resources_ha;
                     _haRepo = "<br>" + "rhel-ha-for-rhel-7-server-for-power-le" + vRepoType + "-rpms" + "<br>";
                     _haText = " \\<br>" + "--enable=\"" + "rhel-ha-for-rhel-7-server-for-power-le" + vRepoType + "-rpms" + "\"";
                     if (vRHEL == "7.9") {
                        _haRepo = "<br>" + "rhel-ha-for-rhel-7-server-for-power-le-rpms" + "<br>";
                        _haText = " \\<br>" + "--enable=\"" + "rhel-ha-for-rhel-7-server-for-power-le-rpms" + "\"";
                     }
                  }
                  else {
                     document.getElementById("idResources").innerHTML +=
"<br>";
                  }
                  document.getElementById("idRepos").innerHTML =
                    "rhel-7-for-power-le" + vRepoType + "-rpms" + "<br>" +
                    "rhel-sap-hana-for-rhel-7-for-power-le" + vRepoType + "-rpms" +
                    _haRepo +
                    "<br><br>";
                  document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
                    "subscription-manager repos \\<br>" + _disableRepoText +
                    "--enable=\"" + "rhel-7-for-power-le" + vRepoType + "-rpms" + "\"  \\<br>" +
                    "--enable=\"" + "rhel-sap-hana-for-rhel-7-for-power-le" + vRepoType + "-rpms" + "\"" +
                    _haText;
                  if (vRHEL == "7.9") {
// HANA 2.0 ppc64le RHEL 7.9 part 2
                     document.getElementById("idRepos").innerHTML =
                       "rhel-7-for-power-le-rpms" + "<br>" +
                       "rhel-sap-hana-for-rhel-7-for-power-le-rpms" +
                       _haRepo +
                       "<br><br>";
                     document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
                       "subscription-manager repos \\<br>" + _disableRepoText +
                       "--enable=\"" + "rhel-7-for-power-le-rpms" + "\" \\<br>" +
                       "--enable=\"" + "rhel-sap-hana-for-rhel-7-for-power-le-rpms" + "\"" +
                       _haText;
                  }
               }
            }
         }
         else if (vRHEL == "7.5") {
// HANA 2.0 RHEL 7.5
            _exs="eus";
            document.getElementById("id_Repo_type_e4s").disabled = true;
//            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("idResources").innerHTML =
"<a href=\"https://access.redhat.com/solutions/3075991\">Red Hat KB 3075991</a> - How to subscribe SAP HANA systems to the Update Services for SAP Solutions" + "<br>" +
"<a href=\"https://me.sap.com/notes/2002167\">SAP note 2002167</a> - Red Hat Enterprise Linux 7.x: Installation and Upgrade" + "<br>" +
"<a href=\"https://me.sap.com/notes/2292690\">SAP note 2292690</a> - SAP HANA DB: Recommended OS settings for RHEL 7" + "<br>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-862</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not available; support for EUS ended April 30, 2020</a>";
            if (vArch == "x86_64") {
// HANA 2.0 x86_64 RHEL 7.5
               document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS03 only, starting with rev 32</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps03 + "</a>." + "<br>" +
"HANA 2.0 <b>SPS03</b>: " + gcc6_compat_sap_req + ".<br>";
               if (vDisable == "yes") {
                  _disableRepoText = disable_all_repos_before_enabling;
               }
               else {
                  _disableRepoText = "";
               }
               if (vCloud == "no Cloud") {
                  _rhui="";
                  _rhui_ext = "";
               }
               else {
                  _rhui="-rhui";
                  _rhui_ext = "";
//                  _rhui_ext = "__7_DOT_5__x86_64";
               }
               if (vHA == "HA") {
                  document.getElementById("idResources").innerHTML += resources_ha +
"<br>";
                  _ha = "rhel-ha-for-rhel-7-server-" + _exs + _rhui + "-rpms";
                  _haRepo = "<br>" + _ha + "<br>";
                  _haText = " \\<br>" + "--enable=\"" + _ha + "\"";
               }
               else {
                  document.getElementById("idResources").innerHTML +=
"<br>" +
"<br>";
               }
          if (vCloud == "no Cloud") {
                  document.getElementById("idRepos").innerHTML =
                    "rhel-7-server-eus-rpms" + "<br>" +
                    "rhel-sap-hana-for-rhel-7-server-eus-rpms" +
                    _haRepo +
                    "<br><br>";
                  document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
                    "subscription-manager repos \\<br>" + _disableRepoText +
                    "--enable=\"" + "rhel-7-server-eus-rpms" + "\" \\<br>" +
                    "--enable=\"" + "rhel-sap-hana-for-rhel-7-server-eus-rpms" + "\"" +
                    _haText;
                  }
          else {
             document.getElementById("titleCommands").innerHTML = "";
             document.getElementById("idRepos").innerHTML =
                "rhel-7-server" + _rhui + "-eus-rpms" + "<br>" +
                "rhel-7-server" + _rhui + "-eus-optional-rpms" + "<br>" +
                "rhel-7-server" + _rhui + "-eus-supplementary-rpms" + "<br>" +
                "rhel-sap-for-rhel-7-server-eus"  + _rhui + "-rpms" + "<br>" +
                "rhel-sap-hana-for-rhel-7-server-eus" + _rhui + "-rpms" +
                _haRepo;
                document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
                document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
               }
            }
            else if (vArch == "ppc64le") {
// HANA 2.0 ppc64le RHEL 7.5
               document.getElementById("idResources").innerHTML =
"<a href=\"https://access.redhat.com/solutions/3075991\">Red Hat KB 3075991</a> - How to subscribe SAP HANA systems to the Update Services for SAP Solutions" + "<br>" +
"<a href=\"https://me.sap.com/notes/2055470\">SAP note 2055470</a> - HANA on POWER Planning and Installation Specifics - Central Note" + "<br>" +
"<a href=\"https://me.sap.com/notes/2002167\">SAP note 2002167</a> - Red Hat Enterprise Linux 7.x: Installation and Upgrade" + "<br>" +
"<a href=\"https://me.sap.com/notes/2292690\">SAP note 2292690</a> - SAP HANA DB: Recommended OS settings for RHEL 7" + "<br>";
               document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS03 only, starting with rev 32</a>" + ".&nbsp;" +
"<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps03 + "</a>." + "<br>" +
"<a href=\"https://me.sap.com/notes/2055470\">Only on POWER8</a>. " +
"HANA 2.0 <b>SPS03</b>: " + gcc6_compat_sap_req + ".<br>";
               if (vDisable == "yes") {
                  _disableRepoText = disable_all_repos_before_enabling;
               }
               else {
                  _disableRepoText = "";
               }
               if (vHA == "HA") {
                  document.getElementById("idResources").innerHTML += resources_ha;
                  _haRepo = "<br>" + "rhel-ha-for-rhel-7-server-for-power-le" + vRepoType + "-rpms" + "<br>";
                  _haText = " \\<br>" + "--enable=\"" + "rhel-ha-for-rhel-7-server-for-power-le" + vRepoType + "-rpms" + "\"";
               }
               else {
                  document.getElementById("idResources").innerHTML += "<br>";
               }
               document.getElementById("idRepos").innerHTML =
                 "rhel-7-for-power-le-rpms" + "<br>" +
                 "rhel-sap-hana-for-rhel-7-for-power-le-rpms" +
                 _haRepo +
                 "<br><br>";
               document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
                 "subscription-manager repos \\<br>" + _disableRepoText +
                 "--enable=\"" + "rhel-7-for-power-le-rpms" + "\" \\<br>" +
                 "--enable=\"" + "rhel-sap-hana-for-rhel-7-for-power-le-rpms" + "\"" +
                 _haText;
            }
         }
         else if (vRHEL == "7.8") {
// HANA 2.0 RHEL 7.8
            vRepoType = "";
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("id_Cloud_on").disabled = true;
            document.getElementById("id_Cloud_off").checked = true;
            vCloud = "no Cloud";
            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 is not supported for RHEL " + vRHEL + "</a>" + "<br><br>";
            document.getElementById("idResources").innerHTML = "<br><br><br><br><br>";
            document.getElementById("idSubscription").innerHTML = "";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-1127</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Maintenance_Support_2_Phase\">E4S and EUS not available; support ended at RHEL 7.9 release date, 3QCY20</a>";
            document.getElementById("titleRepos").innerHTML = vSAP + " is not supported for RHEL " + vRHEL + ".";
            document.getElementById("titleCommands").innerHTML = "";
            document.getElementById("idRepos").innerHTML = "";
            document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
         }
// HANA 2.0 RHEL 8.x
         else if (vRHEL == "8.0" ||
                  vRHEL == "8.1" ||
                  vRHEL == "8.2" ||
                  vRHEL == "8.4" ||
                  vRHEL == "8.6" ||
                  vRHEL == "8.8" ||
                  vRHEL == "8.10") {
// HANA 2.0 RHEL 8.0, 8.1, 8.2, 8.4, 8.6, 8.8, 8.10
            if (vRHEL == "8.10") {
               vRepoType = "";
            }
            document.getElementById("id_Repo_type_e4s").disabled = false;
            document.getElementById("id_Repo_type_eus").disabled = false;
            document.getElementById("idResources").innerHTML = resources_hana_x_rhel8;
            document.getElementById("id_ppc64").disabled = true;
            document.getElementById("idSubscription").innerHTML = "<a href=\"https://access.redhat.com/solutions/3082481\">" + rhel_for_sap_solutions_subscription[vArch] + "</a>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>" +
              "GCC " + rhel_sap[vRHELmajor].gcc + "</b></a>. " +
              "<a href=\"https://access.redhat.com/articles/3078#RHEL" + vRHELmajor + "\">Kernel Version: " +
              rhel_sap[vRHELmajor][vRHELminor].initial_version + "</a>. " +
              "<a href=\"https://me.sap.com/notes/" + rhel_sap[vRHELmajor].sap_note_number_hana + "\">Minimum required: " +
              rhel_sap[vRHELmajor][vRHELminor].min_version_for_hana[vArch] + "</a>. " +
              "<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" +
              "E4S: " + rhel_sap[vRHELmajor][vRHELminor].e4s + "; " +
              "end of support: " + rhel_sap[vRHELmajor][vRHELminor].end_of_support + "</a>.<br>" +
              "Max. Python version: <span class=\"copyable\" title=\"Click to copy\" onclick=\"copyText(this)\">" +
              rhel_sap[vRHELmajor][vRHELminor].max_python_version + "</span>" +
              "<span class=\"copied-msg\">copied to clipboard</span>" +
              " . Max. Ansible version: <span class=\"copyable\" title=\"Click to copy\" onclick=\"copyText(this)\">" +
              rhel_sap[vRHELmajor][vRHELminor].max_ansible_version + "</span>" +
              "<span class=\"copied-msg\">copied to clipboard</span>";
            if (vDisable == "yes") {
               _disableRepoText = disable_all_repos_before_enabling;
            }
            else {
               _disableRepoText = "";
            }
            if (vCloud == "no Cloud") {
               _rhui=""
               _rhui_ext = "";
            }
            else {
               _rhui="-rhui"
               _rhui_ext = "";
//               _rhui_ext = "-" + vRHEL;
            }
            if (vHA == "HA") {
               _ha = "rhel-" + vRHELmajor + "-for-" + vArch + "-highavailability" + vRepoType + _rhui + "-rpms" + _rhui_ext;
               _haRepo = "<br>" + _ha + "<br>";
               _haText = " \\<br>" + "--enable=\"" + _ha + "\"";
            }
            document.getElementById("idRepos").innerHTML =
              "rhel-" + vRHELmajor + "-for-" + vArch + _baseos + vRepoType + "-rpms" + "<br>" +
              "rhel-" + vRHELmajor + "-for-" + vArch + _appstream + vRepoType + "-rpms" + "<br>" +
              "rhel-" + vRHELmajor + "-for-" + vArch + _sap_solutions + vRepoType + "-rpms" + "<br>" +
              "rhel-" + vRHELmajor + "-for-" + vArch + _sap_netweaver + vRepoType + "-rpms" +
              _haRepo;
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
              "subscription-manager repos \\<br>" + _disableRepoText +
              "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _baseos + vRepoType + "-rpms" + "\" \\<br>" +
              "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _appstream + vRepoType + "-rpms" + "\" \\<br>" +
              "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _sap_solutions + vRepoType + "-rpms" + "\" \\<br>" +
              "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _sap_netweaver + vRepoType + "-rpms" + "\"" +
              _haText;
// HANA 2.0 x86_64 RHEL 8
            if (vArch == "x86_64") {
               if (vDisable == "yes") {
                  _disableRepoText = disable_all_repos_before_enabling;
               }
               else {
                  _disableRepoText = "";
               }
// HANA 2.0 x86_64 RHEL 8.0
               if (vRHEL == "8.0") {
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS04 only, starting with rev 40</a>" + ".&nbsp;" +
                    "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps04 + "</a>." + "<br>" +
                    "HANA 2.0 <b>SPS04</b>: " + gcc7_compat_sap_not_req + ".<br>";
               }
// HANA 2.0 x86_64 RHEL 8.1
               else if (vRHEL == "8.1") {
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS04 rev 45 and newer, up to and including SPS06</a>" + ".&nbsp;" +
                    "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps06 + "</a>." + "<br>" +
                    "HANA 2.0 <b>SPS04</b>: " + gcc7_compat_sap_not_req + ". <b>SPS05</b>: " + gcc9_compat_sap_req + ". <b>SPS06</b>: " + gcc10_compat_sap_req + ".<br>";
               }
// HANA 2.0 x86_64 RHEL 8.2
               else if (vRHEL == "8.2") {
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS04 rev 48.02 and newer and SPS05 rev 52 and newer, up to and including SPS06</a>" + ".&nbsp;" +
                    "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps06 + "</a>." + "<br>" +
                    "HANA 2.0 <b>SPS04</b>: " + gcc7_compat_sap_not_req + ". <b>SPS05</b>: " + gcc9_compat_sap_req + ". <b>SPS06</b>: " + gcc10_compat_sap_req + ".<br>";
               }
// HANA 2.0 x86_64 RHEL 8.4
               else if (vRHEL == "8.4") {
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS05 rev 55 and newer</a>" + ".&nbsp;" +
                    "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps07 + "</a>." + "<br>" +
                    "HANA 2.0 <b>SPS05</b>: " + gcc9_compat_sap_req + ". <b>SPS06</b>: " + gcc10_compat_sap_req + ". <b>SPS07</b>: " + gcc11_compat_sap_req + ".<br>";
               }
// HANA 2.0 x86_64 RHEL 8.6
               else if (vRHEL == "8.6") {
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS05 rev 59.02 and newer and SPS06 rev 63 and newer</a>" + ".&nbsp;" +
                    "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps07 + "</a>." + "<br>" +
                    "HANA 2.0 <b>SPS05</b>: " + gcc9_compat_sap_req + ". <b>SPS06</b>: " + gcc10_compat_sap_req + ". <b>SPS07</b>: " + gcc11_compat_sap_req + ".<br>";
               }
// HANA 2.0 x86_64 RHEL 8.8
               else if (vRHEL == "8.8") {
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS05 rev 59.08 and newer and SPS06 rev 67.01 and newer</a>" + ".&nbsp;" +
                    "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps07 + "</a>." + "<br>" +
                    "HANA 2.0 <b>SPS05</b>: " + gcc9_compat_sap_req + ". <b>SPS06</b>: " + gcc10_compat_sap_req + ". <b>SPS07</b>: " + gcc11_compat_sap_req + ".<br>";
               }
// HANA 2.0 x86_64 RHEL 8.10
               else if (vRHEL == "8.10") {
                  document.getElementById("id_Repo_type_e4s").disabled = true;
                  document.getElementById("id_Repo_type_eus").disabled = true;
                  document.getElementById("id_Repo_type_normal").checked = true;
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS05: rev 59.12 and newer and SPS07: rev 77 and newer</a>" + ".&nbsp;" +
                       "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps07 + "</a>." + "<br>" +
                       "HANA 2.0 <b>SPS05</b>: " + gcc9_compat_sap_req + ". <b>SPS07</b>: " + gcc11_compat_sap_req + ". <br>";
               }
               if (vHA == "HA") {
                  document.getElementById("idResources").innerHTML += resources_ha +
"<br>";
               }
               else {
                  document.getElementById("idResources").innerHTML += "<br>" +
"<br>";
               }
               if (vCloud == "Cloud") {
                  document.getElementById("titleCommands").innerHTML = "";
                  document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
                  document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
               }
            }
// HANA 2.0 ppc64le
            else if (vArch == "ppc64le") {
               document.getElementById("idResources").innerHTML = resources_hana_p_rhel8;
// HANA 2.0 ppc64le RHEL 8.0
               if (vRHEL == "8.0") {
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS04 only, starting with rev 45</a>" + ".&nbsp;" +
                    "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps04 + "</a>." + "<br>" +
                    "<a href=\"https://me.sap.com/notes/2055470\">Only on POWER9</a>. " +
                    "HANA 2.0 <b>SPS04</b>: " + gcc7_compat_sap_not_req + ".<br>";
               }
// HANA 2.0 ppc64le RHEL 8.1
               else if (vRHEL == "8.1") {
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS04 rev 45 and newer, up to and including SPS06</a>" + ".&nbsp;" +
                    "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps06 + "</a>." + "<br>" +
                    "<a href=\"https://me.sap.com/notes/2055470\">Only on POWER9</a>. " +
                    "HANA 2.0 <b>SPS04</b>: " + gcc7_compat_sap_not_req + ". <b>SPS05</b>: " + gcc9_compat_sap_req + ". <b>SPS06</b>: " + gcc10_compat_sap_req + ".<br>";
               }
// HANA 2.0 ppc64le RHEL 8.2
               else if (vRHEL == "8.2") {
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS04 rev 48.02 and newer and SPS05 rev 52 and newer, up to and including SPS06</a>" + ".&nbsp;" +
                    "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps06 + "</a>." + "<br>" +
                    "<a href=\"https://me.sap.com/notes/2055470\">Only on POWER9</a>. " +
                    "HANA 2.0 <b>SPS04</b>: " + gcc7_compat_sap_not_req + ". <b>SPS05</b>: " + gcc9_compat_sap_req + ". <b>SPS06</b>: " + gcc10_compat_sap_req + ".<br>";
               }
// HANA 2.0 ppc64le RHEL 8.4
               else if (vRHEL == "8.4") {
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS05 rev 55 and newer</a>" + ".&nbsp;" +
                    "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps07 + "</a>." + "<br>" +
                    "<a href=\"https://me.sap.com/notes/2055470\">Only on POWER9 and Power10</a>. " +
                    "HANA 2.0 <b>SPS05</b>: " + gcc9_compat_sap_req + ". <b>SPS06</b>: " + gcc10_compat_sap_req + ". <b>SPS07</b>: " + gcc11_compat_sap_req + ".<br>";
               }
// HANA 2.0 ppc64le RHEL 8.6
               else if (vRHEL == "8.6") {
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS05 rev 59.02 and newer and SPS06 rev 63 and newer</a>" + ".&nbsp;" +
                    "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps07 + "</a>." + "<br>" +
                    "<a href=\"https://me.sap.com/notes/2055470\">Only on POWER9 and Power10</a>. " +
                    "HANA 2.0 <b>SPS05</b>: " + gcc9_compat_sap_req + ". <b>SPS06</b>: " + gcc10_compat_sap_req + ". <b>SPS07</b>: " + gcc11_compat_sap_req + ".<br>";
               }
// HANA 2.0 ppc64le RHEL 8.8
               else if (vRHEL == "8.8") {
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS05 rev 59.08 and newer and SPS06 rev 67.01 and newer</a>" + ".&nbsp;" +
                    "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps07 + "</a>." + "<br>" +
                    "HANA 2.0 <b>SPS05</b>: " + gcc9_compat_sap_req + ". <b>SPS06</b>: " + gcc10_compat_sap_req + ". <b>SPS07</b>: " + gcc11_compat_sap_req + ".<br>";
               }
// HANA 2.0 ppc64le RHEL 8.10
               else if (vRHEL == "8.10") {
                  document.getElementById("id_Repo_type_e4s").disabled = true;
                  document.getElementById("id_Repo_type_eus").disabled = true;
                  document.getElementById("id_Repo_type_normal").checked = true;
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS05: rev 59.12 and newer and SPS07: rev 77 and newer</a>" + ".&nbsp;" +
                       "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps07 + "</a>." + "<br>" +
                       "HANA 2.0 <b>SPS05</b>: " + gcc9_compat_sap_req + ". <b>SPS07</b>: " + gcc11_compat_sap_req + ". <br>";
               }
               if (vHA == "HA") {
                  document.getElementById("idResources").innerHTML += resources_ha;
               }
               else {
                  document.getElementById("idResources").innerHTML += "<br>";
               }
//               document.getElementById("idRepos").innerHTML =
//                 "rhel-" + vRHELmajor + "-for-" + vArch + _baseos + vRepoType + "-rpms" + "<br>" +
//                 "rhel-" + vRHELmajor + "-for-" + vArch + _appstream + vRepoType + "-rpms" + "<br>" +
//                 "rhel-" + vRHELmajor + "-for-" + vArch + _sap_solutions + vRepoType + "-rpms" + "<br>" +
//                 "rhel-" + vRHELmajor + "-for-" + vArch + _sap_netweaver + vRepoType + "-rpms" +
//                 _haRepo;
//               document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
//                 "subscription-manager repos \\<br>" + _disableRepoText +
//                 "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _baseos + vRepoType + "-rpms" + "\" \\<br>" +
//                 "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _appstream + vRepoType + "-rpms" + "\" \\<br>" +
//                 "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _sap_solutions + vRepoType + "-rpms" + "\" \\<br>" +
//                 "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _sap_netweaver + vRepoType + "-rpms" + "\"" +
//                 _haText;
            }
         }
         else if (vRHEL == "8.3" || vRHEL == "8.5" || vRHEL == "8.7" || vRHEL == "8.9") {
// HANA 2.0 RHEL 8.3, 8.5, 8.7, 8.9
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 is not supported for RHEL " + vRHEL + "</a>" + "<br><br>";
            document.getElementById("idResources").innerHTML = "<br><br><br><br><br>";
            document.getElementById("idSubscription").innerHTML = "";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>" +
              "GCC " + rhel_sap[vRHELmajor].gcc + "</b></a>. " +
              "<a href=\"https://access.redhat.com/articles/3078#RHEL" + vRHELmajor + "\">Kernel Version: " +
              rhel_sap[vRHELmajor][vRHELminor].initial_version + "</a>. " +
              "<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" +
              "E4S: " + rhel_sap[vRHELmajor][vRHELminor].e4s + "; " +
              "end of support: " + rhel_sap[vRHELmajor][vRHELminor].end_of_support + "</a>.<br>" +
              "Max. Python version: " + rhel_sap[vRHELmajor][vRHELminor].max_python_version +
              " . Max. Ansible version: " + rhel_sap[vRHELmajor][vRHELminor].max_ansible_version;
//            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>" +
//              "GCC " + rhel_sap[vRHELmajor].gcc + "</b></a>. " +
//              "<a href=\"https://access.redhat.com/articles/3078#RHEL" + vRHELmajor + "\">Kernel Version: " +
//              rhel_sap[vRHELmajor][vRHELminor].initial_version + "</a>. " +
//              "<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" +
//              "E4S: " + rhel_sap[vRHELmajor][vRHELminor].e4s + "; " +
//              "end of support: " + rhel_sap[vRHELmajor][vRHELminor].end_of_support + "</a>.";
            document.getElementById("titleRepos").innerHTML = vSAP + " is not supported for RHEL " + vRHEL + ".";
            document.getElementById("titleCommands").innerHTML = "";
            document.getElementById("idRepos").innerHTML = "";
            document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
         }
// HANA 2.0 RHEL 9.x
         else if (vRHEL == "9.0" ||
                  vRHEL == "9.2" ||
                  vRHEL == "9.4" ||
                  vRHEL == "9.6" ||
                  vRHEL == "9.8") {
            document.getElementById("id_Repo_type_e4s").disabled = false;
            document.getElementById("id_Repo_type_eus").disabled = false;
// HANA 2.0 RHEL 9.0
            if (vRHEL == "9.0") {
               if (vArch == "x86_64") {
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS05 from rev 59.04, SPS06 from rev 63, and SPS07 from rev 70</a>" + ".&nbsp;" +
                    "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps07 + "</a>." + "<br>" +
                    "HANA 2.0 <b>SPS05</b>: " + gcc9_compat_sap_not_req + ". <b>SPS06</b>: " + gcc10_compat_sap_not_req + ". <b>SPS07</b>: " + gcc11_compat_sap_not_req + ".<br>";
               }
               else if (vArch == "ppc64le") {
                  document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS05 from rev 59.08, SPS06 from rev 67.01, and SPS07 from rev 70</a>" + ".&nbsp;" +
                    "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps07 + "</a>." + "<br>" +
                    "HANA 2.0 <b>SPS05</b>: " + gcc9_compat_sap_not_req + ". <b>SPS06</b>: " + gcc10_compat_sap_not_req + ". <b>SPS07</b>: " + gcc11_compat_sap_not_req + ".<br>";
               }
            }
// HANA 2.0 RHEL 9.2
            else if (vRHEL == "9.2") {
               document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS05 from rev 59.09, SPS06 from rev 67.02, SPS07 from rev 72, and SPS08 from rev 80</a>" + ".&nbsp;" +
                 "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps08 + "</a>." + "<br>" +
                 "HANA 2.0 <b>SPS05</b>: " + gcc9_compat_sap_not_req + ". <b>SPS06</b>: " + gcc10_compat_sap_not_req + ". <b>SPS07</b>: " + gcc11_compat_sap_not_req + ". <b>SPS08</b>: " + gcc13_compat_sap_req + ".<br>";
            }
// HANA 2.0 RHEL 9.4
            else if (vRHEL == "9.4") {
               document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS05 from rev 59.12, SPS07 from rev 77, and SPS08 from rev 80</a>" + ".&nbsp;" +
                 "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps08 + "</a>." + "<br>" +
                 "HANA 2.0 <b>SPS05</b>: " + gcc9_compat_sap_not_req + ". <b>SPS07</b>: " + gcc11_compat_sap_not_req + ". <b>SPS08</b>: " + gcc13_compat_sap_req + ".<br>";
            }
// HANA 2.0 RHEL 9.6
            else if (vRHEL == "9.6") {
               document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS05 from rev 59.17, SPS07 from rev 77.04, and SPS08 from rev 85</a>" + ".&nbsp;" +
                 "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps08 + "</a>." + "<br>" +
                 "HANA 2.0 <b>SPS05</b>: " + gcc9_compat_sap_not_req + ". <b>SPS07</b>: " + gcc11_compat_sap_not_req + ". <b>SPS08</b>: " + gcc13_compat_sap_req + ".<br>";
            }
// HANA 2.0 RHEL 9.8
            else if (vRHEL == "9.8") {
               document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 SPS07 from rev 79.11, and SPS08 from rev 89.05</a>" + ".&nbsp;" +
                 "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps08 + "</a>." + "<br>" +
                 "HANA 2.0 <b>SPS07</b>: " + gcc11_compat_sap_not_req + ". <b>SPS08</b>: " + gcc13_compat_sap_req + ".<br>";
            }
// HANA 2.0 RHEL 9.0 + 9.2 + 9.4 + 9.6 + 9.8
            document.getElementById("idSubscription").innerHTML = "<a href=\"https://access.redhat.com/solutions/3082481\">" + rhel_for_sap_solutions_subscription[vArch] + "</a>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>" +
              "GCC " + rhel_sap[vRHELmajor].gcc + "</b></a>. " +
              "<a href=\"https://access.redhat.com/articles/3078#RHEL" + vRHELmajor + "\">Kernel Version: " +
              rhel_sap[vRHELmajor][vRHELminor].initial_version + "</a>. " +
              "<a href=\"https://me.sap.com/notes/" + rhel_sap[vRHELmajor].sap_note_number_hana + "\">Minimum required: " +
              rhel_sap[vRHELmajor][vRHELminor].min_version_for_hana[vArch] + "</a>. " +
              "<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" +
              "E4S: " + rhel_sap[vRHELmajor][vRHELminor].e4s + "; " +
              "end of support: " + rhel_sap[vRHELmajor][vRHELminor].end_of_support + "</a>.<br>" +
              "Max. Python version: <span class=\"copyable\" title=\"Click to copy\" onclick=\"copyText(this)\">" +
              rhel_sap[vRHELmajor][vRHELminor].max_python_version + "</span>" +
              "<span class=\"copied-msg\">copied to clipboard</span>" +
              " . Max. Ansible version: <span class=\"copyable\" title=\"Click to copy\" onclick=\"copyText(this)\">" +
              rhel_sap[vRHELmajor][vRHELminor].max_ansible_version + "</span>" +
              "<span class=\"copied-msg\">copied to clipboard</span>";
            if (vCloud == "no Cloud") {
               _rhui=""
               _rhui_ext = "";
            }
            else {
               _rhui="-rhui"
               _rhui_ext = "";
//               _rhui_ext = "-" + vRHEL;
            }
            if (vHA == "HA") {
               _ha = "rhel-" + vRHELmajor + "-for-" + vArch + "-highavailability" + vRepoType + _rhui + "-rpms" + _rhui_ext;
               _haRepo = "<br>" + _ha + "<br>";
               _haText = " \\<br>" + "--enable=\"" + _ha + "\"";
            }
            if (vDisable == "yes") {
               _disableRepoText = disable_all_repos_before_enabling;
            }
            else {
               _disableRepoText = "";
            }
            if (vArch == "x86_64") {
               document.getElementById("idResources").innerHTML = resources_hana_x_rhel9;
               if (vHA == "HA") {
                  document.getElementById("idResources").innerHTML += resources_ha +
                    "<br>";
               }
               else {
                  document.getElementById("idResources").innerHTML += "<br>" +
                 "<br>";
               }
            }
            else if (vArch == "ppc64le") {
               document.getElementById("idResources").innerHTML = resources_hana_p_rhel9;
               if (vHA == "HA") {
                  document.getElementById("idResources").innerHTML += resources_ha;
               }
               else {
                  document.getElementById("idResources").innerHTML += "<br>";
               }
            }
            document.getElementById("idRepos").innerHTML =
              "rhel-" + vRHELmajor + "-for-" + vArch + _baseos + vRepoType + _rhui + "-rpms" + "<br>" +
              "rhel-" + vRHELmajor + "-for-" + vArch + _appstream + vRepoType + _rhui + "-rpms" + "<br>" +
              "rhel-" + vRHELmajor + "-for-" + vArch + _sap_solutions + vRepoType + _rhui + "-rpms" + "<br>" +
              "rhel-" + vRHELmajor + "-for-" + vArch + _sap_netweaver + vRepoType + _rhui + "-rpms" +
              _haRepo;
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
              "subscription-manager repos \\<br>" + _disableRepoText +
              "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _baseos + vRepoType + _rhui + "-rpms" + "\" \\<br>" +
              "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _appstream + vRepoType + _rhui + "-rpms" + "\" \\<br>" +
              "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _sap_solutions + vRepoType + _rhui + "-rpms" + "\" \\<br>" +
              "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _sap_netweaver + vRepoType + _rhui + "-rpms" + "\"" +
              _haText;
         }
// HANA 2.0 RHEL 9.8 not yet supported
//         else if (vRHEL == "9.8") {
//            document.getElementById("id_Repo_type_e4s").disabled = false;
//            document.getElementById("id_Repo_type_eus").disabled = false;
//            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 is not yet supported for RHEL " + vRHEL + "</a>" + "<br><br>";
//            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 11</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL9\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. " +
//"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" + e4s_98 + "; support " + end_of_support_98 + "</a>";
//            document.getElementById("idResources").innerHTML = "<br><br><br><br><br>";
//            document.getElementById("idSubscription").innerHTML = "";
//            document.getElementById("titleRepos").innerHTML = vSAP + " is not yet supported for RHEL " + vRHEL + ".";
//            document.getElementById("idRepos").innerHTML = "";
//            document.getElementById("titleCommands").innerHTML = "";
//            document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
//            document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
//         }
// HANA 2.0 RHEL 9.1, 9.3, 9.5, 9.7, 9.9
         else if (vRHEL == "9.1" ||
                  vRHEL == "9.3" ||
                  vRHEL == "9.5" ||
                  vRHEL == "9.7" ||
                  vRHEL == "9.9") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 is not supported for RHEL " + vRHEL + "</a>" + "<br><br>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>" +
              "GCC " + rhel_sap[vRHELmajor].gcc + "</b></a>. " +
              "<a href=\"https://access.redhat.com/articles/3078#RHEL" + vRHELmajor + "\">Kernel Version: " +
              rhel_sap[vRHELmajor][vRHELminor].initial_version + "</a>. " +
              "<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" +
              "E4S: " + rhel_sap[vRHELmajor][vRHELminor].e4s + "; " +
              "end of support: " + rhel_sap[vRHELmajor][vRHELminor].end_of_support + "</a>.<br>" +
              "Max. Python version: <span class=\"copyable\" title=\"Click to copy\" onclick=\"copyText(this)\">" +
              rhel_sap[vRHELmajor][vRHELminor].max_python_version + "</span>" +
              "<span class=\"copied-msg\">copied to clipboard</span>" +
              " . Max. Ansible version: <span class=\"copyable\" title=\"Click to copy\" onclick=\"copyText(this)\">" +
              rhel_sap[vRHELmajor][vRHELminor].max_ansible_version + "</span>" +
              "<span class=\"copied-msg\">copied to clipboard</span>";
            document.getElementById("idResources").innerHTML = "<br><br><br><br><br>";
            document.getElementById("idSubscription").innerHTML = "";
            document.getElementById("titleRepos").innerHTML = vSAP + " is not supported for RHEL " + vRHEL + ".";
            document.getElementById("idRepos").innerHTML = "";
            document.getElementById("titleCommands").innerHTML = "";
            document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
         }
// HANA 2.0 RHEL 10.0
         else if (vRHEL == "10.0" ||
                  vRHEL == "10.2") {
            document.getElementById("id_Repo_type_e4s").disabled = false;
            document.getElementById("id_Repo_type_eus").disabled = false;
            if (vRHEL == "10.0") {
               document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">SPS07 from rev 79.08, and SPS08 from rev 89</a>" + ".&nbsp;" +
                 "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps08 + "</a>." + "<br>" +
                 "HANA 2.0 <b>SPS07</b>: " + gcc11_compat_sap_not_req + ". <b>SPS08</b>: " + gcc13_compat_sap_not_req + ".<br>";
            }
// HANA 2.0 RHEL 10.2
            else if (vRHEL == "10.2") {
               document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">SPS07 from rev 79.11, and SPS08 from rev 89.05</a>" + ".&nbsp;" +
                 "<a href=\"https://me.sap.com/notes/2378962\">Latest rev: " + last_hana2_sps08 + "</a>." + "<br>" +
                 "HANA 2.0 <b>SPS07</b>: " + gcc11_compat_sap_not_req + ". <b>SPS08</b>: " + gcc13_compat_sap_not_req + ".<br>";
            }
// HANA 2.0 RHEL 10.0 + 10.2
            document.getElementById("idSubscription").innerHTML = "<a href=\"https://access.redhat.com/solutions/3082481\">" + rhel_for_sap_solutions_subscription[vArch] + "</a>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>" +
              "GCC " + rhel_sap[vRHELmajor].gcc + "</b></a>. " +
              "<a href=\"https://access.redhat.com/articles/3078#RHEL" + vRHELmajor + "\">Kernel Version: " +
              rhel_sap[vRHELmajor][vRHELminor].initial_version + "</a>. " +
              "<a href=\"https://me.sap.com/notes/" + rhel_sap[vRHELmajor].sap_note_number_hana + "\">Minimum required: " +
              rhel_sap[vRHELmajor][vRHELminor].min_version_for_hana[vArch] + "</a>. " +
              "<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" +
              "E4S: " + rhel_sap[vRHELmajor][vRHELminor].e4s + "; " +
              "end of support: " + rhel_sap[vRHELmajor][vRHELminor].end_of_support + "</a>.<br>" +
              "Max. Python version: <span class=\"copyable\" title=\"Click to copy\" onclick=\"copyText(this)\">" +
              rhel_sap[vRHELmajor][vRHELminor].max_python_version + "</span>" +
              "<span class=\"copied-msg\">copied to clipboard</span>" +
              " . Max. Ansible version: <span class=\"copyable\" title=\"Click to copy\" onclick=\"copyText(this)\">" +
              rhel_sap[vRHELmajor][vRHELminor].max_ansible_version + "</span>" +
              "<span class=\"copied-msg\">copied to clipboard</span>";
            if (vCloud == "no Cloud") {
               _rhui=""
               _rhui_ext = "";
            }
            else {
               _rhui="-rhui"
               _rhui_ext = "";
//               _rhui_ext = "-" + vRHEL;
            }
            if (vHA == "HA") {
               _ha = "rhel-" + vRHELmajor + "-for-" + vArch + "-highavailability" + vRepoType + _rhui + "-rpms" + _rhui_ext;
               _haRepo = "<br>" + _ha + "<br>";
               _haText = " \\<br>" + "--enable=\"" + _ha + "\"";
            }
            if (vDisable == "yes") {
               _disableRepoText = disable_all_repos_before_enabling;
            }
            else {
               _disableRepoText = "";
            }
            if (vArch == "x86_64") {
               document.getElementById("idResources").innerHTML = resources_hana_x_rhel10;
               if (vHA == "HA") {
                  document.getElementById("idResources").innerHTML += resources_ha +
"<br>";
               }
               else {
                  document.getElementById("idResources").innerHTML += "<br>" +
"<br>";
               }
            }
            else if (vArch == "ppc64le") {
               document.getElementById("idResources").innerHTML = resources_hana_p_rhel10;
               if (vHA == "HA") {
                  document.getElementById("idResources").innerHTML += resources_ha;
               }
               else {
                  document.getElementById("idResources").innerHTML += "<br>";
               }
            }
            document.getElementById("idRepos").innerHTML =
              "rhel-" + vRHELmajor + "-for-" + vArch + _baseos + vRepoType + _rhui + "-rpms" + "<br>" +
              "rhel-" + vRHELmajor + "-for-" + vArch + _appstream + vRepoType + _rhui + "-rpms" + "<br>" +
              "rhel-" + vRHELmajor + "-for-" + vArch + _sap_solutions + vRepoType + _rhui + "-rpms" + "<br>" +
              "rhel-" + vRHELmajor + "-for-" + vArch + _sap_netweaver + vRepoType + _rhui + "-rpms" +
              _haRepo;
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
              "subscription-manager repos \\<br>" + _disableRepoText +
              "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _baseos + vRepoType + _rhui + "-rpms" + "\" \\<br>" +
              "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _appstream + vRepoType + _rhui + "-rpms" + "\" \\<br>" +
              "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _sap_solutions + vRepoType + _rhui + "-rpms" + "\" \\<br>" +
              "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _sap_netweaver + vRepoType + _rhui + "-rpms" + "\"" +
              _haText;
         }
// HANA 2.0 RHEL 10.1, 10.3
         else if (vRHEL == "10.1" ||
                  vRHEL == "10.3") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2235581\">HANA 2.0 is not supported for RHEL " + vRHEL + "</a>" + "<br><br>";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>" +
              "GCC " + rhel_sap[vRHELmajor].gcc + "</b></a>. " +
              "<a href=\"https://access.redhat.com/articles/3078#RHEL" + vRHELmajor + "\">Kernel Version: " +
              rhel_sap[vRHELmajor][vRHELminor].initial_version + "</a>. " +
              "<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" +
              "E4S: " + rhel_sap[vRHELmajor][vRHELminor].e4s + "; " +
              "end of support: " + rhel_sap[vRHELmajor][vRHELminor].end_of_support + "</a>.<br>" +
              "Max. Python version: <span class=\"copyable\" title=\"Click to copy\" onclick=\"copyText(this)\">" +
              rhel_sap[vRHELmajor][vRHELminor].max_python_version + "</span>" +
              "<span class=\"copied-msg\">copied to clipboard</span>" +
              " . Max. Ansible version: <span class=\"copyable\" title=\"Click to copy\" onclick=\"copyText(this)\">" +
              rhel_sap[vRHELmajor][vRHELminor].max_ansible_version + "</span>" +
              "<span class=\"copied-msg\">copied to clipboard</span>";
            document.getElementById("idResources").innerHTML = "<br><br><br><br><br>";
            document.getElementById("idSubscription").innerHTML = "";
            document.getElementById("titleRepos").innerHTML = vSAP + " is not supported for RHEL " + vRHEL + ".";
            document.getElementById("idRepos").innerHTML = "";
            document.getElementById("titleCommands").innerHTML = "";
            document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
         }
      }
   }
   else if (vSAP == "SAP NetWeaver") {
// NetWeaver
      document.getElementById("idSubscription").innerHTML = "<a href=\"https://access.redhat.com/solutions/34169\">Red Hat Enterprise Linux for SAP Applications</a> or <a href=\"https://access.redhat.com/solutions/3082481\">Red Hat Enterprise Linux for SAP Solutions</a>";
      document.getElementById("idRHEL").innerHTML = "E4S not needed for SAP NetWeaver";
      if (vRepoType != "-e4s" && vRepoType != "-eus") {
         document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "(check with \"subscription-manager release\" to confirm that the release lock is unset)";
      }
      else {
         document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "subscription-manager release --set=" + vRHEL + " # - no need to use the e4s or eus repos for " + vSAP + ", or there aren't any -";
      }
      document.getElementById("id_ppc64le").disabled = false;
      if (vRHELmajor == "6") {
         document.getElementById("id_Cloud_on").disabled = true;
         document.getElementById("id_Cloud_off").checked = true;
         document.getElementById("idResources").innerHTML =
"<a href=\"https://access.redhat.com/solutions/1544043\">Red Hat KB 1544043</a> - How to subscribe RHEL 6/7 system to RHEL for SAP Channel?" + "<br>" +
"<a href=\"https://me.sap.com/notes/1496410\">SAP note 1496410</a> - Red Hat Enterprise Linux 6.x: Installation and Upgrade" + "<br>";
         if (vRHEL == "6.5") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.4</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL6\">Kernel Version: 2.6.32-431</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Life_Cycle_Dates\">E4S not required; end of Maintenance Support 2 November 30, 2020; end of Extended Life-cycle Support June 30, 2024</a>";
         }
         else if (vRHEL == "6.6") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.4</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL6\">Kernel Version: 2.6.32-504</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Life_Cycle_Dates\">E4S not required; end of Maintenance Support 2 November 30, 2020; end of Extended Life-cycle Support June 30, 2024</a>";
         }
         else if (vRHEL == "6.7") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.4</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL6\">Kernel Version: 2.6.32-573</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Life_Cycle_Dates\">E4S not required; end of Maintenance Support 2 November 30, 2020; end of Extended Life-cycle Support June 30, 2024</a>";
         }
         else if (vRHEL == "6.10") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.4</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL6\">Kernel Version: 2.6.32-754</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Life_Cycle_Dates\">E4S and EUS not available and not required; end of Maintenance Support 2 November 30, 2020; end of Extended Life-cycle Support June 30, 2024</a>";
         }
         document.getElementById("id_ppc64le").disabled = true;
         if (vArch == "x86_64") {
            if (vHA == "HA") {
               document.getElementById("idResources").innerHTML += resources_ha +
"<br>" +
"<br>";
               _haRepo = "<br>" + "rhel-ha-for-rhel-6-server-rpms" + "<br>";
               _haText = " \\<br>" + "--enable=\"" + "rhel-ha-for-rhel-6-server-rpms" + "\"";
            }
       else {
          document.getElementById("idResources").innerHTML += "<br>" +
"<br>" +
"<br>";
       }
            if (vDisable == "yes") {
               _disableRepoText = disable_all_repos_before_enabling;
            }
            else {
               _disableRepoText = "";
            }
            document.getElementById("idRepos").innerHTML =
              "rhel-6-server-rpms" + "<br>" +
              "rhel-sap-for-rhel-6-server-rpms" +
              _haRepo +
              "<br><br>";
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
              "subscription-manager repos \\<br>" + _disableRepoText +
              "--enable=\"" + "rhel-6-server-rpms" + "\" \\<br>" +
              "--enable=\"" + "rhel-sap-for-rhel-6-server-rpms" + "\"" +
              _haText;
         }
         else if (vArch == "ppc64le") {
            document.getElementById("titleRepos").innerHTML = "RHEL " + vRHELmajor + " is not supported on " + vArch + ".";
            document.getElementById("titleCommands").innerHTML = "";
            document.getElementById("idRepos").innerHTML = "";
            document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
         }
         if (vArch == "ppc64") {
            if (vDisable == "yes") {
               _disableRepoText = disable_all_repos_before_enabling;
            }
            else {
               _disableRepoText = "";
            }
            if (vHA == "HA") {
               document.getElementById("idResources").innerHTML += resources_ha +
"<br>" +
"<br>";
               _haRepo = "<br>" + "<br>";
               _haText = "";
            }
            else {
               document.getElementById("idResources").innerHTML += "<br>" +
"<br>" +
"<br>";
            }
            document.getElementById("idRepos").innerHTML =
              "rhel-6-for-power-rpms" + "<br>" +
              "rhel-sap-for-rhel-6-for-power-rpms" +
              _haRepo +
              "<br><br>";
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
              "subscription-manager repos \\<br>" + _disableRepoText +
              "--enable=\"" + "rhel-6-for-power-rpms" + "\" \\<br>" +
              "--enable=\"" + "rhel-sap-for-rhel-6-for-power-rpms" + "\"" +
              _haText;
         }
         if (vArch == "s390x") {
            if (vDisable == "yes") {
               _disableRepoText = disable_all_repos_before_enabling;
            }
            else {
               _disableRepoText = "";
            }
            if (vHA == "HA") {
               document.getElementById("idResources").innerHTML += resources_ha +
"<br>" +
"<br>";
               _haRepo = "<br>" + "<br>";
               _haText = "";
            }
            else {
               document.getElementById("idResources").innerHTML += "<br>" +
"<br>" +
"<br>";
            }
            document.getElementById("idRepos").innerHTML =
              "rhel-6-for-system-z-rpms" + "<br>" +
              "rhel-sap-for-rhel-6-for-system-z-rpms" +
              _haRepo +
              "<br><br>";
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
              "subscription-manager repos \\<br>" + _disableRepoText +
              "--enable=\"" + "rhel-6-for-system-z-rpms" + "\" \\<br>" +
              "--enable=\"" + "rhel-sap-for-rhel-6-for-system-z-rpms" + "\"" +
              _haText;
         }
      }
      else if (vRHELmajor == "7") {
         document.getElementById("id_Repo_type_e4s").disabled = false;
         document.getElementById("id_Repo_type_eus").disabled = false;
         document.getElementById("idResources").innerHTML =
"<a href=\"https://access.redhat.com/solutions/1544043\">Red Hat KB 1544043</a> - How to subscribe RHEL 6/7 system to RHEL for SAP Channel?" + "<br>" +
"<a href=\"https://me.sap.com/notes/2002167\">SAP note 2002167</a> - Red Hat Enterprise Linux 7.x: Installation and Upgrade" + "<br>";
         if (vRHEL == "7.2") {
            document.getElementById("id_Cloud_on").disabled = true;
            document.getElementById("id_Cloud_off").checked = true;
            vCloud = "no Cloud";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-327</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not required; support for EUS ended November 30, 2017; support for E4S ended November 30, 2019</a>";
            document.getElementById("id_ppc64le").disabled = true;
         }
         else if (vRHEL == "7.3") {
            document.getElementById("id_Cloud_on").disabled = true;
            document.getElementById("id_Cloud_off").checked = true;
            vCloud = "no Cloud";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-514</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not required; support for EUS ended November 30, 2018; support for E4S ended November 30, 2020</a>";
         }
         else if (vRHEL == "7.4") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-693</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not required; support for EUS ended August 31, 2019; support for E4S ended August 31, 2021</a>";
         }
         else if (vRHEL == "7.5") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
//            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-862</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not available; support for EUS ended April 30, 2020</a>";
         }
         else if (vRHEL == "7.6") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-957</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not required; support for EUS ended May 31, 2021; support for E4S ended October 31, 2022</a>";
         }
         else if (vRHEL == "7.7") {
            document.getElementById("id_Cloud_on").disabled = true;
            document.getElementById("id_Cloud_off").checked = true;
            vCloud = "no Cloud";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-1062</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not required; support for EUS ended August 30, 2021; support for E4S ended August 30, 2023</a>";
         }
         else if (vRHEL == "7.8") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("id_Cloud_on").disabled = true;
            document.getElementById("id_Cloud_off").checked = true;
            vCloud = "no Cloud";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-1127</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Maintenance_Support_2_Phase\">E4S and EUS not available; support ended at RHEL 7.9 release date, 3QCY20</a>";
         }
         else if (vRHEL == "7.9") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("id_Cloud_on").disabled = true;
            document.getElementById("id_Cloud_off").checked = true;
            vCloud = "no Cloud";
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 4.8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: 3.10.0-1160</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Life_Cycle_Dates\">E4S and EUS not available and not required; end of Maintenance Support June 30, 2024; end of Extended Life-cycle Support TBD</a>";
         }
         if (vCloud == "no Cloud") {
            _rhui="";
            _rhui2="";
         }
         else {
            _rhui="-rhui";
            _rhui2="rhui-eus-";
         }
         if (vArch == "x86_64") {
            if (vDisable == "yes") {
               _disableRepoText = disable_all_repos_before_enabling;
            }
            else {
               _disableRepoText = "";
            }
            if (vHA == "HA") {
               document.getElementById("idResources").innerHTML += resources_ha +
"<br>" +
"<br>";
               _ha = "rhel-ha-for-rhel-7-" + vArch7 + "-" + _rhui2 + "rpms";
               _haRepo = "<br>" + _ha + "<br>";
               _haText = " \\<br>" + "--enable=\"" + _ha + "\"";
            }
            else {
               document.getElementById("idResources").innerHTML += "<br>" +
"<br>" +
"<br>";
            }
            if (vCloud == "no Cloud") {
               document.getElementById("idRepos").innerHTML =
                 "rhel-7-server-rpms" + "<br>" +
                 "rhel-sap-for-rhel-7-server-rpms" +
                 _haRepo +
                 "<br><br>";
               document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
                 "subscription-manager repos \\<br>" + _disableRepoText +
                 "--enable=\"" + "rhel-7-server-rpms" + "\" \\<br>" +
                 "--enable=\"" + "rhel-sap-for-rhel-7-server-rpms" + "\"" +
                 _haText;
            }
            else {
               document.getElementById("idRepos").innerHTML =
               "rhel-7-server" + _rhui + vRepoType + "-rpms" + "<br>" +
               "rhel-7-server" + _rhui + vRepoType + "-optional-rpms" + "<br>" +
               "rhel-7-server" + _rhui + vRepoType + "-supplementary-rpms" + "<br>" +
               "rhel-sap-for-rhel-7-server" + vRepoType + _rhui + "-rpms" + "<br>" +
               "rhel-sap-hana-for-rhel-7-server" + vRepoType + _rhui + "-rpms" +
               _haRepo;
                document.getElementById("titleCommands").innerHTML = "";
                document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
                document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
            }
         }
         else if (vArch == "ppc64le") {
            document.getElementById("id_Cloud_on").disabled = true;
            document.getElementById("id_Cloud_off").checked = true;
            _rhui=""
            if (vRHEL == "7.2") {
               document.getElementById("id_ppc64le").disabled = true;
               document.getElementById("idRemarks").innerHTML = "<a href=\"https://me.sap.com/notes/2002167\">NetWeaver is not supported for RHEL " + vRHEL + " on " + vArch + "</a>" + "<br><br>";
               document.getElementById("idResources").innerHTML = "<br><br><br><br><br>";
               document.getElementById("idSubscription").innerHTML = "";
               document.getElementById("idRHEL").innerHTML = "";
               document.getElementById("titleRepos").innerHTML = vSAP + " is not supported for RHEL " + vRHEL + " on " + vArch + ".";
               document.getElementById("titleCommands").innerHTML = "";
               document.getElementById("idRepos").innerHTML = "";
               document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
               document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
            }
            else {
               if (vDisable == "yes") {
                  _disableRepoText = disable_all_repos_before_enabling;
               }
               else {
                  _disableRepoText = "";
               }
               if (vHA == "HA") {
                  document.getElementById("idResources").innerHTML += resources_ha +
"<br>" +
"<br>";
                  _ha = "rhel-ha-for-rhel-7-server-" + vArch7 + "-" + _rhui + "rpms";
                  _haRepo = "<br>" + _ha + "<br>";
                  _haText = " \\<br>" + "--enable=\"" + _ha + "\"";
               }
          else {
             document.getElementById("idResources").innerHTML += "<br>" +
"<br>" +
"<br>";
          }
               document.getElementById("idRepos").innerHTML =
                 "rhel-7-for-power-le-rpms" + "<br>" +
                 "rhel-sap-for-rhel-7-for-power-le-rpms" +
                 _haRepo +
                 "<br><br>";
               document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
                 "subscription-manager repos \\<br>" + _disableRepoText +
                 "--enable=\"" + "rhel-7-" + vArch7 + "-rpms" + "\"  \\<br>" +
                 "--enable=\"" + "rhel-sap-for-rhel-7-" + vArch7 + "-rpms" + "\"" +
                 _haText;
            }
         }
         else if (vArch == "ppc64") {
            document.getElementById("id_Cloud_on").disabled = true;
            document.getElementById("id_Cloud_off").checked = true;
            _rhui=""
            if (vDisable == "yes") {
               _disableRepoText = disable_all_repos_before_enabling;
            }
            else {
               _disableRepoText = "";
            }
            if (vHA == "HA") {
               document.getElementById("idResources").innerHTML += resources_ha +
"<br>" +
"<br>";
               _ha = ""
               _haRepo = "<br>" + _ha + "<br>";
               _haText = " \\<br>" + "--enable=\"" + _ha + "\"";
            }
            else {
               document.getElementById("idResources").innerHTML += "<br>" +
"<br>" +
"<br>";
            }
            document.getElementById("idRepos").innerHTML =
              "rhel-7-" + vArch7 + "-rpms" + "<br>" +
              "rhel-sap-for-rhel-7-" + vArch7 + "-rpms" +
              _haRepo +
              "<br><br>";
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
              "subscription-manager repos \\<br>" + _disableRepoText +
              "--enable=\"" + "rhel-7-" + vArch7 + "-rpms" + "\"  \\<br>" +
              "--enable=\"" + "rhel-sap-for-rhel-7-" + vArch7 + "-rpms" + "\"" +
              _haText;
         }
         else if (vArch == "s390x") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("id_Cloud_on").disabled = true;
            document.getElementById("id_Cloud_off").checked = true;
            _rhui=""
            if (vDisable == "yes") {
               _disableRepoText = disable_all_repos_before_enabling;
            }
            else {
               _disableRepoText = "";
            }
            if (vHA == "HA") {
               document.getElementById("idResources").innerHTML += resources_ha +
"<br>" +
"<br>";
               _ha = "rhel-ha-for-rhel-7-" + vArch7 + "-" + _rhui + "rpms";
               _haRepo = "<br>" + _ha + "<br>";
               _haText = " \\<br>" + "--enable=\"" + _ha + "\"";
            }
            else {
               document.getElementById("idResources").innerHTML += "<br>" +
"<br>" +
"<br>";
            }
            document.getElementById("idRepos").innerHTML =
              "rhel-7-" + vArch7 + "-rpms" + "<br>" +
              "rhel-sap-for-rhel-7-" + vArch7 + "-rpms" +
              _haRepo +
              "<br><br>";
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
              "subscription-manager repos \\<br>" + _disableRepoText +
              "--enable=\"" + "rhel-7-" + vArch7 + "-rpms" + "\"  \\<br>" +
              "--enable=\"" + "rhel-sap-for-rhel-7-" + vArch7 + "-rpms" + "\"" +
              _haText;
         }
      }
      else if (vRHELmajor == "8") {
         document.getElementById("id_Repo_type_e4s").disabled = false;
         document.getElementById("id_Repo_type_eus").disabled = false;
         document.getElementById("id_ppc64").disabled = true;
         document.getElementById("idResources").innerHTML = resources_nw_rhel8;
         if (vRHEL == "8.0") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL8\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not required; support for E4S " + end_of_support_80 + "</a>";
         }
         else if (vRHEL == "8.1") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL7\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not required; support for E4S " + end_of_support_81 + "</a>";
         }
         else if (vRHEL == "8.2") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL8\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">E4S not required; support for E4S " + end_of_support_82 + "</a>";
         }
         else if (vRHEL == "8.3") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL8\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not available and not required; support " + end_of_support_83 + "</a>";
         }
         else if (vRHEL == "8.4") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL8\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not required; support for E4S " + end_of_support_84 + "</a>";
         }
         else if (vRHEL == "8.5") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL8\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not available and not required; support " + end_of_support_85 + "</a>";
         }
         else if (vRHEL == "8.6") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL8\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not required; support for E4S " + end_of_support_86 + "</a>";
         }
         else if (vRHEL == "8.7") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL8\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not available and not required; support " + end_of_support_87 + "</a>";
         }
         else if (vRHEL == "8.8") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL8\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not required; support for E4S " + end_of_support_88 + "</a>";
         }
         else if (vRHEL == "8.9") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL8\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not available and not required; support " + end_of_support_89 + "</a>";
         }
         else if (vRHEL == "8.10") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 8</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL8\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. <a href=\"https://access.redhat.com/support/policy/updates/errata#Extended_Update_Support\">E4S not available and not required; support " + end_of_support_810 + "</a>";
         }
         if (vCloud == "no Cloud") {
            _rhui=""
         }
         else {
            _rhui="-eus-rhui"
         }
         if (vArch == "ppc64le") {
            document.getElementById("id_Cloud_on").disabled = true;
            document.getElementById("id_Cloud_off").checked = true;
            _rhui=""
         }
         else if (vArch == "ppc64") {
            document.getElementById("id_Cloud_on").disabled = true;
            document.getElementById("id_Cloud_off").checked = true;
            _rhui=""
            document.getElementById("titleRepos").innerHTML = "RHEL " + vRHELmajor + " is not supported on " + vArch + ".";
            document.getElementById("titleCommands").innerHTML = "";
            document.getElementById("idRepos").innerHTML = "";
            document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
         }
         else if (vArch == "s390x") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("id_Cloud_on").disabled = true;
            document.getElementById("id_Cloud_off").checked = true;
            _rhui=""
         }
         if (vDisable == "yes") {
            _disableRepoText = disable_all_repos_before_enabling;
         }
         else {
            _disableRepoText = "";
         }
         if (vHA == "HA") {
            document.getElementById("idResources").innerHTML += resources_ha +
"<br>" +
"<br>" +
"<br>";
            _ha = "rhel-" + vRHELmajor + "-for-" + vArch + "-highavailability" + vRepoType + _rhui + "-rpms";
            _haRepo = "<br>" + _ha + "<br>";
            _haText = " \\<br>" + "--enable=\"" + _ha + "\"";
         }
         else {
            document.getElementById("idResources").innerHTML += "<br>" +
"<br>" +
"<br>" +
"<br>";
         }
         document.getElementById("idRepos").innerHTML =
           "rhel-" + vRHELmajor + "-for-" + vArch + _baseos + vRepoType + "-rpms" + "<br>" +
           "rhel-" + vRHELmajor + "-for-" + vArch + _appstream + vRepoType + "-rpms" + "<br>" +
           "rhel-" + vRHELmajor + "-for-" + vArch + _sap_netweaver + vRepoType + "-rpms" +
           _haRepo +
           "<br>";
         document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
           "subscription-manager repos \\<br>" + _disableRepoText +
           "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _baseos + vRepoType + "-rpms" + "\" \\<br>" +
           "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _appstream + vRepoType + "-rpms" + "\" \\<br>" +
           "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _sap_netweaver + vRepoType + "-rpms" + "\"" +
           _haText;
         if (vCloud == "Cloud") {
            document.getElementById("titleCommands").innerHTML = "";
            document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
         }
      }
      else if (vRHELmajor == "9") {
         if (vArch == "s390x") {document.getElementById("id_Repo_type_e4s").disabled = true}
         else {document.getElementById("id_Repo_type_e4s").disabled = false}
         document.getElementById("id_Repo_type_eus").disabled = false;
         document.getElementById("idResources").innerHTML = resources_nw_rhel9;
         document.getElementById("id_ppc64").disabled = true;
         document.getElementById("idRemarks").innerHTML = "<br><br>";
         if (vCloud == "no Cloud") {
            _rhui=""
            _rhui_ext = "";
         }
         else {
            _rhui="-rhui"
            _rhui_ext = "";
//            _rhui_ext = "-" + vRHEL;
         }
         if (vDisable == "yes") {
            _disableRepoText = disable_all_repos_before_enabling;
         }
         else {
            _disableRepoText = "";
         }
         if (vHA == "HA") {
            document.getElementById("idResources").innerHTML += resources_ha +
              "<br>" +
              "<br>" +
              "<br>";
            _ha = "rhel-" + vRHELmajor + "-for-" + vArch + "-highavailability" + _rhui + "-rpms";
            _haRepo = "<br>" + _ha + "<br>";
            _haText = " \\<br>" + "--enable=\"" + _ha + "\"";
         }
         else {
            document.getElementById("idResources").innerHTML += "<br>" +
              "<br>" +
              "<br>" +
              "<br>";
         }
         document.getElementById("idRepos").innerHTML =
           "rhel-" + vRHELmajor + "-for-" + vArch + _baseos + vRepoType + "-rpms" + "<br>" +
           "rhel-" + vRHELmajor + "-for-" + vArch + _appstream + vRepoType + "-rpms" + "<br>" +
           "rhel-" + vRHELmajor + "-for-" + vArch + _sap_netweaver + vRepoType + "-rpms" +
           _haRepo +
           "<br>";
         document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
           "subscription-manager repos \\<br>" + _disableRepoText +
           "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _baseos + vRepoType + "-rpms" + "\" \\<br>" +
           "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _appstream + vRepoType + "-rpms" + "\" \\<br>" +
           "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _sap_netweaver + vRepoType + "-rpms" + "\"" +
           _haText;
         if (vCloud == "Cloud") {
            document.getElementById("titleCommands").innerHTML = "";
            document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
         }
         if (vRHEL == "9.0") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 11</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL9\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\"> E4S not required; support for E4S " + end_of_support_90 + "</a>";
         }
         else if (vRHEL == "9.1") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 11</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL9\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" + e4s_91 + "; support " + end_of_support_91 + "</a>";
         }
         else if (vRHEL == "9.2") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 11</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL9\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" + e4s_92 + "; support " + end_of_support_92 + "</a>";
         }
         else if (vRHEL == "9.3") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 11</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL9\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" + e4s_93 + "; support " + end_of_support_93 + "</a>";
         }
         else if (vRHEL == "9.4") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 11</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL9\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" + e4s_94 + "; support " + end_of_support_94 + "</a>";
         }
         else if (vRHEL == "9.5") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 11</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL9\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" + e4s_95 + "; support " + end_of_support_95 + "</a>";
         }
         else if (vRHEL == "9.6") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 11</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL9\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" + e4s_96 + "; support " + end_of_support_96 + "</a>";
         }
         else if (vRHEL == "9.7") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 11</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL9\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" + e4s_97 + "; support " + end_of_support_97 + "</a>";
         }
         else if (vRHEL == "9.8") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 11</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL9\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" + e4s_98 + "; support " + end_of_support_98 + "</a>";
         }
         else if (vRHEL == "9.9") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 11</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL9\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" + e4s_99 + "; support " + end_of_support_99 + "</a>";
         }
      }
      else if (vRHELmajor == "10") {
         if (vArch == "s390x") {document.getElementById("id_Repo_type_e4s").disabled = true}
         else {document.getElementById("id_Repo_type_e4s").disabled = false}
         document.getElementById("id_Repo_type_eus").disabled = false;
         document.getElementById("idResources").innerHTML = resources_nw_rhel10;
         document.getElementById("id_ppc64").disabled = true;
         document.getElementById("idRemarks").innerHTML = "<br><br>";
         if (vCloud == "no Cloud") {
            _rhui=""
            _rhui_ext = "";
         }
         else {
            _rhui="-rhui"
            _rhui_ext = "";
//            _rhui_ext = "-" + vRHEL;
         }
         if (vDisable == "yes") {
            _disableRepoText = disable_all_repos_before_enabling;
         }
         else {
            _disableRepoText = "";
         }
         if (vHA == "HA") {
            document.getElementById("idResources").innerHTML += resources_ha +
              "<br>" +
              "<br>" +
              "<br>";
            _ha = "rhel-" + vRHELmajor + "-for-" + vArch + "-highavailability" + _rhui + "-rpms";
            _haRepo = "<br>" + _ha + "<br>";
            _haText = " \\<br>" + "--enable=\"" + _ha + "\"";
         }
         else {
            document.getElementById("idResources").innerHTML += "<br>" +
              "<br>" +
              "<br>" +
              "<br>";
         }
         document.getElementById("idRepos").innerHTML =
           "rhel-" + vRHELmajor + "-for-" + vArch + _baseos + vRepoType + "-rpms" + "<br>" +
           "rhel-" + vRHELmajor + "-for-" + vArch + _appstream + vRepoType + "-rpms" + "<br>" +
           "rhel-" + vRHELmajor + "-for-" + vArch + _sap_netweaver + vRepoType + "-rpms" +
           _haRepo +
           "<br>";
         document.getElementById("idSubsriptionManagerReposEnable").innerHTML =
           "subscription-manager repos \\<br>" + _disableRepoText +
           "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _baseos + vRepoType + "-rpms" + "\" \\<br>" +
           "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _appstream + vRepoType + "-rpms" + "\" \\<br>" +
           "--enable=\"" + "rhel-" + vRHELmajor + "-for-" + vArch + _sap_netweaver + vRepoType + "-rpms" + "\"" +
           _haText;
         if (vCloud == "Cloud") {
            document.getElementById("titleCommands").innerHTML = "";
            document.getElementById("idSubsriptionManagerReleaseSet").innerHTML = "";
            document.getElementById("idSubsriptionManagerReposEnable").innerHTML = "";
         }
         if (vRHEL == "10.0") {
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 14</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL10\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\"> E4S not required; support for E4S " + end_of_support_100 + "</a>";
         }
         else if (vRHEL == "10.1") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 14</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL10\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" + e4s_101 + "; support " + end_of_support_101 + "</a>";
         }
         else if (vRHEL == "10.2") {
            document.getElementById("id_Repo_type_e4s").disabled = false;
            document.getElementById("id_Repo_type_eus").disabled = false;
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 14</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL10\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" + e4s_102 + "; support " + end_of_support_102 + "</a>";
         }
         else if (vRHEL == "10.3") {
            document.getElementById("id_Repo_type_e4s").disabled = true;
            document.getElementById("id_Repo_type_eus").disabled = true;
            document.getElementById("id_Repo_type_normal").checked = true;
            document.getElementById("idRHEL").innerHTML = "<a href=\"https://access.redhat.com/solutions/19458\"><b>GCC 14</b></a>. <a href=\"https://access.redhat.com/articles/3078#RHEL10\">Kernel Version: " + rhel_kernel[vRHEL].initial_version + "</a>. " +
"<a href=\"https://access.redhat.com/support/policy/updates/errata_legacy#Update_Services_for_SAP_Solutions\">" + e4s_103 + "; support " + end_of_support_103 + "</a>";
         }
      }
   }
}

// Copy the text of the clicked element to the clipboard and show a short message
function copyText(el) {
   var text = el.textContent.trim();
   if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text);
   }
   else {
      // Fallback, e.g. for file:// URLs
      var range = document.createRange();
      range.selectNodeContents(el);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      document.execCommand("copy");
   }
   var msg = el.nextElementSibling;
   if (msg && msg.className == "copied-msg") {
      msg.style.display = "inline";
      setTimeout(function () { msg.style.display = "none"; }, 2000);
   }
}
