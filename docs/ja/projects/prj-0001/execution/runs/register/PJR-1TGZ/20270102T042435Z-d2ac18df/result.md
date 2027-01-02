---
specdojo:
  id: prj-0001:xer-pjr-1tgz-20270102t042435z-d2ac18df
  type: exec-result
  task_id: PJR-1TGZ
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-1TGZ/20270102T042435Z-d2ac18df/plan.md
  started_at: "2027-01-02T04:26:17.882Z"
  completed_at: "2027-01-02T04:37:54.755Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- nfr-integrity の nfr-int-005・007・008 と sac-integrity の SAC-INT-05・07・08 を、index broken-refs と exec records audit で判定する形に直した。見つけられない限界を要件に書き、解けた未決と未整備の記述を消した。opr-index の公開の事前確認に受入条件の判定を足し、個票を更新した。受入の判定は行っていない。

## 2. 変更ファイル

- `cli:docs/ja/product/060-non-functional-requirements/nfr-integrity.md`: 変更
- `cli:docs/ja/product/070-system-acceptance-criteria/sac-integrity.md`: 変更
- `cli:docs/ja/product/090-operations/opr-index.md`: 変更

## 3. 申し送り

- 保護された設定の変更の案: skill prj-0001-release（.agents/skills/prj-0001-release/SKILL.md）に受入条件を判定する段がない。手順 7 の後に「sac-security-safety と sac-integrity を判定する。完全性では `index broken-refs --project prj-0001` と `exec records audit --project prj-0001 --base &lt;前回の判定に使った commit&gt;` を流し、合否と、判定した specdojo-specdojo の commit をリリースの個票に残す」を足す。
- `_ASSUMPTION_`: SAC-INT-07 の最初の判定では、前回の判定に使った commit の記録がない。前回のリリースを公開した時点の統合先の commit を QE が選ぶと sac-integrity に書いた。次のリリースの判定の前に、QE が commit を決める。
- 今の文書の参照切れは PJR-N7JH の計測で 189 件あり、PJR-44M8 で直すまで SAC-INT-05 は満たせない。
- `exec records audit` の Tasks の分子には、削除された実行 event が入らない。event のない変更になるため、`event-deleted` が 1 件でもあれば SAC-INT-07 を不合格とすると文書に書いた。
- `index broken-refs` は、`exec records prune` で外した記録を指す参照も数える。要件の除外条件に合わせ、Git の履歴で確かめたものを件数から引くと書いた。PJR-44M8 で参照を文字に直せば、引く対象はなくなる。
- 契約一覧に nfr-int-001〜nfr-int-008 の行を足す作業は QE に残る。テスト方針の段と関門の対応付けの後に行う。
- 作業用の tmp/edit1tgz.py は、削除のコマンドが許可されず worktree に残っている。commit の対象外で、削除してよい。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-1TGZ` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch          | exec branch                          | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | --------------------------- | ------------------------------------ | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-1TGZ` | `cli`      | `feature/acceptance-checks` | `feature/align-integrity-acceptance` | merged    | not applicable | `198b35cd6e97b1051b2b8db54702d85a219bc250` | 2027-01-02T04:38:26.334Z |
| `prj-0001:PJR-1TGZ` | `vscode`   | `develop`                   | `feature/align-integrity-acceptance` | unchanged | not applicable | not applicable (no changes)                | 2027-01-02T04:38:26.334Z |

<!-- markdownlint-enable MD013 -->
