---
specdojo:
  id: prj-0001:xer-t-full-docs-wyd0-20270101t001019z-af2fca53
  type: exec-result
  task_id: T-FULL-DOCS-WYD0
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-FULL-DOCS-WYD0/20270101T001019Z-af2fca53/plan.md
  started_at: "2027-01-01T00:10:34.000Z"
  completed_at: "2027-01-01T00:23:35.340Z"
  agent: sonnet-executor
  execution: agent
  approach: draft
  targets:
    - cli:docs/ja/product/070-system-acceptance-criteria/sac-usability.md
---

# Edit Result

## 1. 実施内容

- システム受入条件（操作性）の下書き `sac-usability.md` を新規に作成した（`status: draft`）。受入条件は `SAC-USB-01`、`SAC-USB-02`、`SAC-USB-04`、`SAC-USB-05`、`SAC-USB-06` の 5 件で、番号は `nfr-usability` の要件の末尾番号にそろえた。
- 誤操作率 `nfr-usb-003` は上限が未決のため対象外とした。仮置きと未決の値は `_ASSUMPTION_` / `_UNDECIDED_` として残し、新しい閾値は足していない。受入試験は未実施。
- 親 runner の検査のうち適用されたもの（`lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`validate:schema`）はすべて passed。その他の検査は変更の種類により非適用。

## 2. 変更ファイル

- `cli:docs/ja/product/070-system-acceptance-criteria/sac-usability.md`: システム受入条件（操作性）を新規に下書きした。初参加者と引き継ぎ参加者が付き添いなしで作業を終えられること、失敗の表示から次の手を選べること、元に戻せない操作を気づかないまま実行しないことを、`nfr-usability` の基準で判定する 5 件の受入条件と未決事項を記述した。Prettier で整形した。

## 3. 申し送り

- 型の気づき: なし
- 実装の確認 (`SAC-USB-06` の未達の可能性、コードを読んだだけで実行は未確認): `cli:src/exec/run/register-worktree.ts` の再実行拒否の表示は `--force-restart` を名指しするが、失うものは worktree の場所を示すだけで一覧にしない。`cli:src/exec/worktree-ops-lifecycle.ts` の `exec worktree remove` の停止表示のうち、未 commit の変更と未統合ブランチの 2 つは `--force` を名指ししない。`QE` が実際の表示を確かめ、未達なら `issue` を起票する。
- 実装の確認 (`SAC-USB-05` の未達の可能性): `uis-open-document-by-id` の「ファイルなし」は、拡張が独自の表示を持たず VS Code の失敗表示に任せているため、次の操作が示されない可能性がある。`QE`・`UX` が確かめる。
- `config scaffold --force`・`schedule build --force`・`catalog scaffold --force` などが、commit していない手直しを上書きする操作として `nfr-usb-006` の破壊的操作に当たるかを `QE` が確かめる。`nfr-usability` が挙げる今ある操作は 2 つだけである。
- 根拠側の記述が古い: `nfr-usability` は `sac-usability` と `clis-index` を未作成とし、`nfr-index` は `nfr-usability` を未作成としている。各文書の担当タスクで直す。
- 未決事項: `nfr-usb-001`・`002` の仮の基準の承認 (`PO`)、端末や Git が未経験の利用者への基準の要否 (`PO`・`BA`)、`SC-03` の作業時間の上限 (`PO`・`PM`)、誤操作率の上限と、本書の合格を初期公開の GO 条件にするか (`PO`)。
- `cbt-contracts` に `nfr-usb-001`〜`nfr-usb-006` の行がない。`QE` が足す。

## 4. 進め方と型の適用

参照した型は `sac-rulebook`、`sac-recipe`、`sac-sample`、`sac-template`。根拠は `nfr-usability`、成功基準と受入条件の `SC-03` と `AC-04`、隣接する `sac-operations`、CLI と VS Code の仕様、`cli` の実装である。外部調査はしていないため、出典を付ける提案値はない。受入条件の番号は `nfr-usability` の要件の末尾番号にそろえ、上限が未決の誤操作率は受入条件を置かなかった。判定記録を登録簿の項目に残す扱いは `cbt-policy` の当面の扱いに合わせ、本書の合格を初期公開の GO 条件に加えない扱いは `sac-operations` に合わせた。未決事項は、仮の基準の承認、端末や Git が未経験の利用者への基準の要否、作業時間の上限、誤操作率の上限、初期公開の GO 条件にするかの扱いであり、担当は申し送りに示す。
