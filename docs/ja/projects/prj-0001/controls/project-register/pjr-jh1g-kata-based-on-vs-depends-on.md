---
specdojo:
  id: prj-0001:pjr-jh1g-kata-based-on-vs-depends-on
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: open
  priority: high
  owner: PM
  registered_at: "2027-01-01T10:14:05Z"
  derived_from:
    - PJR-1HKX
---

# PJR-JH1G 型が求める参照元と、カタログの依存の宣言が食い違う

## 1. 概要

cbt・trc・prj-fact-ledger・imp-business などの型は参照元に正本を書くよう求めるが、カタログの雛形の依存に無いため書けず、検証に落ちる。カタログの雛形か型の求め方をそろえる

## 2. 入力

- 2026-12-31〜2027-01-01 の full の文書作り（PJR-1HKX）で、実行者と採点が書き残した気づきをまとめたもの。案は実行者の提案で、決まりではない
- `specdojo:cbt-consistency-rulebook` の「推奨 Frontmatter 項目」は突き合わせる正本も `based_on` に求めるが、カタログの `depends_on` の範囲外は書けない。直し方の案: カタログの `depends_on` に突き合わせる正本を宣言することを、rulebook か `dct-test-specs-template.yaml` に書く。（実行 `T-FULL-DOCS-8CC3`）
- `specdojo:cbt-contracts-rulebook` の「推奨 Frontmatter 項目」。`based_on` に一覧の正本を必須とするが、カタログの `depends_on` が `cbt-policy` だけだと満たせない。直し方の案: 正本を `depends_on` に入れることをカタログの作成側の型に書くか、閉包に含まれるものだけでよいと rulebook に書く。（実行 `T-FULL-DOCS-7XZS`）
- `specdojo:cbt-contracts-rulebook` の `based_on`。一覧の正本を必須とする書き方と、`depends_on` の閉包の外を書けない規則が食い違う。案: カタログの `depends_on` にある正本だけを書くと明記するか、カタログの側に正本を並べる手順を足す。（実行 `T-FULL-DOCS-HDDN`）
- 文書 `specdojo:cbt-contracts-rulebook`、箇所「推奨 Frontmatter 項目」。困ったこと: 一覧に載せる正本を `based_on` に書くよう求めるが、カタログの `depends_on` は `cbt-policy` だけで、BAC・NFR・SAC・I/F 仕様を書けない。直し方の案: カタログの雛形で `depends_on` に正本を足すか、本文の参照で足りる場合を rulebook に書く。（実行 `T-FULL-DOCS-X23X`）
- specdojo:cbt-policy-rulebook の「推奨 Frontmatter 項目」と、prj-0001 の dct-test-specs の cbt-policy の行。rulebook は `based_on` に契約の正本を書くよう勧めるが、カタログの `depends_on` が空のため、共通規約により何も書けない。`based_on` は空にし、正本は本文からリンクした。直し方の案: カタログの行に、契約の正本（bac-task-completion・sac-security-safety・nfr-security-safety・ifx-index）を `depends_on` として足す。雛形 dct-test-specs-template にも、正本を足す案内を書く。（実行 `T-FULL-DOCS-cbt-policy-020`）
- `specdojo:cbt-smoke-rulebook` の「推奨 Frontmatter 項目」は `based_on` にシナリオの契約の正本を必須とするが、カタログの `depends_on` は `cbt-policy` と `cbt-contracts` だけで、`bac-*` は推移閉包に入らず書けない。案: 根拠が契約一覧の行だけのときは `cbt-contracts` で足りると書くか、カタログの雛形の `depends_on` に対象の `bac-*` を足す。（実行 `T-FULL-DOCS-cbt-smoke-020`）
- `specdojo:cdfd-rulebook` の「位置づけと用語定義」「プロセス領域」「データストア」は上位の `cdfd-overview` があることを前提とし、project の現状定義のように全体概要を持たない単独の CDFD の書き方がない。領域とデータストアの定義元、領域の業務目的の置き場に困った。案: 全体概要がない場合は本書を正本とし、その旨を冒頭に書く、という例外を足す。`specdojo:cdfd-template` の `based_on: cdfd-overview` にも条件を付ける。（実行 `T-FULL-DOCS-WVXH`）
- `specdojo:imp-business-rulebook` の「推奨 Frontmatter 項目」は、個票が無いときに `based_on` へプロジェクト定義の文書（例: `prj-scope`）を書き、先に `depends_on` へ加えるよう求める。今のカタログの `imp-business` の `depends_on` は `cdfd-jibungoto-planet` だけで、作成タスクからは変えられない。今回は `based_on` を `cdfd-jibungoto-planet` とし、`prj-scope` は本文で参照した。直し方の案: カタログの雛形の `imp-business` の `depends_on` に `prj-scope` を初めから入れるか、現状の文書を根拠にしてよいと rulebook に書く。（実行 `T-FULL-DOCS-imp-business-020`）
- `specdojo:imp-business-rulebook`、箇所「推奨 Frontmatter 項目」。個票がないときは `based_on` に変更範囲の根拠のプロジェクト定義文書を書き、先にカタログの `depends_on` へ足すと定めているが、fully-guided の executor は対象成果物しか直せず、この指摘を 1 つの run で解消できない。直し方の案: カタログの作成時に `imp-business` の `depends_on` へ範囲の根拠の文書を入れることを、カタログ側の型か見本にも書く。（実行 `T-FULL-DOCS-imp-business-070`）
- `specdojo:mtp-rulebook` の「位置づけ」と「本文要件」は、許容差を `dmd-*` の値と一致させるよう求める。しかしカタログの `mtp-index` の `depends_on` は `mip-index` だけで、`dmd-index` が未作成のまま着手できるため、許容差の正本がない状態で書くことになった。直し方の案: `dct-migration-planning-template` の `mtp-index` の `depends_on` に `dmd-index` を足すか、rulebook に dmd が未作成のときの仮の基準（`mip-index` の成功条件）を書く。（実行 `T-FULL-DOCS-mtp-index-020`）
- specdojo:prj-fact-ledger-rulebook の推奨 Frontmatter 項目。出どころにした SpecDojo の文書を `based_on` に書くとあるが、台帳はカタログの `depends_on` が空で、書くと catalog validate の閉包の検査に落ちる。直し方の案: `based_on` は書かず、出どころの章で示すと明記する。（実行 `T-FULL-DOCS-Z7T0`）
- specdojo:prj-fact-ledger-rulebook の全体方針。最初の文書より先に作る前提で、既に ready の文書がある途中のプロジェクトで後から作る場合の扱いが無い。直し方の案: 既存の文書を出どころにしてよいことと、後の文書の `depends_on`・`based_on` に台帳を足すかの判断を追記する。（実行 `T-FULL-DOCS-Z7T0`）
- ID `specdojo:trc-requirements-to-specs-rulebook`、箇所「推奨 Frontmatter 項目」の `based_on`。生成が母集団の要求文書を必ず書くため、カタログが `kind: work` で `depends_on` がないと `catalog validate` が失敗する。案: カタログに載せるときは `depends_on` に母集団の要求文書を足すことを「ファイル命名・ID規則」に書く。（実行 `T-FULL-DOCS-SME4`）
- ID `specdojo:trc-requirements-to-specs-rulebook`、箇所「ファイル命名・ID規則」と「推奨 Frontmatter 項目」の `based_on`。カタログが `kind: work` で `depends_on` がないと、生成された `based_on` のままでは `catalog validate` が失敗する。案: `kind: work` で載せるときは `depends_on` に母集団の要求文書を足すことを書く。（実行 `T-FULL-DOCS-T030`）
- `specdojo:trc-requirements-to-specs-rulebook`「3. ファイル命名・ID規則」「4. 推奨 Frontmatter 項目」「5.1. 生成の手段」の補足不足。(a) `specdojo:trc-requirements-to-specs-sample` は `ifx-msg-stock` を Markdown 仕様として例示しているが、SpecDojo の `ifx-*`・`bdd-*` 等の独立 YAML 成果物は `specdojo trace specs`（`*.md` のみ走査）の抽出対象外であることが rulebook「5.1. 生成の手段」に明記されていない。(b) カタログで `kind: work` かつ `depends_on` 未指定のまま運用すると、`based_on` に自動出力される要求・仕様 ID が `specdojo catalog validate` の推移閉包検査でエラーになる注意書きがない。直し方の案: rulebook「5.1. 生成の手段」に抽出対象が frontmatter に `specdojo.id` を持つ `*.md` に限られる旨を追記し、「3. ファイル命名・ID規則」にカタログ掲載時は `based_on` の閉包検査と衝突しないよう `kind: generated` とする（`kind: work` にしない）旨を明記する。（実行 `T-FULL-DOCS-X9EE`）

## 3. 完了条件

- `cbt-policy`・`cbt-contracts`・`cbt-smoke`・`cbt-consistency`・`trc-requirements-to-specs`・`prj-fact-ledger`・`imp-business`・`mtp-index` について、型が必須とする参照元を、カタログの雛形の依存が含むか、型の側で条件が書かれている。
- カタログの雛形から作ったカタログと、型どおりの frontmatter で `catalog validate` のエラーが 0 件になる。
- `specdojo trace specs` の生成物が、手で直さずに検証を通る。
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
