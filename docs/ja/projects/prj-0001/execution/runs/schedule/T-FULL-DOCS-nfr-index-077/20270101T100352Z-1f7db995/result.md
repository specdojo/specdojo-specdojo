---
specdojo:
  id: prj-0001:xer-t-full-docs-nfr-index-077-20270101t100352z-1f7db995
  type: exec-result
  task_id: T-FULL-DOCS-nfr-index-077
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-nfr-index-077/20270101T100352Z-1f7db995/plan.md
  started_at: "2027-01-01T10:04:06.822Z"
  completed_at: "2027-01-01T10:09:12.371Z"
  agent: opus-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/product/060-non-functional-requirements/nfr-index.md
---

# Edit Result

## 1. 実施内容

- `nfr-index.md` の major 指摘 3 件（F006・F011・F012）を解消した。導線表で「他 7 カテゴリ」をまとめていた 1 行を 7 行に分け、各分冊の「関連ドキュメント導線」と実在する `sac-*`・`opd-*`・`opr-*`・判断記録に照らして参照先を記載した。導線がない欄は「（なし）」と理由を書いた。
- 同じ箇所などの minor 指摘（F002・F003・F008・F009・F010・F013・F014・F015・F016）も解消した。
- minor の F001・F004・F005・F007 は未解消で、理由と次のアクションは申し送りに残した。
- executor は対象ファイルの `prettier` と `markdownlint` の合格を報告した。runner が実行した検査のうち、適用されたものはすべて合格した。

## 2. 変更ファイル

- `cli:docs/ja/product/060-non-functional-requirements/nfr-index.md`: 検証・運用・判断記録の導線表で、7 カテゴリをまとめた行をカテゴリごとの行に分けて参照先を記載した。Q1〜Q3 の接続状況、分冊の状態（全 8 分冊が `draft`）、受入判定での扱いを今の中身に合わせた。不要になった未作成分冊の説明を削除または置き換えた。

## 3. 申し送り

- 進め方と型の適用: `nfr-index-rulebook` の「カテゴリごとの検証・運用・判断記録の導線」と「導線がない場合は（なし）と理由」を基準にした。sample は形式の参照だけに使い、値は転記していない。recipe は `not-needed`。
- 参照範囲: 宣言された文書のほか、フェーズ指示の「ほかの文書と食い違う指摘は両方の文書を読む」に従い、7 分冊、`sac-*`、`cbt-contracts`、`cbt-policy`、`sysd-cross-cutting-policy` の該当箇所を読み取りだけで照合した。運用文書と判断記録は ID の実在だけを確かめた。文書間の導線の指摘のため、specdojo-cli の src は読んでいない。
- 削除した記述: 「変更の入口」の未作成分冊を新規に作るときの扱い（全分冊が作成済みで、表の「追加」の行と重複）。「分冊ドキュメント一覧」の「未作成のカテゴリは要件として扱わない」は、`cbt-policy` の「現行の関門の合格で受け入れたとは扱わない」に合わせた記述へ置き換えた。
- 未解消の minor F001: 初期公開前に必須とする分冊の範囲と時期は `PO` の判断が要るため `_TODO_` のまま残した。次のアクション: `PM` が選択肢と影響を整理し、`PO` が決める。
- 未解消の minor F004: Q1〜Q3 を追跡する登録簿の項目 ID は未起票のため `_TODO_` のまま残した。次のアクション: `PM` が起票して ID を記す。
- 未解消の minor F005: カテゴリごとの優先度の業務上の理由は宣言された資料から確定できないため、暫定のまま残した。次のアクション: `PO`・`PM` が優先度と理由を決める。
- 未解消の minor F007: 可用性の代表指標に `nfr-avl-001` の月間稼働率がない。major だけを直す範囲の外とした。適用可否は `nfr-availability` で未決で、本書も代表指標は暫定案で分冊との照合は未了と明記している。次のアクション: 代表指標を分冊と照合するときに合わせて直す。
- 残る作業: 機密性・安全性以外の 7 分冊は `cbt-contracts` の「サービスの品質」の行がない。`QE` が要件とテストを照合して行を足し、`nfr-index` の検証の列へ加える。
- 相手の文書の誤り（対象外のため未変更）: `nfr-availability` は `sac-availability` を、`nfr-performance` は `sac-performance` を、`nfr-operations` は `nfr-availability` を「未作成」とするが、どれも実在する。wikilink に直し「未作成」を外す。`nfr-performance` の受入条件の範囲も、`sac-performance` の実際の対象（`nfr-perf-006`・`nfr-perf-010`）に合わせる。
- 相手の文書の誤り（対象外のため未変更）: `sac-reliability` の「対象外」は `sac-availability`・`sac-integrity` を「どちらも未作成」とするが、両方とも実在する。wikilink に直す。
- 相手の文書の誤り（対象外のため未変更）: `sysd-cross-cutting-policy` は `nfr-index`、`opd-index`、`opd-access-management`、`opr-index`、`opr-incident-response` を「未作成」とするが、どれも実在する。wikilink に直し、Q1〜Q3 の接続先を分冊の要件 ID に合わせる。
- 相手の文書の誤り（対象外のため未変更）: `nfr-reliability` の「関連ドキュメント導線」は契約一覧に `nfr-rel-002`〜`nfr-rel-007` の行があるように読めるが、同書の別の箇所と `cbt-contracts` のとおり行はまだない。「未追加」と添える。
- 型の気づき: なし
- 一時ファイル `tmp/edit-nfr-index.mjs` は、実行も削除も許可されず未実行のまま残っている。`tmp/` は commit の対象外で、成果物には影響しない。

## 4. 進め方と型の適用

`nfr-index-rulebook` の「カテゴリごとの検証・運用・判断記録の導線」と「導線がない場合は（なし）と理由」を基準にした。sample は形式の参照だけに使って値は転記せず、recipe は `not-needed` とした。 宣言された文書に加え、フェーズ指示の「ほかの文書と食い違う指摘は両方の文書を読む」に従い、7 分冊、`sac-*`、`cbt-contracts`、`cbt-policy`、`sysd-cross-cutting-policy` の該当箇所を読み取りだけで照合した。運用文書と判断記録は ID の実在だけを確かめた。文書間の導線の指摘のため、specdojo-cli の `src` は読んでいない。 削除・置き換えた記述は次の 2 点である。「変更の入口」にあった未作成分冊を新規に作るときの扱いは、全分冊が作成済みで表の「追加」の行と重複するため削除した。「分冊ドキュメント一覧」の「未作成のカテゴリは要件として扱わない」は、`cbt-policy` の「現行の関門の合格で受け入れたとは扱わない」に合わせた記述へ置き換えた。
