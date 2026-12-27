# 제품 소개 구성과 유지관리

개정일: 2026-12-27

## 사용자 확인에 따른 표시 순서

1. 주력 제품: 에어샤워기 → 헤파박스 → 패스박스.
2. 관련 설비: 필터 유닛·제어 → 클린룸 장비 → 산업용 도어 → 위생 설비.
3. 하단 카탈로그 수록 설비: 공기조화기 → 공기 살균기 → 금속 검출기 → 이물질 흡입기 → 위생관리구역 구성.

홈은 주력 세 가지를 첫 줄에 표시하고 관련 설비 마지막 카드에서 추가 설비 페이지로 연결한다. 제품소개 목록은 주력, 관련, 카탈로그 수록 설비의 세 영역에 사진을 먼저 배치한다. 모바일에서도 같은 순서다. 헤파박스는 독립 상세 페이지로 소개한다.

## 확인할 설비의 공개 문구

추가 설비는 사용자가 자료 누락을 줄이기 위해 우선 포함하도록 요청했다. 기존 카탈로그 수록 내용으로 소개하고 공급 가능 여부와 적용 사양은 문의 시 확인하도록 안내한다. 내부 검토 상태를 메뉴 이름으로 노출하거나, 현재 모든 모델을 판매한다고 단정하지 않는다.

## 품목별 삭제·수정

- 각 목록 카드, 추가 설비 상세 모듈과 다운로드 행에는 `data-product-id` 또는 `data-catalog`로 품목 식별자를 붙였다.
- 항목을 제외할 때는 한국어·영어 제품 목록, 해당 상세 모듈, 개별 다운로드 행을 같은 식별자로 찾아 함께 정리한다. 나머지 품목의 본문이나 PDF는 바꾸지 않아도 된다.
- 전용 페이지를 삭제할 때는 홈, 제품 목록, `assets/main.js`의 메뉴, 상세 하위 메뉴와 `assets/language.js`의 허용 페이지 목록을 함께 정리한다. 사용자 도메인이나 GitHub Pages 설정을 변경할 필요는 없다.
- 각 추가 제품 PDF는 별도 파일이므로 한 품목 제외 시 다른 추가 제품의 PDF를 다시 편집하지 않아도 된다.
- 공통 필터 PDF에도 HEPA 자료가 함께 들어 있으며, 이처럼 원본의 관련 제품을 함께 수록한 자료는 `docs/product-source-coverage.json`에서 중복 범위를 확인한다.

## 자료 반영 범위

제품 소개 자료는 크린룸 카탈로그 4–20쪽, 일반 카탈로그 4–13쪽, 회사소개서 9–20쪽의 제품 페이지·제품 영역을 웹 또는 제품별 PDF로 대응시켰다. 웹은 사진·역할·구성·장점을 요약하고, 출처별 모델표는 PDF에 구분해 보존한다. 조직도·인증서·전체 고객사 목록·매뉴얼의 내부 배선 자료를 모두 웹에 옮긴다는 뜻은 아니다.

추가 설비 페이지 하단에는 회사소개서 납품실적의 에어셔터·횡류형 에어셔터, 에어커튼, 대인 소독기, 이물질 롤러 걸이대, 패스스루, 건조기, 에어매트, 리턴박스, 신발장 이름을 보존했다. 이름만 있는 품목의 구조·성능·전용 사진을 새로 만들지 않았다. 건조기를 임의로 UV 살균건조기로 표기하지 않았다.

## 주력 제품 유형 보완

# Primary product variant additions

Source: `회사소개서_피엔디산업_REV.1 (26년도).pdf`. Page numbers are physical PDF pages, 1-based.

