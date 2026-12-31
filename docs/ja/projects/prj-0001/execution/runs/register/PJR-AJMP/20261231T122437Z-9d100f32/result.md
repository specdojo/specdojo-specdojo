---
specdojo:
  id: prj-0001:xer-pjr-ajmp-20261231t122437z-9d100f32
  type: exec-result
  task_id: PJR-AJMP
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-AJMP/20261231T122437Z-9d100f32/plan.md
  started_at: "2026-12-31T12:24:44.922Z"
  completed_at: "2026-12-31T12:50:35.544Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- Copilot を選ぶと、3 つの preset のどれでも、コンテナの作成時に Copilot CLI を入れ、サインインを volume に残す設定にした。既存の .devcontainer/ に無い provider を足したときは、変えていないことと反映の手順を示す。update の比較、テスト、日英のガイドとリファレンス、個票も更新した。足したテストは executor では流しておらず、親の検証で確かめる。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/environment-setup-guide.md`: 変更
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 変更
- `cli:docs/ja/specdojo/guides/environment-setup-guide.md`: 変更
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: 変更
- `cli:src/devcontainer/command.ts`: 変更
- `cli:src/devcontainer/scaffold.ts`: 変更
- `cli:src/init/init.ts`: 変更
- `cli:src/shared/messages/en.ts`: 変更
- `cli:src/shared/messages/ja.ts`: 変更
- `cli:src/shared/specdojo-config-commands.ts`: 変更
- `cli:src/update/generated-drift.ts`: 変更
- `cli:tests/src/devcontainer/scaffold.integration.test.ts`: 変更
- `cli:tests/src/devcontainer/scaffold.test.ts`: 変更
- `cli:tests/src/doctor/doctor.test.ts`: 変更
- `cli:tests/src/init/init-first-run.integration.test.ts`: 変更
- `cli:tests/src/update/generated-drift.test.ts`: 変更
- `cli:src/shared/container-providers.ts`: 追加

## 3. 申し送り

- 実際のコンテナの作成と、作り直した後にサインインが残ることは確かめていない。個票の「実際のコンテナで確かめる手順」に沿って人が確かめる。
- CHANGELOG.md は変えていない。0.23.4 の節に入れる移行の注意と不具合修正の文案を、個票の対応結果に書いた。保護された設定の変更は要らない。
- 導入は Dev Container の feature でなく npm の @github/copilot にした。doctor と公式の手順が示すパッケージと同じで、失敗してもコンテナの作成を止めずに済むため。
- 0.23.3 以前に minimal で Copilot を選んだ環境は、選んだ跡が無く update では見分けられない。ガイドの「provider を後から足す」の手順で作り直す。recommended と full は update が差分を出す。
- 既存の opencode の導入は、失敗すると post-create.sh を止める。copilot より先に選ぶと copilot の導入まで進まない。copilot を選んでいない生成物を変えない条件のため直していない。直すなら別の項目で扱う。
- 作業用の tmp/ajmp-edit.py は削除が許可されず、project の worktree に残っている。commit の対象外で、消してよい。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-AJMP` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                                | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ------------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-AJMP` | `cli`      | `hotfix/0.23.4`    | `feature/devcontainer-copilot-cli-missing` | merged    | not applicable | `68d1e44bb2a4f13be6aa60b9b729e9f335cf3e84` | 2026-12-31T12:51:06.728Z |
| `prj-0001:PJR-AJMP` | `vscode`   | `develop`          | `feature/devcontainer-copilot-cli-missing` | unchanged | not applicable | not applicable (no changes)                | 2026-12-31T12:51:06.728Z |

<!-- markdownlint-enable MD013 -->
