---
specdojo:
  id: prj-0001:xer-pjr-4c0z-20261229t161748z-2c982207
  type: exec-result
  task_id: PJR-4C0Z
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-4C0Z/20261229T161748Z-2c982207/plan.md
  started_at: "2026-12-29T16:18:29.485Z"
  completed_at: "2026-12-29T16:27:14.088Z"
  agent: sol-executor
  block_reason: "agent exited with non-zero code: agent-config-write: protected configuration changes detected; paths=cli:.github/workflows/ci.yml; agent must record the required change in the result handoff for human…"
---

# Edit Result

## 1. 実施内容

_TODO_: 実施した内容の要約を記入する。

## 2. 変更ファイル

_TODO_: 変更したファイルのパスを記入する。

## 3. 申し送り

<!-- specdojo:agent-protection-handoff -->

**保護機構による自動記録**: `agent-config-write` が agent の変更を止めた。適用するかどうかは人または対話型 orchestrator が agent 実行外で判断する。

- 対象パス: `cli:.github/workflows/ci.yml`
- 変更理由: agent の記入なし。自動記録では意図までは復元できないため、下の差分と block メッセージから判断する。
- 変更後に必要な検証: agent の記入なし。適用者が対象設定に対応する test / hook / CI 検証を判断する。
- block メッセージ: `agent-config-write: protected configuration changes detected; paths=cli:.github/workflows/ci.yml; agent must record the required change in the result handoff for human or orchestrator application`

提案差分:

```diff
# repo: cli
diff --git a/.github/workflows/ci.yml b/.github/workflows/ci.yml
index 70842cf8..8a8e2fb1 100644
--- a/.github/workflows/ci.yml
+++ b/.github/workflows/ci.yml
@@ -12,6 +12,37 @@ permissions:
   contents: read

 jobs:
+  minimum-node:
+    runs-on: ubuntu-latest
+    timeout-minutes: 15
+    steps:
+      - uses: actions/checkout@v7
+      # 開発用依存には 22.17 より新しい Node.js を要するものがあるため、24 で組み立てる。
+      - uses: actions/setup-node@v7
+        with:
+          node-version: 24
+          cache: npm
+      - run: npm ci
+      - name: Pack current source
+        run: npm pack --pack-destination "$RUNNER_TEMP"
+      - uses: actions/setup-node@v7
+        with:
+          node-version: "22.17.0"
+      - name: Install and check the package on the minimum Node.js
+        run: |
+          node --version
+          mkdir -p "$RUNNER_TEMP/minimum-node/project"
+          cd "$RUNNER_TEMP/minimum-node/project"
+          git init
+          git config --local user.name 'CI'
+          git config --local user.email 'ci@example.invalid'
+          npm init -y
+          cp "$RUNNER_TEMP"/specdojo-*.tgz .
+          npm install --engine-strict --save-dev ./specdojo-*.tgz
+          npx --no-install specdojo init --yes --no-tmux
+          test -f .specdojo/specdojo.config.json
+          npx --no-install specdojo register add --project prj-0001 --type todo --title 'CI minimum Node.js'
+          find docs -name 'pjr-*.md' -exec grep -l 'CI minimum Node.js' {} + | grep -q .
   test:
     runs-on: ubuntu-latest
     timeout-minutes: 40
```

## 4. 進め方

_TODO_: どう進めたか、根拠にした文書や規約を記入する。
