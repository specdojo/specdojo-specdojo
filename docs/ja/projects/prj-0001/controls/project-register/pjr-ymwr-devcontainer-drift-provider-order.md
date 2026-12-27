---
specdojo:
  id: prj-0001:pjr-ymwr-devcontainer-drift-provider-order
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
  registered_at: "2026-12-27T15:26:18Z"
  due_on: null
  completed_at: "2026-12-27T19:00:41Z"
  conclusion: Dev Container の差分の比較が、選んだ provider の順を復元してから比べるようにした
  derived_from:
    - PJR-HRN6
  commit_type: fix
  commit_scope: update
---

# PJR-YMWR provider を選ぶ順によって、Dev Container に誤った差分の注意が出るのを直す

## 1. 概要

codex,claude のように既定と違う順で選ぶと、導入の直後から差分の注意が出る。どの順でも出ないようにする。0.23.0 で直す。

## 2. 入力

- PJR-HRN6 の確かめ（2026-12-28、`hotfix/0.22.1` の `09edd0e4`）で見つけた。`init --yes --provider codex,claude --devcontainer` の直後に、`update --files-only` が `.devcontainer/devcontainer.json`・`post-create.sh`・`prepare-agent-dirs.sh` を「更新あり」と示す。`claude,codex` の順では出ない
- 差分は並びの違いだけと見込む。案内のとおり更新しても拡張や mount は失われない（中身の比較は未確認）
- PJR-HRN6 の完了条件が「copilot を選ばないときの判定を変えない」だったため、そこでは直していない

## 3. 完了条件

- `claude`・`codex`・`opencode`・`antigravity`・`copilot` を、どの順で選んで導入しても、直後に差分の注意が出ない。
- 並びを復元して比べるか、書き出す並びを決まった順にそろえるかを選び、理由を対応結果に書く。すでに導入した利用者に新しい差分の注意を出さない。
- 順を変えた組み合わせをテストで確かめてある。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                         |
| --- | -------------------------------------- | ---- | ---- | -------------------------------------------- |
| 1   | 並びの扱いを決めて直す                 | DEV  | done | 選んだ順を復元して比べる                     |
| 2   | 順を変えた組み合わせをテストで確かめる | DEV  | done | テストを追加した。実行の結果は親の検証による |

## 5. 対応結果

原因は、差分の比較が provider を `claude`・`codex`・`opencode`・`antigravity` の固定の順で描き直していたこと。scaffold は選んだ順に mount・導入の手順・拡張を足すため、違う順で選ぶと並びが食い違っていた。

並びを復元して比べる方法を選んだ。書き出す並びを決まった順にそろえると、選んだ順のまま導入済みのリポジトリで差分の注意が残るためである。

- `cli:src/update/generated-drift.ts`: provider の順を `devcontainer.json` の mount の並びから復元する。copilot を選んだときだけの扱いだったものを、すべての組み合わせに広げた。
- 同じファイルで、前の版の固定の順の描画とも比べる。前の版の案内で一部のファイルだけを更新した写しと、「残す」と記録した写しに、新しい注意を出さないためである。
- `cli:tests/src/update/generated-drift.test.ts`: 5 つの provider の単独と、2 つを選ぶすべての順、3 つ以上の代表の順、`minimal` と `full`、導入済みの写しの場合を足した。

残る点:

- テストと lint は executor では流していない。3 つ以上を選ぶ順は代表だけをテストしている。
- `init` と `update --files-only` を続けて流す確かめはしていない。テストは比較の関数を対象にした。

### 5.1. CHANGELOG に書く事項

- 区分: Fixed
- 文案: `init --devcontainer` で provider を `codex,claude` のような順で選ぶと、導入の直後から `.devcontainer/` のファイルに差分の注意が出る不具合を直しました。どの順で選んでも出なくなります。

## 6. 関連ドキュメント

- [[prj-0001:pjr-hrn6-devcontainer-drift-copilot-provider|PJR-HRN6 init で copilot を選ぶと devcontainer.json に誤った差分の注意が出て、更新すると Copilot の拡張が外れる]]
