# The crash that only happened while you were leaving

Shashank Bhatotia, July 2026

This crash waited until you left the screen. Its GitHub issue was opened in May 2023 and has 146 comments.

It reached me as a crash report: an `IllegalArgumentException` deep inside React Native's animation code, on Android.

```
java.lang.IllegalArgumentException: Mapped property node does not exist
  at com.facebook.react.animated.PropsAnimatedNode.updateView(PropsAnimatedNode.kt)
  at com.facebook.react.animated.NativeAnimatedNodesManager.updateNodes(NativeAnimatedNodesManager.java)
  at com.facebook.react.animated.NativeAnimatedNodesManager.runUpdates(NativeAnimatedNodesManager.java)
```

It showed up on some devices, some of the time, usually during screen changes. Real users kept hitting it, and I couldn't trigger it on demand. That pattern almost always means a **race condition**.

## What was actually happening

React Native's old animation system keeps a graph of nodes. A *props* node holds one child node per animated property. Every frame, it walks that list and writes each value onto the view. The line that crashed looked like this:

```
val node = nativeAnimatedNodesManager.getNodeById(value)
requireNotNull(node) { "Mapped property node does not exist" }
```

`requireNotNull` throws if the value is null. Whoever wrote that line was sure the node would be there. Usually it is.

When a component closes, say during a screen change, its animated child nodes get removed. But an update for the parent props node can already be running. So the order that crashes is this:

```
1. an update for the props node is queued
2. the component closes, so the child node is removed
3. the queued update runs, looks for the missing node, and throws
```

By the time step 3 runs the view is closing anyway. There's nothing worth writing for that property on that frame.

## The fix

Check for the node, and skip it if it's gone:

```
@@ PropsAnimatedNode.updateView() @@
  for ((key, value) in propNodeMapping) {
    val node = nativeAnimatedNodesManager.getNodeById(value)
-   requireNotNull(node) { "Mapped property node does not exist" }
+   // The mapped node can be dropped mid-teardown (e.g. component unmounts during
+   // navigation) while this prop update is still in flight. Skip it instead of
+   // throwing, mirroring the connectedViewTag == -1 guard.
+   if (node == null) {
+     continue
+   }
    if (node is StyleAnimatedNode) {
```

Two things told me this was the *right* skip and not a `try/catch` hiding a real bug. First, the same method already skipped work when the view itself was gone (`connectedViewTag == -1`). So "the thing I'm updating is gone, move on" was already how this code behaved. Second, iOS did exactly that. It walks its nodes and skips a missing one. Android was the odd one out.

## Making the race reproducible

The crash depends on timing. On a device you can only coax it out: take a screen with a lot of native-driver animations, turn up **Animator duration scale** in Android's developer options to widen the window, then navigate in and out until it fires. That was enough for the test plan in my pull request, but you can't run it in CI.

A unit test can cause the race outright, and the commit Meta merged has one. It drops the mapped node, then runs the update:

```
nativeAnimatedNodesManager.dropAnimatedNode(2)
assertThat(nativeAnimatedNodesManager.getNodeById(2)).isNull()

val propsNode = nativeAnimatedNodesManager.getNodeById(3) as PropsAnimatedNode
propsNode.updateView()
```

Before the fix, that throws. Put the `requireNotNull` back and the test fails.

## Getting it merged

I opened the pull request on Sunday, 21 June 2026. `fabriziocucci` at Meta imported it within eight hours, `zeyap` and `christophpurrer` reviewed it, and it was merged on the 23rd. It's in React Native 0.87.

`zeyap` also left a comment. Meta was planning to switch on a C++ rewrite of the same module, and the rewrite doesn't have this bug. Meta merged the fix anyway. The rewrite stayed off by default in 0.87 and 0.88, so apps on those versions run the fixed code.

6 lines added, 1 removed.

Read the [commit](https://github.com/react/react-native/commit/53369ed3216d973b52fd825001a53434137da4a6) or the [pull request](https://github.com/react/react-native/pull/57298). You can [see my work](https://shashank-bhatotia.github.io/work.html) or [email me](https://shashank-bhatotia.github.io/#contact).
