# -*- coding: utf-8 -*-
"""Paragraphs 1–3 of book II: divisors, primes, circle."""

from collections import Counter


SUP = str.maketrans("0123456789", "⁰¹²³⁴⁵⁶⁷⁸⁹")
BRAND = "მათემატიკა · II წიგნი"


def ex(say, answer, task=None, lines=4, center=False):
    item = {"say": say, "answer": str(answer), "lines": lines, "center": center, "box": True}
    if task:
        item["task"] = task
    return item


def divs_of(n):
    return [d for d in range(1, n + 1) if n % d == 0]


def is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True


def kind(n):
    if n == 1:
        return "არცერთი"
    return "მარტივი" if is_prime(n) else "შედგენილი"


def factor_parts(n):
    parts = []
    x = n
    d = 2
    while d * d <= x:
        while x % d == 0:
            parts.append(d)
            x //= d
        d += 1
    if x > 1:
        parts.append(x)
    return parts


def factor_plain(n):
    return " × ".join(str(p) for p in factor_parts(n))


def factor_pow(n):
    bits = []
    for p, c in sorted(Counter(factor_parts(n)).items()):
        bits.append(str(p) if c == 1 else str(p) + str(c).translate(SUP))
    return " × ".join(bits)


def count_where(a, b, pred):
    return sum(1 for i in range(a, b + 1) if pred(i))


def finish(items, n, label):
    if len(items) != n:
        raise SystemExit(f"{label}: {len(items)} != {n}")
    seen = set()
    for item in items:
        if not item["answer"] or not item.get("task"):
            raise SystemExit(f"{label}: empty")
        key = item["say"] + "\n" + item["task"]
        if key in seen:
            raise SystemExit(f"{label} duplicate: {item['task']}")
        seen.add(key)
    return items


def parity(n):
    return ex("ლუწია თუ კენტი?", "ლუწი" if n % 2 == 0 else "კენტი", task=str(n), center=True, lines=4)


def yesno(task, ok):
    return ex("უპასუხე: კი ან არა.", "კი" if ok else "არა", task=task, lines=4)


def show_divs(n):
    return ex("ჩაწერე ყველა გამყოფი, პატარიდან.", ", ".join(map(str, divs_of(n))), task=str(n), center=True, lines=4)


def how_many(n):
    return ex("რამდენი გამყოფი აქვს?", str(len(divs_of(n))), task=str(n), center=True, lines=4)


def find(task, answer, check):
    if not check(answer):
        raise SystemExit("ვერ მოწმდება: " + task)
    return ex("იპოვე რიცხვი.", str(answer), task=task, lines=5)


def easy_1():
    items = [parity(n) for n in (18, 27, 100, 45, 2, 9)]
    items += [
        yesno("36 იყოფა 3-ზე?", 36 % 3 == 0),
        yesno("25 იყოფა 2-ზე?", 25 % 2 == 0),
        yesno("40 იყოფა 10-ზე?", 40 % 10 == 0),
        yesno("48 იყოფა 5-ზე?", 48 % 5 == 0),
        yesno("81 იყოფა 9-ზე?", 81 % 9 == 0),
        yesno("14 იყოფა 3-ზე?", 14 % 3 == 0),
    ]
    items += [show_divs(n) for n in (12, 18, 7, 20, 9, 16)]
    items += [how_many(n) for n in (15, 8, 11, 24, 1, 10)]
    items += [
        find("უმცირესი ორნიშნა რიცხვი, რომელიც 5-ის ჯერადია.", 10, lambda n: n == 10),
        find("უდიდესი ერთნიშნა ლუწი რიცხვი.", 8, lambda n: n == 8),
        ex("დაწერე ეს ჯერადი.", "28", task="4 × 7", center=True, lines=4),
        find("13-ის შემდეგ პირველი ლუწი რიცხვი.", 14, lambda n: n == 14),
        find("10-ის შემდეგ პირველი 4-ის ჯერადი.", 12, lambda n: n == 12),
        ex("იპოვე ციფრთა ჯამი.", "9", task="27", center=True, lines=4),
    ]
    return finish(items, 30, "1 easy")


