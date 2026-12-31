import json,subprocess,shutil,os
from PIL import Image
if os.path.exists('site'):shutil.rmtree('site')
shutil.copytree('base','site');shutil.copytree('art','site/art',dirs_exist_ok=True)
asp=lambda k:round((lambda z:z[0]/z[1])(Image.open(f'site/art/{k}.webp').size),4)
def J(k,q,t,w,do,no,bg,lite=1):return dict(k=k,q=q,t=t,w=w,do=do,no=no,bg=bg,lite=lite,asp=asp(k))
S=[J('xjaw','Where did my jaw go?','Jawline','Xerf warms loose skin at two depths. It firms up over the next few months.','No needles, no cuts','We never promise a facelift','#f0452b'),
J('xchin','I was only eating.','Under the chin','Xerf is for loose skin. If it is mostly fat, we will tell you.','We check first: skin or fat','Not for every double chin','#f2b8c6',0),
J('xjowl','That’s my mother’s jaw.','Jowls','Skin loosens with age and slides towards the jaw. Heat helps it firm up.','About 45 minutes','Not in pregnancy or with a pacemaker','#7a1f3d'),
J('xcar','Great photo. Thanks, friend.','Men too','Loose skin under the jaw is not only a woman’s worry.','One or two visits','No change overnight','#111111'),
J('xneck','When did these lines come?','Neck','The doctor looks at your skin first, then says if Xerf suits it.','A check before any plan','It won’t erase every line','#d9d9d9',0)]
K=[('xk1',[-.24,.3,.52,-.08],[-.33,.25,.52,-.07]),('xk2',[.26,.22,.5,.07],[.32,.26,.5,.06]),('xk3',[-.23,-.24,.52,.06],[-.32,-.26,.5,.06]),('xk4',[.25,-.3,.52,-.06],[.33,-.25,.5,-.05])]
K=[dict(k=k,m=m,d=d,asp=asp(k)) for k,m,d in K]
subprocess.run(['npx','esbuild','xplay.js','--bundle','--minify','--format=iife','--target=es2020','--outfile=site/xplay.js','--log-level=warning'],check=True)
s=open('base/index.html').read()
H='''<section id="xplay" aria-label="Photos you threw away"><canvas id="xgl" aria-hidden="true"></canvas><h2 id="xt1">You threw<br>these away.</h2><p id="xt2">Tap one</p><p id="xq" aria-live="polite"></p><p id="xh"></p><p id="xsay" class="xsr" aria-live="polite"></p><div id="xact"><button id="xwant" type="button">I want Xerf</button><button id="xnext" type="button">Next</button></div><button id="xclose" type="button">Close</button><div id="xrow" aria-hidden="true">'''+'<b></b>'*len(S)+'''</div><div id="xfin"><h2>Keep yourself in the picture.</h2><div><a href="#book">Book Xerf</a><button id="xagain" type="button">Again</button></div></div><i id="xring"></i><img id="xhp" src="art/hand.webp" alt="" loading="lazy"><button id="xkey" class="xsr" type="button">Open a photo, or smooth it out</button><small>Illustrations, not patients. Results vary.</small></section>
'''
i=s.index('<section id="xerf"');s=s[:i]+H+s[i:]
assert s.count('href="#xerf"')==3;s=s.replace('href="#xerf"','href="#xplay"')
i=s.rindex('</style>');s=s[:i]+open('xplay.css').read()+s[i:]
L="<script>window.XPLAY="+json.dumps(dict(s=S,k=K),ensure_ascii=False)+";(()=>{const x=document.getElementById('xplay'),o=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;o.disconnect();const s=document.createElement('script');s.src='xplay.js';s.onerror=()=>x.remove();document.body.append(s)},{rootMargin:'150% 0px'});o.observe(x)})()</script>"
i=s.rindex('</body>');s=s[:i]+L+s[i:]
open('site/index.html','w').write(s);print(len(s))
