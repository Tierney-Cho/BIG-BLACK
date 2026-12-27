#!/bin/bash
# 把动图下载到这个文件夹里。用法：终端输入 bash 加空格，把这个文件拖进去，回车
cd "$(dirname "$0")"
B=https://qzone2000.com/library
for i in 82 562 254 62 567 1095 179 180 256; do curl -fsSL -o p-$i.gif $B/pendant/$i.gif && echo "p-$i.gif 好了"; done
for i in 1447 222 145 214 612 739 264 220 66 219 215 67 1537 1098 88 663 144; do curl -fsSL -o f-$i.gif $B/floaty/${i}_1.gif && echo "f-$i.gif 好了"; done
echo "下完了：$(ls [pf]-*.gif 2>/dev/null | wc -l) 个，应该是 26 个"