def hard_1():
    s = "იპოვე რიცხვი."
    items = [
        ex(s, "10", task="უმცირესი ორნიშნა რიცხვი, რომელიც იყოფა 2-ზე და 5-ზე.", lines=5),
        ex(s, str(count_where(1, 20, lambda i: i % 2 == 0)), task="1-დან 20-ის ჩათვლით ლუწი რიცხვი რამდენია?", lines=5),
        ex(s, str(count_where(1, 30, lambda i: i % 5 == 0)), task="1-დან 30-ის ჩათვლით 5-ის ჯერადი რამდენია?", lines=5),
        ex(s, str(len(divs_of(36))), task="36-ის გამყოფი რამდენია?", lines=5),
        ex(s, "10", task="ორი მომდევნო ლუწის ჯამია 22. პატარა რამდენია?", lines=5),
        ex(s, "12", task="უმცირესი ორნიშნა რიცხვი, რომელიც იყოფა 2-ზე და 3-ზე.", lines=5),
        ex(s, "99", task="100-ზე ნაკლები უდიდესი რიცხვი, რომელიც 9-ის ჯერადია.", lines=5),
        ex(s, "0", task="2□4 იყოფა 3-ზე. ჩაწერე უმცირესი ასეთი ციფრი □.", lines=5),
        ex(s, "5", task="4□0 იყოფა 9-ზე. □ რამდენია?", lines=5),
        ex(s, str(sum(divs_of(18))), task="18-ის გამყოფების ჯამი რამდენია?", lines=5),
        ex(s, "13", task="2 × n = 26. n რამდენია?", center=True, lines=5),
        ex(s, "10", task="2 × n − 1 = 19. n რამდენია?", center=True, lines=5),
        ex(s, "30", task="ლუწ რიცხვს დაემატა 1 და გახდა 31. საწყისი რიცხვი რამდენია?", lines=5),
        ex(s, "7", task="რიცხვი გავამრავლეთ 6-ზე და მივიღეთ 42. საწყისი რამდენია?", lines=5),
        ex(s, "24", task="48-ის უდიდესი გამყოფი, რომელიც 48-ზე ნაკლებია.", lines=5),
        ex(s, str(count_where(1, 40, lambda i: i % 10 == 0)), task="1-დან 40-ის ჩათვლით 10-ის ჯერადი რამდენია?", lines=5),
        ex("რამდენია? თუ არ აქვს, დაწერე 0.", "0", task="45-ის ლუწი გამყოფი რამდენია?", lines=4),
        ex(s, str(len(divs_of(60))), task="60-ის გამყოფი რამდენია?", lines=5),
        ex(s, "100", task="უმცირესი სამნიშნა ლუწი რიცხვი.", lines=4),
        ex(s, "95", task="უდიდესი ორნიშნა კენტი რიცხვი, რომელიც 5-ის ჯერადია.", lines=5),
        ex(s, str(sum(divs_of(27))), task="27-ის გამყოფების ჯამი რამდენია?", lines=5),
        ex("ლუწია თუ კენტი?", "ლუწი", task="რიცხვი 8-ჯერ მეტია 3-ზე. ნამრავლი ლუწია თუ კენტი?", lines=4),
        ex("ლუწია თუ კენტი?", "ლუწი", task="ორი კენტი რიცხვის ჯამი ლუწია თუ კენტი?", lines=4),
        ex("ლუწია თუ კენტი?", "კენტი", task="ლუწი და კენტი რიცხვის ჯამი ლუწია თუ კენტი?", lines=4),
        ex(s, "5", task="2□ იყოფა 2-ზე. ასეთი ციფრი □ რამდენია?", lines=5),
        ex(s, "2", task="15□ იყოფა 5-ზე. ასეთი ციფრი □ რამდენია?", lines=5),
        ex(s, str(count_where(1, 12, lambda i: i % 3 == 0)), task="1-დან 12-ის ჩათვლით 3-ის ჯერადი რამდენია?", lines=5),
        ex(s, str(sum(divs_of(16))), task="16-ის გამყოფების ჯამი რამდენია?", lines=5),
        ex(s, "8", task="გამყოფები ზუსტად ეს არის: 1, 2, 4, 8. რიცხვი რამდენია?", lines=5),
        ex(s, "72", task="9-ის ჯერადია და 70-სა და 80-ს შორისაა. უმცირესი ასეთი რიცხვი.", lines=5),
    ]
    assert items[7]["answer"] == "0" and 204 % 3 == 0
    assert items[8]["answer"] == "5" and 450 % 9 == 0
    assert items[1]["answer"] == "10"
    assert items[4]["answer"] == "10" and 10 + 12 == 22
    return finish(items, 30, "1 hard")


def third_1():
    s = "იპოვე რიცხვი."
    items = [
        ex(s, str(count_where(1, 100, lambda i: i % 2 == 0)), task="1-დან 100-ის ჩათვლით ლუწი რიცხვი რამდენია?", lines=4),
        ex(s, str(count_where(1, 100, lambda i: i % 5 == 0)), task="1-დან 100-ის ჩათვლით 5-ის ჯერადი რამდენია?", lines=4),
        ex(s, str(count_where(1, 100, lambda i: i % 10 == 0)), task="1-დან 100-ის ჩათვლით 10-ის ჯერადი რამდენია?", lines=4),
        ex(s, str(count_where(1, 100, lambda i: i % 2 == 0 and i % 5 == 0)), task="1-დან 100-ის ჩათვლით რამდენი რიცხვი იყოფა 2-ზეც და 5-ზეც?", lines=4),
        ex(s, str(len(divs_of(84))), task="84-ის გამყოფი რამდენია?", lines=4),
        ex(s, str(len(divs_of(96))), task="96-ის გამყოფი რამდენია?", lines=4),
        ex(s, "0", task="18□ იყოფა 9-ზე. ჩაწერე უმცირესი ასეთი ციფრი □.", lines=4),
        ex(s, "8", task="სამი მომდევნო რიცხვის ჯამია 24. შუა რიცხვი რამდენია?", lines=4),
        ex(s, "16", task="სამი მომდევნო ლუწის ჯამია 48. შუა რიცხვი რამდენია?", lines=4),
        ex(s, "18", task="უმცირესი ორნიშნა რიცხვი, რომელიც 2-ისაც არის ჯერადი და 9-ისაც.", lines=4),
        ex(s, str(sum(divs_of(36))), task="36-ის გამყოფების ჯამი რამდენია?", lines=4),
        ex(s, "30", task="უმცირესი ორნიშნა რიცხვი, რომელიც იყოფა 2-ზე, 3-ზე და 5-ზე.", lines=4),
        yesno("720 იყოფა 2-ზე?", 720 % 2 == 0),
        yesno("720 იყოფა 5-ზე?", 720 % 5 == 0),
        ex(s, str(len(divs_of(19))), task="19-ის გამყოფი რამდენია?", lines=4),
        ex(s, str(len(divs_of(1))), task="1-ის გამყოფი რამდენია?", lines=4),
        ex(s, str(sum(1 for d in divs_of(48) if d % 2 == 0)), task="48-ის ლუწი გამყოფი რამდენია?", lines=4),
        ex(s, "90", task="უდიდესი ორნიშნა რიცხვი, რომელიც იყოფა 2-ზე და 9-ზე.", lines=4),
        ex(s, "0", task="4□2 იყოფა 3-ზე. ჩაწერე უმცირესი ასეთი ციფრი □.", lines=4),
        ex(s, str(sum(divs_of(25))), task="25-ის გამყოფების ჯამი რამდენია?", lines=4),
    ]
    assert 180 % 9 == 0 and 402 % 3 == 0 and 7 + 8 + 9 == 24 and 14 + 16 + 18 == 48
    return finish(items, 20, "1 third")


