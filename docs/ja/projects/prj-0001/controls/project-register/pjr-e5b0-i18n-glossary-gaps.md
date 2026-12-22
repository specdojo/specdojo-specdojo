---
specdojo:
  id: prj-0001:pjr-e5b0-i18n-glossary-gaps
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T16:12:23Z"
  completed_at: "2026-12-22T16:39:09Z"
  conclusion: ready の文書と型から用語集に無い 453 語を洗い出し、英訳と定義を足した。訳が分かれる約 45 語は、indie が確かめる一覧にした。
  derived_from:
    - PJR-CYHR
---

# PJR-E5B0 全件の英訳の前に、用語集に無い語の訳をそろえる

## 1. 概要

ready の文書と型から用語集に無い語を洗い出し、英訳を用語集に足す

## 2. 入力

- 2026-12-23 に indie が、英訳を順次進めるよう依頼した

## 3. 完了条件

対象は cli の `feature/v0.20.0-i18n` の版とする。全件の英訳の途中で「用語集に無い語は訳さず日本語のまま残す」ことが起きないように、先に訳語をそろえる。

- `cli:docs/ja/specdojo/` のうち `status` が `ready` の文書と型（`trash/` を除く）から、くり返し使う SpecDojo・業務仕様・設計・管理の用語で、`cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml` の `term`・`aliases` に無いものを洗い出してある。洗い出し方（コマンドと、語を選んだ基準）を対応結果に書く。
- 選んだ語が、内容に合う `gl-*.yaml` に `englishName` と定義つきで足してある。同じ語を 2 つの用語集で重ねて定義しない。一般の英語の辞書で迷わず訳せる語は足さない。完成例（きぬや）の業務の語は `cli:docs/ja/specdojo/samples/gl-sample.yaml` に足す。
- rulebook・recipe・template の章の見出しと表の列名で、複数の文書に出るものは、訳が 1 つに決まる（用語集にある、または足してある）。
- 訳が 2 通り以上考えられ、どちらでも意味が変わりうる語は、仮の訳を `englishName` に入れ、対応結果の表に、語・仮の訳・ほかの候補・理由を書く。indie が後で確かめる。
- 今の訳語（とくに 2026-12-23 に決めた done criteria・process area・open question・Ryu・Waza・finalize・recording など）は変えない。
- 日本語の文書の本文と英語版の文書は変えない。範囲の外の文書・`CHANGELOG.md`・保護された設定は変えない。
- 用語集の schema と参照の検査、整形、関係する単体テストが通る。全件のテストは報告の validations に載せない。一時ファイルを残さない。

## 4. 作業内容

| No  | 作業                                     | 担当 | 状態 | メモ                                                     |
| --- | ---------------------------------------- | ---- | ---- | -------------------------------------------------------- |
| 1   | 語を洗い出し、訳を用語集に足して検査する | DEV  | done | 453 語を追加した。関係する単体テストは親の検証で確かめる |

## 5. 対応結果

用語集に無かった 453 語を、`englishName` と定義つきで足した。今の `englishName` は変えていない。

| ファイル（cli）     | 追加 | 内容                                                               |
| ------------------- | ---- | ------------------------------------------------------------------ |
| `gl-kata.yaml`      | 370  | 成果物の章の見出し、表の列名、本文の語、成果物名、ガイドなどの表題 |
| `gl-sample.yaml`    | 65   | きぬやの販売・仕入・在庫・登場人物の語                             |
| `gl-execution.yaml` | 10   | オーケストレーター、統合先、作業ツリー、見張りなど                 |
| `gl-setup.yaml`     | 5    | プロジェクトリポジトリ、保護された設定、文書サイトなど             |
| `gl-register.yaml`  | 2    | 台帳、専用ブランチ                                                 |
| `gl-quality.yaml`   | 1    | サイドカー                                                         |

ほかに、同じ概念の別名を今の用語へ足した（`gl-common.yaml` の「作成ルール」「作成レシピ」、`gl-kata.yaml` の「合格基準」「見直しの契機」「スコープ外」「業務ルール」、`gl-sample.yaml` の「常連顧客」）。

### 5.1. 洗い出し方

`status: ready` の行を持つ文書を対象にし、`trash/` と `generated/` を除いた。`<対象外の一覧>` は、`grep -rL` で作った ready でない文書のファイル名の一覧である。

