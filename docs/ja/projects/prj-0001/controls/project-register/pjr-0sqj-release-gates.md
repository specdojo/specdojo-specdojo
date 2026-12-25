---
specdojo:
  id: prj-0001:pjr-0sqj-release-gates
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T21:59:37Z"
  due_on: "2026-12-28"
  completed_at: "2026-12-25T23:37:56Z"
  conclusion: 公開スクリプトが develop の ci と Onboarding の成功を先に確かめ、文書サイトの公開と案内先の URL を npm の承認の前に確かめる。check:release は古い翻訳で失敗する。workflow の案 3 件は indie の承認を待つ
  derived_from:
    - PJR-N6Q2
  commit_type: ci
  commit_scope: release
---

# PJR-0SQJ リリースの手順に、公開前の関門を足す

## 1. 概要

検査が落ちた develop への候補の重ねと、文書サイトより先の npm の公開を、道具で防ぐ。英語の導入と翻訳の鮮度も公開前に確かめる

## 2. 入力

- 2026-12-26 の監査で見つかり、indie が同じ日に起票と対応を承認した
- N6Q2 の指摘: 0.21.0 では、Onboarding が落ちている develop に公開の候補を重ねた。直近 12 回のうち 6 回が失敗で、6 回とも windows-git-bash を含む
- `tools/release/publish.mjs` は npm の承認が段 8、文書サイトの公開の確かめが段 9 で、決めた順番と逆である。0.21.0 では npm が 4 分 25 秒早く公開された
- `index stale-translations --strict` は `check:release` などのどこからも呼ばれない。Onboarding の検査に英語の指定の組が無い

## 3. 完了条件

- `tools/release/publish.mjs` は、そのタグの文書サイトの公開の成功と、CLI が案内する日英の URL が開けることを確かめてから、npm の承認へ案内する。待っても終わらないときは、理由を出して止まる。
- 公開の候補を進める前に、develop の先頭の commit の ci と Onboarding が成功していることを確かめ、失敗・取り消し・未完了なら止まる。取り消しを成功とみなさない。
- `check:release` で古い翻訳があると失敗する。`package.json` は保護された設定なので、要るなら案を書く。
- Onboarding に、英語の指定で `init` してから `register add` までを確かめる組を足す案と、feature ブランチで Windows の単体テストを手動で流せるようにする案を書く。`.github/workflows/` を変えられないときは、差分の形で対応結果に書く。
- 段の順・止まる条件のテストがあり、リリースの手順の文書が道具と合う。実際の公開・push・タグ付けはしない。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                                                              |
| --- | -------------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | `publish.mjs`・`run-checks-parallel.mjs`・`onboarding.yml`・`CONTRIBUTING.md` を読み、「判断したこと」に記した    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | 道具 2 本・型定義・テスト 2 本・`CONTRIBUTING.md` を直した。英訳のある文書は変えていない                          |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 変えたテスト 2 本（95 件）と整形を流した。全件のテスト・型検査・lint は親の検証、`check:release` の実走は人が行う |

## 5. 対応結果

変更はすべて specdojo-cli のリポジトリにある。実際の公開・push・タグ付けはしていない。

### 5.1. 実施内容

- `tools/release/publish.mjs`
  - 段 1 に関門を足した。PR がまだ取り込まれていないとき、`origin` の統合ブランチの先頭の commit を `git ls-remote` で引き、その commit の push の実行（`gh run list --branch <統合ブランチ> --commit <sha> --event push`）から `ci` と `Onboarding` の最も新しい実行を見る。`conclusion` が `success` のときだけ通し、失敗・取り消し・スキップ・未完了・実行なしは、workflow の名前・理由・URL を示して PR の作成の前に止まる。完了は待たない。
  - 段の順を入れ替えた。段 8 は文書サイトの確認で、`v<版>` のタグの `deploy.yml` の成功を待ち、CLI が案内する URL 13 件（6 文書の日本語・英語と、英語版だけを案内する設定リファレンス）が 200 で開けることを確かめる。段 9 が npm の承認・`latest` への反映・provenance の確認になった。
  - 段 8 は、公開が失敗・取り消しのとき、待っても終わらないとき（10 秒おきに 180 回）、URL が開けないとき（10 秒おきに 30 回）に、理由を示して承認の前に止まる。
  - `--dry-run` は、関門のコマンドと確かめる URL を表示するだけで、照会は増やしていない。
- `tools/release/publish.d.mts`: 足した定数・関数・`checkUrl`・`urlCheckAttempts` の型を足した。
- `tools/run-checks-parallel.mjs`: `--release` を足した。付けたとき、または `npm run check:release` から起動したとき（`npm_lifecycle_event` で判定）に、`node --import tsx src/specdojo.ts index stale-translations --strict` を静的な検査に加える。古い翻訳が 1 件でもあると失敗する。`check:fast` では流さない。
- `tests/tools/release-publish.test.ts`: 関門（失敗・取り消し・未完了・実行なし・統合ブランチが remote に無い・流し直しの後の判定）、段の順（URL の確認が最初の承認より前）、文書サイトの公開の失敗・取り消し・未完了、URL が開けないときの停止と待機のテストを足した。確かめる文書の一覧が `src` の `docsSiteUrl` の呼び出しと合うことも検査する。
- `tests/tools/run-checks-parallel.test.ts`: `--release` と、`check:release` からの起動で検査が加わること、日々の検査には加わらないことのテストを足した。
- `CONTRIBUTING.md` の「npm への公開」: `check:release` を流すこと、関門、文書サイトの確認が承認の前にあること、手で進めるときの順を書いた。`CONTRIBUTING.md` に英訳は無い。

### 5.2. 判断したこと

