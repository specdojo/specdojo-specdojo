---
specdojo:
  id: prj-0001:xep-t-doc-grade-1216-p9ek-20261217t032827z-46e4c4aa
  type: exec-plan
  rulebook: none
  task_id: T-DOC-GRADE-1216-P9EK
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: DEV
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md
---

# Edit Plan: T-DOC-GRADE-1216-P9EK

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。 blocker と major はすべて直す。minor は、同じ箇所を直すときや、誤りが明らかなときに直す。 指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。 決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、 result の申し送りに「判断が要る指摘」として、食い違う 2 つの記述と選択肢を書く。 今の実装や正本に合わせて古い記述を直すことは、決まりの変更に当たらない。 分量を増やして解かない。同じ判断の言い直しは 1 か所にまとめ、ほかは章タイトルの参照にする。 記法の説明としての目印（_TODO_ など）は残し、地の文ではインラインコードで囲む。 文書の分割や新しい文書の追加は行わず、「判断が要る指摘」として申し送る。 コマンドや schema の仕様の再掲を参照に置き換えるときは、参照先に同じ情報があることを先に確かめる。 Markdown の検査（markdownlint）で止まらないよう、コードスパンの内側の端に空白を置かず、素の URL は山括弧で囲む。 判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。 ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。見出しの名前を変える必要があれば、参照元を result に書く。

## 2. 対象成果物

- `name`: 統括オーケストレーター設計ガイド
- `depends_on`:
  - [[specdojo:guide-authoring-standard]]
