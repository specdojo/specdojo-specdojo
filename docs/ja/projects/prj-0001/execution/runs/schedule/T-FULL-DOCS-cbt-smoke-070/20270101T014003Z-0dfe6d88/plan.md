---
specdojo:
  id: prj-0001:xep-t-full-docs-cbt-smoke-070-20270101t014003z-0dfe6d88
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-cbt-smoke-070
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: QE
  approach: fully-guided
  targets:
    - cli:docs/ja/product/080-test-specs/cbt-smoke.md
---

# Edit Plan: T-FULL-DOCS-cbt-smoke-070

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: smoke
- `depends_on`:
  - [[cbt-policy]]
  - [[cbt-contracts]]
- `based_on`（対象成果物の frontmatter）: [[cbt-policy]]、[[cbt-contracts]]
- 個票の `入力`: なし
- `overview`: 配置した環境で通しで確かめる最小の道筋と、smoke の段の関門の条件・環境とテストのデータの扱いを決める
- `path`: `cli:docs/ja/product/080-test-specs/cbt-smoke.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-cbt-smoke-070/20270101T014003Z-0dfe6d88/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. owner ロールとしての記述ポイント

frontmatter の `owner` に記載された role の視点で成果物を記述する。owner ロールの責務と、そのロールが重視するレビュー観点は次のとおり。

- owner role: **QE（Quality Engineer）**
- 責務: 成果物と参考資料の品質基準、レビュー観点、schema 適合、文書間整合を確認する。

このロールが重視するレビュー観点:

- done_criteria 充足: 成果物カタログの done_criteria を満たしているか、未充足条件が明示されているか。
- 検証可能性: 成功基準、受入条件、品質基準、設定値が pass / fail を判定できる表現になっているか。
- 抜け漏れ・矛盾: 必須章、必須キー、参照、責務、禁止事項に抜け漏れや矛盾がないか。日本語以外の文書では、日本語を前提にした決まりを、ドキュメントメタ情報標準の「文書の言語と読み替え」で読み替えて判定する。
- 設定値の妥当性: 設定値・必須キー・参照が schema と整合し、妥当な値で過不足なく定義されているか。
- 型としての適合性: rulebook、recipe、sample、template が種別ごとの責務を守り、Kata 内部、Kata 相互、および参照する組織定義や生成物を含む適用先との関係が矛盾なく定義されているか。Kata に関するこれらの整合はこの観点で判定し、vp-arc-cross-document-consistency では扱わない。

## 4. 進め方

fully-guided は既存成果物の磨き込み専用である。雛形からの下書きや、調査して新しい値を選ぶ作業は draft で行う。対象成果物が未作成、または文脈だけの状態なら、下書きが必要なことを result に記録し、draft へ申し送る。

成果物内に `_CONTEXT_:` が残っている場合は、その指示を本文へ反映・削除せず、元の指示、未反映の箇所、必要な下書きを論点として result の `進め方と型の適用` セクションに残し、draft へ申し送る。executor / reporter pipeline では報告の `handoff` に記載し、reporter と runner が result へ転記する。

対象成果物に必要と宣言された rulebook / recipe / sample は、指定されたファイルを実際に読み込んだうえで、次の役割に沿って参照する。読み込まずに記憶や推測で代替しない。

参照ファイル（成果物カタログの rulebook ID と rulebook frontmatter から解決。`_MISSING_` は `undecided`、`not-needed`、未整備、または `kind: generated` による非適用を表す。fully-guided では通常 `not-needed` の項目だけが該当する）:

- rulebook: `cli:docs/ja/specdojo/rulebooks/cbt-smoke-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `cli:docs/ja/specdojo/recipes/cbt-smoke-recipe.md`
- sample: `cli:docs/ja/specdojo/samples/cbt-smoke-sample.md`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-pm-dependency-risk; line=48; anchor=`"## 5. メモ / 将来課題"`; cause=document\]: `cbt-policy の「代役と環境」と cbt-contracts の「対象外と担保先」に cbt-smoke を「未作成」とする記述が残るが、本書の確定に合わせて直す後続の作業がメモに挙がっていない。`
- F002 \[minor/vp-ba-requirements-completeness; line=13; anchor=``"| 公開前: 組み立てた package の導入 → 初期化 → 環境の診断 → 最初の起票 → 個票の確認                                  | 組み立てた `specdojo` の CLI。実物の npm・Git と、組によって tmux・Dev Container          | `init`・`doctor`・`register add` の終了コード 0、指定した題名の個票がある。Windows の組は `doctor` を通さない。Windows と英語の組は `exec validate --records-only` の終了コードも 0                    | 「コマンドの形」「設定の基本キー」「個票の frontmatter」「実行記録の置き場」                                                                                                          | `.github/workflows/onboarding.yml` のジョブ `onboarding`（macOS・Dev Container の 4 組）、`windows-git-bash`、`english`             |"``; cause=document\]: ``tmux ありの組で合否に効く確認（`doctor —tmux` と tmux のセッションの作成・存在確認）が観測点になく、何が通れば tmux の組が合格かを表から読めない。``
- F003 \[major/vp-arc-cross-document-consistency; line=29; anchor=``"| npm の承認の後（反映・導入・起票） | `issue` を起票し、[[opr-index\\|SpecDojo 運用手順（全体構成）]] の「障害対応手順」の P1 として続く公開を止める。直しを `hotfix/<版>` のパッチで出し、公開時の道筋を始めから流す。公開済みのタグは付け替えない |"``; cause=document\]: ``反映の失敗まで一律に P1 と hotfix のパッチにしているが、`docs/ja/product/090-operations/opr-index.md` の「障害対応手順」は「公開が失敗して前の版が残る」を P2 とし、`tools/release/publish.mjs` は反映待ちの時間切れを同じコマンドで再開できるとするため、不要なパッチ公開を招く。``
- F004 \[minor/vp-arc-cross-document-consistency; line=22; anchor=`"- 再実行: 失敗した実行を流し直して通っても、元の失敗を合格に数えない。実行環境の割り当てが得られず道筋を始められなかった組だけは、未実行として流し直し、始めから通った結果で決める。道筋の中で失敗した組は、原因を記録して直し、直した commit の新しい実行で決める。"`; cause=document\]: ``本書は失敗した実行を流し直して通っても合格に数えないとするが、`CONTRIBUTING.md` の「npm への公開」の「手順」は、失敗した検査を GitHub で流し直して成功させれば再開できるとしており、どちらに従うかが決まらない。``
- F005 \[minor/vp-arc-technical-constraints; line=39; anchor=``"| 公開前 | `Onboarding` を流す commit から `npm pack` で作った tarball       | GitHub Actions の macOS（tmux の有無）、Linux の Dev Container（tmux の有無）、Windows の Git Bash、Linux の英語の指定。runner の Node.js は 22 | 依存を取る npm の registry。Claude Code は導入だけ行い、AI provider には接続しない。作ったリポジトリに remote はない |"``; cause=document\]: ``Claude Code を導入すると公開前の全環境にかかる形で書いているが、`.github/workflows/onboarding.yml` の `windows-git-bash` は Claude Code を導入しないため、組ごとの前提の違いが分からない。``
- F006 \[minor/vp-arc-conciseness; line=42; anchor=``"- 版の紐づけ: `ci` と `Onboarding` が同じ commit で成功したことを、`publish.mjs` が PR を取り込む前に確かめる。公開する tarball は取り込んだ後の commit から作り直すため、試したものと同じファイルではない。_ASSUMPTION_: 2 つの commit の中身（tree）が同じことを、取り込みの後に照合して証跡に残す。"``; cause=document\]: ``取り込んだ commit とタグの commit の中身を照合する `_ASSUMPTION_` が、「メモ / 将来課題」の表の行とほぼ同じ内容で二重に書かれているため、片方を参照にできる。``
- F007 \[minor/vp-arc-conciseness; line=14; anchor=``"| 公開時: 案内先の文書サイトの表示 → npm の承認と反映 → npm の版の導入 → 版の確認 → 初期化 → 最初の起票 → 個票の確認 | 公開した `specdojo` の CLI。実物の文書サイト（`docs.specdojo.org`）、npm の registry、Git | 案内先の URL がすべて 200、npm の `latest` が公開する版と一致し provenance が空でない、導入した CLI の `--version` が公開する版と一致、`init`・`register add` の終了コード 0、指定した題名の個票がある | 「コマンドの形」「設定の基本キー」「個票の frontmatter」。文書サイトの案内先は契約一覧に行がなく、[[cbt-policy\\|SpecDojo テスト方針]] の導通テストの関門による（「メモ / 将来課題」） | 案内先・`latest`・provenance は `tools/release/publish.mjs` の段 `[8/9]`・`[9/9]`。導入から後は人が流し、記録をリリースの個票に残す |"``; cause=document\]: ``文書サイトの案内先に契約の行がないことと関門で判定することが、根拠の契約のセルとメモの `_TODO_` の行の両方で説明されているため、セルは根拠の名前と参照に縮められる。``
- F008 \[major/vp-arc-conciseness; line=1; anchor=`"# SpecDojo 導通テスト"`; cause=document\]: `大きさの指標: 本文が宣言された sample（specdojo:cbt-smoke-sample）の 3 倍（4,107 字、sample は 1,370 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。`
- F009 \[minor/vp-dev-implementation-readiness; line=44; anchor=``"- 準備: 道筋ごとに空の Git リポジトリを一時の場所の下に新しく作り、架空の利用者の名前とメールをそのリポジトリだけに設定する。人が流すときは `SPECDOJO_*` の環境変数を外す。題名などの値は `onboarding.yml` を正とし、公開時の道筋も同じ値を使う。"``; cause=document\]: ``公開時の道筋で人が使う `init` の指定（`—provider`・tmux の有無・言語）が決まっていない。`onboarding.yml` は組ごとに指定が違うため、「同じ値を使う」だけでは手順を組めない。``
- F010 \[major/vp-dev-change-impact; line=60; anchor=``"| _TODO_: `publish.mjs` は `Onboarding` の workflow の成否だけを見るため、`windows-unit` だけの実行も成功と読む                | 関門の条件、公開前           | 人が 6 件のジョブの成否を見て、証跡に残す                                                                                                    | `DEV`                   |"``; cause=document\]: `` `tools/release/publish.mjs` は `—event push` の実行だけを関門に使うため、手動の `windows-unit` の実行を成功と読むことはなく、存在しない不具合の対応を `DEV` に求め、不要な変更や誤った確認を招く。 ``
- F011 \[minor/vp-qe-done-criteria; line=40; anchor=``"| 公開時 | `v<版>` のタグから公開した npm の版。導入では版を明示して指定する | 人が用意する空の環境。OS は _UNDECIDED_（「メモ / 将来課題」を参照）                                                                            | 本番の npm の registry と文書サイト。どちらも読み取りだけで、作ったリポジトリに remote を付けない                    |"``; cause=document\]: `公開時の道筋の環境が「人が用意する空の環境」と OS の未決だけで、Node.js の版などの前提がなく、配置先の環境が運用の環境と合うことを確かめきれない。`
- F012 \[minor/vp-qe-verifiability; line=22; anchor=`"- 再実行: 失敗した実行を流し直して通っても、元の失敗を合格に数えない。実行環境の割り当てが得られず道筋を始められなかった組だけは、未実行として流し直し、始めから通った結果で決める。道筋の中で失敗した組は、原因を記録して直し、直した commit の新しい実行で決める。"`; cause=document\]: `道筋より前の段（単体テスト・Git の時間切れのテストなど）で組が失敗した場合の扱いがなく、流し直して通った結果を合格に数えるかを決められない。`
- F013 \[minor/vp-qe-omissions-consistency; line=14; anchor=``"| 公開時: 案内先の文書サイトの表示 → npm の承認と反映 → npm の版の導入 → 版の確認 → 初期化 → 最初の起票 → 個票の確認 | 公開した `specdojo` の CLI。実物の文書サイト（`docs.specdojo.org`）、npm の registry、Git | 案内先の URL がすべて 200、npm の `latest` が公開する版と一致し provenance が空でない、導入した CLI の `--version` が公開する版と一致、`init`・`register add` の終了コード 0、指定した題名の個票がある | 「コマンドの形」「設定の基本キー」「個票の frontmatter」。文書サイトの案内先は契約一覧に行がなく、[[cbt-policy\\|SpecDojo テスト方針]] の導通テストの関門による（「メモ / 将来課題」） | 案内先・`latest`・provenance は `tools/release/publish.mjs` の段 `[8/9]`・`[9/9]`。導入から後は人が流し、記録をリリースの個票に残す |"``; cause=document\]: `公開時の道筋の導入から後は、テストの置き場が「人が流し、記録を個票に残す」だけで、rulebook の「道筋の列」が求めるテストの置き場（手順の正本）を辿れない。`
- F014 \[minor/vp-ux-readability; line=14; anchor=``"| 公開時: 案内先の文書サイトの表示 → npm の承認と反映 → npm の版の導入 → 版の確認 → 初期化 → 最初の起票 → 個票の確認 | 公開した `specdojo` の CLI。実物の文書サイト（`docs.specdojo.org`）、npm の registry、Git | 案内先の URL がすべて 200、npm の `latest` が公開する版と一致し provenance が空でない、導入した CLI の `--version` が公開する版と一致、`init`・`register add` の終了コード 0、指定した題名の個票がある | 「コマンドの形」「設定の基本キー」「個票の frontmatter」。文書サイトの案内先は契約一覧に行がなく、[[cbt-policy\\|SpecDojo テスト方針]] の導通テストの関門による（「メモ / 将来課題」） | 案内先・`latest`・provenance は `tools/release/publish.mjs` の段 `[8/9]`・`[9/9]`。導入から後は人が流し、記録をリリースの個票に残す |"``; cause=document\]: `公開時の行は、1 つのセルに複数の観測点や根拠の例外の説明を詰め込んでおり、どの段で何を観測するかを対応づけにくい。`
- F015 \[minor/vp-ops-operability; line=14; anchor=``"| 公開時: 案内先の文書サイトの表示 → npm の承認と反映 → npm の版の導入 → 版の確認 → 初期化 → 最初の起票 → 個票の確認 | 公開した `specdojo` の CLI。実物の文書サイト（`docs.specdojo.org`）、npm の registry、Git | 案内先の URL がすべて 200、npm の `latest` が公開する版と一致し provenance が空でない、導入した CLI の `--version` が公開する版と一致、`init`・`register add` の終了コード 0、指定した題名の個票がある | 「コマンドの形」「設定の基本キー」「個票の frontmatter」。文書サイトの案内先は契約一覧に行がなく、[[cbt-policy\\|SpecDojo テスト方針]] の導通テストの関門による（「メモ / 将来課題」） | 案内先・`latest`・provenance は `tools/release/publish.mjs` の段 `[8/9]`・`[9/9]`。導入から後は人が流し、記録をリリースの個票に残す |"``; cause=document\]: `公開時の道筋の実行者が「人」のままで、cbt-policy の「人が確かめるもの」が定める担当を辿る参照もないため、公開のたびの実施漏れを防ぎにくい。`
- F016 \[major/vp-qe-config-validity; line=42; anchor=``"- 版の紐づけ: `ci` と `Onboarding` が同じ commit で成功したことを、`publish.mjs` が PR を取り込む前に確かめる。公開する tarball は取り込んだ後の commit から作り直すため、試したものと同じファイルではない。_ASSUMPTION_: 2 つの commit の中身（tree）が同じことを、取り込みの後に照合して証跡に残す。"``; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。確認したい場合のみ参考として、approach 全体の定義（他 approach との対比）は [[specdojo:approach-reference]]、review への適用は [[specdojo:ryu-guide]] を参照する。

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

owner として達成する狙い:

- 道筋ごとに観測点と根拠の契約があり、関門の条件から合否を決められること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [OPS] 配置先の環境・接続先・テストのデータの準備と後始末が、運用の環境と合っていること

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

`共通規約 sha256:e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b` `docs/ja/projects/prj-0001/execution/conventions/e3bc58d86de8179ab115965f844b628c2076d4fb7bb0085f15137f779386e01b.txt`