| Variant | Source evidence | Website treatment |
|---|---|---|
| Tunnel air shower | Page 12 photograph caption: 청우식품 터널형 에어샤워기 | Added to Korean and English air-shower configuration tables as an installation example. |
| Up-down air shower | Page 26 delivery records: 2023년 1월 삼성, 업다운 에어샤워기 | Listed only as a delivery-record type. No mechanical operating principle or dimensions inferred. |
| Up-down pass box | Pages 25–26 delivery records contain repeated 업다운 패스박스 entries | Added to Korean and English pass-box tables as custom delivery history. |
| Sliding-door pass box | Page 26: 슬라이팅 패스박스 and 슬라이딩 도어 패스박스 | Normalized to 슬라이딩 도어형 / sliding-door type, qualified as delivery history. |

## Modified files

- air-shower.html
- en/air-shower.html
- pass-box.html
- en/pass-box.html

Each file received one table row immediately after its existing application/product-type row. All prior body text, photos, links, specifications, scripts and styles are preserved byte-for-byte outside the inserted row. No new photos, model specifications, performance claims or presumed current availability were added. The exact construction and applicable specification remain subject to individual confirmation.

## Verification

- Removing the inserted row restores each original file text exactly.
- Image-source lists and link-target lists match the original.
- No duplicate IDs.


## 이미지 정정

HEPA 박스와 BFU 사진 연결을 회사소개서 13쪽 원본에 맞게 바로잡았다. 새 이미지와 원본 크롭 좌표는 `docs/additional-product-images.json`, 제품 PDF 출처는 `docs/catalog-sources.md`를 참고한다.


## 납품 이력의 추가 품목·유형 명칭 보완

2026-12-27 원본을 다시 대조해 아래 명칭을 한·영 페이지에 보완했다. 출처는 모두 `회사소개서_피엔디산업_REV.1 (26년도).pdf`의 **물리적 PDF 페이지(1부터 시작)**다. 납품 이력의 명칭을 보존하며, 현재 표준 모델·확정된 공급 범위·상세 구조를 뜻하지 않는다. 새로운 성능·치수·전용 사진은 추가하지 않았다.

| 반영 위치 | 보완 명칭 | 원본 근거 |
|---|---|---|
| 에어샤워 맞춤 제작 이력 | L/ㄱ자형 | 25쪽 2022년 10월 `"L"자형`, 26쪽 2022년 12월 `"ㄱ"형`, 27쪽 2023년 9월 `L형`·10월 `ㄱ자형` |
| 에어샤워 맞춤 제작 이력 | T자형 | 25쪽 2022년 11월 `"T"형`, 30쪽 2024년 12월 `T형수동문` |
| 에어샤워 맞춤 제작 이력 | 굴절형·반자동형 | 26쪽 2023년 2월 `4인용굴절형반자동에어샤워기` |
| 에어샤워 맞춤 제작 이력 | 하부 리턴 방식 | 30쪽 2024년 10월 `에어샤워기AS3하부리턴방식` |
| 패스박스 맞춤 제작 이력 | 앵글형·하부 베이스형 | 27쪽 2023년 9월 `패스박스앵글형`·`패스박스하부베이스타입` |
| 패스박스 맞춤 제작 이력 | 2단형 | 29쪽 2024년 10월 `일반패스박스2단` |
| 추가 설비 페이지 하단 기타 제작·납품 이력 | 에어매트 | 29쪽 2024년 10월 `에어샤워기자동양개,에어매트` |
| 추가 설비 페이지 하단 기타 제작·납품 이력 | 리턴박스 | 32쪽 2025년 8월 `에어샤워기,헤파박스,리턴박스,BFU` |
| 추가 설비 페이지 하단 기타 제작·납품 이력 | 신발장 | 32쪽 2025년 9월 `에어샤워기,헤파박스,신발장,BFU,크린라커,락커` |

영문 `“angle type”`은 원문의 `앵글형` 명칭을 보존한 것이며 꺾인 동선이나 특정 프레임 구조로 해석하지 않았다. 각 하단 품목에 `legacy-air-mat`, `legacy-return-box`, `legacy-shoe-cabinet` 식별자를 부여해 추후 해당 항목만 제외할 수 있도록 했다.
