---
specdojo:
  id: prj-0001:pjr-1d7y-kata-contract-testing-schedule
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-13T12:08:24Z"
  due_on: "2026-12-15"
  completed_at: "2026-12-13T14:30:46Z"
  conclusion: "dct-kata.yaml に cbt-policy と新しい 4 種類の型（cbt-contracts・cbt-consistency・cbt-smoke・cbt-test-code）の sample を足し、strategy sch-strategy-kata-contract-testing から track（18 タスク: cbt-policy の recipe・template、新しい型ごとに sample・recipe・template・型の grade とレビュー）を作った。新しい型の rulebook は todo（C10Q ほか）で先に作った"
  derived_from:
    - PJR-ZQB8
---

# PJR-1D7Y Contract-Based Testing の型の kata ドメインと strategy・schedule を用意する

## 1. 概要

PJR-878A の決定と cbt-policy（PJR-94D8）に沿って、契約一覧・契約の整合性の確認・smoke・テストの実装の 4 種類の新しい型と cbt-policy の recipe・template を作る schedule（track kata-contract-testing）を、成果物カタログと strategy から用意する

## 2. 入力

- PJR-878A の決定と、土台の型 cbt-policy（cli の feature/kata、rulebook 100・sample 98）の定義・用語・段に従う。新しい型の ID は `cbt-<term>` で並べる（94D8 の申し送り）
- 利用者の判断（2026-12-13、indie）: 土台は todo、残りの型は schedule で作る。rate limit に余裕があるので一気に進める。cli の変更は feature/kata へ統合する

## 3. 完了条件

- `dct-kata.yaml` に、新しい 4 種類の型（契約一覧・契約の整合性の確認・smoke・テストの実装）の sample を成果物として足す。型の ID は `cbt-<term>` で並べ、選んだ ID と理由を個票の対応結果に書く。`cbt-policy-sample` も、recipe・template の段の対象として足す。
- 各成果物の `done_criteria` は、型に共通の条件（rulebook の章立てと必須の表に沿う、sample の作成標準と共通のサンプル文脈に沿う、rulebook の禁止事項に当たらない）に、cbt-policy に沿うこと（定義・用語・段・関門を言い直さず参照する、出典のない下位の用語を作らない、ケースの一覧を書き写さない、grade の数え方で rulebook・sample とも 5,000 字以内）を足し、型に固有の条件を足す。
- `docs/ja/projects/prj-0001/schedule/sch-strategy-kata-contract-testing.yaml` を作り、`schedule build --track kata-contract-testing` で track を生成する。track は手で編集しない。
- 段は、新しい型について rulebook を作る → sample を作る → recipe を作る → template を作る → 型の grade → review とし、`cbt-policy` は recipe と template の段だけにする。新しく作る段に合う approach が無ければ、既存の approach（rulebook-maintenance など）の流用か新しい approach の追加かを決め、理由を対応結果に書く。型ごとの段の鎖が互いに待たずに並べて流れるようにし、`depends_on` は sample が本文で参照する関係だけにする。人の確定は track に入れない。
- 段の説明に、PJR-76N9 の決まり（成果物と sample の本文に文書の役割の割り当てと承認の進み具合を書かない）を入れる。
- 段ごとの agent は strategy の `phase_overrides[].agent` で決める。edit の段は `opus-executor`、review の段は `opus-review-executor`、reporter は `gemma26-reporter` とする。
- この項目では schedule のタスクを実行しない。
- `npm run validate:schema`（`task_suffix` などの文字列が数値に変わっていないことを含む）・`npx specdojo catalog validate`・`npx specdojo exec validate`・`npm run lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、影響がなければ「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json` など）は変えない。

## 4. 作業内容

