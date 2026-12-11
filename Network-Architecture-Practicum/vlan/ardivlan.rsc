# 2026-07-02 10:06:07 by RouterOS 7.23.2
# software id = 115G-MMJ5
#
# model = RB951Ui-2HnD
# serial number = 6431059BCA90
/interface wireless
set [ find default-name=wlan1 ] ssid=MikroTik
/interface vlan
add interface=ether1 name=vlan1 vlan-id=100
add interface=ether1 name=vlan2 vlan-id=200
/interface wireless security-profiles
set [ find default=yes ] supplicant-identity=MikroTik
/ip pool
add name=dhcp_pool0 ranges=192.168.100.1-192.168.100.253
add name=dhcp_pool1 ranges=192.168.200.1-192.168.200.253
/ip dhcp-server
add address-pool=dhcp_pool0 interface=vlan1 name=dhcp1
add address-pool=dhcp_pool1 interface=vlan2 name=dhcp2
/ip address
add address=192.168.100.254/24 interface=vlan1 network=192.168.100.0
add address=192.168.200.254/24 interface=vlan2 network=192.168.200.0
/ip dhcp-server network
add address=192.168.100.0/24 dns-none=yes gateway=192.168.100.254
add address=192.168.200.0/24 dns-none=yes gateway=192.168.200.254
