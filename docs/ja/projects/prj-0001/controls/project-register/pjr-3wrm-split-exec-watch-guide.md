---
specdojo:
  id: prj-0001:pjr-3wrm-split-exec-watch-guide
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-17T21:24:17Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-17T23:38:50Z"
  conclusion: 実行の見張りガイドを分け、cli の develop へ取り込んだ（1015232）。見張りの routine の設定例の誤りも直した（f665d6f）。
  derived_from:
    - PJR-VD9B
---

# PJR-3WRM 実行の見張りのガイドを、登録簿運用ガイドから分ける

## 1. 概要

登録簿の使い方と、止まった実行の見張りでは、読む人と場面が違うため分ける

## 2. 入力

- 利用者の承認（indie、2026-12-18）: 分割する

## 3. 完了条件

- `cli:docs/ja/specdojo/guides/exec-watch-guide.md`（実行の見張りガイド）を新しく作り、`register-operation-guide` の「止まった実行を見張る」「止まった実行に手当てを打つ」「立ち上げたままのオーケストレーターと共存する」「判断が要る止まりの診断案」を移している。規則・手順・既定値の意味は変えず、抜けがない。
- `register-operation-guide` には、見張りが何をするかの短い 1 段落と新しいガイドへの参照だけを残す。「よその project から来た項目を仕分ける（受信箱）」は登録簿のガイドに残す。
- 移した章を見出しの名前や文書で指す参照（`command-reference`・`routine-operation-guide`・`exec-config-guide`・`orchestrator-operation-guide`・`plan-result-lifecycle-guide`・型・`src` の文言とテスト）を、新しいガイドへ直している。
- 新しいガイドが `guide-authoring-standard` の構成に沿い、`status` は `draft` とする。文書の一覧（サイトのサイドバーの設定が要る場合はそれも）と、プロジェクトの `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-framework-docs.yaml` に、ほかのガイドと同じ形で載せている。
- 移すのに要らない書き直しはしない。
- `CHANGELOG.md`・依存・`package.json`・保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。
- 型検査・テスト・lint は親の検証で確かめる。executor は、流していないコマンドを検証の欄に書かない。採点と実際の実行での確かめはオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                               | 担当 | 状態 | メモ                                                        |
| --- | -------------------------------------------------- | ---- | ---- | ----------------------------------------------------------- |
| 1   | 実行の見張りガイドを作り、4 つの章を移す           | DEV  | done | 移した本文・表の行が元の行と一致することを照合した          |
| 2   | 登録簿運用ガイドを 1 段落と参照にする              | DEV  | done | 受信箱の節は残し、番号を詰めた                              |
| 3   | 移した章を指す参照を直す                           | DEV  | done | ガイド・リファレンスのほか、product の 4 文書も直した       |
| 4   | サイドバー・全体概要ガイドの一覧・カタログに載せる | DEV  | done | -                                                           |
| 5   | 新しいガイドの採点と、サイトでの表示の確かめ       | ARC  | open | executor は採点を起動できないため、オーケストレーターが行う |

## 5. 対応結果

### 5.1. 実施内容

- `cli:docs/ja/specdojo/guides/exec-watch-guide.md`（`status: draft`）を作り、4 つの章を本文・表を変えずに移した。変えたのは見出しの番号と階層だけである。
- 登録簿運用ガイドには「止まった実行の見張り」の 1 段落と参照だけを残し、「この文書で分かること」から見張りを外した。
- 参照を直した文書は次のとおり。
  - 型の文書: `command-reference`・`routine-operation-guide`・`exec-config-guide`・`orchestrator-operation-guide`・`remote-host-development-guide`
  - product の文書: `sysd-job-execution`・`bps-reporting-monitoring-detection`・`bps-reporting-conditional`・`bps-routine-register-schedule-cycle`
- 文書の一覧として、サイドバーの設定（`cli:packages/docs-site/.vitepress/sidebar-config.ts`）、全体概要ガイドの「プロジェクトを実行・管理する」、`dct-framework-docs.yaml` に載せた。
- `plan-result-lifecycle-guide`・rulebook などの型・`src`・テストには、移した章を登録簿運用ガイドとして指す箇所がなく、変えていない。

### 5.2. CHANGELOG に書く事項

- 区分: 変更
- 文案: 止まった実行の見張り・手当て・診断案の説明を、登録簿運用ガイドから新しい「実行の見張りガイド」（`exec-watch-guide`）へ分けました。動作は変わりません。

### 5.3. 残課題

- 新しいガイドと、参照を直した文書の採点はオーケストレーターが行う。
- 新しいガイドの `ready` への昇格は人が決める。

## 6. 関連ドキュメント

- 新しいガイド: `cli:docs/ja/specdojo/guides/exec-watch-guide.md`
- 分けた元: [[specdojo:register-operation-guide|登録簿運用ガイド]]
- 構成の基準: [[specdojo:guide-authoring-standard|Guide 記述標準]]
- カタログ: [[prj-0001:dct-framework-docs]]
