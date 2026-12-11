# sep/03/2026 10:17:48 by RouterOS 6.49.17
# software id = CCYV-S3L3
#
# model = 951Ui-2HnD
# serial number = 8A730AFF1D17
/interface bridge
add name=bridge1
add name=bridge2
/interface wireless
# managed by CAPsMAN
set [ find default-name=wlan1 ] ssid=MikroTik
/interface wireless security-profiles
set [ find default=yes ] supplicant-identity=MikroTik
/interface bridge port
add comment=defconf interface=ether1
add bridge=bridge1 comment=defconf interface=ether2
add bridge=bridge1 comment=defconf interface=ether3
add bridge=bridge2 comment=defconf interface=ether4
add bridge=bridge2 comment=defconf interface=ether5
/interface wireless cap
# 
set discovery-interfaces=*7 enabled=yes interfaces=wlan1
/ip address
add address=140.194.148.87/21 interface=bridge1 network=140.194.144.0
add address=95.219.153.167/19 interface=bridge2 network=95.219.128.0
add address=10.4.210.10/24 interface=ether1 network=10.4.210.0
/ip dhcp-client
add comment=defconf disabled=no
/ip dns
set allow-remote-requests=yes servers=1.1.1.1,8.8.8.8
/ip firewall nat
add action=masquerade chain=srcnat out-interface=ether1
/ip route
add distance=1 gateway=10.4.210.254
/system clock
set time-zone-name=Asia/Jakarta