def plus_1():
    s = "იპოვე რიცხვი."
    both = count_where(1, 60, lambda i: i % 2 == 0 or i % 5 == 0)
    items = [
        ex(s, str(both), task="1-დან 60-ის ჩათვლით რამდენი რიცხვი იყოფა 2-ზე ან 5-ზე?", lines=4),
        ex(s, str(len(divs_of(120))), task="120-ის გამყოფი რამდენია?", lines=4),
        ex(s, str(len(divs_of(180))), task="180-ის გამყოფი რამდენია?", lines=4),
        ex(s, "666", task="სამი ერთნაირი ციფრისგან შედგენილი რიცხვის ციფრთა ჯამია 18. რიცხვი რამდენია?", lines=4),
        ex(s, "2", task="2□5 იყოფა 3-ზეც და 5-ზეც. ჩაწერე უმცირესი ასეთი ციფრი □.", lines=4),
        ex(s, "10", task="ოთხი მომდევნო რიცხვის ჯამია 46. უმცირესი რამდენია?", lines=4),
        ex(s, str(sum(divs_of(96))), task="96-ის გამყოფების ჯამი რამდენია?", lines=4),
        ex(s, "120", task="უმცირესი სამნიშნა რიცხვი, რომელიც იყოფა 2-ზე, 3-ზე და 5-ზე.", lines=4),
        ex(s, str(count_where(1, 50, lambda i: i % 9 == 0)), task="1-დან 50-ის ჩათვლით 9-ის ჯერადი რამდენია?", lines=4),
        ex(s, "6", task="36-სა და 48-ს რამდენი საერთო გამყოფი აქვთ?", lines=4),
        ex(s, "4", task="5□0 იყოფა 9-ზე. □ რამდენია?", lines=4),
        ex("ლუწია თუ კენტი?", "ლუწი", task="ლუწი რიცხვი გავამრავლეთ კენტზე. ნამრავლი ლუწია თუ კენტი?", lines=4),
        ex("ლუწია თუ კენტი?", "კენტი", task="კენტი რიცხვი გავამრავლეთ კენტზე. ნამრავლი ლუწია თუ კენტი?", lines=4),
        ex(s, str(count_where(1, 24, is_prime)), task="1-დან 24-ის ჩათვლით რამდენ რიცხვს აქვს ზუსტად ორი გამყოფი?", lines=4),
        ex(s, str(sum(divs_of(28))), task="28-ის გამყოფების ჯამი რამდენია?", lines=4),
        ex(s, "990", task="უდიდესი სამნიშნა ლუწი რიცხვი, რომელიც 5-ის ჯერადია.", lines=4),
        ex(s, str(len(divs_of(81))), task="81-ის გამყოფი რამდენია?", lines=4),
        ex(s, "0", task="45□ იყოფა 9-ზე. ჩაწერე უმცირესი ასეთი ციფრი □.", lines=4),
        ex(s, "17", task="ორი მომდევნო კენტის ჯამია 36. პატარა რამდენია?", lines=4),
        ex(s, str(len(divs_of(64))), task="64-ის გამყოფი რამდენია?", lines=4),
    ]
    common = [d for d in divs_of(36) if 48 % d == 0]
    assert len(common) == 6
    assert 225 % 15 == 0 and 10 + 11 + 12 + 13 == 46 and 17 + 19 == 36
    assert 540 % 9 == 0 and 450 % 9 == 0 and 6 + 6 + 6 == 18
    return finish(items, 20, "1 plus")


def easy_2():
    say = "მარტივია, შედგენილია თუ არცერთი?"
    nums = (2, 9, 1, 17, 15, 4, 23, 27, 21, 29)
    items = [ex(say, kind(n), task=str(n), center=True, lines=4) for n in nums]
    fac = "დაშალე მარტივ მამრავლებად."
    items += [ex(fac, factor_plain(n), task=str(n), center=True, lines=4) for n in (12, 18, 30, 8, 45, 20, 28, 50)]
    small = "უმცირესი მარტივი გამყოფი რამდენია?"
    items += [ex(small, str(factor_parts(n)[0]), task=str(n), center=True, lines=4) for n in (15, 21, 35, 22, 33, 77)]
    many = "დაშლაში რამდენი მამრავლია?"
    items += [ex(many, str(len(factor_parts(n))), task=str(n), center=True, lines=4) for n in (12, 16, 9, 4, 36, 42)]
    return finish(items, 30, "2 easy")


