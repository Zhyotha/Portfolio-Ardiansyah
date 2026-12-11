# jan/02/1970 01:34:58 by RouterOS 6.43.2
# software id = GIAT-IQRM
#
# model = 951G-2HnD
# serial number = 4F4304201AA2
/interface bridge
add fast-forward=no name=bridge-duwa
add fast-forward=no name=bridge-wansatu
/interface wireless
set [ find default-name=wlan1 ] ssid=MikroTik
/interface wireless security-profiles
set [ find default=yes ] supplicant-identity=MikroTik
/interface bridge port
add bridge=bridge-wansatu interface=ether2
add bridge=bridge-wansatu interface=ether3
add bridge=bridge-duwa interface=ether4
add bridge=bridge-duwa interface=ether5
/ip address
add address=132.71.114.234/17 interface=bridge-duwa network=132.71.0.0
add address=96.84.237.129/19 interface=bridge-wansatu network=96.84.224.0
/system routerboard settings
set silent-boot=no
