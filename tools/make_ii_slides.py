# -*- coding: utf-8 -*-
"""Build the three book-II slide decks from the §13 deck shell."""

from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SHELL = (ROOT / "prezentacia-13.html").read_text(encoding="utf-8")
STYLE = SHELL.split("<style>", 1)[1].split("</style>", 1)[0]
SCRIPT = SHELL.split("<script>", 1)[1].split("</script>", 1)[0]
FOOT = """
<footer class="footer">
  <div><b id="footName">სათაური</b></div>
  <div class="dots" id="dots"></div>
  <div><span id="footCount"></span> · <button class="btn ghost" id="helpBtn" type="button" style="padding:6px 12px">კლავიშები</button></div>
</footer>
<button class="edge prev" id="prev" type="button" aria-label="წინა სლაიდი">‹</button>
<button class="edge next" id="next" type="button" aria-label="შემდეგი სლაიდი">›</button>
<div class="help" id="help">
  <article>
    <h3>როგორ ვმართოთ</h3>
    <p><kbd>→</kbd> შემდეგი &nbsp; <kbd>←</kbd> წინა</p>
    <p><kbd>F</kbd> მთელი ეკრანი &nbsp; <kbd>T</kbd> შენიშვნა</p>
    <p>პასუხი ღილაკზე იხსნება.</p>
    <button class="btn" id="helpClose" type="button">გასაგებია</button>
  </article>
</div>
<script>
""" + SCRIPT + """
</script>
</body>
</html>
"""


def slide(name, note, body):
    return (
        f'<section class="slide" data-name="{name}" data-note="{note}">\n'
        f'  <div class="wrap">\n{body}\n  </div>\n</section>\n'
    )


def page(title, slides):
    slides = slides.replace('class="slide"', 'class="slide active"', 1)
    return f"""<!DOCTYPE html>
<html lang="ka">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Georgian:wght@400;600;700&family=Noto+Serif+Georgian:wght@700&display=swap" rel="stylesheet">
<style>{STYLE}</style>
</head>
<body>
<div class="progress"><span id="bar"></span></div>
{slides}
{FOOT}
"""


