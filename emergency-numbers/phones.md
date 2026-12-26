# Official emergency numbers that are not in Android’s or libphonenumber’s public lists

In Jamaica, the police publish 119, and the Fire Brigade publishes 110 for fires and ambulances. Android’s public list of emergency numbers has only 112 for Jamaica.

We compared two public lists with the numbers that official pages give, in the 119 countries of [our list](README.md):

| Public list | Countries where an official number is not there | Numbers |
|---|---|---|
| [libphonenumber](https://github.com/google/libphonenumber), a library that apps use | **13** | 17 |
| [Android’s emergency number database](https://source.android.com/docs/core/connect/emergency-number-db) | **8** | 11 |

Five countries are in both: Chad, Paraguay, Trinidad & Tobago, Vanuatu and Zambia.

## Read this first

**We read files, not phones.** This page does not show that a call fails anywhere.

- A phone also gets emergency numbers from the network, the SIM card and its modem. Android calls its database [“one of the sources”](https://source.android.com/docs/core/connect/emergency-number-db).
- That database can also be updated on the phone. A phone may have a newer one than the public file.
- Android’s code says that [112 and 911 must always be available](https://android.googlesource.com/platform/frameworks/base/+/refs/heads/android17-qpr2-release/telephony/java/android/telephony/emergency/EmergencyNumber.java). With no SIM card, 110 and 119 must be available too, along with others. That includes Jamaica.
- Not there does not mean mistaken. A country can have more than one number that works.

**In an emergency, call the number you know.** Please never call one only to test it.

We could do this because both lists are open. Anyone can read them, check them and ask for a change. We thank the people who keep them up to date.

## libphonenumber: 13 countries, 17 numbers

Apps can ask this library if a number is an emergency number in a country. We read the parts called `emergency` and `expandedEmergency`.

| Country | Is not there | The list has | Official page |
|---|---|---|---|
| Chad | 117 (police) | 17, 18 | [arcep.td](https://arcep.td/affectation_numerotation.html) |
| Ghana | 112 (emergency) | 191, 192, 193, 999 | [nca.org.gh](https://nca.org.gh/2020/03/17/mnos-authorised-to-send-health-education-on-covid-19/) |
| Honduras | 911 (emergency) | 199 | [policianacional.gob.hn](https://policianacional.gob.hn/linea-114/) |
| Kyrgyzstan | 112 (emergency) | 101, 102, 103 | [mchs.gov.kg](https://www.mchs.gov.kg/ru/news/112-omur-saktap-kala-turgan-nomer/) |
| Nigeria | 112 (emergency) | 199 | [ncc.gov.ng](https://ncc.gov.ng/node/1513) |
| Panama | 104 (police) | 911 | [policia.gob.pa](https://www.policia.gob.pa/) |
| Papua New Guinea | 112 (police) | 000, 110, 111 | [rpngc.gov.pg](https://www.rpngc.gov.pg/) |
| Paraguay | 141 (ambulance) | 128, 911 | [mspbs.gov.py](https://www.mspbs.gov.py/) |
| Serbia | 192 (police) | 92, 93, 94, 112 | [srbija.gov.rs](https://www.srbija.gov.rs/vesti/vest.php?id=182468) |
| Trinidad & Tobago | 811 (ambulance) | 988, 990, 999 | [ttps.gov.tt](https://ttps.gov.tt/contact/) |
| Uzbekistan | 102 (police), 103 (ambulance), 112 (emergency) | 01, 02, 03, 001, 002, 003, 050 | [lex.uz](https://lex.uz/docs/-6945899), [oldmy.gov.uz](https://oldmy.gov.uz/ru/life-situations/14) |
| Vanuatu | 111 (police), 1111 (police), 115 (ambulance) | 112 | [trbr.vu](https://www.trbr.vu/attachments/article/91/emergency_numbers.pdf), [police.gov.vu](https://police.gov.vu/contact-us/3-police-emergency) |
| Zambia | 992 (ambulance) | 112, 991, 993, 999 | [zambiapolice.gov.zm](https://zambiapolice.gov.zm/contact-us/) |

- **Panama, Paraguay and Serbia:** 104, 141 and 192 are in the file as short numbers, but not as emergency ones.
- **Serbia:** the page is from December 2012, and announces the new numbers from January 2013. We could not open the page of the Serbian police that day. The [British government](https://www.gov.uk/foreign-travel-advice/serbia/getting-help) also gives 192.
- **Nigeria:** the page is from 2021. Not every state has a call centre for 112.
- **Papua New Guinea:** the government of Canada warns that 112 may not work outside Port Moresby.
- **Vanuatu:** 115 is [ProMedical](https://promedical.vu/), an ambulance service with memberships and donations. The police page lists it, but we do not know of a link with the government. 1111 is the police number of one phone company only. The other uses 111.

## Android: 8 countries, 11 numbers

This list says who answers each number, so we show that too.

| Country | Is not there | The list has | Official page |
|---|---|---|---|
| Azerbaijan | 102 (police), 103 (ambulance) | 112 (everything) | [mia.gov.az](https://www.mia.gov.az/en/), [tabib.gov.az](https://tabib.gov.az/media/xeberler/439) |
| Chad | 117 (police) | 17 (police), 18 (fire) | [arcep.td](https://arcep.td/affectation_numerotation.html) |
| Guatemala | 110 (police) | 120 (police), 123 (ambulance, fire) | [pnc.gob.gt](https://www.pnc.gob.gt/) |
| Jamaica | 119 (police), 110 (ambulance) | 112 (everything) | [jcf.gov.jm](https://jcf.gov.jm/contact/), [jis.gov.jm](https://jis.gov.jm/keep-emergency-numbers-close-says-jfb/) |
| Paraguay | 141 (ambulance) | 911 (everything) | [mspbs.gov.py](https://www.mspbs.gov.py/) |
| Trinidad & Tobago | 811 (ambulance) | 999 (police), 990 (ambulance, fire) | [ttps.gov.tt](https://ttps.gov.tt/contact/) |
| Vanuatu | 1111 (police), 115 (ambulance) | 111 (police), 112 (ambulance), 113 (fire) | [police.gov.vu](https://police.gov.vu/contact-us/3-police-emergency) |
| Zambia | 992 (ambulance) | 991 (police, ambulance), 993 (fire) | [zambiapolice.gov.zm](https://zambiapolice.gov.zm/contact-us/) |

- **Azerbaijan:** the emergency ministry gives 112 as [its own hotline](https://www.fhn.gov.az/en). libphonenumber has 102, 103 and 112.
- **Guatemala:** the police page gives 110 for the police, and 120 for a line called “Línea Morada”.
- **Jamaica:** libphonenumber has both 110 and 119. The page about ambulances is from 2021, and the [Fire Brigade](https://jfb.gov.jm/) shows 110 on its site today.
- **Vanuatu:** 115 is ProMedical, and 1111 is for one phone company, as we say above.

## What this does not prove

- That a phone or an app does not call these numbers. We did not test any.
- That the list of a country is complete. We only looked at the police, ambulances and single emergency numbers, in 119 countries. In 21 of them, we have no number for an ambulance yet.
- That every official page is up to date. Some have no date. The one from Ghana is from 2020.
- That the numbers already in the two lists do not work. We did not check them.

An AI read the files and the official pages. If you see a mistake, please [tell us](https://github.com/openpol-world/openpol/issues/new?template=2-algo-esta-errado.yml).

## What we left out

Some numbers are not there, and we do not count them because there is a reason. The program prints each one with its reason. The main ones:

- 112 and 911 on Android, which its code makes available in every country.
- Germany and Poland. Android took out [110 in Germany](https://github.com/LineageOS/android_packages_services_Telephony/commit/51b3b3644b) and [some numbers in Poland](https://github.com/LineageOS/android_packages_services_Telephony/commit/422f38719b) on purpose. We read this in the copy of the history that LineageOS keeps.
- South Africa. Android does not have 10111 for the police or 10177 for an ambulance. It has 112, which the [government gives for mobile phones](https://www.tourism.gov.za/Pages/Safety--Travel-Tips-Info.aspx).
- Other European countries where Android has 112, the European emergency number.
- Numbers of one hospital or one region.
- Numbers that we only read on a page of another government.

## Check it yourself

You need [Node](https://nodejs.org) 24. From the top folder of this project:

```
node emergency-numbers/compare.mjs
```

It reads both lists from the internet and compares them with [`numbers.json`](numbers.json). Then it prints the rows above. Add `--latest` to compare with the lists as they are today.

What we read on 26 December 2026:

- **libphonenumber:** [`ShortNumberMetadata.xml`](https://github.com/google/libphonenumber/blob/9c0e0539bbf0d8e698305a98cc3fe40ea597b8c9/resources/ShortNumberMetadata.xml), commit `9c0e053`, 23 December 2026.
- **Android:** [`eccdata.txt`](https://android.googlesource.com/platform/packages/services/Telephony/+/4e887b7f5bf0e2e8a3b07449477a0c02b1da9ce4/ecc/input/eccdata.txt), commit `4e887b7`, 12 October 2026. This is the branch `android17-qpr2-release`. The public `main` branch is older, from March 2025. The differences between the two do not change our count.

We opened the official pages that day too.

## Help fix it

If you live in one of these countries, you are the best person to ask for the change.

1. **Check that it is still not there.** Run the program with `--latest`.
2. **Open the official page yourself.** If it says something else, trust the page, not us.
3. **Look for an earlier request.** If there is one, add what you know to it, and do not open another.
4. **Send one request, for your country only.** Say what you read and what you did not test. If an AI helped you, say so.

| | libphonenumber | Android |
|---|---|---|
| Where | [Google Issue Tracker](https://issuetracker.google.com/issues/new?component=192347). They [do not take direct changes to the file](https://github.com/google/libphonenumber/blob/master/CONTRIBUTING.md) | [Google Issue Tracker, Networking](https://issuetracker.google.com/issues/new?component=192634), as [Android’s page says](https://source.android.com/docs/core/connect/emergency-number-db) |
| What they ask for | Country, number, type, cost, where you got it, and official evidence, such as a government document. Also a link to [their demo](https://libphonenumber.appspot.com) | The details of your request. A link to the government page helps |

You need a Google account, and other people may see your request and your name. Use the page of the government as the source, never ours.

When a number gets in, [tell us](https://github.com/openpol-world/openpol/issues/new?template=2-algo-esta-errado.yml), and we take the line out of this page.
