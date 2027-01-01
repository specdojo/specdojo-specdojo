---
specdojo:
  id: prj-0001:pjr-3h53-kata-small-gaps-from-full-docs
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: low
  owner: PM
  registered_at: "2027-01-01T10:21:15Z"
  derived_from:
    - PJR-1HKX
---

# PJR-3H53 文書作りで見つかった、個別の型の小さな不足を直す

## 1. 概要

br・bes・bps・ccd・cdfd・cdt・mm・pr・sf・stsd・sysd などの型の、書き方の不足を 1 回でまとめて直す

## 2. 入力

- 2026-12-31〜2027-01-01 の full の文書作り（PJR-1HKX）で、実行者と採点が書き残した気づきをまとめたもの。案は実行者の提案で、決まりではない
- specdojo:br-rulebook の「ルール（判定/計算）」は同じ入力から同じ結果になることを求めるが、担当者の判断が条件に含まれる判定（今回は「完了を妨げるか」）の書き方がない。直し方の案は、判断に任せる条件は判断する役割、根拠の記録、起点の値を明記すれば許容する、と記述ガイドに加えること。（実行 `T-FULL-DOCS-GEJX`）
- specdojo:br-recipe の「深掘り手順」。1 件の入力が複数の対象（ファイルなど）を含むときの判定の単位と集約を問う手順がなく、今回その定義が漏れて major の指摘になった。直し方の案: 「1 件の入力に区分の違う対象が混ざる例を置き、対象ごとに判定するか全体で一つにするかを決める」という問いを追加する。（実行 `T-FULL-DOCS-MPM7`）
- `specdojo:ccd-mermaid-rulebook` の「クラスと主キー」と「参照業務データ辞書」には、辞書の `key_fields` が一意でない場合と、辞書に無い結合用の概念を置く場合の扱いが無い。`_ASSUMPTION_` で示す書き方を加える案。（実行 `T-FULL-DOCS-2TYP`）
- `specdojo:ccd-mermaid-rulebook` の「本文要件」には、図を領域ごとに分けてよいかの定めが無い。エンティティが20ほどになり1図では読みにくいため2図にした。分割の可否と、共通クラスの再掲の扱いを加える案。（実行 `T-FULL-DOCS-2TYP`）
- `specdojo:cdfd-rulebook`、箇所は「未決事項」。論点を `_UNDECIDED_:` で始めると定めるが、メタ情報標準では `_UNDECIDED_` は情報不足ではなく意思決定の未了を指し、情報不足は `_TODO_` である。現状（AS-IS）の調査では未決の論点が情報不足になり、どちらの目印を使うか迷う。直し方の案: 情報不足の論点は `_TODO_:` で始めてよいと加える。（実行 `T-FULL-DOCS-P74A`）
- `specdojo:cdfd-rulebook` の「本文要件」と `specdojo:cdfd-template` に、外部の公開情報を根拠とする場合の出典の置き場がない。「出典」と「価値仮説との比較の観点」の章を末尾に足した。案: 任意の章として「出典」（一覧と、プロセス ID との対応）を定める。（実行 `T-FULL-DOCS-WVXH`）
- `specdojo:cdfd-mermaid-sequence-rulebook` と `specdojo:cdfd-d2-sequence-rulebook` に、起点のイベントが調査しても分からない場合の描き方がない。本書では起点の線を省き、図直後の注記に理由を書いた。案: この扱いを「受け渡しの矢印」に足す。（実行 `T-FULL-DOCS-WVXH`）
- `specdojo:cdt-rulebook` の「位置づけと用語定義」の分類種別。システム内部の制御に使う固定値（`mode`・`execution` など）は、業務分類とコード表のどちらを選ぶか迷う。本書はコード表とした。直し方の案は、コード表の説明に「ツールの動作を切り替える内部の識別値」を含めるかどうかを明記すること。（実行 `T-FULL-DOCS-VEK9`）
- `specdojo:cdt-rulebook` の「分類定義の要件」と「値の業務的意味と使い分けの要件」は、固定の標準値に利用者が値を足す分類 (ロールコード) の書き方を示していない。今回は2軸に分けた。案として、固定値と追加値が混在する場合は軸を分ける、と rulebook に1行足す。（実行 `T-FULL-DOCS-cdt-role-020`）
- `specdojo:mm-rulebook`。会議の開始日時と終了日時の前後関係と、タイムゾーンの書き方の定めが無い。日時の記述ガイドに足す案。（実行 `T-FULL-DOCS-6DB9`）
- `specdojo:pr-rulebook` の「報告期間」と「リスク・課題」。前回の報告が無い初回の開始日と、同じ個票を 2 行以上書けるかの定めが無く、データ辞書の制約を確定できなかった。両方の決まりを各節に 1 文ずつ足す案。（実行 `T-FULL-DOCS-6DB9`）
- specdojo:prj-fact-ledger-rulebook の足りない事実の追跡先。登録簿の項目だけを想定し、既存の文書の中に書かれた未決事項を引く書き方が無い。直し方の案: 文書 ID と見出しで引いてよいと追記する。（実行 `T-FULL-DOCS-Z7T0`）
- `specdojo:sf-rulebook` の「位置づけ」は変更影響を「未決事項と変更影響」で扱うと書くが、「本文要件」の章 8 の章タイトルは「未決事項」（条件付き）で、未決事項が無いと変更影響の書き場所が無くなる。直し方の案: 章タイトルか「位置づけ」の表記をそろえ、変更影響を書く章を必須かどうかまで定める。（実行 `T-FULL-DOCS-H8V3`）
- `specdojo:sysd-rulebook` の「検証観点・関連文書」は、確認方法・手順・期待結果を求めるが、テストをファイル名までで示すかケース名まで示すかを定めていない。今回は、ファイル名だけでは対応するケースの欠けを見分けられないという指摘（F014）を受けた。直し方の案: 自動テストで確かめる制約は、ケース名か describe 名まで示すことを書く。（実行 `T-FULL-DOCS-C922`）
- specdojo:sysd-critical-flows-sample、文書全体の分量。sample はフロー 2 件だが rulebook は最大 5 件を許すため、5 件の文書は sample 比の上限 1.5 倍に当たりやすい。直し方の案は、フロー件数で比を補正するか、5 件の場合の目安を rulebook に示すこと。（実行 `T-FULL-DOCS-4FT7`）
- `specdojo:sysd-critical-flows-sample` の検証の表は手動の確認だけで、自動テストの参照を `cbt-contracts` に任せる書き方の例がない。直し方の案: 契約一覧の行を参照し、一覧にないテストだけを書く例を sample に 1 行足す。（実行 `T-FULL-DOCS-9SDQ`）
- ID `specdojo:trc-requirements-to-specs-rulebook`、箇所「本文要件」のギャップの行（と `specdojo trace specs` の出力）。全件が同じ理由のとき、マトリクスと同じ内容が要求の数だけ繰り返される。案: 充足状況と理由が同じ要求を、要求文書ごと、または件数で 1 行にまとめる形を認め、生成側も合わせる。（実行 `T-FULL-DOCS-SME4`）
- ID `specdojo:trc-requirements-to-specs-rulebook`、箇所「生成の手段」（とコマンドリファレンスの設定例）。生成の設定を `docs/` に置くと、schema の宣言がないため `validate:schema` が失敗する。案: 設定例の先頭に `# specdojo-schema: none reason=&lt;reason&gt;` を足すか、設定の schema を用意する。（実行 `T-FULL-DOCS-SME4`）
- ID `specdojo:trc-requirements-to-specs-rulebook`、箇所「本文要件」のギャップの行。全件が同じ理由のとき、マトリクスと同じ内容が要求の数だけ繰り返される。案: 充足状況と理由が同じ要求を、要求文書ごと、または件数で 1 行にまとめる形を認め、`specdojo trace specs` の出力も合わせる。（実行 `T-FULL-DOCS-T030`）
- カタログの `done_criteria` は「テストフレームワーク・CI/CD環境の参照として使えること」を求めるが、rulebook・template にテストの構成と CI の検査を書く場所がない。本書は「テストと動作確認」の章に置いた。直し方の案: 開発ツールチェーンを扱う場合の条件付きの内容として足す。（実行 `T-FULL-DOCS-2NPV`）
- `specdojo:pm-review-viewpoints` の `operations_headings`。STSD の業務の共通条件を置く「共通条件と審査・承認」が、「承認」の語で文書の運用の章に数えられた。直し方の案は、対象の業務の承認を扱う章を計数から除く条件を加えること。（実行 `T-FULL-DOCS-BRJ6`）
- ifx-cmd-git-cli の `error_handling.retry.max_attempts` は index.lock と所有権失敗の異なる上限を単一整数では表せない。型の maintenance で複数の再試行条件と各上限を表せる構造を検討する。（実行 `T-FULL-DOCS-DYRH`）
- `nfr-availability-rulebook` の「可用性要件一覧」「未決事項」には、基準が未決の間の暫定の合否条件と、承認者が選ぶ候補値の置き場の決まりがない。今回は `nfr-availability` の「測定・検証方法」と「未決事項」に分けて置いた。直し方の案: rulebook の「未決事項」の記述ガイドに、候補・影響・決める順を書いてよいことと、暫定の合否条件は「測定・検証方法」に置くことを足す。（実行 `T-FULL-DOCS-HJYH`）
- 運用の負荷と支出の上限を 4 領域のどこに置くかが rulebook に無い。カタログの note は `SC-02` を根拠に挙げるため、今回は「体制」に置いた。直し方の案: 体制の指標の例に作業時間と運用の支出を足す。（実行 `T-FULL-DOCS-HRCP`）
- YAML の閲覧ページの生成（`yaml-pages`）、`bdd` の表の `constraints.pattern`。正規表現の `][` がそのまま表に出て、markdownlint の MD052 に当たる。直し方の案は、生成側で `pattern` の値をインラインコードで囲む（表の区切り文字はエスケープする）こと。今回は正本の正規表現の書き方で回避した。（実行 `T-FULL-DOCS-NPPB`）
- br-template「6. メモ / 将来課題」の表に、br-rulebook が求める「当面の扱い」の欄がない。列を「下流への影響・当面の扱い・必要な根拠」にするか、欄を足す。（実行 `T-FULL-DOCS-ZQF2`）

## 3. 完了条件

- 下の気づきの 1 件ごとに、型を直したか、直さない理由が対応結果に書いてある。
- 型を変えたときは、対応する sample・template・recipe と英訳の要否をそろえて確かめている。全体のテストと検査は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                       | 担当 | 状態 | メモ |
| --- | -------------------------- | ---- | ---- | ---- |
| 1   | 直す範囲と直し方を決める   | PM   | open | -    |
| 2   | 型と、要るなら道具を直す   | DEV  | open | -    |
| 3   | 今回の文書に当てて確かめる | QE   | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
