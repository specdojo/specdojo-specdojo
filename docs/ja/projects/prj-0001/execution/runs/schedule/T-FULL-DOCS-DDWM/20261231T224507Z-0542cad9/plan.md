---
specdojo:
  id: prj-0001:xep-t-full-docs-ddwm-20261231t224507z-0542cad9
  type: exec-plan
  rulebook: none
  task_id: T-FULL-DOCS-DDWM
  name: "採点の指摘を直す"
  mode: edit
  status: ready
  project_id: prj-0001
  owner: ARC
  approach: fully-guided
  targets:
    - cli:docs/ja/product/040-system-design/sysd-github-copilot-agent-settings.md
---

# Edit Plan: T-FULL-DOCS-DDWM

## 1. このフェーズで行うこと

採点（grade）の指摘を直す。指摘の正本は execution/grade/results/ の対象文書の記録である。blocker と major はすべて直し、minor は同じ箇所を直すときや誤りが明らかなときに直す。指摘は実装・schema・ほかの正本に照らしてから直す。誤った指摘は直さず、理由を result に書く。決まりの意味（誰が何をしてよいか・必須か任意か・例外の範囲）を変えないと解けない指摘は直さず、「判断が要る指摘」として申し送る。分量を増やして解かず、同じ内容は 1 か所にまとめるか正本を参照する。ID・ファイル名・status・見出しの名前と、ほかの文書の本文は変えない。判断が要る指摘が残っても、ほかを直し終えたら完了として報告する。確かめは許されたコマンドだけで行い、流せなかった自作の確認は validations に not_run で残さず、別の確かめ方に替えて結果を書く。型（rulebook・recipe・sample・template）が今回の題材に合わない・不足する・食い違うと気づいたら、型は変えずに、result の「申し送り」に「型の気づき」として、文書の ID、箇所、何が困ったか、直し方の案を書く。無ければ「型の気づき: なし」と書く。

## 2. 対象成果物

- `name`: システム設計（GitHub Copilotエージェント設定）
- `depends_on`:
  - [[sysd-agent-settings]]
- `based_on`（対象成果物の frontmatter）: なし
- 個票の `入力`: なし
- `overview`: GitHub Copilot固有の認証・モデル選択・エージェント定義・起動コマンド解決を定義する
- `path`: `cli:docs/ja/product/040-system-design/sysd-github-copilot-agent-settings.md`
- `result`: `docs/ja/projects/prj-0001/execution/runs/schedule/T-FULL-DOCS-DDWM/20261231T224507Z-0542cad9/result.md`

### プロジェクトコンテキスト

以下は `depends_on` とは独立したプロジェクト共通の文脈であり、実行順序・成果物間の根拠関係を表さない。作業開始前に実際に読み、プロジェクトレベルの Why、用語、判断原則と成果物の内容を整合させる。

- [[prj-0001:prj-overview]]

プロジェクトレベルの Why は判断軸として参照し、全文を成果物へ再掲しない。対象成果物の責務に必要な結論・影響だけを反映する。

## 3. owner ロールとしての記述ポイント

frontmatter の `owner` に記載された role の視点で成果物を記述する。owner ロールの責務と、そのロールが重視するレビュー観点は次のとおり。

- owner role: **ARC（Architect）**
- 責務: rulebook、recipe、sample、template、成果物カタログの構造整合と技術制約を整理する。

このロールが重視するレビュー観点:

- 文書構造・配置・命名: frontmatter、ID、ファイル名、配置、見出し、リンクがプロジェクトの文書体系と整合しているか。
- 成果物間整合: 成果物について、成果物カタログ、Schedule、RACI、組織定義、メンバー定義、生成物と矛盾していないか。不整合の finding は突き合わせ先の文書 ID またはパスと、双方の相反する記述を特定する。rulebook、recipe、sample、template の内部・相互・適用先との整合は vp-qe-kata-conformance で判定し、この観点では扱わない。
- 技術前提・制約の明確性: 技術的な前提、制約、外部依存、構成判断が必要な範囲で明示されているか。
- 冗長性・簡潔性: 各節が固有の判断または手順に寄与し、同じ主張の繰り返し、表と本文の二重の説明、図をなぞる文、目的に要らない背景、正本の再掲がないか。共通の正本（ドキュメントメタ情報標準など）にある運用の記述（役割・status と承認・改訂と廃止・文書の品質の検査など）の再掲と、同じ判断を複数の章で言い直すことは冗長として扱う。判断に要る背景・制約・例外・完了条件が残されていれば下限を満たしているとする。長さだけでは減点しない。削る・まとめる・参照に置き換えることで判断情報を失わない箇所を具体的に特定できる場合は minor とし、その量が多い場合（同じ判断を 3 か所以上で言い直す、正本の再掲が章の大半を占めるなど、削れる量が本文の約 2 割以上）は major とする。grade plan に大きさの指標の上限超過が示された文書では、削れる箇所を行番号つきの finding で示す。上限を超えても、超えた分が判断に要る背景・制約・例外・完了条件で削れる箇所がなければ finding を付けない（指標の finding は note に下がり減点しない）。
- 文書責務の単一性: 文書の中心主題と責務境界が一つに定まり、各章がその責務に直接寄与しているか。独立して参照・更新できる主題が複数あり、対象読者・利用時点が異なる、または別々の sample・recipe・template に対応する場合は分割を検討する。分量や対応する型の数だけでは不備としない。同一主張の反復や正本の過剰な再掲は vp-arc-conciseness で判定し、この観点では扱わない。

## 4. 進め方

fully-guided は既存成果物の磨き込み専用である。雛形からの下書きや、調査して新しい値を選ぶ作業は draft で行う。対象成果物が未作成、または文脈だけの状態なら、下書きが必要なことを result に記録し、draft へ申し送る。

成果物内に `_CONTEXT_:` が残っている場合は、その指示を本文へ反映・削除せず、元の指示、未反映の箇所、必要な下書きを論点として result の `進め方と型の適用` セクションに残し、draft へ申し送る。executor / reporter pipeline では報告の `handoff` に記載し、reporter と runner が result へ転記する。

対象成果物に必要と宣言された rulebook / recipe / sample は、指定されたファイルを実際に読み込んだうえで、次の役割に沿って参照する。読み込まずに記憶や推測で代替しない。

参照ファイル（成果物カタログの rulebook ID と rulebook frontmatter から解決。`_MISSING_` は `undecided`、`not-needed`、未整備、または `kind: generated` による非適用を表す。fully-guided では通常 `not-needed` の項目だけが該当する）:

- rulebook: `cli:docs/ja/specdojo/rulebooks/sysd-rulebook.md`
- 併せて適用する rulebook（記法など）: _MISSING_
- recipe: `_MISSING_`
- sample: `cli:docs/ja/specdojo/samples/sysd-head-office-product-lookup-sample.md`

1. rulebook: `_MISSING_` でなければ指定された rulebook を読み込み、成果物が必須要素をすべて満たし、禁止事項に抵触していないかを構造面の基準として確認する。
2. 併せて適用する rulebook: `_MISSING_` でない場合は各ファイルを読み込み、記法など主 rulebook が委譲したルールに従う。主 rulebook と矛盾する場合は主 rulebook を正とする。
3. recipe: `_MISSING_` でなければ指定された recipe を読み込み、示された問い・観点・深掘り手順に沿って内容を組み立てる。
4. sample: `_MISSING_` でなければ指定された sample を読み込み、rulebook の要求を満たす完成例の形式（章・表・記述の粒度）を確認する。sample は形式の参照に限って使い、sample の業務内容・固有名詞・値を対象成果物へ転記しない。

磨き込みでは template は読み込まない。粒度・文体・表現・章構成は、既存の対象成果物を基準としてそろえる。sample は既存の対象成果物に該当する記述が無い箇所や、rulebook の要求を形式に落とす方法が判断できない箇所の参考に限る。既存の対象成果物と sample の形式が異なる場合は、rulebook の許容範囲内である限り既存の対象成果物を優先する。書き方が複数の文書間で矛盾する場合は rulebook を正とする。

### grade result から展開された finding