def hard_2():
    s = "იპოვე რიცხვი."
    items = [
        ex(s, "12", task="2 × 2 × 3 =", center=True, lines=4),
        ex(s, "24", task="2³ × 3 =", center=True, lines=4),
        ex(s, "20", task="2² × 5 =", center=True, lines=4),
        ex(s, "75", task="3 × 5 × 5 =", center=True, lines=4),
        ex(s, "42", task="2 × 3 × 7 =", center=True, lines=4),
        ex(s, "96", task="2⁵ × 3 =", center=True, lines=4),
        ex(s, "49", task="7 × 7 =", center=True, lines=4),
        ex(s, "36", task="2² × 3² =", center=True, lines=4),
        ex(s, "17", task="2 × □ = 34 და □ მარტივია. □ რამდენია?", center=True, lines=4),
        ex(s, "17", task="3 × □ = 51 და □ მარტივია. □ რამდენია?", center=True, lines=4),
        ex(s, "13", task="5 × □ = 65 და □ მარტივია. □ რამდენია?", center=True, lines=4),
        ex(s, "7", task="2² × □ = 28 და □ მარტივია. □ რამდენია?", center=True, lines=4),
        ex(s, "4", task="2-ის ხარისხი გავამრავლეთ 3-ზე და მივიღეთ 48. მაჩვენებელი რამდენია?", lines=4),
        ex(s, "5", task="2-ის რომელ ხარისხს უდრის 32? მაჩვენებელი რამდენია?", lines=4),
        ex(s, "4", task="3-ის რომელ ხარისხს უდრის 81? მაჩვენებელი რამდენია?", lines=4),
        ex(s, "2", task="უმცირესი მარტივი რიცხვი.", lines=4),
        ex(s, "4", task="უმცირესი შედგენილი რიცხვი.", lines=4),
        ex(s, "2", task="ერთადერთი ლუწი მარტივი რიცხვი.", lines=4),
        ex("მარტივია, შედგენილია თუ არცერთი?", "არცერთი", task="1", center=True, lines=4),
        ex("მარტივია, შედგენილია თუ არცერთი?", "შედგენილი", task="5 × 7", center=True, lines=4),
        ex(s, "3", task="30-ის რამდენი განსხვავებული მარტივი გამყოფი აქვს?", lines=4),
        ex(s, "2", task="12-ის რამდენი განსხვავებული მარტივი გამყოფი აქვს?", lines=4),
        ex(s, "40", task="2 × 2 × 2 × 5 =", center=True, lines=4),
        ex(s, "18", task="3² × 2 =", center=True, lines=4),
        ex(s, "2", task="36-ის უმცირესი მარტივი გამყოფი.", lines=4),
        ex(s, "100", task="2² × 5² =", center=True, lines=4),
        ex(s, "4", task="უმცირესი რიცხვი, რომელსაც ზუსტად სამი გამყოფი აქვს.", lines=4),
        ex(s, "19", task="20-ზე ნაკლები უდიდესი მარტივი რიცხვი.", lines=4),
        ex(s, "210", task="2 × 3 × 5 × 7 =", center=True, lines=4),
        ex(s, "121", task="11 × 11 =", center=True, lines=4),
    ]
    assert 2 ** 4 * 3 == 48 and 3 ** 4 == 81 and len(divs_of(4)) == 3
    return finish(items, 30, "2 hard")


def third_2():
    s = "იპოვე რიცხვი."
    items = [
        ex(s, "72", task="2³ × 3² =", center=True, lines=4),
        ex(s, "60", task="2² × 3 × 5 =", center=True, lines=4),
        ex(s, "54", task="3³ × 2 =", center=True, lines=4),
        ex(s, "4", task="2-ის ხარისხი გავამრავლეთ 5-ზე და მივიღეთ 80. მაჩვენებელი რამდენია?", lines=4),
        ex(s, "3", task="2 გავამრავლეთ 3-ის ხარისხზე და მივიღეთ 54. მაჩვენებელი რამდენია?", lines=4),
        ex("დაშალე ხარისხებით.", factor_pow(96), task="96", center=True, lines=4),
        ex("დაშალე ხარისხებით.", factor_pow(180), task="180", center=True, lines=4),
        ex("დაშალე ხარისხებით.", factor_pow(84), task="84", center=True, lines=4),
        ex(s, "30", task="უმცირესი რიცხვი, რომელსაც ზუსტად სამი განსხვავებული მარტივი გამყოფი აქვს.", lines=4),
        ex("ლუწია თუ კენტი?", "ლუწი", task="2 × 2 × 3 × 5. ნამრავლი ლუწია თუ კენტი?", lines=4),
        ex("მარტივია, შედგენილია თუ არცერთი?", kind(49), task="49", center=True, lines=4),
        ex("მარტივია, შედგენილია თუ არცერთი?", kind(97), task="97", center=True, lines=4),
        ex("მარტივია, შედგენილია თუ არცერთი?", kind(91), task="91", center=True, lines=4),
        ex(s, str(count_where(1, 20, is_prime)), task="1-დან 20-ის ჩათვლით მარტივი რიცხვი რამდენია?", lines=4),
        ex(s, "144", task="2⁴ × 3² =", center=True, lines=4),
        ex(s, "13", task="□ × 7 = 91 და □ მარტივია. □ რამდენია?", center=True, lines=4),
        ex(s, "4", task="48 = 2-ის ხარისხი × 3. მაჩვენებელი რამდენია?", lines=4),
        ex("დაწერე ორი მარტივი მამრავლი.", "7 × 11", task="ორი მარტივის ნამრავლია 77.", lines=4),
        ex("დაშალე ხარისხებით.", factor_pow(100), task="100", center=True, lines=4),
        ex(s, "9", task="უმცირესი კენტი შედგენილი რიცხვი.", lines=4),
    ]
    assert factor_pow(96) == "2⁵ × 3" and factor_pow(100) == "2² × 5²"
    assert is_prime(97) and not is_prime(91) and 7 * 13 == 91
    return finish(items, 20, "2 third")


