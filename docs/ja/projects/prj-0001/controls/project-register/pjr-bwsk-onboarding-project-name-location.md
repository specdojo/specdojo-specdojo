---
specdojo:
  id: prj-0001:pjr-bwsk-onboarding-project-name-location
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-27T14:02:30Z"
  completed_at: "2026-12-28T03:03:45Z"
  conclusion: project の名前の保存先の案内を、クイックスタートと skill の両方で直した。0.22.1 で公開した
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

`config init --name` の値は、人の名簿（設定の `members_path` のファイル）の `title` に `<name> メンバー名簿`（英語は `<name> Human Member Roster`）の形で入り、設定には入らない（`cli:src/init/init.ts`、`cli:src/init/messages/`）。

- `cli:docs/ja/specdojo/guides/quick-start-guide.md` と英語版の同じ誤り（対話例と、名前の変え方の説明）を直した。
- README（`cli`・`vscode`）・ほかのガイド・リファレンスは、`name`・「名前」などの語で検索し、同じ誤りは見つからなかった。
- 再発防止の案: 案内に保存先を書くときは、生成する実装で確かめる。
- 再開の指示（2026-12-27）により、今回の範囲はクイックスタートの日英の直しと skill の差分案の記載までとする。skill の反映は indie の承認後にオーケストレーターが行い、最初の完了条件はそのときに確かめる。

### 5.1. 未反映の skill の差分案

skill の正本 `cli:.agents/skills/specdojo-onboarding/SKILL.md` は保護された設定のため未反映。写しの `cli:templates/agent-skills/` も直していない。差分を indie に見せて承認を得た後、正本の「段階 0: project を作る」の手順 1 を次のように置き換え、`cli` で `npm run orchestrator:sync` を流して写しを作り直す。

```diff
- 名前は `.specdojo/specdojo.config.json` の `name` で変えられること。
+ 名前は人の名簿（設定の `members_path` のファイル）の `title` に入り、そこを書き換えて変えられること。
```

### 5.2. CHANGELOG に書く事項

- 区分: 修正
- 文案: `specdojo-onboarding` の skill とクイックスタートが、project の名前を設定の `name` で変えられると案内していたのを直しました。名前は人の名簿の `title` に入ります。skill を取り込むには `npx specdojo update --files-only` で差分を確かめてください（PJR-BWSK）。

skill の差分案を反映しない場合は、文案から skill と `update` の記述を外す。

- skill の直しは、indie の承認を得て 0.22.1 に入れ、公開した（2026-12-28）。最初の完了条件は、公開した版の正本と写しで確かめた。

## 6. 関連ドキュメント

- [[specdojo:quick-start-guide]]
