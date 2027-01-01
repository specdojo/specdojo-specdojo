---
specdojo:
  id: prj-0001:xer-pjr-x3nk-20270101t120922z-b864ac31
  type: exec-result
  task_id: PJR-X3NK
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-X3NK/20270101T120922Z-b864ac31/plan.md
  started_at: "2027-01-01T12:09:35.448Z"
  completed_at: "2027-01-01T12:21:01.710Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- PJR-Q4KD の決定 5〜9 を cli のプロダクト文書 21 件へ反映し、決まった点の未決の印を、決めた内容と PJR-Q4KD への参照に置き換えた。決定 5: 5 段の関門は 0.24.0 は記録だけ、0.25.0 から必須。人が行うテストの記録は個票に残す。決定 6: 『プロジェクトの追加』の流れを bps-init-required に新設し、bac-multi-project に BAC-06 を追加した。決定 7: 緊急の例外は設けず、守りを弱める変更は PO の承認を必須にした。決定 8: 承認・証跡・理由は CLI で強制せず、終端の理由だけを必須とした。決定 9: 下書きは後継なしで消してよく、吸収は吸収先を後継として記録する(stsd-deliverable の T-06、bac-deprecation の C-21・BAC-07)。入力の対象に名前のない cdfd-project-config・cdfd-register・cdfd-deprecation・bps-config-change-evaluation・bps-config-change-proposal-approval・bps-deprecation-process も、同じ論点を未決と書いていたため該当箇所だけ直した。新しい未決として、下書きを削除するときのカタログのエントリと参照元の扱いを 1 件明示した。文書の status は変えていない。個票の作業内容・対応結果(残した印の一覧を含む)・関連ドキュメントを更新した。使い捨ての tmp/apply-x3nk.mjs は、rm が承認待ちで拒否されたため残っている。

## 2. 変更ファイル

- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-deprecation.md`: 変更
- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-project-config.md`: 変更
- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-register.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-deliverable.md`: 変更
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-register-entry.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-config-change-evaluation.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-config-change-proposal-approval.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-deprecation-process.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-init-required.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/br-agent-config-safety-boundary.md`: 変更
- `cli:docs/ja/product/010-business-specs/030-business-model/br-deprecation-route-selection.md`: 変更
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-agent-config-operation.md`: 変更
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-deprecation.md`: 変更
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-init.md`: 変更
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-multi-project.md`: 変更
- `cli:docs/ja/product/050-business-acceptance-criteria/bac-register-lifecycle.md`: 変更
- `cli:docs/ja/product/080-test-specs/cbt-consistency.md`: 変更
- `cli:docs/ja/product/080-test-specs/cbt-contracts.md`: 変更
- `cli:docs/ja/product/080-test-specs/cbt-policy.md`: 変更
- `cli:docs/ja/product/080-test-specs/cbt-smoke.md`: 変更
- `cli:docs/ja/product/080-test-specs/cbt-test-code.md`: 変更

## 3. 申し送り

- trc-requirements-to-specs.md は `bac-*` から生成する文書で、BAC-06・BAC-07 の追加と BAC-02 の題名の変更により古くなった。コミット済みの版から生成する決まりのため手では直していない。統合後に trace specs で生成し直し、生成元の版の更新と `based_on` を空に戻す手順も行う(79 件から 81 件になる見込み)。
- sysd-cross-cutting-policy(ready)に、緊急権限を期限付きで認める記述が残り、決定 7 と食い違う。対象外のため未修正。起票の判断が要る。
- 終端の理由は必須と決まったが、CLI が欠落を拒むのは note の close だけである。人の確認で補う記述にした。CLI に検査を足すかは別の判断が要る。
- 0.25.0 までに、CONTRIBUTING.md と tools/release/publish.mjs の公開の手順を 5 段の関門に合わせる必要がある。
- id-and-file-naming-standard は経路 B に新しい ID を前提とし、既存の文書への吸収を書いていない。
- dct-business-acceptance-criteria.yaml の bac-multi-project の `depends_on` に bps-init-required を足し、概要を合わせる案がある(未変更)。
- project worktree の tmp/apply-x3nk.mjs(未実行の使い捨て)を削除してほしい。executor の権限では rm が承認待ちになった。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。

## 5. トレーサビリティ

runner がプロダクトリポジトリの処理後に記録した状態と、統合先の commit snapshot です。
プロジェクトリポジトリの統合は、この result を含む merge commit で確認します。
その merge commit には `Refs: prj-0001:PJR-X3NK` を付けます。
`branch-only` の行は未統合です。exec branch を保持し、push と PR 作成はプロダクト側で行います。
PR が `not applicable` の行では、runner は PR を作成していません。

<!-- markdownlint-disable MD013 -->

| trace key           | repository | integration branch | exec branch                                    | state     | PR             | commit snapshot                            | recorded at              |
| ------------------- | ---------- | ------------------ | ---------------------------------------------- | --------- | -------------- | ------------------------------------------ | ------------------------ |
| `prj-0001:PJR-X3NK` | `cli`      | `develop`          | `feature/reflect-decisions-tests-and-business` | merged    | not applicable | `df222625e63be084cd81e1a7605d6b23b44059c4` | 2027-01-01T12:21:33.048Z |
| `prj-0001:PJR-X3NK` | `vscode`   | `develop`          | `feature/reflect-decisions-tests-and-business` | unchanged | not applicable | not applicable (no changes)                | 2027-01-01T12:21:33.048Z |

<!-- markdownlint-enable MD013 -->
