---
specdojo:
  id: prj-0001:pjr-0pn1-security-acceptance-and-guides
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-29T00:08:40Z"
  due_on: "2027-01-12"
  completed_at: "2026-12-29T09:20:38Z"
  conclusion: 要件 18 件に対応する受入条件を書き、設定ガイドを受け持ちと環境の選択に絞り、SECURITY.md と CONTRIBUTING.md に報告の範囲と対応の基準を書いた。
  derived_from:
    - PJR-K34B
  depends_on:
    - PJR-7QG0
---

# PJR-0PN1 セキュリティの受入条件を書き、ガイドと SECURITY.md・CONTRIBUTING.md を受け持ちの決定に合わせる

## 1. 概要

受入条件を定め、ガイドを利用者の設定の仕方に絞り、報告の対象と判断の基準を公開の文書に書く

## 2. 入力

- ガイドの差分の案 1〜4 は PJR-C1BV の対応結果
- 配布の Dev Container はリポジトリの親フォルダを丸ごと見せる。codex を含めると seccomp の制限が外れる。agy の sandbox はコンテナの中で外れることがある。用意する環境の説明に、この 3 点を入れる

## 3. 完了条件

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-security-safety.md` に受入条件があり、要件 ID と対応する
- `cli:docs/ja/specdojo/guides/exec-config-guide.md` に受け持ちの範囲と、利用者が用意する環境（使い方の場面ごと）があり、仕組みの詳細は設計への参照になっている。英語版と翻訳元のハッシュも合う
- `cli:SECURITY.md` に報告の対象と対象外、`cli:CONTRIBUTING.md` に新しい抜け道への対応の基準がある
- 検査は親の検証で確かめる

## 4. 作業内容

| No  | 作業                     | 担当 | 状態 | メモ                                                                                                     |
| --- | ------------------------ | ---- | ---- | -------------------------------------------------------------------------------------------------------- |
| 1   | 受入条件を書く           | ARC  | done | `SAC-SEC-01`〜`SAC-SEC-18` を要件と 1 対 1 に対応させ、前提・操作・期待結果・判定方法を記載した          |
| 2   | ガイドと公開の文書を直す | ARC  | done | 日英ガイドを設定と環境の選択に絞り、仕組みの詳細を設計へ移した。公開文書に報告の範囲と対応基準を記載した |

## 5. 対応結果

### 5.1. 実施内容

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-security-safety.md` を作成した。要件 `nfr-sec-001`〜`nfr-sec-018` に対応する 18 件の条件と、共通の観測先・違反件数の数え方・未確認と例外の扱いを定めた。合否の実績は記載していない。
- `cli:docs/ja/specdojo/guides/exec-config-guide.md` と英語版に、受け持ちの分担と利用場面ごとの実行環境を記載した。配布の Dev Container の親フォルダ全体のマウント、codex 利用時の seccomp 制限解除、agy の sandbox fallback と停止設定も明記した。英語版の `translated_from.source_hash` を整形後の日本語版に合わせた。
- ガイドの commit 範囲・保護対象・生成物の例外・Git 比較・停止の記録・起動値の検証の詳細を、`cli:docs/ja/product/040-system-design/sysd-execution-security.md` へ移した。保護対象は理由ごとの 4 組に整理し、既存の条件と対象外を保持した。同じ権限での比較の回り込みは既知の限界とし、個別の例を追加し続けないことを記載した。
- 移動に伴い、`cli` の `nfr-security-safety.md`・`sf-execution-guard.md`・`sysd-cross-cutting-policy.md` の参照先を更新した。要件と設計から新しい受入条件へ辿れるようにした。
- `cli:SECURITY.md` に A〜D の報告対象と実行環境の受け持ちである対象外を、`cli:CONTRIBUTING.md` に「直す・文書に書く・何もしない」の判断順序、実装を見直す基準、パッチとマイナーの使い分けを記載した。

### 5.2. 検証と申し送り

完了条件は個票に従い、仮説は置いていない。executor は変更した 10 ファイルを Prettier で整形し、カタログの検査は成功した（未作成の文書についての警告は残る）。変更した CLI 文書 9 ファイルの active-content 検査は警告 0 件だった。18 件の条件と要件の対応、日英の環境の設定と翻訳元ハッシュ、詳細の移動、表内リンクのエスケープも照合した。lint・テストなど指定された検査は親 runner が行う。result と登録簿の状態は executor では更新しない。

受入条件の作成は受入試験の合格を意味しない。`SAC-SEC-04` に対応する既知の例外 `nfr-sec-ex-001` は未解消で、機械の検査だけでは合格にしない。期限・承認・代替統制は要件の例外運用に従う。`nfr-sec-ex-002` は解消済みで適用しない。新たな未決事項と保護設定の変更提案はない。

### 5.3. CHANGELOG に書く事項

- 区分: Changed
- 文案: 実行の守りの受入条件を要件に対応させ、設定ガイドを受け持ちと環境の選択に整理した。Dev Container の公開範囲と sandbox の制約、脆弱性の報告対象、新しい抜け道への対応基準を明記した。

## 6. 関連ドキュメント

- [[sac-security-safety|機密性・安全性の受入条件]]: 作成した成果物
- [[nfr-security-safety|機密性・安全性要件]]: 18 件の要件と例外の正本
- [[sf-execution-guard|実行の守りの仕様]]: 適用経路・停止・記録の範囲
- [[sysd-execution-security|実行の守りの設計]]: ガイドから詳細を移した先
- [[sysd-cross-cutting-policy|システム設計横断ルール]]: 比較の細目の参照を更新
- [[specdojo:exec-config-guide|exec設定ガイド]]: 日英の更新対象
- [[prj-0001:pjr-k34b-agent-guard-responsibility-and-criteria|PJR-K34B]]: 受け持ちと対応基準の決定
- [[prj-0001:pjr-c1bv-agent-trust-boundary|PJR-C1BV]]: ガイドの差分の案 1〜4