| No  | 作業                                                                                | 担当         | 状態 | メモ                                                                                                                                                                 |
| --- | ----------------------------------------------------------------------------------- | ------------ | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `dct-kata.yaml` に新しい 4 種類の型と `cbt-policy-sample` を足す                    | DEV          | done | 型の ID と `done_criteria` は対応結果を参照                                                                                                                          |
| 2   | strategy を作り、`schedule build --track kata-contract-testing` で track を生成する | DEV          | done | 再開の指示で rulebook の段（040）を外し、18 タスクで作り直した。track は手で編集していない                                                                           |
| 3   | `npx specdojo exec validate` を通す                                                 | DEV          | done | 成功（警告は過去のイベントの無視と、未作成の sample の宣言だけ）                                                                                                     |
| 4   | `npx specdojo catalog validate` を通す                                              | DEV          | done | 統合先（PJR-SV9H の修正を含む）に合わせた後の再開で成功した。警告は未作成の sample の宣言など                                                                        |
| 5   | `npm run validate:schema` と親の検証を通す                                          | orchestrator | open | プロジェクトに `validate:schema` が無く、sandbox から `specdojo-docs-lint yaml-schema` を流せなかった。親の検証（cli の `validate:schema` など）の結果を見て確かめる |

## 5. 対応結果

実施内容（2026-12-13、executor）:

- `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-kata.yaml` に `cbt-policy-sample`・`cbt-contracts-sample`・`cbt-consistency-sample`・`cbt-smoke-sample`・`cbt-test-code-sample` を足した。owner は今の試験の型（kata-wave-3）と同じ QE にした。
- `docs/ja/projects/prj-0001/schedule/sch-strategy-kata-contract-testing.yaml` を作り、`schedule build --track kata-contract-testing` で `sch-track-kata-contract-testing.yaml` を生成した。この項目では schedule のタスクを実行していない。
- 再開（2026-12-13、利用者の指示）: 新しい 4 種類の rulebook（draft）は todo（PJR-C10Q・PJR-VKKV・PJR-JND2・PJR-6M34）で作られ、cli の develop に取り込まれた（d567fda）。そのため strategy から rulebook を作る段（040）を外し、新しい型は sample（050）→ recipe（055）→ template（060）→ 型の grade とレビュー（090）、`cbt-policy` は recipe（055）→ template（060）にして、track を 18 タスクで作り直した。完了条件にある「rulebook を作る」段は、この指示で置き換わった。sample の段の説明は todo で作った rulebook を根拠とし、rulebook をこの段で変えず直すべき点を変更案として result に書く、と定めている。前の試行の下書きにあった 040 の task ID は commit されていないため、`retired_task_ids` には残していない。

選んだ型の ID と理由（`cbt-<term>`、94D8 の申し送りどおり）:

| 型                 | ID                | 理由                                                                                                                   |
| ------------------ | ----------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 契約一覧           | `cbt-contracts`   | 契約を並べる一覧の文書で、複数形の名詞が中身をそのまま表す                                                             |
| 契約の整合性の確認 | `cbt-consistency` | 契約どうしの食い違い（両立性・詳細化・後方互換）を確かめる文書。cbt-policy の段の名前「契約の整合」と同じ語にそろえた  |
| smoke              | `cbt-smoke`       | cbt-policy の段の名前（smoke）をそのまま使い、新しい語を作らない                                                       |
| テストの実装       | `cbt-test-code`   | 中身は vitest のテストコードの書き方の決まり。`implementation` は今の `imp-`（影響調査）や製品の実装と紛れるため避けた |

`done_criteria` の組み立て:

- 新しい 4 種類は、型に共通の 3 条件に、cbt-policy に沿う 4 条件（定義・用語・段・関門を言い直さず参照する、出典のない下位の用語を作らない、ケースの一覧を書き写さない、grade の数え方で rulebook・sample とも 5,000 字以内）と、型に固有の 2 条件を足した。
- `cbt-policy-sample` は recipe・template の段だけの対象なので、共通の 3 条件に、recipe が規則を言い直さないこと・template が必須の章と表の列名にそろうこと・5,000 字以内を足した。自分自身の定義を参照する条件は意味がないため足していない。

段と approach の判断:

- 段は上記の「再開」のとおり。人の確定は入れていない。
- approach は既存の `sample-maintenance`・`recipe-maintenance`・`template-maintenance` を流用した。plan は編集対象が未作成（`missing`）なら宣言のパスに新しく作ると定めているため、新しく作る段にも使える。`*-authoring` は schema の説明で register 専用とされ schedule に使えず、`bootstrap` は型一式を 1 つのタスクで作るため段を分けられない。新しい approach は足していない。
- 型の grade は独立の段にせず、review の段の前に runner が `--target kata` で流す既存の仕組み（kata-wave-6 と同じ）に任せ、review の段の名前を「型の grade とレビュー」にした。
- `depends_on`: 新しい 4 種類の sample は本文で `cbt-policy-sample` を参照するため、それだけを置いた。新しい型どうしは互いを参照しないと段の説明に書き、4 本の鎖が互いを待たずに並べて流れるようにした。`schedule build` は `depends_on` を依存先の段に結ぶため、4 本の 050 は `cbt-policy-sample` の recipe の段（055）を待つ。
- 段の説明すべてに PJR-76N9 の決まり（本文に文書の役割の割り当てと承認の進み具合を書かない）を入れた。agent は `phase_overrides[].agent` で、edit の段を `opus-executor`、review の段を `opus-review-executor`、reporter を `gemma26-reporter` にした。

検証:

- `npx specdojo exec validate --project prj-0001`: 成功。
- `npx specdojo catalog validate --project prj-0001`: 成功。前の試行で止まった `pm-quality-management-plan` の error は、PJR-SV9H の develop の修正を統合先から取り込んで消えた。残るのは未作成の sample の宣言などの警告だけ。
- 再開（2026-12-13、2 回目）: 統合先に合わせた後も strategy と track の中身は変えていない。`exec validate` は `kata-contract-testing` の track と strategy の食い違いを報告していない。
- `task_suffix`・`phase_suffix` は strategy と track で引用符つきの文字列のまま。`npm run validate:schema` はプロジェクトに無く、sandbox から `specdojo-docs-lint yaml-schema` を流せなかったため、親の検証の結果で確かめる。

残課題・次の作業:

- recipe・template の宣言: `cbt-policy` と新しい 4 種類の rulebook は、いずれも frontmatter の recipe・template を `undecided` と宣言している。このままでは 055・060 の plan が `unresolved` で止まり、`cbt-policy-sample` の 055 を待つ新しい 4 種類の 050 も進まない。track を流す前に、cli で 5 つの rulebook に `<型の ID>-recipe`・`<型の ID>-template` を宣言する（この項目では cli を変えていない）。
- cli の統合先: track のタスクは、cbt の rulebook がある cli の統合先（feature/kata または develop）で流す。
- `cbt-policy` の recipe・template を含む型の grade は、この track の段に入れていない。作った後にオーケストレーターが `grade run --target kata` で流す。
- `exec validate` は、PJR-SV9H で `pm-quality-management-plan` の `depends_on` が変わったため、`kata-slim`・`kata-slim-2`・`launch` の track が strategy から作り直した結果と食い違うと警告している。この項目の範囲外なので触っていない。必要ならオーケストレーターが `schedule build --track <track> --force` で作り直す。
- `schedule build` は実行のたびに `sch-milestones.yaml` 先頭の modeline を `node_modules/specdojo` のパスに書き直す。この項目に関係のない変更なので、作り直しの後に手で元に戻した。strategy の modeline は、track と同じ実在するパスにした（既存の strategy・track の `../../../../specdojo/schemas` はこのリポジトリでは実在しない）。

CHANGELOG に書く事項:

- なし（プロジェクトの計画の成果物だけで、プロダクトの振る舞いは変えていない）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-zqb8-contract-based-testing-kata|PJR-ZQB8]]（親の epic）
- [[prj-0001:pjr-878a-contract-based-testing-kata|PJR-878A]]（組み直しの決定）
- [[prj-0001:pjr-94d8-contract-testing-policy-kata|PJR-94D8]]（土台の型 cbt-policy）
- [[prj-0001:pjr-76n9-no-role-assignment-in-documents|PJR-76N9]]（文書の役割の割り当てを書かない決まり）
- [[prj-0001:dct-kata]]（成果物カタログ）
- `prj-0001:sch-strategy-kata-contract-testing`・`prj-0001:sch-track-kata-contract-testing`（この項目で作った strategy と track）