S1 = "".join([
    slide("სათაური", "თემა: ჯერადი და გამყოფი. ლუწი, კენტი, ბოლო ციფრი და ციფრთა ჯამი. გვ. 5–11.",
          """    <p class="mark">მათემატიკა · II წიგნი · §1</p>
    <h1>ჯერადი<br>და გამყოფი</h1>
    <p class="lead">სახელმძღვანელო, გვ. 5–11. ჯერ ვნახავთ, რომელი რიცხვია ლუწი, მერე — როდის ყოფს ერთი რიცხვი მეორეს.</p>"""),
    slide("ლუწი", "2, 4, 6, 8, 10 ჩააწერინეთ და თქვით, რომ ყველა 2-ის ჯერადია. ფორმა 2n.",
          """    <p class="eyebrow">გვ. 5</p>
    <h2>2-ის ჯერადი ლუწია</h2>
    <div class="paths">
      <div class="path"><p class="kicker">მაგალითები</p><div class="eq">2, 4, 6, 8, 10</div></div>
      <div class="path"><p class="kicker">ზოგადი სახე</p><div class="eq">2n</div><p class="fine">n ნატურალური რიცხვია</p></div>
    </div>
    <p class="rule">ნატურალური რიცხვისა და 2-ის ნამრავლს 2-ის ჯერადი ეწოდება. 2-ის ჯერად რიცხვებს ლუწი რიცხვები ჰქვია.</p>"""),
    slide("კენტი", "კენტი 2-ზე არ იყოფა. ბოლო ციფრი 1, 3, 5, 7 ან 9-ია. სახე 2n−1.",
          """    <p class="eyebrow">გვ. 5</p>
    <h2>კენტი რიცხვი</h2>
    <div class="paths">
      <div class="path"><p class="kicker">მაგალითები</p><div class="eq">1, 3, 5, 7, 9</div></div>
      <div class="path"><p class="kicker">ზოგადი სახე</p><div class="eq">2n − 1</div></div>
    </div>
    <p class="rule">რიცხვს, რომელიც 2-ის ჯერადი არ არის, კენტი რიცხვი ეწოდება.</p>"""),
    slide("ბოლო ციფრი", "ლუწის ბოლო ციფრია 0, 2, 4, 6, 8. კენტის — 1, 3, 5, 7, 9. მთელი რიცხვის გაყოფა არ სჭირდებათ.",
          """    <p class="eyebrow">გვ. 5</p>
    <h2>ბოლო ციფრი წყვეტს</h2>
    <div class="paths">
      <div class="path"><p class="kicker">ლუწი, იყოფა 2-ზე</p><div class="eq">0, 2, 4, 6, 8</div></div>
      <div class="path"><p class="kicker">კენტი</p><div class="eq">1, 3, 5, 7, 9</div></div>
    </div>
    <p class="rule">რიცხვი 2-ზე იყოფა მაშინ და მხოლოდ მაშინ, როცა ბოლო ციფრი ლუწია.</p>"""),
    slide("ხუთი და ათი", "5-ის ჯერადის ბოლო ციფრია 0 ან 5. 10-ის ჯერადის ბოლო ციფრია მხოლოდ 0.",
          """    <p class="eyebrow">გვ. 5–6</p>
    <h2>5-ის და 10-ის ჯერადი</h2>
    <div class="paths">
      <div class="path"><p class="kicker">იყოფა 5-ზე</p><div class="eq">…0 ან …5</div><p class="fine">5n, სადაც n = 0, 1, 2, …</p></div>
      <div class="path"><p class="kicker">იყოფა 10-ზე</p><div class="eq">…0</div><p class="fine">მაშინ 2-ზეც იყოფა და 5-ზეც</p></div>
    </div>
    <p class="rule">რიცხვი მეორის ჯერადია, თუ მასზე იყოფა. მაგალითად, 20 არის 5-ის ჯერადი, ამიტომ 5 არის 20-ის გამყოფი.</p>"""),
    slide("ციფრთა ჯამი", "3-ისა და 9-ის წესი ციფრთა ჯამზეა. ჯადოქრის ხრიკიც ამას ეყრდნობა: ციფრთა ჯამი 9-ზე იყოფა.",
          """    <p class="eyebrow">გვ. 6 და 11</p>
    <h2>გაყოფა 3-ზე და 9-ზე</h2>
    <div class="paths">
      <div class="path"><p class="kicker">3-ზე</p><p>ციფრთა ჯამი 3-ზე იყოფა. 111-ში 1+1+1 = 3, ამიტომ 111 იყოფა 3-ზე.</p></div>
      <div class="path"><p class="kicker">9-ზე</p><p>ციფრთა ჯამი 9-ზე იყოფა. 27-ში 2+7 = 9, ამიტომ 27 იყოფა 9-ზე.</p></div>
    </div>
    <p class="rule">720-ში 7+2+0 = 9, ამიტომ 720 იყოფა 9-ზე, 2-ზე, 5-ზე და 10-ზე.</p>"""),
    slide("გამყოფი", "გამყოფი ის რიცხვია, რომელზედაც მოცემული რიცხვი უნაშთოდ იყოფა. 12-ის სია ერთად დაწერეთ.",
          """    <p class="eyebrow">გვ. 6</p>
    <h2>გამყოფი</h2>
    <p class="lead">რიცხვის გამყოფია ის ნატურალური რიცხვი, რომელზედაც ის უნაშთოდ იყოფა.</p>
    <div class="hwlist">
      <article class="hw"><span class="n">12</span><p>გამყოფები: <button class="btn ghost" data-open="d12" type="button">?</button><span id="d12" class="shown" hidden>1, 2, 3, 4, 6, 12</span></p></article>
      <article class="hw"><span class="n">7</span><p>გამყოფები: <button class="btn ghost" data-open="d7" type="button">?</button><span id="d7" class="shown" hidden>1, 7</span></p></article>
      <article class="hw"><span class="n">1</span><p>გამყოფი: <button class="btn ghost" data-open="d1" type="button">?</button><span id="d1" class="shown" hidden>მხოლოდ 1</span></p></article>
    </div>
    <p class="rule">ყოველ ნატურალურ რიცხვს გამყოფად აქვს 1 და თვითონ ეს რიცხვი.</p>"""),
    slide("ჯამი", "ლუწი+ლუწი=ლუწი, კენტი+კენტი=ლუწი, ლუწი+კენტი=კენტი. ერთი მაგალითი საკმარისია.",
          """    <p class="eyebrow">წესი</p>
    <h2>ლუწისა და კენტის ჯამი</h2>
    <div class="paths three">
      <div class="path"><p class="kicker">ლუწი + ლუწი</p><div class="eq">ლუწი</div><p class="fine">4 + 6 = 10</p></div>
      <div class="path"><p class="kicker">კენტი + კენტი</p><div class="eq">ლუწი</div><p class="fine">3 + 5 = 8</p></div>
      <div class="path"><p class="kicker">ლუწი + კენტი</p><div class="eq">კენტი</div><p class="fine">4 + 5 = 9</p></div>
    </div>"""),
    slide("სავარჯიშო", "ჯერ თავად თქვან, მერე გახსენით პასუხი. 36 იყოფა 9-ზე, 25 არ იყოფა 2-ზე, 40 იყოფა 10-ზე.",
          """    <p class="eyebrow">შევამოწმოთ</p>
    <h2>სამი სწრაფი კითხვა</h2>
    <div class="hwlist">
      <article class="hw"><span class="n">1</span><p>36 იყოფა 9-ზე? <button class="btn ghost" data-open="q1" type="button">?</button><span id="q1" class="shown" hidden>კი, 3+6=9</span></p></article>
      <article class="hw"><span class="n">2</span><p>25 ლუწია თუ კენტი? <button class="btn ghost" data-open="q2" type="button">?</button><span id="q2" class="shown" hidden>კენტი</span></p></article>
      <article class="hw"><span class="n">3</span><p>40 იყოფა 2-ზე, 5-ზე და 10-ზე? <button class="btn ghost" data-open="q3" type="button">?</button><span id="q3" class="shown" hidden>კი, ბოლო ციფრი 0-ია</span></p></article>
    </div>"""),
    slide("საშინაო", "პასუხები: ლუწი; 1, 2, 4, 8, 16; კი; 9; 10.",
          """    <p class="eyebrow">სახლში</p>
    <h2>საშინაო</h2>
    <div class="hwlist">
      <article class="hw"><span class="n">1</span><p>100, 27 და 16. თითო ლუწია თუ კენტი? რატომ?</p></article>
      <article class="hw"><span class="n">2</span><p>ჩაწერე 16-ის ყველა გამყოფი. 81 იყოფა 9-ზე? 50 იყოფა 3-ზე?</p></article>
      <article class="hw"><span class="n">3</span><p>იპოვე უმცირესი ორნიშნა რიცხვი, რომელიც 2-ზეც იყოფა და 5-ზეც.</p></article>
    </div>"""),
])

