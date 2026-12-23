---
specdojo:
  id: prj-0001:pjr-d78f-source-findings-from-translation
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-23T13:10:25Z"
  due_on: "2027-01-05"
  block_reason: "integrate failed: cli: pre-integration check failed (no repository was integrated in this attempt): cli: merge conflicts with feature/v0.20.0-i18n: docs/ja/specdojo/references/approach-reference.md; i…"
---

# PJR-D78F 英訳のレビューで見つかった日本語の原文の誤りを、日本語と英語の両方で直す

## 1. 概要

英訳のレビューの個票に残った、日本語の原文の誤り・食い違い・曖昧な文を仕分け、決められるものを両方の版で直す

## 2. 入力

- 2026-12-23 に indie が、年末年始に Claude の利用枠が増える間にまとめて進める作業として起票と実行を承認した。期限は 1/5。見つかった不具合の修正は、内容を indie に見せてから進める

## 3. 完了条件

cli の feature/v0.20.0-i18n の版を対象にする。

- 英訳のレビューの個票すべてから、原文の側の誤り・食い違い・論点を 1 件ずつ集めた一覧が対応結果にある。集める個票: ready の組の PJR-EG5Q・YQ9M・2PTP・DGTV・XNXM・AKCR・Z0GF・X53T・FSV4・D7QD と、同じ形の残りの組、draft の組の PJR-BV7B・GE3N・G6MY・SJ4Y・WV03・CWY9・7RF5・96MJ・GTN6・4DN0・18QB・YQZP・RZVS・WV5C・RTSB・RBQC・QF4G・H32T。個票は登録簿のディレクトリにある。
- 一覧の 1 件ごとに、直した・直さない（理由）・indie の判断が要る（選択肢とお勧め）のどれかが書いてある。
- 直したものは、日本語版と英語版の両方で同じ意味になっている。英語版の `translated_from` は今の原文に合わせてある。ほかの文書に同じ誤りがあれば、そこも直してある。
- 直してよいのは、誤字・参照の誤り・章名の違い・コードや schema と食い違う説明・表記の揺れ・読み分けられない文（コードや前後の文書から意味が決まるもの）である。決まりの意味や強さを変えるもの、完成例の事実（金額・日付・条件・担当）を新しく決めるものは直さず、indie の判断に回す。
- コードと食い違う説明は、コードを読んで正しい方を確かめ、根拠の場所を書いている。
- 日本語の成果物だけを前提にした決まり（「日本語名」「です・ます体」など）は、英語で書く場合の決まりを足す案をまとめて 1 つにし、indie の判断に回す。
- 既存の英語版のレビューで直した箇所を元に戻していない。
- 翻訳標準と用語集は変えず、直す案があれば対応結果に書く。`CHANGELOG.md` は変えない。保護された設定は変えない。CHANGELOG に書く事項は対応結果に書く。
- 整形・lint・翻訳の構造の検査・関係する単体テストが通る。流せない検査は親の検証とオーケストレーターに任せ、申し送りに書く。全件のテストと `docs:build` は報告の validations に載せない。一時ファイルを残さない（消せなかったものは、パスを申し送りに書けばよい）。

## 4. 作業内容

| No  | 作業                                     | 担当 | 状態 | メモ                                                             |
| --- | ---------------------------------------- | ---- | ---- | ---------------------------------------------------------------- |
| 1   | 個票から集めて仕分ける                   | DEV  | done | 直した 71 件、直さない 22 件、indie の判断が要る 21 件           |
| 2   | 日本語版と英語版を直す                   | DEV  | done | 翻訳の構造の検査は「検査と残り」のとおりオーケストレーターが流す |
| 3   | 判断が要るものを選択肢とお勧めにまとめる | DEV  | done | 「indie の判断が要るもの」と「英語で書く場合の決まりの案」       |

## 5. 対応結果

### 5.1. 実施内容