def plus_2():
    s = "იპოვე რიცხვი."
    items = [
        ex(s, "120", task="2³ × 3 × 5 =", center=True, lines=4),
        ex(s, "180", task="2² × 3² × 5 =", center=True, lines=4),
        ex(s, "225", task="3² × 5² =", center=True, lines=4),
        ex(s, "5", task="2-ის ხარისხი × 3² = 288. მაჩვენებელი რამდენია?", lines=4),
        ex(s, "2", task="2² × 3-ის ხარისხი × 5 = 180. 3-ის მაჩვენებელი რამდენია?", lines=4),
        ex(s, str(count_where(1, 30, is_prime)), task="1-დან 30-ის ჩათვლით მარტივი რიცხვი რამდენია?", lines=4),
        ex(s, "4", task="210-ის რამდენი განსხვავებული მარტივი გამყოფი აქვს?", lines=4),
        ex(s, str(len(factor_parts(36))), task="36-ის დაშლაში რამდენი მამრავლია, გამეორების ჩათვლით?", lines=4),
        ex(s, "60", task="რომლის მარტივი დაშლაც არის 2² × 3 × 5. რიცხვი რამდენია?", lines=4),
        ex(s, "3", task="7-ის რომელ ხარისხს უდრის 343? მაჩვენებელი რამდენია?", lines=4),
        ex("მარტივია, შედგენილია თუ არცერთი?", kind(121), task="121", center=True, lines=4),
        ex(s, "7", task="2 × □ × 5 = 70. □ რამდენია?", center=True, lines=4),
        ex(s, "3", task="96-ის უდიდესი მარტივი გამყოფი.", lines=4),
        ex(s, "2", task="84-ის უმცირესი მარტივი გამყოფი.", lines=4),
        ex("ლუწია თუ კენტი?", "ლუწი", task="2 × 5 × 11. ნამრავლი ლუწია თუ კენტი?", lines=4),
        ex("დაშალე ხარისხებით.", factor_pow(45), task="45", center=True, lines=4),
        ex(s, "6", task="64 = 2-ის ხარისხი. მაჩვენებელი რამდენია?", lines=4),
        ex(s, "8", task="1-დან 15-ის ჩათვლით შედგენილი რიცხვი რამდენია?", lines=4),
        ex(s, "200", task="2³ × 5² =", center=True, lines=4),
        ex(s, "29", task="30-ზე ნაკლები უდიდესი მარტივი რიცხვი.", lines=4),
    ]
    assert 2 ** 5 * 9 == 288 and 4 * 9 * 5 == 180 and 7 ** 3 == 343
    assert factor_pow(45) == "3² × 5" and len(factor_parts(210)) == 4
    composites = count_where(1, 15, lambda n: n > 1 and not is_prime(n))
    assert composites == 8
    return finish(items, 20, "2 plus")


def place(dist, radius):
    if dist < radius:
        return "შიგნით"
    if dist == radius:
        return "წრეწირზე"
    return "გარეთ"