S2 = "".join([
    slide("სათაური", "თემა: მარტივი და შედგენილი. 1 არცერთია. ხე 96-ზე აუცილებლად გააკეთეთ. გვ. 12–15.",
          """    <p class="mark">მათემატიკა · II წიგნი · §2</p>
    <h1>მარტივი და<br>შედგენილი რიცხვი</h1>
    <p class="lead">სახელმძღვანელო, გვ. 12–15. გამყოფების რაოდენობა გვეუბნება, რიცხვი მარტივია თუ შედგენილი.</p>"""),
    slide("მარტივი", "ზუსტად ორი განსხვავებული გამყოფი: 1 და თვითონ. 2, 3, 5, 7 ჩამოთვალეთ.",
          """    <p class="eyebrow">გვ. 12</p>
    <h2>მარტივი რიცხვი</h2>
    <p class="lead">ნატურალურ რიცხვს, რომელსაც ზუსტად ორი გამყოფი აქვს, მარტივი რიცხვი ეწოდება.</p>
    <div class="eq">2, 3, 5, 7, 11, 13</div>
    <p class="rule">გამყოფები მხოლოდ 1 და თვითონ რიცხვია. მაგალითად, 7-ის გამყოფებია 1 და 7.</p>"""),
    slide("შედგენილი", "ორიზე მეტი გამყოფი. 4, 6, 8, 9, 10. 4-ს აქვს 1, 2, 4.",
          """    <p class="eyebrow">გვ. 12</p>
    <h2>შედგენილი რიცხვი</h2>
    <p class="lead">რიცხვს, რომელსაც ორზე მეტი გამყოფი აქვს, შედგენილი რიცხვი ეწოდება.</p>
    <div class="paths">
      <div class="path"><p class="kicker">4</p><div class="eq">1, 2, 4</div></div>
      <div class="path"><p class="kicker">6</p><div class="eq">1, 2, 3, 6</div></div>
    </div>
    <p class="rule">შედგენილი რიცხვი მარტივ მამრავლებად იშლება.</p>"""),
    slide("ერთი და ორი", "1-ს ერთი გამყოფი აქვს, ამიტომ არც მარტივია და არც შედგენილი. 2 ერთადერთი ლუწი მარტივია.",
          """    <p class="eyebrow">გვ. 12</p>
    <h2>1 და 2</h2>
    <div class="paths">
      <div class="path"><p class="kicker">1</p><p>მხოლოდ ერთი გამყოფი აქვს, თვითონ. არც მარტივია და არც შედგენილი.</p></div>
      <div class="path"><p class="kicker">2</p><p>უმცირესი მარტივია და ერთადერთი ლუწი მარტივი. ყველა სხვა ლუწი შედგენილია.</p></div>
    </div>
    <p class="rule">უმცირესი შედგენილი რიცხვია 4. უმცირესი კენტი შედგენილია 9.</p>"""),
    slide("ხე", "96-ის ხე ნელა ააწყვეთ. ჯერ 4 და 24, მერე თითო ჩამოშალეთ 2-ებამდე და 3-მდე.",
          """    <p class="eyebrow">გვ. 12</p>
    <h2>დაშლის ხე: 96</h2>
    <div class="paths three">
      <div class="path"><p class="kicker">პირველი ნაბიჯი</p><div class="eq">96 = 4 × 24</div></div>
      <div class="path"><p class="kicker">შემდეგ</p><div class="eq">4 = 2 × 2</div><p class="fine">24 = 4 × 6</p></div>
      <div class="path"><p class="kicker">ბოლოს</p><div class="eq">6 = 2 × 3</div><p class="fine">4 = 2 × 2</p></div>
    </div>
    <p class="rule">ფოთლებზე მხოლოდ მარტივი რიცხვები რჩება: ხუთი ცალი 2 და ერთი 3.</p>"""),
    slide("ხარისხი", "ჯერ ნამრავლი, მერე მოკლე ჩანაწერი. თანრიგი არ ცვლის ნამრავლს.",
          """    <p class="eyebrow">გვ. 12</p>
    <h2>96 = 2⁵ × 3</h2>
    <div class="eq">96 = 2 × 2 × 2 × 2 × 2 × 3</div>
    <p class="lead">მოკლედ: 2⁵ × 3. მამრავლების თანრიგი შეიძლება შეიცვალოს, ნამრავლი იგივე რჩება.</p>
    <p class="rule">ყოველი შედგენილი რიცხვი ერთადერთნაირად იშლება მარტივ მამრავლებად, თუ თანრიგს არ ჩავთვლით.</p>"""),
    slide("სავარჯიშო", "პასუხები: 2×2×3, 2×3×5, შედგენილი, მარტივი.",
          """    <p class="eyebrow">შევამოწმოთ</p>
    <h2>დაშალე ან დაარქვი</h2>
    <div class="hwlist">
      <article class="hw"><span class="n">12</span><p><button class="btn ghost" data-open="f12" type="button">?</button><span id="f12" class="shown" hidden>2 × 2 × 3</span></p></article>
      <article class="hw"><span class="n">30</span><p><button class="btn ghost" data-open="f30" type="button">?</button><span id="f30" class="shown" hidden>2 × 3 × 5</span></p></article>
      <article class="hw"><span class="n">49</span><p><button class="btn ghost" data-open="f49" type="button">?</button><span id="f49" class="shown" hidden>შედგენილია: 7 × 7</span></p></article>
      <article class="hw"><span class="n">97</span><p><button class="btn ghost" data-open="f97" type="button">?</button><span id="f97" class="shown" hidden>მარტივია</span></p></article>
    </div>"""),
    slide("საშინაო", "პასუხები: შედგენილი, მარტივი, არცერთი; 2×2×2×3; 2⁴×3; 19.",
          """    <p class="eyebrow">სახლში</p>
    <h2>საშინაო</h2>
    <div class="hwlist">
      <article class="hw"><span class="n">1</span><p>1, 9, 2, 15, 23. თითო მარტივია, შედგენილია თუ არცერთი?</p></article>
      <article class="hw"><span class="n">2</span><p>დაშალე 24 მარტივ მამრავლებად. ჩაწერე ხარისხებითაც: 2⁴ × 3.</p></article>
      <article class="hw"><span class="n">3</span><p>იპოვე 20-ზე ნაკლები უდიდესი მარტივი რიცხვი.</p></article>
    </div>"""),
])