- cli の `docs/ja/specdojo/` と `docs/en/specdojo/` を直した。日本語版を変えた文書のうち `translated_from` を持つ 85 件は、英語版の `source_hash` を今の原文に、`date` を 2026-12-24 に合わせた。
- 英語版の文がすでに正しい意味だった文書は、確かめたうえで `translated_from` だけを更新した。exec-templates と YAML の英語版は `translated_from` を持たないため対象外である。
- 「見つかった不具合の修正は、内容を indie に見せてから進める」という条件があるため、統合の前に次の一覧と差分を indie に見せる。
- 出どころは個票の PJR- を除いた記号で書く。`cli:` はプロダクトのリポジトリからのパスを表す。

### 5.2. 直したもの

| No  | 出どころ | 文書                                                                                               | 直した内容と根拠                                                                                                                                                                                                                                               |
| --- | -------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | DGTV     | exec-config-guide                                                                                  | 親検証の項目に書けるキー（`id`・`repo`・`paths`・`parallel`・`related`）と、`id` だけのオブジェクトがエラーになること。根拠は `cli:src/exec/parent-validation.ts` の `parseEntry`。`nickname` の説明も `cli:src/exec/agent-config.ts` の 181〜184 行に合わせた |
| 2   | XNXM     | plan-result-lifecycle-guide                                                                        | Job の run ID の `<識別子>` は乱数ではなく、冪等キーの SHA-256 の先頭 12 桁                                                                                                                                                                                    |
| 3   | AKCR     | routine-operation-guide                                                                            | repository key は実パスの SHA-256。根拠は `cli:src/shared/local-state.ts` の 9〜23 行。`<execution_path>` の表記も統一                                                                                                                                         |
| 4   | AKCR     | schedule-design-guide                                                                              | Schedule は status を持たず、実行記録が正本。根拠は `sch-common.schema.yaml`                                                                                                                                                                                   |
| 5   | AKCR     | specdojo-overview-guide                                                                            | 進み具合は schedule のタスクの実行記録で追うこと。結果の commit と統合は runner、`ready` への確定は人が行うこと                                                                                                                                                |
| 6   | Z0GF     | bac-recipe                                                                                         | 「例外と引き継ぎ」の章名                                                                                                                                                                                                                                       |
| 7   | X53T     | cpd-sample                                                                                         | 「未印字・結果不明の控えだけ」と対象を読み分けられるようにした                                                                                                                                                                                                 |
| 8   | FSV4     | pm-members-recipe                                                                                  | `nickname` の問いを決まりに合わせた                                                                                                                                                                                                                            |
| 9   | D7QD     | prj-charter-template                                                                               | 常設の「認可条件」の行を消し、条件が付くときだけ足すコメントにした。根拠は prj-charter-rulebook の「承認に条件が付く場合のみ `認可条件` 行を追加する」                                                                                                         |
| 10  | EG5Q     | prj-stakeholder-register の recipe・rulebook                                                       | 「コミュニケーション計画への反映」の章名                                                                                                                                                                                                                       |
| 11  | EG5Q     | prj-overview-rulebook                                                                              | 「基本的な考え方、実現したいこと」の章名                                                                                                                                                                                                                       |
| 12  | YQ9M     | sf-index-sample                                                                                    | `Q-01` に残っていた古い後半を削除                                                                                                                                                                                                                              |
| 13  | YQ9M     | sysd-cross-cutting-policy-sample                                                                   | 参照名を `kinuya-audit-record-schema` に統一                                                                                                                                                                                                                   |
| 14  | 2PTP     | tsd-sample                                                                                         | 「起動した端末とは別の端末」                                                                                                                                                                                                                                   |
| 15  | 2PTP     | tsd-recipe                                                                                         | 「シークレット管理から注入」                                                                                                                                                                                                                                   |
| 16  | DY9K     | pm-members-sample                                                                                  | 「同行レビュー担当」の表示名を日英で統一                                                                                                                                                                                                                       |
| 17  | DY9K     | dct-sample                                                                                         | 成果物名を「プロジェクトスコープ」「プロジェクト課題と解決アプローチ」に統一                                                                                                                                                                                   |
| 18  | FRAW     | xep-retrofit-template                                                                              | 「一覧を変更せず、」の読点                                                                                                                                                                                                                                     |
| 19  | FRAW     | maintenance の exec template 4 件                                                                  | 指すものが分からない「それらが」を具体名にした                                                                                                                                                                                                                 |
| 20  | FRAW     | xrp-common-conventions-template                                                                    | 「完了可否は判断せず、再評価を求める」                                                                                                                                                                                                                         |
| 21  | 480W     | register-operation-guide                                                                           | 担当・期限が未定なら指定を省く                                                                                                                                                                                                                                 |
| 22  | 480W     | pjr-rulebook                                                                                       | `register build` が `WARN:` を出すのは、別 project の項目が見つからない・読めないときだけ。根拠は `cli:src/register/dependency.ts` と `derivation.ts`                                                                                                          |
| 23  | MKCJ     | register-operation-guide                                                                           | type は `register update` で変えられない。根拠は `cli:src/register/update-command.ts`                                                                                                                                                                          |
| 24  | BV7B     | git-branching-standard                                                                             | `<kind>` に `routine-reports` を追加。根拠は `cli:src/shared/specdojo-config.ts` の 860 行                                                                                                                                                                     |
| 25  | BV7B     | document-metadata-standard                                                                         | 列挙した語が approach の名前だと示した                                                                                                                                                                                                                         |
| 26  | BV7B     | document-metadata-standard、trc-requirements-to-specs-rulebook、bac-rulebook、dct の template 3 件 | 「受入基準」を「受入条件」に統一                                                                                                                                                                                                                               |
| 27  | GE3N     | approach-reference                                                                                 | 「不要な recipe / sample / template」                                                                                                                                                                                                                          |
| 28  | GE3N     | coordinator-orchestrator-guide                                                                     | 「3 つのリファレンス」                                                                                                                                                                                                                                         |
| 29  | GE3N     | template-authoring-standard                                                                        | 参照先を id-and-file-naming-standard に訂正                                                                                                                                                                                                                    |
| 30  | G6MY     | project-move-guide                                                                                 | 読み分けられない文 2 か所                                                                                                                                                                                                                                      |
| 31  | G6MY     | exec-watch-guide                                                                                   | 読み分けられない文                                                                                                                                                                                                                                             |
| 32  | G6MY     | multi-repository-guide                                                                             | 表の `PR` の列                                                                                                                                                                                                                                                 |
| 33  | G6MY     | directory-layout-reference                                                                         | すでにある `en/` を「将来」とした説明 4 か所                                                                                                                                                                                                                   |
| 34  | G6MY     | deliverables-reference                                                                             | 英語名を `External System Interface List` と `Non-Functional` に訂正                                                                                                                                                                                           |
| 35  | G6MY     | job-sequence-guide                                                                                 | 英語名を英語版の題と同じ `Examples of Sequential Jobs` にした                                                                                                                                                                                                  |
| 36  | SJ4Y     | record-event-versioning-guide                                                                      | 読み分けられない文 2 か所                                                                                                                                                                                                                                      |
| 37  | SJ4Y     | remote-host-development-guide                                                                      | 「本体スクリプト」                                                                                                                                                                                                                                             |
| 38  | SJ4Y     | specdojo-config-reference                                                                          | antigravity の許可の説明。根拠は `cli:src/exec/antigravity-session.ts` の 139〜141 行                                                                                                                                                                          |
| 39  | SJ4Y     | specdojo-philosophy                                                                                | 列名を「漢字」に訂正                                                                                                                                                                                                                                           |
| 40  | WV03     | cbt-contracts-recipe                                                                               | 導入の文                                                                                                                                                                                                                                                       |
| 41  | WV03     | cbt-contracts-rulebook                                                                             | 参照する小節の名前                                                                                                                                                                                                                                             |
| 42  | WV03     | cbt-policy-rulebook                                                                                | 「確認者と承認者」                                                                                                                                                                                                                                             |
| 43  | CWY9     | cdfd-d2-sequence-rulebook                                                                          | 「縦の線にする要素」                                                                                                                                                                                                                                           |
| 44  | CWY9     | cdfd-uc-rulebook                                                                                   | 「開始の出来事」に統一                                                                                                                                                                                                                                         |
| 45  | CWY9     | cdfd-mermaid-rulebook                                                                              | 余分な空行                                                                                                                                                                                                                                                     |
| 46  | CWY9     | cbt-policy-template                                                                                | 「なし」の表記                                                                                                                                                                                                                                                 |
| 47  | 7RF5     | cop-index-sample                                                                                   | 「T+7日と9:00」など、文書の間の表記                                                                                                                                                                                                                            |
| 48  | 96MJ     | dct-rulebook                                                                                       | SSOT の参照先を dct-index-rulebook への wikilink にした                                                                                                                                                                                                        |
| 49  | 96MJ     | Mermaid・D2 の記法の rulebook 7 件                                                                 | 「本記法の rulebook は並べて書きません」と、何を並べないかを示した                                                                                                                                                                                             |
| 50  | GTN6     | imp-data-rulebook                                                                                  | 表記 2 か所                                                                                                                                                                                                                                                    |
| 51  | GTN6     | mip-index-sample                                                                                   | 「失敗時の扱い」「監視期間」「窓口/SLA目安」の章名・列名                                                                                                                                                                                                       |
| 52  | GTN6     | cop・dmd・dmd-index・mip-index の sample                                                           | 「移行テスト計画」と「移行リハーサル計画」が同じ文書を指すと示した                                                                                                                                                                                             |
| 53  | 4DN0     | nfr-integrity-sample                                                                               | 依存関係 ACD-D03 の参照と、表の列のずれ                                                                                                                                                                                                                        |
| 54  | 4DN0     | nfr-integrity・maintainability・reliability の sample                                              | 人による確認の記録の書き方                                                                                                                                                                                                                                     |
| 55  | 4DN0     | nfr-operations・nfr-performance の rulebook                                                        | すでにある sample を未決とした記述                                                                                                                                                                                                                             |
| 56  | 4DN0     | nfr-maintainability の rulebook・sample、nfr-reliability-rulebook                                  | 「停止許容」に統一                                                                                                                                                                                                                                             |
| 57  | 4DN0     | nfr の sample 4 件                                                                                 | リンクの表示名（「前提・制約・依存関係」と運用の文書名）                                                                                                                                                                                                       |
| 58  | 18QB     | br・opr・ifd-mermaid の rulebook                                                                   | 「ドキュメント構成ガイド」の文書名                                                                                                                                                                                                                             |
| 59  | 18QB     | opd-index-sample                                                                                   | 「承認する人と」                                                                                                                                                                                                                                               |
| 60  | 18QB     | opd の sample 3 件、otp-index-sample                                                               | 「夜間バックアップ」に統一                                                                                                                                                                                                                                     |
| 61  | YQZP     | opr-index-sample                                                                                   | 緊急停止の時刻と主体を、手順の本文に合わせた                                                                                                                                                                                                                   |
| 62  | YQZP     | opr-index・opr の rulebook、opr-index・opr-support の sample                                       | 「アカウント付与・剥奪手順」に統一                                                                                                                                                                                                                             |
| 63  | RZVS     | trc-requirements-to-specs-rulebook                                                                 | 必須の列の値を `○` に統一。見出しの「必須」は変えない                                                                                                                                                                                                          |
| 64  | WV5C     | command-reference-deliverables                                                                     | 「旧形式の設定（非推奨）」「未作成カタログの一覧」                                                                                                                                                                                                             |
| 65  | WV5C     | command-reference-grade                                                                            | 参照名など 3 か所                                                                                                                                                                                                                                              |
| 66  | RTSB     | command-reference-setup                                                                            | 「入れる前の段」、節の番号 `2.2.1.`、保護を外す範囲                                                                                                                                                                                                            |
| 67  | RTSB     | command-reference-register                                                                         | exec run への wikilink、「どれかを満たさなければ」、参照先の文書名、「専用ブランチへの同期（v0.10.0）」                                                                                                                                                        |
| 68  | RTSB     | command-reference-orchestrator                                                                     | 2 か所                                                                                                                                                                                                                                                         |
| 69  | RBQC     | command-reference-exec                                                                             | 文書の表示名、`<execution_path>`、見出し「終了コード」                                                                                                                                                                                                         |
| 70  | QF4G     | kinuya-accounting-bac-sample                                                                       | 前後の文書と食い違う表記                                                                                                                                                                                                                                       |
| 71  | H32T     | kinuya-accounting の prj-overview・prj-scope・mip-index の sample                                  | 前後の文書と食い違う表記                                                                                                                                                                                                                                       |