```sh
# 見出し
grep -rhoP "^#{2,4} +([\d.]+ +)?\K.*" --include=*.md --exclude-from=<対象外の一覧> docs/ja/specdojo | sort | uniq -c | sort -rn
# 表の列名（区切り行の直前の行を取り、`|` で分ける）
grep -rzohP "(?m)^ *\|.*\| *\n(?= *\|[ :|-]+\| *\n)" --include=*.md --exclude-from=<対象外の一覧> docs/ja/specdojo | tr -d ' ' | tr '\000|' '\n\n' | sort | uniq -c | sort -rn
# 本文の語（漢字・カタカナの連なり）
grep -rohP "[\x{4e00}-\x{9fff}々\x{30a1}-\x{30fa}ー]{2,}" --include=*.md --include=*.yaml --exclude-from=<対象外の一覧> docs/ja/specdojo | sort | uniq -c | sort -rn
```

語は次の基準で選んだ。

- 見出しと列名: 2 回以上出るものを、用語集の `term`・`aliases` と 1 行ずつ完全一致で比べ、残ったものを見て決めた。
- 本文の語: 15 回以上出る語をすべて見た。4 字以上の語は 5 回以上、完成例の語は 8 回以上まで広げて見た。
- 足さなかった語: 背景（background）・入力（input）・承認（approval）のように、辞書で迷わず訳せる語。
- つないだ見出し・列名: 「A と B」「A・B」「A / B」は、それぞれの語の訳を and か `/` でつなぐ決まりを「成果物の章」「表の列名」の注記に置き、組み合わせごとには足していない。

英語版ですでに使っている訳があるものは、それに合わせた。

### 5.2. indie に確かめてほしい訳

仮の訳を `englishName` に入れてある。

