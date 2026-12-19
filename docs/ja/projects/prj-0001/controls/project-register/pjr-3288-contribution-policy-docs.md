---
specdojo:
  id: prj-0001:pjr-3288-contribution-policy-docs
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: easy
  owner: DEV
  registered_at: "2026-12-18T23:19:01Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-19T01:03:22Z"
  conclusion: cli の README（日英）・CONTRIBUTING・PR テンプレートに、Issue だけを受け Pull Request は今は受けない方針と理由を書いた。
  derived_from:
    - PJR-CTQ6
---

# PJR-3288 README・CONTRIBUTING・PR テンプレートに、issue だけを受ける方針を書く

## 1. 概要

PJR-CTQ6 の決定を、cli の README（日英）・CONTRIBUTING・PR テンプレートに反映する。

## 2. 入力

- 版の計画（indie、2026-12-19）: 0.19.0 に含め、実行まで行う。

## 3. 完了条件

- PJR-CTQ6 の決定に従い、cli の `README.md` と `README.ja.md` の「Issue と Pull Request を歓迎します」を、「Issue を歓迎します。Pull Request は今は受け付けていません。変更の提案は Issue でお願いします」の趣旨に直し、理由を一言添える（配るものが agent への指示であるため）。日英で同じ内容にする。
- `CONTRIBUTING.md` の冒頭に、貢献の方針の章を足す（issue で受けるもの、issue の書き方、PR を受けない理由、セキュリティの報告は非公開で）。今の開発環境の説明の章は残し、章番号をそろえる。
- `.github/PULL_REQUEST_TEMPLATE.md` の先頭に、外からの PR は受け付けていないことと issue への案内を書く。管理者のリリースの PR（`tools/release/publish.mjs` が `--body` で作るもの）の流れを変えない。今の確認の欄は残す。
- `docs/` の samples の中の PR の記述は、架空のプロジェクトの例なので変えない。specdojo-vscode には同じ文が無いことを確かめ、対応結果に書く。
- `npm run -s lint:md` を通す。`CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。保護された設定は変えない。

## 4. 作業内容

| No  | 作業                                                                            | 担当 | 状態 | メモ                                                                               |
| --- | ------------------------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------- |
| 1   | `cli:README.md`・`cli:README.ja.md` のライセンスとフィードバック欄を更新する    | DEV  | done | Issue 歓迎・PR 非受付・理由（agent への指示）を日英同内容で反映                    |
| 2   | `cli:CONTRIBUTING.md` の冒頭に貢献の方針の章を追加し、既存章の番号をそろえる    | DEV  | done | 1 章「貢献の方針」を追加し、開発環境の概要を 2 章、既存 1〜6 章を 3〜8 章へ更新    |
| 3   | `cli:.github/PULL_REQUEST_TEMPLATE.md` の先頭に PR 非受付と Issue 案内を追記    | DEV  | done | 既存の確認欄は維持、`tools/release/publish.mjs` の `--body` 経路への影響なしを確認 |
| 4   | `docs/` の samples 非変更と `specdojo-vscode` に同じ文が無いことを確認する      | DEV  | done | `vscode:README.md` 等を確認し該当文が無いことを記録                                |
| 5   | Prettier 整形と `cli` の `npm run -s lint:md`、および `catalog validate` を実行 | DEV  | done | すべて通過、`CHANGELOG.md` と保護された設定は未変更                                |

## 5. 対応結果

[[prj-0001:pjr-ctq6-contribution-policy-issues-only|PJR-CTQ6]] の決定を `cli` の公開文書に反映した。`CHANGELOG.md` と保護された設定は変更していない。

### 実施内容

- `cli:README.md`・`cli:README.ja.md`
  - 「ライセンスとフィードバック / License and feedback」の「Issue と Pull Request を歓迎します」を、Issue を歓迎し Pull Request は今は受け付けていない旨、理由（SpecDojo が配るものは agent への指示であり外部からの変更を確かめる負担が大きいため）、変更の提案は Issue でお願いする旨、および `CONTRIBUTING.md` への案内へ日英同内容で更新した。
- `cli:CONTRIBUTING.md`
  - 冒頭に「1. 貢献の方針」（1.1 Issue で受けるもの、1.2 Issue の書き方、1.3 Pull Request を受け付けていない理由、1.4 セキュリティの報告は `SECURITY.md` に従い非公開で）を追加した。
  - 既存の開発環境の説明（冒頭段落を「2. 開発環境の概要」として整理し、従来の 1〜6 章を 3〜8 章へ繰り下げ）を残し、章番号をそろえた。
- `cli:.github/PULL_REQUEST_TEMPLATE.md`
  - 先頭に、外部からの Pull Request は受け付けていないことと Issue・`CONTRIBUTING.md` への案内（日英）を追加した。既存の「1. Summary」「2. Checks」「3. Notes for reviewers」の欄はそのまま残した。
  - `cli:tools/release/publish.mjs` は `gh pr create --body-file` で本文を渡すため、管理者のリリース PR の流れが変わらないことを確認した。
- 範囲外・他リポジトリの確認
  - `docs/` の samples 内の PR 記述は変更していない。
  - `specdojo-vscode` を確認したところ、`README.md` に「Issue と Pull Request を歓迎します」に相当する文は無く、`README.ja.md`・`CONTRIBUTING.md` は未配置であった（`SECURITY.md` の非公開報告の注意書きのみ）。

### CHANGELOG に書く事項

- `README.md`・`README.ja.md`・`CONTRIBUTING.md`・`.github/PULL_REQUEST_TEMPLATE.md` に、外部からの貢献は Issue のみを受け付け、Pull Request は現時点では受け付けていない方針とその理由を明記しました。

## 6. 関連ドキュメント

- [[prj-0001:pjr-ctq6-contribution-policy-issues-only|PJR-CTQ6 外からの貢献は issue だけを受け、Pull Request は今は受けない]]