### 5.3. 直さないもの

| 出どころ   | 論点                                      | 直さない理由                                                                                                       |
| ---------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| G3AD       | chat の例の続き行                         | すでに字下げしてあり、記法に合っている                                                                             |
| AKCR       | cron の例の `node`                        | `/etc/cron.d` のユーザー欄として正しい                                                                             |
| 45AP       | -                                         | 原文の側の論点の記録がない                                                                                         |
| YQ9M       | 「対象者」の意味                          | template のコメントが列の意味を定めている。用語集に語義を足す案は「CHANGELOG・用語集・翻訳標準に書く事項」に書いた |
| 2PTP       | 「共通の運用」の除外先が文書ごとに違う    | rulebook ごとに意図して書き分けている                                                                              |
| GE3N       | 「委任」の語                              | 誤りではない                                                                                                       |
| GE3N・RBQC | パスのリンクと wikilink の混在            | どちらの書き方も正しく、読み手は迷わない                                                                           |
| BV7B       | カタログの英語名の列                      | CLI の出力・schema・parser と一致している                                                                          |
| BV7B       | 表示名「ID・ファイル命名標準」            | リンク先が正しく、20 件以上で使う略した呼び方である                                                                |
| BV7B       | 表示名「設定リファレンス」                | リンク先が正しく、40 件ほどで使う略した呼び方である                                                                |
| 7RF5       | cnd の見出し                              | 誤りではない                                                                                                       |
| 7RF5       | cop の章名の区切り                        | 読み方が変わらない                                                                                                 |
| 7RF5       | 「店主」の呼び方                          | 完成例の事実で、文脈から読み分けられる                                                                             |
| 7RF5       | 見出しの番号を含むアンカー                | リンクは正しく動く                                                                                                 |
| GTN6       | 移行計画の体制の表の列                    | 決まりと食い違わない                                                                                               |
| GTN6       | 「成功条件・受入基準」                    | 章名である                                                                                                         |
| 4DN0       | 英語の題の区切り                          | `/` でそろっている                                                                                                 |
| 4DN0       | nfr-operations・availability の「記録先」 | 記録についての記述がすでにある                                                                                     |
| RZVS       | stsd の例                                 | 誤りではない                                                                                                       |
| RZVS       | trc-requirements-to-tests-rulebook        | 非推奨の文書である                                                                                                 |
| RBQC       | 「段」が 3 つの意味を持つ                 | それぞれの文脈で読み分けられる                                                                                     |
| X53T       | D2 の図の `〜`                            | 表示の問題がない                                                                                                   |