- `based_on`（対象成果物の frontmatter）: [[specdojo:register-operation-guide]]、[[specdojo:orchestrator-operation-guide]]、[[specdojo:routine-operation-guide]]、[[specdojo:project-move-guide]]
- 個票の `入力`: なし
- `overview`: 複数の project をまとめて進める仕組みの設計を示す
- `path`: `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-DOC-GRADE-1216-P9EK/20261217T032827Z-46e4c4aa/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. owner ロールとしての記述ポイント

frontmatter の `owner` に記載された role の視点で成果物を記述する。owner ロールの責務と、そのロールが重視するレビュー観点は次のとおり。

- owner role: **DEV（Developer）**
- 責務: CLI、schema、生成・検証処理などの実装・設定・技術的変更作業を担う。実装タスクが継続増加した場合に専任化を検討する。

このロールが重視するレビュー観点:

- 実装・設定作業への接続: 実装、設定、変更作業に必要な入力、制約、完了条件が読み取れるか。
- 技術的変更影響: 変更が既存成果物、schema、生成処理、コマンド、運用手順へ与える影響が識別されているか。
- 技術検証可能性: 実装・設定変更後に確認すべき lint、schema、build、生成コマンドが分かるか。

## 4. 進め方

fully-guided は既存成果物の磨き込み専用である。雛形からの下書きや、調査して新しい値を選ぶ作業は draft で行う。対象成果物が未作成、または文脈だけの状態なら、下書きが必要なことを result に記録し、draft へ申し送る。

成果物内に `_CONTEXT_:` が残っている場合は、その指示を本文へ反映・削除せず、元の指示、未反映の箇所、必要な下書きを論点として result の `進め方と型の適用` セクションに残し、draft へ申し送る。executor / reporter pipeline では報告の `handoff` に記載し、reporter と runner が result へ転記する。

対象成果物に必要と宣言された rulebook / recipe / sample は、指定されたファイルを実際に読み込んだうえで、次の役割に沿って参照する。読み込まずに記憶や推測で代替しない。

参照ファイル（成果物カタログの rulebook ID と rulebook frontmatter から解決。`_MISSING_` は `undecided`、`not-needed`、未整備、または `kind: generated` による非適用を表す。fully-guided では通常 `not-needed` の項目だけが該当する）:

- rulebook: `_MISSING_`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `_MISSING_`
- sample: `_MISSING_`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-po-decision-readiness; line=311; anchor=`"## 8. 費用と起票の連鎖の上限の案"`; cause=document\]: ``「費用と起票の連鎖の上限の案」は、実装済みの 1 日 10 件の付与と、未実装の起票数・連鎖の深さの上限を同じ「案」として並べており、PO が承認すべき未決事項を見分けられない。決定済みと未決を分け、未決の側に `_UNDECIDED_` などの目印を付ける必要がある。``
- F002 \[minor/vp-pm-plan-feasibility; line=431; anchor=`"### 9.8. 実装の分け方の案"`; cause=document\]: ``「実装の分け方の案」は「次の順に起票します」と未来形だが、監視の部品（`src/register/changes.ts`）、`orchestrator attach`、codex・opencode の型はすでに実装されている。残る作業と終わった作業を区別できず、進捗確認や順序付けの材料として使うと二重起票を招く。``
- F003 \[minor/vp-ba-business-value; line=5; anchor=``"複数の project の登録簿をまとめて読み、1 日分の実行計画を作り、利用者が承認した計画の項目にだけ autopilot を付ける統括オーケストレーター（`coordinator-orchestrator`）の設計を説明します。管理する project の宣言（`coordinator.manages`・`coordinated_by`）と `coordinator collect` は実装済みです（PJR-QYGZ）。`coordinator plan draft`・`plan approve` も実装済みです（PJR-QP49）。`register update --approval-ref`・project とリポジトリをまたぐ付与の委譲・`coordinator grant`・`coordinator.limits` も実装済みです（PJR-4H83）。統括の project を新しいリポジトリへ移せることは結合テストで確かめました（PJR-555V）。register の変化をオーケストレーターの TUI へ伝える仕組み（PJR-S7N9）は設計だけで、実装は未着手です（PJR-9SCM）。それ以外の新しく足すコマンドと設定は案で、実装に合わせて書き直します。"``; cause=document\]: `導入文は統括の働きと実装状況だけを述べ、複数の project を個別に見る運用のどの困りごとを解き、利用者の何が減るのかを示していない。導入する価値があるかを判断できるよう、課題と期待効果を 1 文加える必要がある。`
- F004 \[major/vp-arc-cross-document-consistency; line=5; anchor=``"複数の project の登録簿をまとめて読み、1 日分の実行計画を作り、利用者が承認した計画の項目にだけ autopilot を付ける統括オーケストレーター（`coordinator-orchestrator`）の設計を説明します。管理する project の宣言（`coordinator.manages`・`coordinated_by`）と `coordinator collect` は実装済みです（PJR-QYGZ）。`coordinator plan draft`・`plan approve` も実装済みです（PJR-QP49）。`register update --approval-ref`・project とリポジトリをまたぐ付与の委譲・`coordinator grant`・`coordinator.limits` も実装済みです（PJR-4H83）。統括の project を新しいリポジトリへ移せることは結合テストで確かめました（PJR-555V）。register の変化をオーケストレーターの TUI へ伝える仕組み（PJR-S7N9）は設計だけで、実装は未着手です（PJR-9SCM）。それ以外の新しく足すコマンドと設定は案で、実装に合わせて書き直します。"``; cause=document\]: ``導入文は register の変化の通知（PJR-S7N9）を「設計だけで、実装は未着手」と書くが、`specdojo:command-reference` は `orchestrator attach` と `register changes` を使えるコマンド（experimental）として説明し、`src/orchestrator/attach.ts` と `src/register/changes-command.ts` も存在する。読み手が使える機能を使えないと誤解するため、現状に合わせて直す必要がある。``
- F005 \[minor/vp-arc-cross-document-consistency; line=306; anchor=``"- `coordinated_by` の宣言（承認の参照の検査と上限）。"``; cause=document\]: ``管理される側の `coordinated_by` の宣言を「承認の参照の検査と上限」のためとするが、同じ文書の「付与のときの検査」と `specdojo:command-reference` の `coordinator grant` は、上限を確かめるのは統括の側だけとしている。「と上限」を外す必要がある。``
- F006 \[major/vp-arc-conciseness; line=84; anchor=`"### 2.2. 新しく足すコマンド"`; cause=document\]: ``「新しく足すコマンド」のオプションと出力、「同じ形で読む」の refs・鍵・終了コード、「付与のときの検査」の検査と別名の書き換え、「コマンドの形」と「検知」のカーソル・終了コードは、`specdojo:command-reference` の `coordinator`・`register changes`・`orchestrator attach` の説明とほぼ同じ内容である。設計の理由だけを残し、仕様は参照へ置き換えられる。``
- F007 \[minor/vp-arc-conciseness; line=32; anchor=`"### 1.2. 今の実装で確かめた振る舞い"`; cause=document\]: `「今の実装で確かめた振る舞い」は PJR-PFC7 の時点の調査記録で、足りない 3 点も後の文で「足しました」と打ち消されている。現在の設計判断に要る行だけを残して削れる。`
- F008 \[minor/vp-arc-conciseness; line=442; anchor=`"## 10. 子の todo の分け方の案"`; cause=document\]: `「子の todo の分け方の案」の中身は前の章の設計の言い直しで、実装済みの項目が大半を占める。登録簿の epic への参照に置き換えられる。`
- F009 \[minor/vp-arc-conciseness; line=189; anchor=``"上限の値は統括の設定 `coordinator.limits.daily_autopilot`（既定 10）に置きます。その日は計画の日付（統括の `run.register_date_timezone`）で、数えるのは管理する全 project の refs にある event です。相手の側は自分の project の event しか読めず全体の数を確かめられないため、上限は確かめません。相手の側では上限を持たせません。統括の本文（`templates/coordinator/skills/coordinator-orchestrator/SKILL.md`）が上限を示して少なめに選ぶ、`plan draft` と `grant` が数える、の 2 段で守ります。"``; cause=document\]: `1 日 10 件の上限を「決まっていること」「付与のときの検査」の表と直後の段落、「費用と起票の連鎖の上限の案」で繰り返し、この段落の中でも相手の側が上限を確かめないことを 2 文続けて述べている。1 か所にまとめられる。`
- F010 \[minor/vp-arc-single-responsibility; line=320; anchor=`"## 9. register の変化の通知"`; cause=document\]: ``「register の変化の通知」は統括だけでなく各 project のオーケストレーターも使う `orchestrator attach` の設計で、PTY や待ち受けの型など、計画と付与とは読む人も更新の時期も異なる。境界候補はこの章全体を通知の guide として分けること。分ける場合は `specdojo:command-reference` の 2 か所の参照と `src/orchestrator/attach-idle.ts` のコメントの参照先も直す必要がある。``
- F011 \[minor/vp-dev-implementation-readiness; line=89; anchor=``"| `coordinator plan draft`   | `--project prj-0000`、`--date <YYYY-MM-DD>`、`--input <file>`（統括が選んだ項目と理由の YAML）、`--dry-run` | 計画の decision（`PJR-XXXX`）を `prj-0000` に起票し、ID を出力。`--input` の項目を collect の結果と照らし、上限を超える案は拒否      |"``; cause=document\]: `` `coordinator plan draft` と `plan approve` のオプションに `—commit` がない。`grant` は計画を作業ツリーではなく Git の refs から読むため、commit せずに起票・承認すると計画を読めず付与できない。`—commit` が要ることと理由を示す必要がある（`plan draft` の `—epic` も載っていない）。 ``
- F012 \[major/vp-qe-done-criteria; line=5; anchor=``"複数の project の登録簿をまとめて読み、1 日分の実行計画を作り、利用者が承認した計画の項目にだけ autopilot を付ける統括オーケストレーター（`coordinator-orchestrator`）の設計を説明します。管理する project の宣言（`coordinator.manages`・`coordinated_by`）と `coordinator collect` は実装済みです（PJR-QYGZ）。`coordinator plan draft`・`plan approve` も実装済みです（PJR-QP49）。`register update --approval-ref`・project とリポジトリをまたぐ付与の委譲・`coordinator grant`・`coordinator.limits` も実装済みです（PJR-4H83）。統括の project を新しいリポジトリへ移せることは結合テストで確かめました（PJR-555V）。register の変化をオーケストレーターの TUI へ伝える仕組み（PJR-S7N9）は設計だけで、実装は未着手です（PJR-9SCM）。それ以外の新しく足すコマンドと設定は案で、実装に合わせて書き直します。"``; cause=document\]: `完了条件のうち、記述が今の実装・schema と食い違わないこと（DC-002）と、同じ説明を 2 か所に持たないこと（DC-004）を満たしていない。通知の「未着手」の記述と schema にない上限のキーを直し、コマンドの仕様は正本への参照にする必要がある。`
- F013 \[major/vp-qe-omissions-consistency; line=317; anchor=``"| 統括の起票          | 1 日 10 件（todo・question・note の合計）。`coordinator.limits.daily_issues`                                                                                                             |"``; cause=document\]: `` `coordinator.limits.daily_issues` と次の行の `coordinator.limits.max_derivation_depth` を設定の置き場として示すが、`src/shared/coordinator-config.ts` が受け付けるのは `daily_autopilot` だけで、ほかは unknown key の誤りになる。記述どおりに書くと設定の読み込みが失敗するため、未実装と明記するかキー名を外す必要がある。 ``
- F014 \[minor/vp-qe-omissions-consistency; line=216; anchor=``"- `RESERVED_REGISTER_ACTORS` に足し、登録簿の `--by` で受け付けます。受け付ける操作は「許さない操作を止める場所」の 1 行目の範囲だけです。"``; cause=document\]: `` `coordinator-orchestrator` が受け付ける操作を「許さない操作を止める場所」の 1 行目の範囲だけとするが、同じ節の後の項は統括の project の中で epic・decision・todo の起票と `update` を許すとしており矛盾する。1 行目の範囲に統括の project の中の例外を含める必要がある。 ``
- F015 \[minor/vp-qe-omissions-consistency; line=5; anchor=``"複数の project の登録簿をまとめて読み、1 日分の実行計画を作り、利用者が承認した計画の項目にだけ autopilot を付ける統括オーケストレーター（`coordinator-orchestrator`）の設計を説明します。管理する project の宣言（`coordinator.manages`・`coordinated_by`）と `coordinator collect` は実装済みです（PJR-QYGZ）。`coordinator plan draft`・`plan approve` も実装済みです（PJR-QP49）。`register update --approval-ref`・project とリポジトリをまたぐ付与の委譲・`coordinator grant`・`coordinator.limits` も実装済みです（PJR-4H83）。統括の project を新しいリポジトリへ移せることは結合テストで確かめました（PJR-555V）。register の変化をオーケストレーターの TUI へ伝える仕組み（PJR-S7N9）は設計だけで、実装は未着手です（PJR-9SCM）。それ以外の新しく足すコマンドと設定は案で、実装に合わせて書き直します。"``; cause=document\]: `` `specdojo:guide-authoring-standard` はタイトル直下の目的・概要を 1〜3 文と定めるが、この導入文は実装状況の列挙を含めて 7 文ある。目的と概要に絞り、実装状況は別の場所へ移す必要がある。 ``
- F016 \[minor/vp-ux-readability; line=32; anchor=`"### 1.2. 今の実装で確かめた振る舞い"`; cause=document\]: ``見出しは「今の実装で確かめた振る舞い」だが、中身は PJR-PFC7 の時点のもので、承認の参照の欄がない、予約名はどの操作も通る、別の project へは `add` しか書けないなど、現在と異なる行が残る。後の段落まで読まないと過去の状態だと分からないため、見出しと本文で時点を明示する必要がある。``
- F017 \[minor/vp-ux-user-flow; line=17; anchor=`"- 夜間実行と autopilot の承認は [[specdojo:register-operation-guide|登録簿運用ガイド]] の「完了条件を承認して夜間 queue に入れる」を参照してください。"`; cause=document\]: ``「次に読む文書」にも本文にも `specdojo:command-reference` と `specdojo:specdojo-config-reference` への参照がない。`—input` の YAML の形や `plan draft` の全オプション、設定キーの正本に、この guide から到達できない。``
- F018 \[minor/vp-ux-language-consistency; line=444; anchor=``"FRTY の子として、次の順に起票します。cli の変更は `feature/coordinator` で統合します。"``; cause=document\]: ``「FRTY の子」のほか「9C2B のとおり」「ERGC の場合」「QYGZ」など、`PJR-` を省いた ID が完全な表記と混在する。FRTY は本文のどこでも説明されておらず、初見の読者は何を指すか分からない。`PJR-XXXX` に統一し、初出で内容を添える必要がある。``
- F019 \[minor/vp-ux-language-consistency; line=71; anchor=`"| 段           | 担い手                                  | 使うコマンド                                                                                          | 新規       |"`; cause=document\]: ``「流れ」の表の「新規」の列と次の「新しく足すコマンド」の見出しは、すでに実装済みの `coordinator` のコマンドを指している。未実装と読めるため、現在の状態に合う表現へ直す必要がある。``
- F020 \[minor/vp-ops-release-readiness; line=5; anchor=``"複数の project の登録簿をまとめて読み、1 日分の実行計画を作り、利用者が承認した計画の項目にだけ autopilot を付ける統括オーケストレーター（`coordinator-orchestrator`）の設計を説明します。管理する project の宣言（`coordinator.manages`・`coordinated_by`）と `coordinator collect` は実装済みです（PJR-QYGZ）。`coordinator plan draft`・`plan approve` も実装済みです（PJR-QP49）。`register update --approval-ref`・project とリポジトリをまたぐ付与の委譲・`coordinator grant`・`coordinator.limits` も実装済みです（PJR-4H83）。統括の project を新しいリポジトリへ移せることは結合テストで確かめました（PJR-555V）。register の変化をオーケストレーターの TUI へ伝える仕組み（PJR-S7N9）は設計だけで、実装は未着手です（PJR-9SCM）。それ以外の新しく足すコマンドと設定は案で、実装に合わせて書き直します。"``; cause=document\]: ``「それ以外の新しく足すコマンドと設定は案」とだけ書かれ、`coordinator dashboard` のような実装済みのものと、`prj-0000` の配置・1 日分の通し確認・起票の上限のような残りを区別していない。ready にする前に何が残るかを判断できないため、未完了の項目を特定して示す必要がある。``
- F021 \[minor/vp-ops-operability; line=156; anchor=``"| 承認の取り消し           | `register reopen` で decision を開き直します。開いている計画では付与できません                                |"``; cause=document\]: ``承認の取り消しは `register reopen` で計画を開き直すとだけ書かれ、すでに付与済みの項目の扱いがない。夜間実行は項目の `autopilot: approved` で選ぶため、計画を開き直しても付与済みの項目は実行の対象に残る。各項目の `register update —autopilot -` も要ることを示す必要がある。``
- F022 \[major/vp-qe-config-validity; line=399; anchor=`"_ASSUMPTION_: codex と opencode の承認の確認は録りが無いため、公開の表示から仮に置いています。opencode は応答が終わった後の画面も録れていません。どちらも「通知を通して確かめる」段で実機で確かめます。"`; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。approach 全体の定義（他 approach との対比や review への適用）を確認したい場合のみ、参考として [[specdojo:ryu-guide]] を参照する。

### 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

なし（`evidence_refs` 未指定またはカタログなし）。

実装エビデンスは現在動作の事実、rulebook は書き方、`depends_on` と個票の `入力` は意図された仕様の根拠として使い分ける。食い違いは実装へ無条件に合わせず、承認根拠のある現在動作だけを反映し、未承認の乖離は意図された仕様を保持して result に記録する。実装から目的・業務判断・将来方針を推測しない。

`depends_on` の「未作成」は参照できる本文がまだないことを示す。未作成の依存だけを理由に異常終了せず、存在する資料で進める。内容を推測で埋めず、必要な箇所は _TODO_ / _ASSUMPTION_ として、不足する根拠と次のアクションを残す。

### 4.1. 必要な型が存在しない・内容が薄い場合

- `not-needed` ではない rulebook / recipe が存在しない、または基準として機能しないほど内容が薄い場合は、その事実と判断を result の `進め方と型の適用` セクションに記録する。
- 不足分は、存在する他の型と `depends_on` 成果物（いずれも plan 記載の文書）、および既存の対象成果物で補う。型の欠落を理由にレビュー観点を未達にしない。
- 章構成は既存の対象成果物を骨組みとし、判断に迷う場合は rulebook の構成を正とする。
- 型そのものの整備が必要と判断した場合でも、本タスクの範囲を超える整備は行わず、申し送りに残す。

### 4.2. 既存記述の扱い

- 対象成果物に既存の記述がある場合は、まず内容を確認し、既存記述を尊重する。既存記述の破棄や全面的な書き換えは原則として行わず、既存記述を基礎として不足分を加筆・補強する。
- 次のいずれかに該当する箇所は、既存記述であっても修正対象とする。修正はいずれも該当箇所に閉じた最小限にとどめる。
  - `depends_on` の最新の決定事項と明確に矛盾する箇所。
  - 手順1で確認した rulebook の必須要素が欠落している箇所、rulebook の禁止事項に抵触している箇所、および rulebook が定める章構成に適合していない箇所。
  - 同一成果物内で同じ内容が複数箇所に重複している箇所。
  - rulebook の必須要素にも「完了の狙い」に示された `done_criteria` にも寄与していない記述。
- 上記のいずれにも該当しない場合（完成度・整合性・読みやすさの向上など）は、それだけを理由に修正しない。既存記述が rulebook の許容範囲内（例: 複数の構成が認められている場合の一方の選択）であれば、他章との見た目の整合を理由に、より詳細な構成や長い記述へ書き換えない。
- rulebook 不適合の修正は、既存記述の内容を保持したまま rulebook の章構成へ移し替え、欠落した必須要素を補い、禁止事項に該当する記述形式を改める作業として行う。内容の全面書き換えはしない。移し替え先が定まらない既存記述は、下記の削除対象に該当しない限り削除せず、内容が最も近い章に残したうえで、その判断を result に記録する。
- 重複記述は、内容が最も適切な1箇所を正本と定めて統合し、他の箇所は要約または正本の章への参照に置き換える。統合で情報が失われる場合は、不足分を正本側に取り込んでから他方を整理する。
- rulebook の必須要素にも `done_criteria` にも寄与していない記述は削除する。削除は既存記述の尊重の例外であり、判断根拠を result に記録することで担保する。
- 既存記述が古いか判断できない場合、rulebook への不適合か意図的な逸脱か判断できない場合、および必須要素・`done_criteria` に寄与するか判断できない場合は、破棄せず _TODO_ / _ASSUMPTION_ で論点を残す。
- 加筆・修正・統合・削除の判断根拠を result の `進め方と型の適用` セクションに残す。削除・統合した記述については、対象箇所と根拠が後から追える粒度で記録する。

### 4.3. 根拠のない具体化の禁止

- ファイルパス・コマンド・設定値など、実装や設定の実態を示す具体的な記述を新たに書き加える場合は、本セクションの宣言された参照範囲（rulebook / 併せて適用する rulebook / recipe、`depends_on` 成果物、`based_on`、プロジェクトコンテキスト、個票の `入力`、カタログの `brief`）で裏付けが取れる場合に限る。sample は別文脈の完成例であり、対象成果物の具体的な記述の裏付けにしない。
- 既存記述が曖昧・不完全（ファイル名のみでパスが無い、値が未確定など）であっても、裏付けが無ければ推測で具体化しない。完成度を上げる目的だけで、もっともらしい値を断定的に書き加えない。
- 裏付けが無く判断できない箇所は、既存の曖昧な記述を残したまま _TODO_ / _ASSUMPTION_ として論点を残す。

### 4.4. 判断根拠の記録

参照した文書・参照しなかった文書と、その判断根拠を result に残す。記録先は次のとおり。

- 参照した rulebook / recipe / sample の使い分け、矛盾時に rulebook を正とした箇所、欠落・薄い型の扱い、既存記述の加筆・修正・統合・削除の根拠、具体化を見送った箇所とその理由: result の `進め方と型の適用` セクション。

## 5. 完了の狙い

この成果物が満たすべき狙い（成果物カタログの `done_criteria`）を、owner ロールの狙いと下流ロールの入力適合に分けて示す。「進め方」に従って型に沿って記述する中で、owner の狙いを作成目標として満たすことを目指す。下流ロールの項目は、その文書から各ロールが自分の責務の成果物を作成できるよう入力として最低限成立させる範囲にとどめ、各ロールの内容を成果物に作り込まない（一文書一責務）。下流ロールの適合性検証や観点別の自己レビュー・修正ループは行わず、多観点での検証は後続の独立した review task に委ねる。

- 種類ごとの記述標準が定める構成・責務・書き方に沿っていること
- 記述が今の実装・schema・ほかの正本と食い違わないこと
- 読み手が、目的の作業や判断を本文と参照先だけで終えられること
- 同じ説明を 2 か所に持たず、正本への参照にしていること

## 6. 完了手順

1. 「このフェーズで行うこと」と「進め方」に従って成果物を更新する。
2. 「完了の狙い」を満たしているかを確認し、不足があれば加筆・補強する（観点別の自己レビューや再確認ループは行わない）。
3. 共通規約に従って、必要な整形・静的検査を実行する。
4. result に実施内容・変更ファイル・進め方と型の適用を記入する。これはタスク完了に必須であり、_TODO_ を残したまま終了しない（詳細は共通規約を参照）。

## 7. 異常終了の条件

- 実行に必要なツール・パッケージの依存を解決できない、対象ファイルのパスが特定できない、または lint/test 未解消の場合は異常終了する（終了コード 1）。
- 未作成の `depends_on` と `evidence_refs` の欠落だけでは異常終了しない。未作成の依存の内容は推測せず _TODO_ / _ASSUMPTION_ と次のアクションを残す。
- 標準エラー出力に理由を出力する（例: `blocked: <reason>; need=<next action>; ref=<path>`）。
- agent 自身は claim / complete / reopen / block を記録せず、終了コードと標準エラー出力で runner に結果を返す。

`共通規約 sha256:a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6` `docs/ja/projects/prj-0001/execution/conventions/a7b288b5a75f2bb8702f8246b5cd313922da027e8bcfa58046ff5a2881543fa6.txt`