def easy_3():
    items = []
    length = "იპოვე სიგრძე."
    for radius, diam in ((4, 8), (7, 14), (10, 20), (1, 2), (12, 24)):
        items.append(ex(length, str(diam), task=f"რადიუსი {radius} სმ-ია. დიამეტრი რამდენი სმ-ია?", lines=4))
    for diam, radius in ((18, 9), (6, 3), (30, 15), (14, 7), (22, 11)):
        items.append(ex(length, str(radius), task=f"დიამეტრი {diam} სმ-ია. რადიუსი რამდენი სმ-ია?", lines=4))
    where = "სად არის წერტილი: შიგნით, წრეწირზე თუ გარეთ?"
    for dist, radius in ((4, 6), (6, 6), (9, 6), (10, 10), (1, 5), (15, 8), (12, 12), (3, 9)):
        items.append(ex(where, place(dist, radius), task=f"რადიუსი {radius} სმ-ია. წერტილი ცენტრიდან {dist} სმ-ზეა.", lines=4))
    name = "რა ჰქვია?"
    items += [
        ex(name, "დიამეტრი", task="ქორდა, რომელიც ცენტრზე გადის.", lines=3),
        ex(name, "რადიუსი", task="მონაკვეთი ცენტრიდან წრეწირის წერტილამდე.", lines=3),
        ex(name, "ქორდა", task="მონაკვეთი, რომელიც წრეწირის ორ წერტილს აერთებს.", lines=3),
        ex(name, "წრე", task="წრეწირი თავის შიგნითა მხარესთან ერთად.", lines=3),
        ex(name, "სექტორი", task="ორი რადიუსი და მათ შორის მოქცეული რკალი.", lines=3),
        ex(name, "რკალი", task="წრეწირის ნაწილი.", lines=3),
        ex(name, "ცენტრი", task="წერტილი, საიდანაც წრეწირის ყველა წერტილი თანაბრადაა დაშორებული.", lines=4),
        ex(name, "დიამეტრი", task="წრეწირის ყველაზე გრძელი ქორდა.", lines=3),
    ]
    items += [
        yesno("ერთი წრეწირის ყველა რადიუსი ტოლია?", True),
        yesno("დიამეტრი ორ რადიუსს უდრის?", True),
        yesno("ყველა ქორდა დიამეტრია?", False),
        yesno("წერტილი, რომელიც ცენტრიდან რადიუსზე შორსაა, წრეწირზე დგას?", False),
    ]
    return finish(items, 30, "3 easy")


def hard_3():
    s = "იპოვე სიგრძე."
    where = "სად არის წერტილი: შიგნით, წრეწირზე თუ გარეთ?"
    items = [
        ex(s, "12", task="რადიუსი 6 სმ-ია. დიამეტრი რამდენი სმ-ია?", lines=4),
        ex(s, "8", task="დიამეტრი 16 სმ-ია. რადიუსი რამდენი სმ-ია?", lines=4),
        ex(s, "7", task="რადიუსი 5 სმ-ით გაიზარდა და გახდა 12 სმ. თავიდან რამდენი იყო?", lines=4),
        ex(s, "24", task="დიამეტრი 20 სმ იყო. რადიუსი 2 სმ-ით გაიზარდა. ახალი დიამეტრი რამდენია?", lines=5),
        ex(s, "14", task="A, O და B ერთ წრფეზეა, O შუაშია. OA = OB = 7 სმ. AB რამდენი სმ-ია?", lines=5),
        ex("მოკლეა თუ გრძელი?", "მოკლე", task="რადიუსი 9 სმ-ია, ქორდა კი 9 სმ. ქორდა დიამეტრზე მოკლეა თუ გრძელი?", lines=4),
        ex(s, "16", task="რადიუსი 8 სმ-ია. უდიდესი ქორდა რამდენი სმ-ია?", lines=4),
        ex(where, place(11, 11), task="რადიუსი 11 სმ-ია. წერტილი ცენტრიდან 11 სმ-ზეა.", lines=4),
        ex(where, place(7, 4), task="რადიუსი 4 სმ-ია. წერტილი ცენტრიდან 7 სმ-ზეა.", lines=4),
        ex(where, place(10, 15), task="რადიუსი 15 სმ-ია. წერტილი ცენტრიდან 10 სმ-ზეა.", lines=4),
        ex(s, "26", task="რადიუსი 13 სმ-ია. დიამეტრი რამდენი სმ-ია?", lines=4),
        ex(s, "6", task="ყველა რადიუსი ტოლია. ერთი რადიუსი 6 სმ-ია. მეორე რამდენი სმ-ია?", lines=4),
        ex(s, "5", task="რადიუსი 5 სმ-ია. დიამეტრი რადიუსზე რამდენი სმ-ით გრძელია?", lines=4),
        ex(s, "12", task="დიამეტრი 24 სმ-ია. ის რადიუსზე რამდენი სმ-ით გრძელია?", lines=4),
        ex(s, "6", task="რადიუსი 3 სმ-ია. დიამეტრი რამდენი სმ-ია?", lines=4),
        ex(where, place(0, 5), task="რადიუსი 5 სმ-ია. წერტილი თვით ცენტრია.", lines=4),
        ex(s, "16", task="რადიუსი 4 სმ იყო და გაორმაგდა. ახალი დიამეტრი რამდენი სმ-ია?", lines=4),
        ex(s, "5", task="დიამეტრი 20 სმ იყო და განახევრდა. ახალი რადიუსი რამდენი სმ-ია?", lines=4),
        ex(s, "9", task="OA რადიუსია და 9 სმ-ია. OC-ც რადიუსია. OC რამდენი სმ-ია?", lines=4),
        yesno("ქორდა 10 სმ-ია და დიამეტრიც 10 სმ. ეს ქორდა დიამეტრია?", True),
        yesno("რადიუსი 6 სმ-ია. შეიძლება თუ არა ქორდა იყოს 13 სმ?", False),
        yesno("რადიუსი 8 სმ-ია. შეიძლება თუ არა ქორდა იყოს 8 სმ?", True),
        ex(s, "4", task="ორი წრეა. რადიუსებია 3 სმ და 5 სმ. დიდის დიამეტრი პატარას დიამეტრზე რამდენი სმ-ით გრძელია?", lines=5),
        ex(s, "15", task="რადიუსი 5 სმ-ია. სამი რადიუსის ჯამი რამდენი სმ-ია?", lines=4),
        ex(s, "5", task="დიამეტრი 10 სმ-ია. რადიუსი რამდენი სმ-ია?", lines=4),
        ex(where, place(8, 6), task="რადიუსი 6 სმ-ია. წერტილი რადიუსზე 2 სმ-ით შორსაა.", lines=4),
        ex(where, place(7, 10), task="რადიუსი 10 სმ-ია. წერტილი რადიუსზე 3 სმ-ით ახლოსაა.", lines=4),
        ex(s, "18", task="დიამეტრის ნახევარი 9 სმ-ია. დიამეტრი რამდენი სმ-ია?", lines=4),
        ex(s, "22", task="რადიუსი 11 სმ-ია. უდიდესი ქორდა რამდენი სმ-ია?", lines=4),
        ex("რა ჰქვია?", "რადიუსი", task="მონაკვეთი ცენტრიდან ქორდის ბოლომდე. ქორდის ბოლო წრეწირზეა.", lines=4),
    ]
    return finish(items, 30, "3 hard")