### 5.4. indie の判断が要るもの

| No  | 出どころ       | 論点                                                                                                                       | 選択肢                                                             | お勧め                                                                    |
| --- | -------------- | -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| J1  | XNXM           | orchestrator-operation-guide と `cli:templates/antigravity/README.md` の「同じ版の `specdojo`」は、何と同じ版か            | 設定を生成した版と書く／今のまま                                   | 設定を生成した版と書く                                                    |
| J2  | Z0GF           | bds-sample の本文と「例外」の表の、どちらを優先するか                                                                      | 例外の表を優先と書く／本文を優先と書く                             | 例外の表を優先と書く                                                      |
| J3  | X53T           | cdt-sample と gl-sample で「取扱区分」の定義が違う                                                                         | gl-sample を合わせる／cdt-sample を合わせる                        | gl-sample を cdt-sample に合わせる                                        |
| J4  | D7QD           | ACD-D05 は試用を止めないとし、品質計画と pm-plan は保留と照合の完了が要るとする。成功基準は初期受入を進められるとする      | 試用を止めない側にそろえる／止める側にそろえる                     | 成功基準と合う「止めない」側にそろえる                                    |
| J5  | YQ9M           | sysd-index・sysd-critical-flows の sample が架空・未作成の文書名を挙げる                                                   | 実在の完成例へリンクする／架空の名前のまま未作成と示す             | 実在するものはリンクする                                                  |
| J6  | YQ9M           | sysd-cross-cutting-policy の template と sample で列と表が違う                                                             | template を合わせる／sample を合わせる                             | rulebook の必須項目を基準に sample を合わせる                             |
| J7  | 2PTP           | tsd-sample の値は採用値か推奨値か                                                                                          | 採用値／推奨値                                                     | 見直し条件つきの採用値                                                    |
| J8  | FRAW           | maintenance 4 件と bootstrap の「再評価で確認する」を誰がするか                                                            | 後の grade に任せる／executor が確かめる                           | 後の grade に任せる                                                       |
| J9  | SJ4Y           | specdojo-philosophy の英語の定義は artifacts・discipline、本文の訳は deliverables・field                                   | 定義を本文に合わせる／本文を定義に合わせる／意図した違いとして残す | 定義の文を本文の語に合わせる                                              |
| J10 | 7RF5           | cop-rulebook に recipe と template の宣言がない                                                                            | 作る／`not-needed` と書く                                          | 作るまでは今のままとし、型を手直しするときに決める                        |
| J11 | 96MJ           | dmd-index-rulebook と dmd-rulebook の題が同じ                                                                              | 索引の側に語を足す／今のまま                                       | 索引の側に「（インデックス）」などを付ける                                |
| J12 | GTN6           | imp-operations と imp-data の対応方針に「完了条件」の列がない                                                              | 足す／今のまま                                                     | imp-business・imp-interface と同じく足す                                  |
| J13 | YQZP           | otp-index-sample の確認は、アカウントごとに 1 件ずつか                                                                     | それぞれで 1 件／全体で 1 件                                       | それぞれで 1 件                                                           |
| J14 | YQZP           | otp-sample と otp-index-sample の「閉店後までに」の期限                                                                    | 閉店までに／閉店後の日次締めまでに                                 | 閉店後の日次締めまでに                                                    |
| J15 | QF4G           | kinuya-accounting-bps-import-reconciliation-sample の E-01 の条件                                                          | 年度を切り替えた後なら／条件を付けない                             | 年度を切り替えた後なら                                                    |
| J16 | 2Z2V           | sysd-critical-flows-sample の SU-02 の「ITC／ETC 全件」が展開されておらず、「検証への引渡し」の表にも区分の列がない        | 「内部・外部結合テスト」と展開する／表に区分の列を足す             | 「内部・外部結合テスト」と展開する                                        |
| J17 | 翻訳の側の個票 | prj-comparison-of-alternatives-sample のコストの判定基準「ともに上限内だが一方が80%超」に、両方が 80% を超える場合が入るか | 「少なくとも一方が80%超」とする／両方が超える場合を別の段にする    | 「少なくとも一方が80%超」とする                                           |
| J18 | 29AG           | prj-charter-sample は「家族利用者」、prj-scope-sample などは「家族利用者代表」を使う                                       | 憲章の相談先を「家族利用者代表」にする／今のまま                   | 今のまま。ステークホルダー登録簿の `STH-FAMILY-USER` の名前と一致している |
| J19 | FRAW           | xp-common-conventions-template のパスの説明が `docs/ja/` だけ                                                              | `docs/<locale>/` にする／今のまま                                  | 「英語で書く場合の決まりの案」と一緒に決める                              |
| J20 | BV7B           | git-branching-standard は commit の文を日本語で書くとする                                                                  | 文書の言語で書くとする／今のまま                                   | 「英語で書く場合の決まりの案」と一緒に決める                              |
| J21 | 複数           | 日本語の成果物だけを前提にした決まり                                                                                       | 次の節                                                             | 案 A                                                                      |

