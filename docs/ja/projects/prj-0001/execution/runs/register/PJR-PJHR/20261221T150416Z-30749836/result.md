---
specdojo:
  id: prj-0001:xer-pjr-pjhr-20261221t150416z-30749836
  type: exec-result
  task_id: PJR-PJHR
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-PJHR/20261221T150416Z-30749836/plan.md
  started_at: "2026-12-21T15:04:57.402Z"
  completed_at: "2026-12-21T15:43:57.709Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- cpd・cxd・tsd 8 件・opr の 11 文書を採点の指摘と実物に照らして直し、個票 PJR-PJHR の作業内容・対応結果・関連ドキュメントを更新した。major 以上の指摘の処置と直さない理由は個票に ID ごとに記録した。文字数は合計 139,505 から 141,186 へ約 1.2% 増え、増やさない目安は満たしていない。status・ID・見出しの構成・型・src は変えていない。再採点は executor では実行できず、個票の作業 4 を open で残した。

## 2. 変更ファイル

- `cli:docs/ja/product/030-architecture/010-c4/cpd-specdojo-cli.md`: 変更
- `cli:docs/ja/product/030-architecture/010-c4/cxd-specdojo.md`: 変更
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-docs-site-hosting.md`: 変更
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-home-mac-dev-server-usage.md`: 変更
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-home-mac-dev-server.md`: 変更
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-index.md`: 変更
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-ollama-opencode.md`: 変更
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-ollama.md`: 変更
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-omlx-opencode.md`: 変更
- `cli:docs/ja/product/030-architecture/020-infrastructure/tsd-omlx.md`: 変更
- `cli:docs/ja/product/090-operations/opr-agent-cli-update.md`: 変更

## 3. 申し送り

- 直した 11 文書の再採点（grade）が残っている。executor では実行できないため、統合の後に行う。
- ifx-cmd-git-cli と ifx-cmd-github-cli は SpecDojo が push・fetch を呼ばないとするが、cli:src/register/branch-push.ts・cli:src/routine/sync.ts・cli:src/git/guarded-push.ts は呼ぶ。範囲の外のため直していない。連携仕様の更新が要る。
- cnd-specdojo と ifd-specdojo は作成済みの ifx-cmd-git-cli を未作成としている。ifd-specdojo と opr-docs-site-publishing には projects.specdojo.org の公開前の記述が残る。いずれも範囲の外。
- sysd-opencode-agent-settings のモデルの表に Gemma 4 26B と oMLX のモデルが無い。カタログの opr-agent-cli-update の概要に Antigravity CLI が無い。いずれも範囲の外。
- gemma4:26b-mlx-work-128k は opencode.json と agent-members.yaml にあるが、作り方の値が見つからず tsd-ollama に書いていない。
- 人の判断が要るもの: ローカル LLM と自宅サーバの版・ライセンスの方針、oMLX の採否の閾値、agent CLI 更新の承認者・連絡先・障害の優先度、公開サイトの verified domain の確かめ・Action の版の固定・検証環境の要否。
- Mac での LaunchAgent の plist と tmux helper、agent CLI の更新コマンド、dig・curl・gh での公開サイトの確かめは実行していない。
- 使い捨ての tmp/f.mjs と tmp/pjhr-helper.py は rm に承認が要り削除できなかった。tmp/ は git の管理外。
- 適用外の検証: `npm run validate:history-links`（project の package.json にこの script が無い。cli 側で流すと対象の履歴ファイルが無いという警告だけが出る。）

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-PJHR` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch                                  | exec branch              | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------------------------------- | ------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-PJHR` | `cli`      | `feature/prj-0001/fix-needs-work-architecture-docs` | `exec/prj-0001-PJR-PJHR` | merged    | not applicable | `8e31261b02d40871e053a91ebafc5887c01c2df0` | 2026-12-21T15:44:53.841Z |
| `prj-0001:PJR-PJHR` | `vscode`   | `develop`                                           | `exec/prj-0001-PJR-PJHR` | unchanged | not applicable | not applicable (no changes)                | 2026-12-21T15:44:53.841Z |

<!-- markdownlint-enable MD013 -->