S3 = "".join([
    slide("სათაური", "თემა: წრეწირი და წრე. რადიუსი, ქორდა, დიამეტრი, რკალი, სექტორი. გვ. 16–21.",
          """    <p class="mark">მათემატიკა · II წიგნი · §3</p>
    <h1>წრეწირი<br>და წრე</h1>
    <p class="lead">სახელმძღვანელო, გვ. 16–21. ჯერ ხაზს ვასახელებთ, მერე შიგნითა მხარესაც.</p>"""),
    slide("წრეწირი", "წრეწირი წერტილთა სიმრავლეა. ცენტრი O. მანძილი ყველა წერტილამდე ერთია.",
          """    <p class="eyebrow">გვ. 16</p>
    <h2>წრეწირი</h2>
    <p class="lead">წრეწირი სიბრტყის იმ წერტილთა სიმრავლეა, რომლებიც მოცემული წერტილიდან, ცენტრიდან, ერთსა და იმავე მანძილზე არიან.</p>
    <p class="rule">ცენტრს O-თი აღვნიშნავთ. ეს საერთო მანძილი რადიუსის სიგრძეა.</p>"""),
    slide("რადიუსი", "OA მონაკვეთია ცენტრიდან წრეწირამდე. ერთ წრეწირზე ყველა რადიუსი ტოლია.",
          """    <p class="eyebrow">გვ. 16</p>
    <h2>რადიუსი</h2>
    <div class="paths">
      <div class="path"><p class="kicker">სახელი</p><div class="eq">OA</div><p class="fine">O ცენტრია, A წრეწირზეა</p></div>
      <div class="path"><p class="kicker">თვისება</p><p>ერთი წრეწირის ყველა რადიუსი ტოლია. თუ OA = 6 სმ, მაშინ OB-ც 6 სმ-ია.</p></div>
    </div>
    <p class="rule">რადიუსი არის მონაკვეთი ცენტრიდან წრეწირის ნებისმიერ წერტილამდე.</p>"""),
    slide("ქორდა", "ქორდა ორ წერტილს აერთებს და ცენტრზე შეიძლება არ გადიოდეს. MN ქორდაა.",
          """    <p class="eyebrow">გვ. 16</p>
    <h2>ქორდა</h2>
    <p class="lead">ქორდა მონაკვეთია, რომელიც წრეწირის ორ წერტილს აერთებს.</p>
    <p class="rule">MN ქორდაა. ის ცენტრზე არ უნდა გადიოდეს, რომ ქორდა ეწოდოს — ცენტრზე გამავალს ცალკე სახელი აქვს.</p>"""),
    slide("დიამეტრი", "დიამეტრი ცენტრზე გამავალი ქორდაა. ყველაზე გრძელია და ორ რადიუსს უდრის.",
          """    <p class="eyebrow">გვ. 16</p>
    <h2>დიამეტრი</h2>
    <div class="paths">
      <div class="path"><p class="kicker">AB</p><p>ქორდა, რომელიც ცენტრზე გადის. A, O და B ერთ წრფეზეა, O შუაშია.</p></div>
      <div class="path"><p class="kicker">სიგრძე</p><div class="eq">d = 2r</div><p class="fine">ორი რადიუსის ჯამი</p></div>
    </div>
    <p class="rule">დიამეტრი ყველაზე გრძელი ქორდაა. ქორდა დიამეტრზე გრძელი ვერ იქნება.</p>"""),
    slide("წრე", "წრე შევსებულია: წრეწირი პლუს შიგნითა წერტილები. წრეწირი მხოლოდ საზღვარია.",
          """    <p class="eyebrow">გვ. 16</p>
    <h2>წრე</h2>
    <div class="paths">
      <div class="path"><p class="kicker">წრეწირი</p><p>მხოლოდ საზღვრის წერტილები. ხაზია.</p></div>
      <div class="path"><p class="kicker">წრე</p><p>წრეწირი და მისი შიგნითა მხარე ერთად. ფიგურაა.</p></div>
    </div>
    <p class="rule">ცენტრი წრეს ეკუთვნის, წრეწირს კი არა.</p>"""),
    slide("რკალი და სექტორი", "რკალი წრეწირის ნაწილია. სექტორი ორი რადიუსი და რკალია, ნაჭერივით.",
          """    <p class="eyebrow">გვ. 17</p>
    <h2>რკალი და სექტორი</h2>
    <div class="paths">
      <div class="path"><p class="kicker">რკალი</p><p>წრეწირის ნაწილი ორ წერტილს შორის.</p></div>
      <div class="path"><p class="kicker">სექტორი</p><p>ორი რადიუსი და მათ შორის მოქცეული რკალი. წრის ნაჭერია.</p></div>
    </div>
    <p class="rule">სექტორს ორი რადიუსი აქვს. ორივე ერთი და იმავე სიგრძისაა.</p>"""),
    slide("ადგილი", "შეადარეთ მანძილი რადიუსს. ნაკლები — შიგნით, ტოლი — წრეწირზე, მეტი — გარეთ.",
          """    <p class="eyebrow">გვ. 16–17</p>
    <h2>სად დგას წერტილი</h2>
    <div class="paths three">
      <div class="path"><p class="kicker">მანძილი &lt; რადიუსი</p><div class="eq">შიგნით</div></div>
      <div class="path"><p class="kicker">მანძილი = რადიუსი</p><div class="eq">წრეწირზე</div></div>
      <div class="path"><p class="kicker">მანძილი &gt; რადიუსი</p><div class="eq">გარეთ</div></div>
    </div>
    <p class="rule">ცენტრის მანძილი 0-ია, ამიტომ ცენტრი შიგნითაა.</p>"""),
    slide("სავარჯიშო", "პასუხები: 12 სმ, 9 სმ, გარეთ, დიამეტრი.",
          """    <p class="eyebrow">შევამოწმოთ</p>
    <h2>ოთხი კითხვა</h2>
    <div class="hwlist">
      <article class="hw"><span class="n">1</span><p>რადიუსი 6 სმ-ია. დიამეტრი? <button class="btn ghost" data-open="c1" type="button">?</button><span id="c1" class="shown" hidden>12 სმ</span></p></article>
      <article class="hw"><span class="n">2</span><p>დიამეტრი 18 სმ-ია. რადიუსი? <button class="btn ghost" data-open="c2" type="button">?</button><span id="c2" class="shown" hidden>9 სმ</span></p></article>
      <article class="hw"><span class="n">3</span><p>რადიუსი 5 სმ, წერტილი 8 სმ-ზე. <button class="btn ghost" data-open="c3" type="button">?</button><span id="c3" class="shown" hidden>გარეთ</span></p></article>
      <article class="hw"><span class="n">4</span><p>ქორდა ცენტრზე გადის. რა ჰქვია? <button class="btn ghost" data-open="c4" type="button">?</button><span id="c4" class="shown" hidden>დიამეტრი</span></p></article>
    </div>"""),
    slide("საშინაო", "პასუხები: 14 სმ; შიგნით; ქორდა; არა, დიამეტრი 16 სმ-ია.",
          """    <p class="eyebrow">სახლში</p>
    <h2>საშინაო</h2>
    <div class="hwlist">
      <article class="hw"><span class="n">1</span><p>რადიუსი 7 სმ-ია. დიამეტრი და უდიდესი ქორდა რამდენი სმ-ია?</p></article>
      <article class="hw"><span class="n">2</span><p>რადიუსი 10 სმ-ია. წერტილი ცენტრიდან 4 სმ-ზეა. სად დგას?</p></article>
      <article class="hw"><span class="n">3</span><p>რადიუსი 8 სმ-ია. შეიძლება თუ არა ქორდა იყოს 20 სმ? ერთი წინადადებით თქვი, რატომ.</p></article>
    </div>"""),
])


def main():
    files = {
        "prezentacia-II-1.html": ("§1 ჯერადი და გამყოფი — II წიგნი", S1),
        "prezentacia-II-2.html": ("§2 მარტივი რიცხვი — II წიგნი", S2),
        "prezentacia-II-3.html": ("§3 წრეწირი და წრე — II წიგნი", S3),
    }
    for name, (title, slides) in files.items():
        path = ROOT / name
        path.write_text(page(title, slides), encoding="utf-8")
        print(name, path.stat().st_size)


if __name__ == "__main__":
    main()