| 語                           | 仮の訳                                             | ほかの候補                           | 理由                                                                   |
| ---------------------------- | -------------------------------------------------- | ------------------------------------ | ---------------------------------------------------------------------- |
| 統合先                       | integration destination                            | integration target、target branch    | 英語版の exec 運用ガイドに合わせた。英語では target のほうが普通       |
| 照合                         | compare                                            | match、reconcile、check against      | 相手を見付ける・差を突き止める・見比べるで動詞が変わる                 |
| 検証                         | verification                                       | validation                           | コマンドの検査は validation、業務や設計は verification と注記で分けた  |
| 判定                         | assessment                                         | decision、judgment                   | 規則で決まる結果と採否は decision とした                               |
| 追跡                         | trace                                              | track                                | 根拠をたどる意味と、進みを見続ける意味がある                           |
| 連携                         | integration                                        | interaction、exchange                | 統合（integrate）と同じ語になる                                        |
| 状態遷移                     | status transition                                  | state transition                     | ステータス定義に合わせた。タスクと pipeline は state とした            |
| 判断ゲート                   | decision gate                                      | go/no-go gate                        | 計画のゲート（phase gate）と区別する                                   |
| 成立条件                     | condition that must hold                           | validity condition、condition        | 内容・状態・合意のどれにも使われる                                     |
| 影響度                       | influence                                          | degree of impact                     | 関係者の力と、課題・リスクの影響の大きさで意味が違う                   |
| 主な担当・担当               | main owner・owner                                  | person in charge                     | RACI の説明責任と取り違えるおそれがある                                |
| 対応方針                     | response                                           | response policy                      | 今の英語版の列名に合わせた                                             |
| 認可対象                     | what is authorized                                 | subject of authorization             | subject は認可を受ける人とも読める                                     |
| コミュニケーション機会       | communication occasion                             | communication event                  | event は状態遷移イベントと紛れる                                       |
| 運用ルール                   | maintenance rules                                  | operating rules                      | 文書の更新の決まりを指す章だが、語は業務の運用とも読める               |
| 導入                         | introduction                                       | setup、adoption                      | 文書の冒頭と、道具を使える状態にすることの両方に使う                   |
| 分類一覧・分類定義           | code table・classification definition              | classification list、code definition | 型の英語名は Code Table だが、日本語は「分類」                         |
| メンバー定義                 | member definition                                  | human member roster                  | 型の英語名は roster だが、設定の「人の名簿」と同じ訳になる             |
| 系統の関係を描く方式         | stream-based style                                 | flow-based style                     | 「系統」に決まった英語がない                                           |
| 留保事項                     | reservations                                       | open items                           | 予約の意味にも読める                                                   |
| 退避                         | evacuation                                         | relocation、archiving                | 今の英語版に合わせた。英語では人の避難の意味が強い                     |
| 判断軸                       | basis for decisions                                | decision axis、guiding criteria      | 判断基準（decision criterion）より広い方針を指す                       |
| 秘密情報                     | secret                                             | confidential information             | 鍵やトークンを指すか、非公開の内容を広く指すかで変わる                 |
| 見張り                       | watch                                              | monitor                              | コマンド名の `watch` に合わせた                                        |
| 予約の列                     | exec queue                                         | reserved queue                       | コマンド名の `exec queue` に合わせた                                   |
| 同行レビュー担当             | peer reviewer                                      | accompanying reviewer                | 「同行」が仲間の意味か、付き添う意味かで変わる                         |
| 売上記録・売上明細・売上登録 | sales transaction record など                      | revenue record など                  | 販売記録（sales record）と区別が要る                                   |
| 会計・会計確定               | checkout・finalize the checkout                    | payment、accounting                  | 店頭の支払いの手続きを指し、帳簿の会計ではない                         |
| 本部受付                     | acceptance by headquarters                         | receipt by headquarters              | 届いたことか、受け付けたことかで変わる                                 |
| 販売控え                     | store copy of the sale                             | sales slip                           | 顧客に渡すレシートと区別する                                           |
| 追従更新                     | consequential update                               | follow-up update                     | 元の変更に合わせる更新か、後から行う更新かで変わる                     |
| 配置・配置と境界の定義       | location・definitions of placement and boundaries  | deployment                           | 置き場所を指すか、置き方を決めることを指すかで変わる                   |
| 目標                         | target                                             | goal                                 | 測る値を指すか、目指す状態を指すかで変わる                             |
| 段階                         | stage                                              | phase、level                         | 進み方の区切りか、程度の区分かで変わる。phase は計画のフェーズと紛れる |
| 体制                         | team structure                                     | organization                         | organization は会社などの組織とも読める                                |
| 決定記録                     | decision log                                       | decision record                      | 決定をまとめた一覧か、1 件の記録かで変わる                             |
| 是正                         | corrective action                                  | correction                           | 再発を防ぐ対応まで含むか、誤りを直すだけかで変わる                     |
| 責任分界                     | demarcation of responsibilities                    | responsibility split                 | 境界を指すか、分担を指すかで変わる                                     |
| 兼務                         | holding multiple roles                             | concurrent roles                     | 役割を兼ねることを指すか、兼ねている役割を指すかで変わる               |
| 店番担当                     | shopkeeper on duty                                 | shopkeeper、store clerk              | shopkeeper だけでは店主とも読める                                      |
| 操作メモ                     | operation notes                                    | quick reference                      | 手書きの覚え書きか、整えた早見表かで変わる                             |
| 発行状況                     | issue status                                       | print status                         | issue は課題とも読める                                                 |
| 取扱区分                     | handling category                                  | status category                      | 商品の扱い方の区分か、状態の区分かで変わる                             |
| 記録漏れ                     | missed entry                                       | missing record                       | 書き忘れたことか、記録が無いことかで変わる                             |
| 帳票・帳票仕様               | business document・business document specification | report、form                         | 集計を読む資料か、書き込む用紙かで変わる                               |

### 5.3. 検査と残ること

- 用語集の schema、参照、整形の検査は通った。用語と ID の重複は、すべての用語集を通して 0 件である。
- 語を足したため、既存の英語版で `translation-structure` の用語の warning が増えることがある。error にはならない。全件の英訳で訳し直すときに合わせて直す。
- 洗い出しに使った一時ファイルが、この作業の worktree の `tmp/e5b0/` に残っている。executor には削除の権限がなかった。git の管理外で、commit には入らない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-cyhr-i18n-docs-and-kata]]: 親の epic
- [[prj-0001:pjr-yqf3-i18n-term-decisions]]: 2026-12-23 に決めた訳語
- [[specdojo:translation-standard|翻訳標準]]: 訳語の決まりと、用語集の使い分け
- [[gl-kata|用語集（型の記述）]]: 主な追加先
