---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-k14m-20261217t032055z-5ff0dc0f
  type: exec-result
  task_id: T-DOC-GRADE-1216-K14M
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-K14M/20261217T032055Z-5ff0dc0f/plan.md
  started_at: "2026-12-17T03:21:07.729Z"
  completed_at: "2026-12-17T03:25:11.725Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/practice-system-composition-guide.md
---

# Edit Result

## 1. 実施内容

- 型の構成ガイドについて、grade の指摘 F001〜F015 に対応しました。F006 は一部対応で、節を他の文書へ移す件は判断が要る指摘として申し送ります。
- 再掲は正本への参照に置き換えました。ID の解決は実装に合わせて 3 段で書き直しました。eject の節は第 4 章へ移し、「関連ドキュメント」の章は削除しました。
- executor の prettier 検査は成功しました。runner の検証は、適用された `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema` が成功し、ほかは変更の種類により非適用でした。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/guides/practice-system-composition-guide.md`: grade の指摘に沿って改訂しました。再掲していた説明は正本への参照に置き換え、文書 ID の解決順は実装に合わせて 3 段の記述に直しました。重複 ID と eject した文書の差分を確かめるコマンドとして、`specdojo build --only index` と `specdojo kata status` を示しました。旧配置の扱いは型の活用ガイド、言語の切り替えと解決順は設定リファレンスへの参照にしました。「npm package からの参照と eject」は第 1.1 節から第 4 章へ移し、「関連ドキュメント」の章は削除しました。

## 3. 申し送り

- 判断が要る指摘 (F006): 「npm package からの参照と eject」の内容は、本書冒頭の責務 (8種の構成・役割・成果物との結びつき) を外れる。選択肢は (a) 本書の第 4 章に残す、(b) kata-guide か設定リファレンスへ移し、本書は解決の優先順と参照だけにする。(b) は他文書の本文変更と、cli:docs/ja/product/010-business-specs/030-business-model/bps-init-required.md の参照先の見直しが必要になる。
- 削除した記述: package 探索で `node_modules` 全体を走査しないこと、解決結果を wikilink とカタログ検証に使うこと、VitePress のステージングは docs サイトのビルドの責務であること。型の構成ガイドの責務外と判断した。
- 章の変更: 「1.1. npm package からの参照と eject」は「4. npm package からの参照と eject」へ移し、「4. 関連ドキュメント」は削除した。grep で確かめた範囲では、削除した章名を参照する他文書は見当たらない。
- 関連する食い違い (本タスクでは未修正): id-and-file-naming-standard の「型の文書のID」は利用者リポジトリと variant package が同じ配置を使うと定めるが、現行 CLI は `specdojo:` 以外の authority の package 側文書を ID のインデックスに含めない。kata-guide の旧配置の説明には、インデックス作成が重複 ID でエラーになることが書かれていない。
- rate limit後に carbon-executor から sonnet-executor へ切り替え、2026-12-17T03:22:25.847Z に再開

## 4. 進め方と型の適用

- 型の参照: rulebook、recipe、sample はいずれも `_MISSING_` でした。executor は `guide-authoring-standard`、`id-and-file-naming-standard`、`kata-guide` と実装を根拠にしました。このうち `id-and-file-naming-standard`、`kata-guide`、実装は、plan の参照範囲に宣言された資料としては挙がっていません。 - 重複の整理: 再掲していた説明は正本への参照に置き換え、「関連ドキュメント」の章は削除しました。 - 記述の削除: package 探索で `node_modules` 全体を走査しないこと、解決結果を wikilink とカタログ検証に使うこと、VitePress のステージングは docs サイトのビルドの責務であることは、型の構成ガイドの責務外と判断して削除しました。 - F006 の未解消分: 節の内容は本書冒頭の責務を外れますが、他の文書へ移すには他文書の本文変更と参照先の見直しが必要なため、本書の第 4 章に置いています。次のアクションは、申し送りの選択肢から移設の要否を判断することです。
