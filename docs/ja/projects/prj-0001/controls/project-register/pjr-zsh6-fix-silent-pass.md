---
specdojo:
  id: prj-0001:pjr-zsh6-fix-silent-pass
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-23T22:18:53Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-24T00:06:44Z"
  conclusion: 監査の指摘 No 1・2・3・8・10・11 を直した。package.json の validate:history-links に --allow-empty を足す案だけは、保護された設定のため indie の承認を待つ
  derived_from:
    - PJR-FJVR
---

# PJR-ZSH6 検査と報告が、対象の見落としを合格にする不具合を直す

## 1. 概要

監査で見つかった、対象を黙って飛ばす・0 件で成功する・project の選び方が違う・書き間違えた依存を捨てる問題を直す

## 2. 入力

- 2026-12-24 に indie が、監査の指摘と判断待ちの項目を推奨どおりに進めると承認した

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。指摘の詳しい内容（場所・条件・直し方の案）は、登録簿の監査の個票の表にある。

監査の個票は PJR-FJVR である。

- No 1: 日本語など ASCII でない名前の Markdown も、`lint:md:changed` と `lint:fm:changed` の対象になる。git の `core.quotePath` の値によらない。
- No 11: 指定した対象が 0 件のとき、`yaml-schema --modeline` と `history-links` はエラーにし、`--allow-empty` を渡したときだけ通す。このリポジトリと `cli:templates/` の配布の設定で、今 0 件で通っている使い方があれば一覧にし、止まらないように合わせる。保護された設定に直しが要れば、案を対応結果に書く。
- No 2・No 10: 読めないカタログ・採点結果・Frontmatter を黙って飛ばさない。`trace stale`・`trace touched`・`grade` の対象探しは、飛ばした数とファイル名と理由を報告に出し、壊れたカタログは終了コードで分かるようにする。1 件の壊れた採点結果で全体を止めない。
- No 3: project を指定しないときの選び方を、`--project`・`SPECDOJO_PROJECT`・`current_project`・先頭の順にそろえる。catalog・schedule・build・dashboard を含む。
- No 8: `cross_domain_dependencies` の `dependent`・`requires` が対象に無いとき、`schedule build` をエラーにする。別の track や完了済みで外した成果物を指す正しい書き方は通す。
- No 4 は PJR-V6AS（要再確認）で直っている範囲を確かめ、残りがあれば対応結果に書く。直さない。
- 直したものごとに、起きることを再現するテストを先に足し（小さな一時リポジトリでよい）、直した後に通る。再現できない指摘は直さず、理由を対応結果に書く。
- 画面の文は、`output_locale` の日本語と英語の両方を言語ごとの表に足す。動きや設定が変わる所は、日本語と英語のリファレンスとガイドの両方を合わせ、英語版の `translated_from` を更新する。
- 監査の個票にない問題を見つけたら、直さずに申し送りに書く。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・型検査・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。許可されていないコマンドは試さず、報告の validations にも載せない。全件のテストと `docs:build` も validations に載せない。
- 一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                                                     | 担当               | 状態 | メモ                                                                                                                      |
| --- | ------------------------------------------------------------------------ | ------------------ | ---- | ------------------------------------------------------------------------------------------------------------------------- |
| 1   | 指摘ごとの再現テストを足す                                               | DEV                | done | 新規のテスト 6 本。No 11 だけは直す前の失敗を実証できていない（対応結果に理由）                                           |
| 2   | No 1: 変更ファイルの取り出しを NUL 区切りにする                          | DEV                | done | -                                                                                                                         |
| 3   | No 11: 対象 0 件をエラーにし、0 件で通る使い方を一覧にする               | DEV                | done | `cli:package.json` は案だけを書いた                                                                                       |
| 4   | No 2・No 10: 飛ばしたものを報告に出す                                    | DEV                | done | -                                                                                                                         |
| 5   | No 3: project の選び方をそろえる                                         | DEV                | done | -                                                                                                                         |
| 6   | No 8: 部門をまたぐ依存の書き間違いをエラーにする                         | DEV                | done | -                                                                                                                         |
| 7   | No 4: PJR-V6AS で直った範囲を確かめる                                    | DEV                | done | 残りを対応結果に書いた。直していない                                                                                      |
| 8   | 日英のリファレンスとガイドを合わせる                                     | DEV                | done | 8 組。英語版の `translated_from` も更新した                                                                               |
| 9   | `cli:package.json` の `validate:history-links` に `--allow-empty` を足す | オーケストレーター | done | 保護された設定のため PJR-AW40 と合わせて indie の承認を待つ一覧に載せた。CI と check:fast・check:release は影響を受けない |
| 10  | lint・型検査・全件のテスト・文書の検査を確かめる                         | オーケストレーター | done | 親の検証がすべて通った。空のリポジトリで 0 件の失敗と --allow-empty の合格を実行して確かめた                              |
| 11  | 残った空ファイル `cli:tmp-edit-none` を消す                              | オーケストレーター | done | i18n ブランチの commit 0d76cdf で消した                                                                                   |

## 5. 対応結果

### 5.1. 実施内容