- F001 \[minor/vp-po-purpose-alignment; line=9; anchor=`"GitHub Copilot は GitHub アカウント、Copilot CLI、GitHub.com の cloud agent、Copilot code review、リポジトリ custom instructions を組み合わせて利用できる。SpecDojo の自動実行では Copilot CLI の非対話実行を使用し、GitHub.com 上の cloud agent / code review でも同じリポジトリ指示を参照できるようにする。exec で使うのは、Web 検索が要らず、モデルの選択を Copilot に任せてよいタスクとする。Web 検索やモデルの指定が要るタスクは [Claude Code](sysd-claude-agent-settings.md) や [Codex](sysd-codex-agent-settings.md) を、入力を外部へ送れない作業は [OpenCode](sysd-opencode-agent-settings.md) のローカルモデルを使う。"`; cause=document\]: `親設計への参照で共通の目的は辿れるが、GitHub Copilot を provider の一つに加える固有の目的が、利用可能な機能の列挙に留まっている。何のために選択肢へ加えるかを1文で補う必要がある。`
- F002 \[minor/vp-po-decision-readiness; line=189; anchor=``"_UNDECIDED_: 本体のプロジェクトで `disabled` を外す条件（確認する範囲、課金の上限、判断者）は決まっていない。"``; cause=document\]: `有効化の条件が未決であることと論点は明示されたが、未決の間の影響と、どこでいつ決めるか（登録簿の項目など）が示されていない。次の行動へつながる参照を補う必要がある。`
- F003 \[minor/vp-pm-dependency-risk; line=271; anchor=`"全体の所在は [[sysd-index|システム設計索引]]、失敗と再開の順序は [[sysd-critical-flows|システム設計重要フロー]]、CLI の更新は [[opr-agent-cli-update|外部エージェントCLI更新]] を参照する。"`; cause=document\]: `CLI バージョン変更に伴う stderr pattern・権限フラグ・モデル名の再検証を、PJR 等の管理先、影響する設定・テスト・運用文書、判断時期と関連付ける必要がある。`
- F004 \[minor/vp-ba-business-value; line=9; anchor=`"GitHub Copilot は GitHub アカウント、Copilot CLI、GitHub.com の cloud agent、Copilot code review、リポジトリ custom instructions を組み合わせて利用できる。SpecDojo の自動実行では Copilot CLI の非対話実行を使用し、GitHub.com 上の cloud agent / code review でも同じリポジトリ指示を参照できるようにする。exec で使うのは、Web 検索が要らず、モデルの選択を Copilot に任せてよいタスクとする。Web 検索やモデルの指定が要るタスクは [Claude Code](sysd-claude-agent-settings.md) や [Codex](sysd-codex-agent-settings.md) を、入力を外部へ送れない作業は [OpenCode](sysd-opencode-agent-settings.md) のローカルモデルを使う。"`; cause=document\]: `代替 provider との選択条件は示されたため前回の major から引き下げるが、Copilot を使うことでどの利用者のどの課題が解消し、何が得られるか（既存契約の活用、他 provider の利用制限時の代替など、実際の採用理由）が書かれていない。期待価値を1文で補う必要がある。`
- F005 \[minor/vp-ba-stakeholder-clarity; line=7; anchor=`"共通の責務分担、実行フロー、割り当て、失敗処理、worktree は [エージェント共通設定](sysd-agent-settings.md) に従う。本書では GitHub Copilot 固有の設定だけを定義する。"`; cause=document\]: `本書の利用者（SpecDojo を導入して Copilot を設定する人、CLI の実装者など）が示されていない。SpecDojo 本体の設定と利用プロジェクト向けの設定のどちらを読むべきか判断できるよう、利用者を1文で示す必要がある。`
- F006 \[minor/vp-arc-cross-document-consistency; line=161; anchor=``"起動コマンドは [[sysd-cross-cutting-policy|システム設計横断ルール]] の `scp-CFG-001` に従い、`.specdojo/exec-defaults.yaml` の `providers.copilot` で定義する。`.specdojo/agent-members.yaml` の member には `command` を書かない。executor / reporter とも同一の許可リスト構成のため、プレースホルダと `command_params` は使わない。権限設計の根拠は [specdojo:exec-config-guide](../../specdojo/guides/exec-config-guide.md) の `agent 権限とプロンプトインジェクション対策` を正本とする。"``; cause=document\]: ``本文は `command_params` を使わないとするが、正と定める `templates/init-exec-defaults.yaml` の `providers.copilot` は `command_params.by_proficiency.frontier: {}` を持つ。これは `src/exec/agent-config.ts` が frontier member の起動に要求する宣言なので、例外として記述を合わせる必要がある。``
- F007 \[minor/vp-arc-cross-document-consistency; line=123; anchor=``"| `disable-model-invocation` | -    | 自動呼び出しを無効にし、手動選択だけにする。今の 4 定義は指定していない |"``; cause=document\]: ``本文は custom agent を人が明示的に選ぶ用途とするが、`.github/agents/copilot-*.md` の4定義は `disable-model-invocation` を指定していない。現状は開示されたものの、自動呼び出しを許すのか後で無効にするのかの判断がないため、方針を示す必要がある。``
- F008 \[minor/vp-arc-cross-document-consistency; line=45; anchor=`"│  └─ agents/                          # Chat / cloud agent 用（exec は使わない）"`; cause=document\]: ``構成図の `.github/agents/` は copilot の4定義だけを示すが、`sysd-orchestrator-agent-settings` と実際のディレクトリには `specdojo-orchestrator.md` もあり、`orch:copilot` が Copilot CLI の custom agent として使う。対象外として同書へ導くか、図に加える必要がある。``
- F009 \[minor/vp-arc-cross-document-consistency; line=185; anchor=``"member は `copilot-executor`（`mode: edit`）、`copilot-review-executor`（`mode: review`）、`copilot-reporter`（`stage_role: reporter`）の 3 つで、モデル系統を持たないため別名を設けない。属性の全文は `templates/init-agent-members.yaml` を正とする。"``; cause=document\]: ``本文の member は `copilot-executor`・`copilot-review-executor`・`copilot-reporter` の3つだが、`config scaffold` で配る `templates/copilot/agent-members-snippet.yaml` は `stage_role` のない `copilot-edit-agent`・`copilot-review-agent` の2つ（`disabled: true`）で reporter がない。どちらが正しいかを示し、定義をそろえる必要がある。``
- F010 \[note/vp-arc-cross-document-consistency; line=126; anchor=`"本文には、標準入力で渡された plan に従うこと、agent 自身で claim / complete / reopen / block を行わないこと、事実を捏造しないことだけを定める。対象成果物、owner 観点、検証、正常・異常終了条件は edit / review plan を正本とする。"`; cause=document\]: ``本文は agent 定義の本文に claim / complete / reopen / block の禁止を定めるとするが、`.github/agents/copilot-*.md` の4定義は reopen を挙げていない。``
- F011 \[minor/vp-arc-technical-constraints; line=178; anchor=``"- `-p \"$(cat)\"`: `-p` は引数必須のため、標準入力で渡される plan を `$(cat)` で受ける。"``; cause=document\]: `` `"$(cat)"` と一重引用符は POSIX の shell を要し、Windows では Git for Windows の `bash.exe` で起動する前提だと `templates/init-exec-defaults.yaml` のコメントと `quick-start-guide` が定めているが、本書にはこの対応環境の前提がない。Windows では Git Bash が要ることを1文で示すか、exec設定ガイドの「Windows での起動」へ導く必要がある。 ``
- F012 \[minor/vp-arc-technical-constraints; line=180; anchor=``"- shell は読み取り系・検証系のみの許可リストとし、git の変更系（`git add` / `git commit` / `git push` / `git reset`）と `guarded-push` は deny 優先の保険として明示 deny する。引数付きのコマンドにも当たるよう、素の形と `:*` 付きの形を並べる。"``; cause=document\]: ``shell の許可を読み取り系・検証系のみと説明するが、実際の許可リストは `shell(specdojo:*)` と `shell(npm run:*)` を含み、状態を変えるコマンドも通る。許可の実際の広さと、それを補う境界を正確に示す必要がある。``
- F013 \[minor/vp-arc-conciseness; line=237; anchor=``"Copilot CLI には `/usage` と OpenTelemetry monitoring があり、token usage、cost、AIU、session shutdown 時の集計値を観測できる。これらは実績値の可観測性として扱い、残り quota や premium request 残数の真値とは分離する。"``; cause=document\]: ``usage の観測値と残り quota を分けるという判断が、設計方針、`exec-defaults.yaml` の節、本節の3か所にある。1か所にまとめ、ほかは削る必要がある。``
- F014 \[minor/vp-arc-conciseness; line=52; anchor=``"個人設定、認証情報、保存済み権限、session は `~/.copilot/` に置き、リポジトリへコミットしない。リポジトリ配下に個人上書きを置く場合は `.github/copilot/settings.local.json` を使用し、gitignore で除外する。"``; cause=document\]: ``個人設定と認証情報を `~/.copilot/` や `settings.local.json` に置きコミットしないという規則が、設計方針と認証方法にも重複している。1か所へまとめる必要がある。``
- F015 \[minor/vp-arc-conciseness; line=193; anchor=``"phase の共通契約は親設計に従う。copilot member は URL アクセスを許可しないため `capabilities: []` であり、`capabilities: [web_search]` を要求する phase の候補にならない。Web 検索が必要な phase は他 provider（claude / codex / opencode）の agent が担当する。"``; cause=document\]: ``URL アクセスを許可しないため `web_search` を持たせず、Web 検索は他 provider が担うという判断が、設計方針と起動コマンドの設計でも述べられている。本節は phase の候補にならないという結果だけを残し、理由は起動コマンドの設計への参照に置き換えられる。``
- F016 \[minor/vp-arc-conciseness; line=112; anchor=``"本節の custom agent は Copilot Chat / cloud agent で人が選ぶ用途である。exec の command template は `--agent` を指定しないため、`specdojo exec run` の worker 選択にも、executor / reporter の役割分担にも関与しない。"``; cause=document\]: ``exec は `—agent` を指定せず custom agent を使わないという判断が、設計方針、ディレクトリ構成の図の注記、本節の3か所にある。本節に残し、設計方針は custom agent の用途だけに縮められる。``
- F017 \[minor/vp-arc-conciseness; line=1; anchor=`"# GitHub Copilot エージェント設定"`; cause=document\]: `大きさの指標: 本文が宣言された sample（specdojo:sysd-head-office-product-lookup-sample）の 2.26 倍（12,009 字、sample は 5,323 字）で、上限（minor 1.5 倍・major 2.5 倍）を超えています。正本の再掲や同じ判断の言い直しを削る・まとめる・参照に置き換えてください。`
- F018 \[minor/vp-dev-change-impact; line=163; anchor=``"次は要点だけを示す。引数の全文は配布原本 `templates/init-exec-defaults.yaml` と実際の `.specdojo/exec-defaults.yaml` を正とする。"``; cause=document\]: ``起動コマンドの変更先として `init-exec-defaults.yaml` と `.specdojo/exec-defaults.yaml` だけを挙げ、`config scaffold` で配る `templates/copilot/exec-defaults-snippet.yaml` を挙げていない。このスニペットには `—model auto` がなく既にずれているため、同時に更新する対象として示す必要がある。``
- F019 \[minor/vp-dev-testability; line=265; anchor=``"有効化は次の順で確かめ、期待結果を満たさなければ `disabled: true` に戻す。"``; cause=document\]: ``権限の許可・拒否の照合は有効化の手順に加わったが、`providers.copilot` の stderr pattern を確かめる方法と期待する `kind` が検証の章になく、テストの実行コマンドも示されていない。`limit.ts` の判定の確認方法を加え、共通の実行方法は親設計の検証表へ導く必要がある。``
- F020 \[minor/vp-qe-done-criteria; line=9; anchor=`"GitHub Copilot は GitHub アカウント、Copilot CLI、GitHub.com の cloud agent、Copilot code review、リポジトリ custom instructions を組み合わせて利用できる。SpecDojo の自動実行では Copilot CLI の非対話実行を使用し、GitHub.com 上の cloud agent / code review でも同じリポジトリ指示を参照できるようにする。exec で使うのは、Web 検索が要らず、モデルの選択を Copilot に任せてよいタスクとする。Web 検索やモデルの指定が要るタスクは [Claude Code](sysd-claude-agent-settings.md) や [Codex](sysd-codex-agent-settings.md) を、入力を外部へ送れない作業は [OpenCode](sysd-opencode-agent-settings.md) のローカルモデルを使う。"`; cause=document\]: `代替 provider との選択条件と制約の対応は確認できるようになったため前回の major から引き下げるが、GitHub Copilot を採用する理由と、それが応える業務上の要求がまだ書かれていない。DC-001 の採用理由の部分を確認できるよう補う必要がある。`
- F021 \[minor/vp-qe-omissions-consistency; line=5; anchor=`"## 1. 設計方針"`; cause=document\]: `` `sysd-rulebook` の本文要件は子設計に目的・適用範囲（対象、対象外、利用者）を求めるが、本書は設計方針から始まり、対象外と利用者の記述がない。導入部に補う必要がある。 ``
- F022 \[minor/vp-ux-readability; line=126; anchor=`"本文には、標準入力で渡された plan に従うこと、agent 自身で claim / complete / reopen / block を行わないこと、事実を捏造しないことだけを定める。対象成果物、owner 観点、検証、正常・異常終了条件は edit / review plan を正本とする。"`; cause=document\]: `custom agent は人が Chat / cloud agent で選ぶ用途と説明した直後に、標準入力で渡された plan に従うと定めている。Chat や cloud agent で plan をどう渡すのか読み取れないため、入力の渡し方を用途に合わせて直す必要がある。`
- F023 \[minor/vp-ux-language-consistency; line=245; anchor=`"worktree のライフサイクル、配置、ブランチ名、イベントファイル名は親設計に従う。edit worker の並列実行では worktree を使用する。review worker と reporter は成果物・result とも変更しないため、成果物競合防止を目的とした worktree 分離は不要とする。"`; cause=document\]: ``ほかの章では executor / reporter と呼ぶ実行主体を、本節では edit worker / review worker と呼んでおり、同じものか判断しにくい。`copilot-executor`・`copilot-review-executor` に対応する executor の呼称へ統一する必要がある。``
- F024 \[minor/vp-ops-release-readiness; line=187; anchor=``"`disabled: true` の member は自動選択の候補から外れ、名前で指定しても起動しない。SpecDojo 本体のプロジェクトは、運用検証が済むまで 3 つとも `disabled: true` にしている。"``; cause=document\]: ``本体で運用検証が済んでいないことは分かるが、配布原本の Copilot member は `disabled` を持たず、導入先では有効になる。導入先が未検証の設定と承知して使えるよう、配布時の状態と注意を示す必要がある。``
- F025 \[minor/vp-ops-operability; line=217; anchor=``"premium request の超過後も Copilot 側で別モデルに切り替わって継続する場合があり、その run は失敗しない限り制限として扱わない。残量は `/usage` を人が確認する補助情報とする。自動制御は stderr の文言だけで判定し、汎用的な `exit_codes: [1]` は使わない。"``; cause=document\]: ``自動制御を stderr の文言だけで判定するとしながら、`quota` や `429` のような汎用の文字列で誤検出した場合の切り分けと pattern の見直し方がない。確認するログと見直し先を補う必要がある。``
- F026 \[major/vp-qe-config-validity; line=219; anchor=``"_ASSUMPTION_: `quota`・`premium request` の実文言は、本体のプロジェクトで Copilot を無効にしているため未観測である。有効化の後、最初に観測した stderr で pattern を確かめる。"``; cause=document\]: `未解決の _TODO_ / _ASSUMPTION_ が残っています。`

