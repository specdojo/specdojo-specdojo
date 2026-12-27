---
specdojo:
  id: prj-0001:pjr-3d06-agent-guidance-path-quoting
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-27T18:03:54Z"
  due_on: null
  completed_at: "2026-12-27T18:55:04Z"
  conclusion: agent への案内の git の例も npm の例と同じ形で引用し、環境変数の使い所を分けた。持ち主を取れない環境では root 向けの直し方を出さない
  derived_from:
    - PJR-MAJ5
  commit_type: fix
  commit_scope: exec
---

# PJR-3D06 agent への案内のパスの引用と、環境ごとの文をそろえる

## 1. 概要

git の例が空白を含むパスを引用せず、環境変数の扱いも食い違う。Windows では root 向けの直し方が出うる。

## 2. 入力

- 由来: 0.22.1 の監査（PJR-MAJ5、2026-12-28）の指摘 4・5・9
- 根拠の場所と再現の手順は、PJR-MAJ5 の対応結果にある
- 入れる版: 0.23.0

## 3. 完了条件

- 案内の `npx specdojo git -- -C <path>` の例も、空白や `\` を含むパスを npm の例と同じ形で引用する。テストで確かめてある。
- 案内が、環境変数 `SPECDOJO_REPO_<NAME>` の使い所（検証の報告の照合など）と、コマンドには実際のパスを書くことを、食い違わない文で分けている。
- 置き場に書けないときの文が、持ち主の uid を取れない環境（Windows）では、root の説明と `sudo chown` を出さない。テストで確かめてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                  |
| --- | -------------------------------------- | ---- | ---- | --------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | 指摘 4・5・9 の原因をコードで確かめた。Windows の実機では試していない |
| 2   | 直してテストを足す                     | DEV  | done | 変えた範囲のテスト 3 ファイル（91 件）と型検査が成功                  |
| 3   | 対応結果にまとめる                     | DEV  | done | -                                                                     |

## 5. 対応結果

- パスの引用（指摘 4）: `cli:src/exec/task-repos.ts` の案内で、`npx specdojo git -- -C <path>` の例を npm の例と同じ引用にした。空白を含むパスと `\` を含むパスで、2 つの例が同じ引用になることをテストで確かめた。
- 環境変数の使い分け（指摘 5）: 同じ案内から「環境変数でも編集できる」という文を外した。流すコマンドには実際のパスを書くこと、環境変数は文の中でリポジトリを示す名前（plan に載るパスと、`--prefix` を使わない検証の報告）であることを、1 つの段落で分けた。
- 持ち主の uid を取れない環境（指摘 9）: `cli:src/shared/worktree-base-access.ts` は、uid を取れないとき、書けない場所と、アクセス権を確かめる案内だけを出す。置き場の親に書けない場合も `sudo mkdir` と `sudo chown` を出さない。`exec run` の停止の文と `doctor` の両方に効く。日本語と英語の文でテストした。uid を取れる環境の文とコマンドは変えていない。
- 残ること: Windows の実機での表示は確かめていない（テストは uid の無い状態を模したもの）。CLI コマンドリファレンス（導入と設定）の `worktree base` の行は「直すコマンドを示す」のままで、Windows ではコマンドでなく文の案内になる。Windows で書き込み不可と判定されることはほぼ無いため、直していない。

### 5.1. CHANGELOG に書く事項

- 区分: 修正
  - 文案: 複数のリポジトリを扱うタスクで agent に渡す案内を直しました。`npx specdojo git -- -C <path>` の例も、空白や `\` を含むパスを引用符で囲みます。流すコマンドには実際のパスを書き、環境変数 `SPECDOJO_REPO_<NAME>` は検証の報告などでリポジトリを示すために使うことを、分けて伝えます（PJR-3D06）。
  - 文案: worktree の置き場に書き込めないとき、Windows では、root の説明と `sudo chown` の代わりに、アクセス権を確かめる案内を出すようにしました（PJR-3D06）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-maj5-v0221-audit-fable|0.22.1 の監査（PJR-MAJ5）]]
- [[specdojo:exec-config-guide|exec 設定ガイド]]
- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]