- 関門は待たずに止める。待つ間に統合ブランチが進むと、確かめた commit と PR の中身がずれるためである。
- 関門を飛ばす指定は作らなかった。Onboarding が一時的に落ちたときは GitHub で流し直せば通る（最も新しい実行を見る）。`--develop-branch` でほかの名前のブランチから出すときは、そのブランチで `ci` と `Onboarding` が動かないため止まる。そのブランチでも出す必要が出たら、指定を足すかを決める。_ASSUMPTION_: 今は `develop` からしか出さない。
- 関門が見るのは push で動いた実行だけで、手動の実行（`workflow_dispatch`）は数えない。
- 段の数は 9 のままにし、provenance の確認は段 9 の最後へ寄せた。provenance は承認の後にしか確かめられないためである。
- URL が「開ける」は、転送を辿って 200 が返ることとした。ページの中身が新しい版かどうかまでは見ていない。
- `check:release` は `package.json` を変えずに効くように、起動した script の名前で判定した。「保護された設定の変更の案」の 1 を入れた後は、この判定を外せる。
- 英訳のある [[specdojo:exec-operation-guide|exec運用ガイド]] の「リリースの前: `npm run check:release` を流し」の記述は今も正しいため、変えていない。翻訳元のハッシュの更新は無い。

### 5.3. 保護された設定の変更の案

案 1: `package.json` の `check:release` に `--release` を明示する（今のままでも検査は効く）。

```diff
-    "check:release": "node tools/run-checks-parallel.mjs --test --max-workers 4",
+    "check:release": "node tools/run-checks-parallel.mjs --test --release --max-workers 4",
```

案 2: `.github/workflows/onboarding.yml` に、英語の指定で `init` してから `register add` までを確かめる組を足す。

```diff
+  # 英語の指定（--kata-locale en）で導入し、記帳までを確かめる（PJR-0SQJ）。
+  english:
+    runs-on: ubuntu-latest
+    steps:
+      - uses: actions/checkout@v7
+      - uses: actions/setup-node@v7
+        with:
+          node-version: "22"
+      - run: npm ci
+      - name: Pack current source
+        run: npm pack --pack-destination "$RUNNER_TEMP"
+      - name: Initialize a clean project in English
+        run: |
+          mkdir -p "$RUNNER_TEMP/onboarding/project"
+          cd "$RUNNER_TEMP/onboarding/project"
+          git init
+          git config --local user.name 'CI'
+          git config --local user.email 'ci@example.invalid'
+          npm init -y
+          cp "$RUNNER_TEMP"/specdojo-*.tgz .
+          npm install --save-dev ./specdojo-*.tgz
+          npx specdojo init --yes --no-tmux --kata-locale en
+          grep -q '"output_locale": "en"' .specdojo/specdojo.config.json
+          npx specdojo doctor
+          npx specdojo register add --project prj-0001 --type todo --title 'CI onboarding'
+          find docs -name 'pjr-*.md' -exec grep -l 'CI onboarding' {} + | grep -q .
+          npx specdojo exec validate --project prj-0001 --records-only
```

案 3: 同じファイルで、feature ブランチの Windows の単体テストだけを手動で流せるようにする。`gh workflow run onboarding.yml --ref feature/<topic> -f scope=windows-unit` で流す。

```diff
 on:
   push:
     branches: [develop, "project/*/develop"]
   workflow_dispatch:
+    inputs:
+      scope:
+        description: "all: every job / windows-unit: only the unit tests on Windows"
+        type: choice
+        options: [all, windows-unit]
+        default: all
 permissions:
   contents: read
 jobs:
   onboarding:
+    if: ${{ github.event_name != 'workflow_dispatch' || inputs.scope == 'all' }}
     strategy:
@@
       - run: npm ci
       - run: npm run test:unit
       - name: Pack current source
+        if: ${{ github.event_name != 'workflow_dispatch' || inputs.scope == 'all' }}
         run: npm pack --pack-destination "$RUNNER_TEMP"
       - name: Initialize a clean project
+        if: ${{ github.event_name != 'workflow_dispatch' || inputs.scope == 'all' }}
         run: |
```

案 2 の `english` の組にも、案 3 を入れるなら `onboarding` と同じ `if` を付ける。案 2・案 3 は実際の runner では流していない。`init --yes --no-tmux --kata-locale en` が `output_locale` を `en` と書くことは `src/init/init.ts` で確かめたが、設定ファイルの字下げ（`grep` の文字列）は workflow を入れるときに確かめる。

### 5.4. CHANGELOG に書く事項

区分は「変更」。

- リリースの道具 `tools/release/publish.mjs` が、PR へ進む前に統合ブランチの先頭の commit の `ci` と `Onboarding` の成功を確かめ、失敗・取り消し・未完了なら止まるようにしました。文書サイトの公開の成功と、CLI が案内する日本語・英語のページが開けることを確かめてから npm の承認へ進みます（PJR-0SQJ）。
- `npm run check:release` が、原文より古い翻訳があると失敗するようにしました（PJR-0SQJ）。

### 5.5. 検証

- `npx vitest run --config vitest.unit.config.ts tests/tools/release-publish.test.ts tests/tools/run-checks-parallel.test.ts`: 2 ファイル 95 件が成功。
- `npx prettier --write`（変えた 6 ファイル）: 整形済み。
- 全件のテスト・型検査・lint は親の検証で確かめる。

### 5.6. 残課題

- `npm run check:release` の実走は、executor の sandbox で `node` と `tsx` の起動が許されず、流せていない。今の `develop` に古い翻訳があれば、この検査で落ちる。リリースの前に人が流して確かめる。
- 「保護された設定の変更の案」の 3 件は反映していない。反映は利用者の承認の後に行う。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-n6q2-release-review-0210]]
