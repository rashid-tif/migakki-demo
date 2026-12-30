import json,html,subprocess,os,base64
from PIL import Image
def J(k,c,q,t,w,do,no,bg,lite=1):return dict(k=k,c=c,q=q,t=t,w=w,do=do,no=no,bg=bg,lite=lite)
S=[J('jaw','xerf','Where did my jaw go?','Xerf','Warms loose skin at two depths. It firms up over the next few months.','No needles, no cuts, about 45 minutes','We never promise a facelift','#ff6b4a'),
J('hair','hair','Who took this from the balcony?','Hair transplant','Your own hair, moved to where it is missing.','We find out why it falls first','No surgery while it is still falling','#7a1f3d'),
J('acne','acne','It had to come out today?','Acne','Calm it first. Then work on the marks.','Treatment chosen for your skin','We never promise clear skin in a week','#f2b8c6',0),
J('mother','baby','I cropped myself out.','After pregnancy','Patches and hair fall are common. Some of it settles by itself.','We tell you what can wait','No procedures while you are pregnant','#bfe8cf',0),
J('flush','meno','Why am I this red? It’s December.','Menopause','Skin turns dry and easily upset, often from the early forties.','Dry, itchy skin and late acne','No hormones. See your gynaecologist','#0a7440'),
J('neck','signs','I scrub it daily. It stays.','It isn’t dirt','A dark, velvety patch can be a sign of diabetes, thyroid or PCOS.','Blood tests when they fit','We don’t just bleach it','#111111'),
J('passport','eyes','My face until 2036.','Under-eyes','Pigment, veins, hollows or tiredness. Each needs something different.','We find out which one it is','Not one cream for all of them','#d8c8f2',0),
J('call','glow','Of all the seconds to freeze.','Dull skin','Skin rejuvenation and medi facials, planned around your face.','Softer lines, still your face','No package before we have looked','#d23b2a')]
JK=[('thumb','That’s a thumb.'),('group','One sneeze. Four victims.'),('blur','Good night. Bad photo.'),('lift','Blame the flash.'),('feet','Nice sandals.'),('dog','He’s perfect.')]
S+=[dict(k=k,q=q,joke=1,bg='#ffffff',lite=0) for k,q in JK]
asp=lambda k:round((lambda s:s[0]/s[1])(Image.open(f'site/art/{k}.webp').size),4)
for s in S:s['asp']=asp(s['k'])
# x, y, size, tilt as parts of the screen: phone, then desktop
K=[('kjaw',[-.25,.32,.46,-.08],[-.36,.27,.44,-.08]),('kmother',[.27,.31,.45,.07],[-.13,.33,.36,.06]),('kacne',[-.27,.15,.47,.05],[.13,.33,.4,-.05]),('khair',[.31,.145,.4,-.07],[.36,.27,.42,.09]),('kflush',[-.27,-.2,.5,-.05],[-.37,-.24,.44,.07]),('kpassport',[.31,-.2,.4,.07],[-.17,-.34,.36,-.07]),('kneck',[-.25,-.39,.48,.07],[.16,-.33,.38,.08]),('kcall',[.27,-.4,.48,-.06],[.37,-.25,.44,-.06])]
K=[dict(k=k,m=m,d=d,asp=asp(k)) for k,m,d in K]
e=html.escape;chips=[('xerf','Jawline, Xerf'),('hair','Hair'),('acne','Acne'),('baby','After pregnancy'),('meno','Menopause'),('signs','Dark patches'),('eyes','Under-eyes'),('glow','Dull skin'),('other','Something else')]
CH=''.join(f'<label><input type="checkbox" id="c{k}"><span>{t}</span></label>' for k,t in chips)
R=''.join(f'<img src="art/{k}.webp" alt="{t}" loading="lazy">' for k,t in[('t-reception','Migakki reception'),('t-lobby','Lobby'),('t-procedure','Procedure room'),('t-lounge','Private lounge'),('t-private','Private room')])
FL=''.join(f'<li><img src="art/{s["k"]}.webp" alt=""><p><b>{e(s["q"])}</b>{e(s["t"])}. {e(s["w"])}</p></li>' for s in S if not s.get('joke'))
subprocess.run(['npx','esbuild','main.js','--bundle','--minify','--format=iife','--target=es2020','--outfile=site/app.js','--log-level=warning'],check=True)
open('site/index.html','w').write(f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><link rel="icon" href="data:,"><title>Migakki, don’t throw it away</title><meta name="description" content="The photos you threw away. Pick one up and smooth it out. Migakki Skin and Hair Clinic, New Delhi.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Anek+Latin:wdth,wght@75..125,300..800&display=swap" rel="stylesheet">
<style>{open('style.css').read()}</style></head><body>
<canvas id="gl" aria-label="Crumpled photos on the floor. Tap one to open it."></canvas>
<header><img class="lg" src="art/logo.webp" alt="Migakki"><button type="button" data-d="clinic">Clinic</button><button class="bk" type="button" data-d="book">Book</button></header>
<h1 id="t1">You threw<br>these away.</h1><p id="t2">Tap one</p>
<p id="q" aria-live="polite"></p><p id="h"></p><p id="say2" class="sr" aria-live="polite"></p>
<div id="act"><button id="wantit" class="p" type="button">I want this</button><button id="next" type="button">Next</button></div>
<div id="row" aria-hidden="true">{'<b></b>'*8}</div>
<div id="fin"><h2>Keep yourself in the picture.</h2><div><button class="p" type="button" data-d="book">Book</button><button id="again" type="button">Again</button></div></div>
<i id="ring"></i><img id="hp" src="art/hand.webp" alt=""><button id="key" class="sr" type="button">Open a photo, or smooth it out</button>
<ul id="flat">{FL}</ul>
<dialog id="book" aria-label="Book"><form id="f"><h2>Bring your phone.<br>We’ll look together.</h2><div class="ch" id="cc">{CH}</div><input type="text" id="who" placeholder="Your name" aria-label="Your name" autocomplete="name"><input type="tel" id="ph" placeholder="Phone number" aria-label="Phone number" autocomplete="tel"><div class="ac"><a class="p" id="mail" href="mailto:support@migakki.in">Send by email</a><a class="s" href="tel:+918510044004">Call us</a></div></form><button class="x" type="button">Close</button></dialog>
<dialog id="clinic" aria-label="Clinic"><div class="rm" tabindex="0">{R}</div><div class="dr"><img src="art/zeba.webp" alt="Dr. Zeba Basheer"><p><b>Dr. Zeba Basheer</b>Aesthetic physician and master injector, 8 years of experience.</p></div><p class="ad">3, opposite Aurobindo College, MMTC Colony, Malviya Nagar, New Delhi 110017. Every day, 10 am to 7 pm.</p><div class="ac"><a class="p" href="https://www.google.com/maps/search/?api=1&query=MIGAKKI%20Skin%20and%20Hair%20Clinic%2C%20Malviya%20Nagar%2C%20New%20Delhi" target="_blank" rel="noopener">Directions</a><a class="s" href="tel:+918510044004">Call us</a></div><small>People in these photos are illustrations, not patients. Results vary. This is general information, not a diagnosis. <a href="https://migakki.com/privacy">Privacy</a> <a href="https://migakki.com/terms">Terms</a></small><button class="x" type="button">Close</button></dialog>
<script>window.STORIES={json.dumps(S,ensure_ascii=False)};window.KEEP={json.dumps(K)};</script><script src="app.js"></script></body></html>''')
