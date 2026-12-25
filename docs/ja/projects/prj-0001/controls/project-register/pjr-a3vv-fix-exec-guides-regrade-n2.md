---
specdojo:
  id: prj-0001:pjr-a3vv-fix-exec-guides-regrade-n2
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-25T15:17:27Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-25T16:32:36Z"
  conclusion: exec の設定と運用のガイドの言い直しをまとめ、統合段だけの再開を 1 つの節にし、詰まった段落を表と箇条書きに分けた（cli の feature/night-1226-docs）
  derived_from:
    - PJR-GGN8
  commit_type: docs
  commit_scope: guides
---

# PJR-A3VV exec の設定と運用のガイドの、言い直しと詰まった段落を整理する

## 1. 概要

同じ説明の繰り返しをまとめ、論点の混ざった段落を分ける。文書の分割はしない

## 2. 入力

- indie が 2026-12-26 の就寝前に、朝までの自律的な作業と claude の枠の活用を依頼した
- 採点の結果 regrade-1225-n2（2026-12-25）の重い指摘

## 3. 完了条件

- `exec-config-guide` の、実体と別名の 2 段構成と命名規則の言い直しを 1 か所にまとめ、ほかは差分と参照だけにする（採点 `regrade-1225-n2` の F004）。
- `exec-operation-guide` の、統合の段だけを再開する扱いの繰り返しを 1 か所にまとめる（F004）。worktree の統合の扱いの段落（F018）と、reporter の入力などの段落（F019）を、論点や状況ごとに箇条書きか表に分ける。
- 配布されない文書への参照を、読者が届く参照か説明に直す（F014 の DC-001）。
- 手順・条件・コマンド・注意を落とさない。落としたものが無いことを、変更前と照らして対応結果に書く。
- 文書の分割（`exec-config-guide` の F007、`exec-operation-guide` の F009）はしない。
- 章の見出しを変えたら、参照しているリンクも直す。
- 決めた内容に無い事実や方針を新しく足さない。足さないと書けない所は、選択肢とお勧めを対応結果の「判断が要るもの」に書く。
- 保護された設定・`CHANGELOG.md`・文書の `status` は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く（無ければ「なし」）。
- 日本語を直した文書に英訳があれば `docs/en` も同じ内容に直し、`index stale-translations` で古い翻訳が 0 件になる。
- 変えた範囲の整形・lint が通る。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                      |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 採点の指摘、2 つのガイドの日英、参照元の章名を確かめた                    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 文書だけの変更。テストの追加は無い                                        |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 整形と古い翻訳の確かめを実行した。lint と全件のテストは親の検証で確かめる |

## 5. 対応結果

### 5.1. 実施内容

`exec-config-guide`（日英）:

- 実体と別名の 2 段構成と命名規則の説明は「エージェントの定義」だけに置いた。「agent の名簿の 2 段構成と移行」には、配布が始まった版、役割ごとの定義ファイル、実体の一覧、移行の手順だけを残し、ほかは参照にした。
- 「Antigravity（agy）provider」の設計書への参照を、配布される `templates/antigravity/README.md` への案内と、同じ README にある注意の説明に替えた。

`exec-operation-guide`（日英）:

- 統合の段だけを再開する扱いを、新しい節「統合段だけの再開」にまとめた。復帰の表、失敗対応の表、「register実行の再開」の表と段落は、コマンドと参照だけにした。
- worktree の統合の扱いの段落を、保持の説明、grade の指定の表、注意の箇条書きに分けた。
- reporter の入力などの段落を、入力、result の生成、blocked の条件、判定の正本に分けた。
- Job と event の保存の設計書への参照を、`job-definition-standard`・`command-reference-exec` への参照に替えるか、除いた。配布先で読めない PJR の番号 4 か所も除いた（1 か所は「旧配置」の説明に替えた）。

既存の章の見出しは変えていない。「統合段だけの再開」を足しただけなので、ほかの文書のリンクの直しは要らない。文書の分割もしていない。

### 5.2. 変更前との照らし合わせ

置き換える前と後の文を 1 か所ずつ比べた。手順・条件・コマンド・注意で、2 つのガイドから読めなくなったものは無い。まとめた文の移した先は次のとおり。

| 除いた文                                                                                                          | 今の場所                                      |
| ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------- |
| provider 名を前に付ける命名、`aliases` を省ける扱い、actor に実体名を残す扱い                                     | `exec-config-guide` の「エージェントの定義」  |
| `command_params.by_mode` での定義の選び方、`--model {model}` での渡し方                                           | `exec-config-guide` の「provider ごとの設定」 |
| 統合の再開の対象、項目の状態の遷移、`integrate` の記録、取り込み済みのプロダクトの扱い、`staged.patch` を戻す注意 | `exec-operation-guide` の「統合段だけの再開」 |

参照先を替えたため、次の 2 つは本文から直接は辿れなくなった。どちらも配布先では元から開けない。

- event の保存の規範の番号 `scp-STA-001`。規範の中身（既存の event を変えず、1 回の遷移を 1 ファイルの追加で残す）は本文に残っている。
- Antigravity の実機確認の詳しい手順。README にある、秘密情報のない環境で許可と拒否を確かめる注意は本文に書いた。

### 5.3. 検証

- `npx prettier --write`（変えた文書）: 整形済み。
- `npx specdojo index stale-translations --strict`（cli）: 467 件すべて新しく、古い翻訳は 0 件。
- lint と全件のテストは親の検証、`docs:build` は統合の後にオーケストレーターが確かめる。

### 5.4. CHANGELOG に書く事項

- 区分: 変更
- 文案: exec の設定と運用のガイドの、繰り返しの説明と詰まった段落を整理しました。統合の段だけを再開する扱いは「統合段だけの再開」にまとめ、配布していない設計書への参照は、配布している文書への参照と説明に替えました。動作は変わりません（PJR-A3VV）。

### 5.5. 判断が要るもの

なし。

### 5.6. 残課題

この項目の完了条件の外なので、直していない。

- `exec-operation-guide` の `run.register_execution` と `run.register_post_review` の参照先の章名が、`exec-config-guide` の実際の章（「register の実行場所」「統合後の review と自動 close」）と違う（採点の F002・F003）。
- 配布していない設計書への参照が、`orchestrator-operation-guide`・`job-definition-standard` と、今回案内した `templates/antigravity/README.md` にも残っている。
- 2 つのガイドの、完了条件に挙がっていない軽い指摘は残っている。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-ggn8-size-metric-required-chapters-from-rulebook]]
