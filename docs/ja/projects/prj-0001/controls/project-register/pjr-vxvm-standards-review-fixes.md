---
specdojo:
  id: prj-0001:pjr-vxvm-standards-review-fixes
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: ARC
  registered_at: "2026-12-28T06:00:13Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-28T07:18:28Z"
  conclusion: 標準 4 件の見直しの指摘 10 件を直した。予約語の表への型の語の追加、中規模・大規模という言い方への統一、置き場と翻訳元の版の書き場所の補足、sample の agent の名前を含む。0.23.0 に入る。
  derived_from:
    - PJR-3RD4
---

# PJR-VXVM 運用と命名の標準 4 件を、見直しの指摘に合わせて直す

## 1. 概要

作業ツリーの名前の限定、予約語の表の食い違い、定義の無い「最小運用」などの語を直し、標準を確定できる状態にする。

## 2. 入力

- 由来は PJR-3RD4 の対応結果の G-1・I-1〜I-5・T-1・J-1・P-1・P-2。入れる版は 0.23.0
- 決めること D-1〜D-3 は indie の判断を待つため、この項目では変えない

## 3. 完了条件

- 指摘 10 件が、由来の項目の案に沿って直っている。案と違う直し方にしたものは、理由を対応結果に書いてある
- 章の名前を変えるときは、その章を指す文書を検索し、参照も直してある
- D-1（単独運用の `main` への昇格）・D-2（ロールの追加）・D-3（非推奨の標準の扱い）に当たる文は変えていない
- 英語版を同じ内容に直し、翻訳元のハッシュを更新してある
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」を書く。検査は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                          |
| --- | -------------------------------------------- | ---- | ---- | --------------------------------------------- |
| 1   | 指摘 10 件を日本語版に反映する               | ARC  | done | 下の「実施内容」のとおり                      |
| 2   | 章の名前を指す参照を検索して直す             | ARC  | done | `rulebook-authoring-standard` の 1 件を直した |
| 3   | 英語版を同じ内容に直し、`source_hash` を更新 | ARC  | done | 7 件                                          |

## 5. 対応結果

### 5.1. 実施内容

specdojo-cli の `docs/ja/specdojo/` の下の文書と、その英語版を直した。

- G-1: `git-branching-standard` の `<name>` を文字の種類の決まりにし、今の名前は例にした。起動スクリプトのパスと、npm package に含まれないことを足した。
- I-1: `id-and-file-naming-standard` の予約語の表から `rules` を外し、`index`・`common` と型のサフィックス 8 つに合わせた。見出しの「（更新）」は、対応表の見出しを含めて外した。
- I-2・I-3: 同じ標準に、`philosophy/` の置き場と、分割した文書・`defaults/` の YAML の例外を足した。
- I-4: 章の名前を「NGパターン」から「禁止事項」に変えた。
- I-5: 行は外さず、エージェント実行戦略と決定ログには対応する rulebook が無いという注を付けた。実行戦略と決定ログの命名をたどれる場所を残すためである。
- T-1: `translation-standard` の適用範囲に YAML と `exec-templates` を足し、版を書く場所は `document-metadata-standard` を参照させた。構造の検査が Markdown だけを見ることも書いた。由来の指摘にある `id-and-file-naming-standard` の版の決まりにも、同じ参照を足した。
- J-1: `job-definition-standard` の記述例の nickname を `sonnet-reporter`・`opus-review-executor` に置き換えた。
- P-1: 「最小運用・標準運用・拡張運用」を小規模・中規模・大規模に置き換えた。この語を使う `pm-raci-rulebook` も同じ語に直した（`status` は変えていない）。
- P-2: WBS の語は `pm-raci-*` の型からも指されているため残し、WBS Item と `owner` が成果物カタログと Schedule の戦略のどこに当たるかを 1 段落で書いた。
- 英語版の予約語の表は、ほかの行と同じ `**日本語の表示名** (english)` の形を保った。日本語名との対応を示す表で、既存の行も `cli:tests/docs/specdojo/english-docs-japanese.test.ts` の許可の一覧で同じ形が認められているためである。一覧に「標準」「作成ルール」「作成手順」「記述例」「雛形」の 5 語を足し、`rules` の行の削除で使われなくなった「ルール」を外した。

### 5.2. CHANGELOG に書く事項

- 運用と命名の標準を直した。常設 worktree の名前を 5 つに限る決まりをやめた。予約語の表を型のサフィックスに合わせた（`rules` を削除）。命名標準の章「NGパターン」を「禁止事項」に改め、見出しの「（更新）」を外した。人と組織の定義標準の「最小運用・標準運用・拡張運用」を、小規模・中規模・大規模に改めた。

### 5.3. 残課題

- 決めること D-1〜D-3 は indie の判断待ちで、当たる文は変えていない。
- 他の文書（ガイドと製品の設計書）の記述例に残る `claude-reporter` などの別名は、指摘の範囲外のため変えていない。別名のため動作はする。

## 6. 関連ドキュメント

- [[prj-0001:pjr-3rd4-standards-confirm-review-operation|PJR-3RD4 の指摘]]
- [[specdojo:git-branching-standard|Git ブランチ運用標準]]
- [[specdojo:id-and-file-naming-standard|ドキュメントIDおよびファイル命名標準]]
- [[specdojo:translation-standard|翻訳標準]]
- [[specdojo:job-definition-standard|Job 定義標準]]
- [[specdojo:people-and-organization-definition-standard|人と組織の定義標準]]