### 5.5. 英語で書く場合の決まりの案

次の決まりは、日本語で書くことを前提にしている。

- 名前の言語: ccd の rulebook の「日本語名」、cnd・cpd・cxd の Mermaid の rulebook、cdsd、cdt-sample、bdd、bes-index の「過去形の日本語名」、dct の `name`、dmd の題。
- 状態名・表示名と区切りの「、」: stsd と stsd-mermaid の rulebook、otp-rulebook、prj-overview-recipe。
- 文体と置き場: guide・philosophy・standard・reference の記述標準にある、です・ます体、英語名の行、`docs/ja/` だけの対象。
- commit の文: git-branching-standard。

| 案          | 内容                                                                                                                                                                                            | 良い点                                 | 悪い点                                                   |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- | -------------------------------------------------------- |
| A（お勧め） | 「文書の言語（`kata_locale`・`output_locale`）で書く。日本語の文書では各文書の決まりに従い、英語の文書では日本語名を英語名、です・ます体を平叙文と読み替える」という共通の決まりを 1 か所に置く | 直す場所が少なく、ほかの言語にも使える | 各文書だけを読むと読み替えに気付きにくい                 |
| B           | 各文書に英語で書く場合の決まりを足す                                                                                                                                                            | その場で分かる                         | 直す場所が多く、ずれやすい                               |
| C           | 変えない                                                                                                                                                                                        | 作業がない                             | 英語の成果物の採点で、日本語の決まりが当てはまってしまう |

