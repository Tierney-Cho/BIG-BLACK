#!/bin/bash
# 把动图下载到这个文件夹里。用法：终端输入 bash 加空格，把这个文件拖进去，回车
cd "$(dirname "$0")"
B=https://qzone2000.com/library
for i in 62 82 179 180 254 562 567 1095 1438 1439; do curl -fsSL -o p-$i.gif $B/pendant/$i.gif && echo "p-$i.gif 好了"; done
for i in 66 67 88 144 145 214 215 218 219 220 222 264 268 600 612 658 663 739 1098 1100 1197 1444 1447 1518 1537 1819 1823 1824 3963 4616 5228 13358 13846 15226 15700 20920 43952; do curl -fsSL -o f-$i.gif $B/floaty/${i}_1.gif && echo "f-$i.gif 好了"; done
echo "下完了：$(ls [pf]-*.gif 2>/dev/null | wc -l) 个，应该是 47 个"