def third_3():
    s = "იპოვე სიგრძე."
    where = "სად არის წერტილი: შიგნით, წრეწირზე თუ გარეთ?"
    items = [
        ex(s, "12", task="რადიუსი 6 სმ-ია. დიამეტრი რამდენი სმ-ია?", lines=4),
        ex(s, "9", task="დიამეტრი 18 სმ-ია. რადიუსი რამდენი სმ-ია?", lines=4),
        ex(s, "18", task="რადიუსი 5 სმ იყო და 4 სმ-ით გაიზარდა. ახალი დიამეტრი რამდენია?", lines=4),
        ex(where, place(8, 8), task="რადიუსი 8 სმ-ია. წერტილი ცენტრიდან 8 სმ-ზეა.", lines=4),
        ex(s, "18", task="რადიუსი 9 სმ-ია. უდიდესი ქორდა რამდენი სმ-ია?", lines=4),
        yesno("დიამეტრი 14 სმ-ია. შეიძლება თუ არა ქორდა იყოს 15 სმ?", False),
        yesno("ორივე წრეს რადიუსი 4 სმ აქვს. რადიუსები ტოლია?", True),
        ex("რა ჰქვია?", "დიამეტრი", task="A, O და B ერთ წრფეზეა, O შუაშია და OA = OB. AB რა არის?", lines=4),
        ex(s, "8", task="რადიუსი 8 სმ-ია. დიამეტრი რადიუსზე რამდენი სმ-ით გრძელია?", lines=4),
        ex(s, "18", task="რადიუსი 6 სმ-ია. სამი რადიუსის ჯამი რამდენი სმ-ია?", lines=4),
        ex(s, "30", task="რადიუსი 15 სმ-ია. დიამეტრი რამდენი სმ-ია?", lines=4),
        ex(s, "20", task="რადიუსი 5 სმ იყო. ახალი რადიუსი ძველ დიამეტრს უდრის. ახალი დიამეტრი რამდენია?", lines=5),
        ex(where, place(11, 9), task="რადიუსი 9 სმ-ია. წერტილი რადიუსზე 2 სმ-ით შორსაა.", lines=4),
        ex(s, "6", task="დიამეტრის ნახევარი 6 სმ-ია. რადიუსი რამდენი სმ-ია?", lines=4),
        ex("რა ჰქვია?", "დიამეტრი", task="ქორდა ცენტრზე გადის.", lines=3),
        ex(s, "2", task="სექტორს რამდენი რადიუსი აქვს?", lines=3),
        ex(where, place(0, 20), task="რადიუსი 20 სმ-ია. წერტილი თვით ცენტრია.", lines=4),
        ex(s, "10", task="რადიუსებია 12 სმ და 7 სმ. დიდის დიამეტრი პატარას დიამეტრზე რამდენი სმ-ით გრძელია?", lines=5),
        yesno("რადიუსი 13 სმ-ია. შეიძლება თუ არა ქორდა იყოს 26 სმ?", True),
        ex(s, "10", task="OA = 5 სმ და O შუაშია A-სა და B-ს შორის. AB რამდენი სმ-ია?", lines=4),
    ]
    return finish(items, 20, "3 third")


