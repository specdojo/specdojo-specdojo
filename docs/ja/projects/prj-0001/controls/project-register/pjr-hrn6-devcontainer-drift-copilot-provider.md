---
specdojo:
  id: prj-0001:pjr-hrn6-devcontainer-drift-copilot-provider
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-27T14:02:16Z"
  completed_at: "2026-12-27T15:25:58Z"
  conclusion: copilot を選んだ Dev Container に誤った差分が出ず、更新しても Copilot の拡張が残るようにした
  commit_type: fix
  commit_scope: update
---

# PJR-HRN6 init で copilot を選ぶと devcontainer.json に誤った差分の注意が出て、更新すると Copilot の拡張が外れる

## 1. 課題内容

init --devcontainer で copilot を選ぶと、導入の直後から distributed-files の注意が出る。brief と doctor が勧めるコマンドで更新すると、利用者が選んだ Copilot の拡張が確認なしで外れる

## 2. 入力

- 由来: prj-0002:PJR-TNN6 の Windows（WSL・Dev Container）での導入の確かめで見つけた（2026-12-27、specdojo 0.22.0）。利用者（indie）が起票を承認した
- 再現（手元でも確認）: 空のリポジトリで対話の npx specdojo init --devcontainer を流し、provider に claude と copilot を選んで commit する。project が無くても、続けて npx specdojo orchestrator brief を流すと注意が出る
- 差分は .devcontainer/devcontainer.json の VS Code の拡張 github.copilot と github.copilot-chat の 2 行だけ。新しい版の側で消える
- 原因の見込み: cli の src/update/generated-drift.ts の inferDevcontainerOptions が、使っている provider を mount から推定する。copilot は専用の mount が無く推定に入らないため、拡張の無い形で描画して比べる
- 影響の大きさ: brief の next が npx specdojo update --files-only --apply-unmodified を勧め、これは確認なしで拡張を外す
- 仕分け（2026-12-27、specdojo-orchestrator）: 優先度の案は high（今は high）。理由: 0.22.1 に入れる。案内に従うと拡張が外れるため、先に直す

## 3. 影響範囲

| 観点         | 影響                                                   |
| ------------ | ------------------------------------------------------ |
| スコープ     | Dev Container を作り、provider に copilot を選んだ導入 |
| スケジュール | 期限なし                                               |
| コスト       | 注意に従うと拡張が外れ、手で戻すことになる             |
| 品質         | 誤った注意が消えず、本当の差分の注意が埋もれる         |
| 関係者       | copilot を選んだ利用者                                 |

## 4. 対応方針

| 項目     | 内容                                                                   |
| -------- | ---------------------------------------------------------------------- |
| 原因     | 差分の比較で、copilot を使っていることを見分けられない（見込み）       |
| 対応策   | copilot を選んだ設定を正しく推定して比べる。見分け方は executor が選ぶ |
| 依存事項 | なし                                                                   |
| 完了条件 | 下の一覧のとおり                                                       |

- `init --devcontainer` で copilot を含む provider を選んだ直後に、`orchestrator brief`・`doctor`・`update --files-only` に `.devcontainer/devcontainer.json` の差分の注意が出ない。
- copilot だけを選んだとき、ほかの provider と一緒に選んだとき、選ばないときのそれぞれを、テストで確かめる。
- copilot を選んでいないリポジトリで、差分の判定が今までと変わらない。
- 選べる provider のすべてについて、同じ見落としが無いかを確かめ、結果を対応結果に書く。
- 全件のテストと lint は親の検証で確かめる。
- `CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。

## 5. 対応結果

原因は見込みのとおりで、`inferDevcontainerOptions` が provider を mount だけから推定し、mount の無い copilot を落としていた。

- `cli:src/update/generated-drift.ts`: `github.copilot` と `github.copilot-chat` の両方があれば copilot とみなし、拡張と mount の並びから選んだ順を復元して描画する。片方だけを手で足した写しの判定は変えない。
- `cli:src/devcontainer/scaffold.ts`: copilot を既知の provider に加えた。以前は `init` と scaffold で「未知の provider」の注意が出ていた。
- `cli:tests/src/update/generated-drift.test.ts`: copilot だけ・併用・非選択の各場合のテストを足した。テストと lint は親の検証で確かめる（executor では成功を確認していない）。
- `brief`・`doctor`・`update --files-only` は同じ比較を使う前提で、テストは比較の関数を対象にした。コマンドごとの実行は確かめていない。

選べる provider の確認結果（コードの確認による）:

| provider      | 見分け方 | 見落とし     |
| ------------- | -------- | ------------ |
| `claude`      | mount    | なし         |
| `codex`       | mount    | なし         |
| `opencode`    | mount    | なし         |
| `antigravity` | mount    | なし         |
| `copilot`     | 拡張     | 今回直した分 |

残る点:

- copilot を含まない構成で、`codex,claude` のように `claude`・`codex`・`opencode`・`antigravity` の順と違う順で選ぶと、並びの違いが差分になる見込み（未確認）。非選択の判定を変えない完了条件のため、直していない。
- copilot を選んだ構成で `devcontainer.json` を「残す」と記録していた場合は、描画が変わるため 1 回だけ見直しの注意が出る。

### 5.1. CHANGELOG に書く事項

- 区分: Fixed
- 文案: `init --devcontainer` で copilot を選ぶと、導入の直後から `.devcontainer/devcontainer.json` の差分の注意が出て、案内のとおり更新すると Copilot の拡張が外れる不具合を直しました。copilot を選んだときに出ていた「未知の provider」の注意も出なくなります。

## 6. 関連ドキュメント

- なし