`cause` は原因の所在を示す。`kata:<kind>` の指摘も成果物側の修正が必要なため、この plan に載るすべての指摘を扱う。Kata の手入れは対応する maintenance の段で行う。

plan に展開された finding は、message と同じ viewpoint ID の判定根拠に照らして解消する。未解消、根拠不足、または判断不能の場合は、理由と次のアクションを result の `進め方と型の適用` セクションに記録する。grade result サイドカーは再評価時に更新されるため、本タスクでは直接編集しない。

参照してよい文書は、宣言された文書だけに限る。具体的には、対象成果物、本セクションの rulebook / 併せて適用する rulebook / recipe / sample、`対象成果物` セクションの `depends_on` 成果物、対象成果物の frontmatter の `based_on`、プロジェクトコンテキスト（`project_context`）、個票の `入力`、カタログの `brief` である。加えて、下記「実装エビデンスと未作成の依存」に列挙した実装の根拠を読み取り専用で参照する。`入力` と `brief` は値が無いときは載せない。これらに宣言されていない他のプロジェクト文書・実装や外部の情報を独自に探索・参照しない。磨き込みは宣言された資料とこの plan 自身の記述（フェーズ説明・完了の狙い）だけを根拠に行い、不足があっても未宣言の文書を追加で読んで補わない。それでも判断できない箇所は憶測で埋めず _TODO_ / _ASSUMPTION_ として論点を残す。

本タスクの実行に必要な fully-guided の参照方針は、このセクションで完結する。確認したい場合のみ参考として、approach 全体の定義（他 approach との対比）は [[specdojo:approach-reference]]、review への適用は [[specdojo:ryu-guide]] を参照する。

### 実装エビデンスと未作成の依存

次の参照は成果物カタログの `evidence_refs` から展開した読み取り専用の実装の根拠である。`targets`、変更許可範囲、commit 対象には含めない。

- `cli:src/exec/agent-config.ts`（implementation）: exec コマンド入口から到達するproviders.copilotのcommand_template解決規則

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

- 技術的制約・依存関係が識別できること

下流ロールの入力適合（最低ライン。各ロールの内容は作り込まず、入力として成立させる）:

- [BA] 設計トピックの採用理由・制約が業務要件と整合していること
- [PO] 設計方針を承認できること
- [QE] テスト設計・検証観点の参照として使えること
- [DEV] 実装の基礎として参照できること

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