### 5.6. CHANGELOG・用語集・翻訳標準に書く事項

- CHANGELOG: 型の文書とガイドの、章名・参照先・表記の誤りを日本語版と英語版で直した。
- CHANGELOG: exec 設定・登録簿・Routine・Job の run ID の説明を、実装に合わせた。
- CHANGELOG: `prj-charter-template` から常設の「認可条件」の行をなくし、条件が付くときだけ足す形にした。
- 用語集の案: 「対象者」に、文脈ごとの語義を足す。
- 翻訳標準の案: なし。

### 5.7. 検査と残り

- Prettier: 直したディレクトリの日英の Markdown と YAML で差がない。
- 日英の見出し・表・コードブロックの行数と wikilink の行数を grep で突き合わせ、直した文書に差がないことを確かめた。
- `translation-staleness.test.ts` は通った。`translation-structure.test.ts` と docs のテストには失敗があるが、project の側から起動したため cli の相対パスを解決できなかったものである。cli を作業ディレクトリにした結果は、親の検証で確かめる。
- オーケストレーターが cli で流す検査: `specdojo-docs-lint translation-structure`（英語版の全件）と `specdojo index stale-translations`。executor では承認が要る、または cli を作業ディレクトリにできないため流せなかった。
- 範囲の外で見つけたこと: quick-start-guide の英語版は `source_hash` が今の原文と違い、表などの行数も 2 行少ない。この作業では触っていない。
- 範囲の外の英語版だけの食い違い: RZVS の trc の訳語と `cli:src/trace/messages/en.ts`、YQZP の opr の章名の訳、SJ4Y の表示名。
- 消せなかった一時ファイル: project の作業ディレクトリの `tmp/d78f/t.mjs`（commit の対象外）。