def plus_3():
    s = "იპოვე სიგრძე."
    where = "სად არის წერტილი: შიგნით, წრეწირზე თუ გარეთ?"
    items = [
        ex(s, "4", task="რადიუსი 8 სმ იყო. დიამეტრი განახევრდა. ახალი რადიუსი რამდენი სმ-ია?", lines=4),
        ex(where, "წრეწირზე", task="რადიუსი 10 სმ-ია. წერტილი ჯერ 3 სმ-ზე იყო, მერე 10 სმ-ზე გაჩერდა. ბოლოს სად არის?", lines=5),
        yesno("რადიუსი 6 სმ-ია და ქორდაც 6 სმ. ეს ქორდა დიამეტრია?", False),
        ex(s, "15", task="რადიუსი 5 სმ-ია. რადიუსისა და დიამეტრის ჯამი რამდენი სმ-ია?", lines=4),
        ex(s, "6", task="რადიუსი 3 სმ-ით გაიზარდა. დიამეტრი რამდენი სმ-ით გაიზარდა?", lines=4),
        ex(s, "2", task="დიამეტრი 4 სმ-ით შემცირდა. რადიუსი რამდენი სმ-ით შემცირდა?", lines=4),
        ex("რა ჰქვია?", "ქორდა", task="ორი წერტილი წრეწირზეა. მათი შემაერთებელი მონაკვეთი ცენტრზე არ გადის.", lines=4),
        ex("რა ჰქვია?", "დიამეტრი", task="იგივე მონაკვეთი ცენტრზე რომ გადიოდეს, რა იქნებოდა?", lines=4),
        ex(s, "4", task="რადიუსი 4 სმ-ია. დიამეტრი ამ მანძილზე რამდენი სმ-ით გრძელია?", lines=4),
        ex(s, "15", task="უდიდესი ქორდა 30 სმ-ია. რადიუსი რამდენი სმ-ია?", lines=4),
        ex(where, place(12, 11), task="რადიუსი 11 სმ-ია. წერტილი ცენტრიდან 12 სმ-ზეა.", lines=4),
        ex(s, "7", task="რადიუსი 7 სმ-ია. სამი რადიუსი დიამეტრზე რამდენი სმ-ით მეტია?", lines=4),
        ex(s, "12", task="OA = 6 სმ და AB დიამეტრია, O კი შუაშია. AB რამდენი სმ-ია?", lines=4),
        ex("რა ჰქვია ტოლი?", "რადიუსის", task="რადიუსი 10 სმ-ია და ქორდაც 10 სმ. ქორდა რადიუსის ტოლია თუ დიამეტრის?", lines=4),
        ex(where, place(9, 9), task="რადიუსი 9 სმ-ია. წერტილი ცენტრიდან 9 სმ-ზეა.", lines=4),
        ex(s, "50", task="დიამეტრი 100 სმ-ია. რადიუსი რამდენი სმ-ია?", lines=4),
        ex(s, "24", task="რადიუსი 6 სმ-ია. ორი დიამეტრის ჯამი რამდენი სმ-ია?", lines=4),
        ex("რა ნაწილია?", "მეოთხედი", task="რადიუსის ნახევარი დიამეტრის რა ნაწილია?", lines=4),
        ex(where, place(10, 5), task="რადიუსი 5 სმ-ია. წერტილი ცენტრიდან დიამეტრის ტოლ მანძილზეა.", lines=4),
        ex(s, "14", task="რადიუსი 14 სმ-ია. რადიუსის ტოლი ქორდა უდიდეს ქორდაზე რამდენი სმ-ით მოკლეა?", lines=5),
    ]
    return finish(items, 20, "3 plus")


def book2_packs(pack):
    t1 = "ჯერადი და გამყოფი"
    a1 = "ლუწი და კენტი, ჯერადი, გამყოფი, გაყოფა 2-ზე, 3-ზე, 5-ზე, 9-ზე და 10-ზე."
    t2 = "მარტივი და შედგენილი რიცხვი"
    a2 = "ზუსტად ორი გამყოფი, შედგენილი რიცხვი და მარტივ მამრავლებად დაშლა."
    t3 = "წრეწირი და წრე"
    a3 = "ცენტრი, რადიუსი, ქორდა, დიამეტრი, რკალი, სექტორი და წერტილის ადგილი."
    rows = [
        ("1", "easy", "პირველი", t1, a1, easy_1(), 30, False),
        ("1", "hard", "მეორე", t1, "შედეგი ან წესი მოცემულია. რიცხვამდე ორი ან სამი ნაბიჯით უნდა დაბრუნდე.", hard_1(), 30, False),
        ("1", "third", "მესამე", t1, "ჯერადი, გამყოფი და ციფრის შევსება ერთ სიაშია. სამი ნაბიჯი მაინც.", third_1(), 20, True),
        ("1", "plus", "მესამე+", t1, "იგივე სიაა, ოდნავ მეტი ნაბიჯით: ან-და, საერთო გამყოფი და გრძელი შუალედი.", plus_1(), 20, True),
        ("2", "easy", "პირველი", t2, a2, easy_2(), 30, False),
        ("2", "hard", "მეორე", t2, "დაშლიდან რიცხვი, ან რიცხვიდან გამოტოვებული მარტივი მამრავლი.", hard_2(), 30, False),
        ("2", "third", "მესამე", t2, "ხარისხიანი დაშლა და რამდენიმე მარტივი მამრავლი ერთ სიაშია.", third_2(), 20, True),
        ("2", "plus", "მესამე+", t2, "იგივე სიაა, ოდნავ მეტი ნაბიჯით: სამი მარტივი და დიდი მაჩვენებელი.", plus_2(), 20, True),
        ("3", "easy", "პირველი", t3, a3, easy_3(), 30, False),
        ("3", "hard", "მეორე", t3, "სიგრძე ან ადგილი ორი ფაქტიდან უნდა გამოიტანო.", hard_3(), 30, False),
        ("3", "third", "მესამე", t3, "რადიუსი, დიამეტრი და წერტილის ადგილი ერთ სიაშია.", third_3(), 20, True),
        ("3", "plus", "მესამე+", t3, "იგივე სიაა, ოდნავ მეტი ნაბიჯით: ცვლილება და ნაწილი.", plus_3(), 20, True),
    ]
    return [pack(para, level, kicker, title, "II წიგნი", about, items, count, as_list, BRAND)
            for para, level, kicker, title, about, items, count, as_list in rows]
