// Dijalankan cscript: mencetak "lepas" kalau laptop memakai baterai. Jauh lebih ringan daripada menyalakan PowerShell.
var on = 0
var off = 0
for (var all = new Enumerator(GetObject('winmgmts:\\\\.\\root\\wmi').ExecQuery('SELECT PowerOnline FROM BatteryStatus')); !all.atEnd(); all.moveNext()) {
  if (all.item().PowerOnline) on++
  else off++
}
WScript.Echo(off > 0 && on === 0 ? 'lepas' : 'terpasang')