## 6. 関連ドキュメント

- [[specdojo:translation-standard|翻訳標準]]
- 出どころ（ready の組）: [[prj-0001:pjr-g3ad-i18n-ready-review-01|PJR-G3AD]]、[[prj-0001:pjr-dgtv-i18n-ready-review-02|PJR-DGTV]]、[[prj-0001:pjr-xnxm-i18n-ready-review-03|PJR-XNXM]]、[[prj-0001:pjr-akcr-i18n-ready-review-04|PJR-AKCR]]、[[prj-0001:pjr-45ap-i18n-ready-review-05|PJR-45AP]]、[[prj-0001:pjr-z0gf-i18n-ready-review-06|PJR-Z0GF]]、[[prj-0001:pjr-x53t-i18n-ready-review-07|PJR-X53T]]、[[prj-0001:pjr-fsv4-i18n-ready-review-08|PJR-FSV4]]、[[prj-0001:pjr-d7qd-i18n-ready-review-09|PJR-D7QD]]、[[prj-0001:pjr-eg5q-i18n-ready-review-10|PJR-EG5Q]]、[[prj-0001:pjr-yq9m-i18n-ready-review-11|PJR-YQ9M]]、[[prj-0001:pjr-2ptp-i18n-ready-review-12|PJR-2PTP]]
- 出どころ（draft の組）: [[prj-0001:pjr-bv7b-i18n-draft-review-01|PJR-BV7B]]、[[prj-0001:pjr-ge3n-i18n-draft-review-02|PJR-GE3N]]、[[prj-0001:pjr-g6my-i18n-draft-review-03|PJR-G6MY]]、[[prj-0001:pjr-sj4y-i18n-draft-review-04|PJR-SJ4Y]]、[[prj-0001:pjr-wv03-i18n-draft-review-05|PJR-WV03]]、[[prj-0001:pjr-cwy9-i18n-draft-review-06|PJR-CWY9]]、[[prj-0001:pjr-7rf5-i18n-draft-review-07|PJR-7RF5]]、[[prj-0001:pjr-96mj-i18n-draft-review-08|PJR-96MJ]]、[[prj-0001:pjr-gtn6-i18n-draft-review-09|PJR-GTN6]]、[[prj-0001:pjr-4dn0-i18n-draft-review-10|PJR-4DN0]]、[[prj-0001:pjr-18qb-i18n-draft-review-11|PJR-18QB]]、[[prj-0001:pjr-yqzp-i18n-draft-review-12|PJR-YQZP]]、[[prj-0001:pjr-rzvs-i18n-draft-review-13|PJR-RZVS]]、[[prj-0001:pjr-wv5c-i18n-draft-review-14|PJR-WV5C]]、[[prj-0001:pjr-rtsb-i18n-draft-review-15|PJR-RTSB]]、[[prj-0001:pjr-rbqc-i18n-draft-review-16|PJR-RBQC]]、[[prj-0001:pjr-qf4g-i18n-draft-review-17|PJR-QF4G]]、[[prj-0001:pjr-h32t-i18n-draft-review-18|PJR-H32T]]
- 出どころ（YAML・exec-templates・横断・翻訳の側）: [[prj-0001:pjr-dy9k-i18n-yaml-review|PJR-DY9K]]、[[prj-0001:pjr-fraw-i18n-exec-templates-review|PJR-FRAW]]、[[prj-0001:pjr-480w-i18n-cross-agent-review|PJR-480W]]、[[prj-0001:pjr-mkcj-i18n-readability-fixes|PJR-MKCJ]]、[[prj-0001:pjr-2z2v-i18n-ready-translate-11|PJR-2Z2V]]、[[prj-0001:pjr-29ag-i18n-ready-translate-09|PJR-29AG]]、[[prj-0001:pjr-jnat-i18n-draft-translate-12|PJR-JNAT]]、[[prj-0001:pjr-3nd7-i18n-ready-translate-06|PJR-3ND7]]、[[prj-0001:pjr-3mbd-i18n-draft-translate-07|PJR-3MBD]]
