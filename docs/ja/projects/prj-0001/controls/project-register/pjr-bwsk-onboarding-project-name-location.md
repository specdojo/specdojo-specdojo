---
specdojo:
  id: prj-0001:pjr-bwsk-onboarding-project-name-location
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-27T14:02:30Z"
  block_reason: "executor reported incomplete: `config init --name` の値は、設定ではなく人の名簿（`members_path`）の `title` に入ることを `cli:src/init/init.ts` で確認した。`cli` のクイックスタート（日英）の同じ誤りを直し、個票の対応結果に skill の差分案と CHANGELOG の文案を書いた。配布する s…"
  commit_type: fix
  commit_scope: skill
---

# PJR-BWSK 導入の案内が、project の名前を設定の name で変えられると誤って伝える

## 1. 課題内容

specdojo-onboarding の skill は、名前を .specdojo/specdojo.config.json の name で変えられると案内するが、config init は name を書かず、設定の schema にも project の name が無い

## 2. 入力

- 由来: prj-0002:PJR-TNN6 の導入の確かめで見つけた（2026-12-27、specdojo 0.22.0）。利用者（indie）が起票を承認した。オーケストレーターが案内の後に自分で誤りに気づき、訂正していた
- 確かめたこと: config init --name で渡した名前は、設定には入らず、pm-members.yaml の title に入る。specdojo-config.schema.yaml の Project に name は無く、schema は決めていないキーを許さない
- PJR-13WN（段階 0 の返しの言い方）で入った文と見ている。英語で導入しても、同じ日本語の本文の skill が置かれる
- 仕分け（2026-12-27、specdojo-orchestrator）: 優先度の案は low（今は low）。理由: 0.22.1 に入れる。skill の変更なので、反映の前に差分を indie に見せる

## 3. 影響範囲

| 観点         | 影響                                             |
| ------------ | ------------------------------------------------ |
| スコープ     | 配布する skill `specdojo-onboarding`             |
| スケジュール | 期限なし                                         |
| コスト       | 案内に従って `name` を足すと、設定の検査に反する |
| 品質         | 最初の会話で誤った説明をする                     |
| 関係者       | 新しく導入する利用者                             |

## 4. 対応方針

| 項目     | 内容                                                                         |
| -------- | ---------------------------------------------------------------------------- |
| 原因     | 名前の保存先を確かめずに案内を書いた                                         |
| 対応策   | 名前が実際に入る場所と変え方に、案内を直す。設定に `name` を足す案は採らない |
| 依存事項 | skill は保護された場所にあるため、反映の承認が要る                           |
| 完了条件 | 下の一覧のとおり                                                             |

- 配布する `specdojo-onboarding` の案内が、`config init --name` の値が実際に入る場所と一致する。
- 同じ誤りが、README・ガイド・リファレンスに無いことを確かめ、あれば直す。
- 全件のテストと lint は親の検証で確かめる。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