- No 1: `lint:md:changed` と `lint:fm:changed` が git の出力を NUL 区切り（`-z`）で読む。ASCII でない名前も、`core.quotePath` の値によらず対象になる。
- No 11: `yaml-schema --modeline` と `history-links` は、対象が 0 件なら終了コード 1 で止まる。`--allow-empty` を渡したときだけ通る。
- No 2・No 10:
  - `trace stale` と `trace touched` は、読めないカタログ・Frontmatter・採点結果の数とファイル名と理由を出す。読めないカタログがあれば、報告を出したうえで終了コード 1 にする。
  - `trace touched` は YAML の成果物の status も読む。
  - `grade` の対象探しは、読めない採点結果と Frontmatter を警告して残りを続け、最後に件数を出す。`--path` や `--kata` で名指ししたものが読めなければ止まる。読めないカタログがあれば、件数・名前・理由を出して止まる。
- No 3: project の選び方を共通の関数にまとめ、`--project`・`SPECDOJO_PROJECT`・`current_project`・先頭の順にした。catalog・schedule・build・dashboard のほか、watch・deliverable・register・trace・grade・job なども同じ関数を使う。
- No 8: `schedule build` は、`dependent`・`requires` がどのカタログにも無ければエラーにする。完了済みで外したものは通す。別の track のカタログにあるものは、警告を出して通す。
- 画面の文は日英の表に足した。

### 5.2. 再現の確かめ

- No 1・No 2・No 3・No 8・No 10 は、再現テストが直す前に失敗し、直した後に通った。再現できなかった指摘は無い。
- No 11 は、直す前に流したテストが実行ファイルのパスの誤りでも失敗していたため、テストの失敗では再現を示せていない。旧いコードが 0 件を警告だけ、または無言で成功にすることは、コードを読んで確かめた。直した後のテストは通る。

### 5.3. 0 件で通っていた使い方

| 使い方                                                                 | 直した後 | 対応                             |
| ---------------------------------------------------------------------- | -------- | -------------------------------- |
| cli の `tools/run-checks-parallel.mjs` が呼ぶ `validate:history-links` | 通る     | `--allow-empty` を渡すようにした |
| cli の `npm run validate:history-links` と、それを呼ぶ `npm run check` | 止まる   | 下の案を当てる                   |

cli には `docs/ja/projects` が無いため、`history-links` の対象は 0 件である。このリポジトリの `package.json`・`lefthook.yml` と、`cli:templates/` の配布の設定に、該当は無い。

保護された設定の案: `cli:package.json` の `validate:history-links` を次のようにする。当てるまで `npm run check` は終了コード 1 で止まる。

```json
"validate:history-links": "node packages/docs-lint/bin/specdojo-docs-lint.js history-links --allow-empty"
```

### 5.4. No 4 の残り

PJR-V6AS により、指摘がすべて外れた観点は、level を保ったまま再確認の対象に残り、verdict も下限より良くならない。

残りは、同じ観点の指摘が一部だけ外れた場合である。`cli:src/grade/previous-findings.ts` の `dropUngroundedRestatements` は、残った指摘に合う level まで戻し、再確認の対象に入れない。major が外れて minor だけが残ると、verdict が良くなりうる。

### 5.5. CHANGELOG に書く事項

- 破壊的な変更: `yaml-schema --modeline` と `history-links` は、対象が 0 件ならエラーになる。0 件を許すときは `--allow-empty` を渡す。
- 破壊的な変更: `schedule build` は、`cross_domain_dependencies` がどのカタログにも無い成果物を指すとエラーになる。
- 変更: `trace stale` と `trace touched` は、読めないカタログがあると終了コード 1 になる。飛ばした数・名前・理由を表示し、JSON にも項目を足した。
- 変更: `grade` は、読めないカタログがあると止まる。読めない採点結果と Frontmatter は警告して続ける。
- 変更: project を指定しないときの選び方を、`--project`・`SPECDOJO_PROJECT`・`current_project`・先頭の順にそろえた。
- 修正: ASCII でない名前の Markdown も `lint:md:changed` と `lint:fm:changed` の対象になる。
- 修正: `trace touched` が YAML の成果物の status も見る。

### 5.6. 残課題

- `cli:package.json` の案を当てる。
- No 4 の残りを直すかを決める。
- 監査の個票にない問題（直していない）: 読めないカタログを今も黙って飛ばす所が残る。exec の plan の生成、register の approach の解決、`catalog plan`、カタログの ID の検査である。
- 監査の個票にない問題（直していない）: `catalog validate` は、カタログが 0 件でも成功する。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-fjvr-audit-0200-docs-quality|PJR-FJVR 監査の個票]]
- 関連: [[prj-0001:pjr-v6as-grade-dropped-findings-recheck|PJR-V6AS 要再確認の扱い]]
- 影響先: [[specdojo:command-reference-deliverables]]、[[specdojo:command-reference-grade]]、[[specdojo:command-reference-exec]]、[[specdojo:command-reference-setup]]、[[specdojo:specdojo-config-reference]]
- 影響先: [[specdojo:waza-guide]]、[[specdojo:docs-editing-guide]]、[[specdojo:schedule-design-guide]]
