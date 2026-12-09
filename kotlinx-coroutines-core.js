(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-atomicfu.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-atomicfu.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-coroutines-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-coroutines-core'.");
    }
    if (typeof globalThis['kotlinx-atomicfu'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-coroutines-core'. Its dependency 'kotlinx-atomicfu' was not found. Please, check whether 'kotlinx-atomicfu' is loaded prior to 'kotlinx-coroutines-core'.");
    }
    globalThis['kotlinx-coroutines-core'] = factory(typeof globalThis['kotlinx-coroutines-core'] === 'undefined' ? {} : globalThis['kotlinx-coroutines-core'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-atomicfu']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_atomicfu) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.gc;
  var staticInitializationFailure = kotlin_kotlin.$_$.r9;
  var protoOf = kotlin_kotlin.$_$.fc;
  var Continuation = kotlin_kotlin.$_$.i9;
  var initMetadataForClass = kotlin_kotlin.$_$.hb;
  var VOID = kotlin_kotlin.$_$.c;
  var EmptyCoroutineContext$instance = kotlin_kotlin.$_$.i2;
  var createCoroutineUnintercepted = kotlin_kotlin.$_$.y8;
  var CoroutineImpl = kotlin_kotlin.$_$.o9;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.w8;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.jb;
  var initMetadataForInterface = kotlin_kotlin.$_$.lb;
  var UnsupportedOperationException$UnsupportedOperationException_init_$Create$ = kotlin_kotlin.$_$.e5;
  var toString = kotlin_kotlin.$_$.jc;
  var isInterface = kotlin_kotlin.$_$.wb;
  var THROW_CCE = kotlin_kotlin.$_$.hg;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.r4;
  var toString_0 = kotlin_kotlin.$_$.jh;
  var atomic$int$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.e;
  var atomic$ref$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.d;
  var initMetadataForObject = kotlin_kotlin.$_$.nb;
  var hashCode = kotlin_kotlin.$_$.gb;
  var equals = kotlin_kotlin.$_$.ab;
  var Result$Companion$instance = kotlin_kotlin.$_$.y2;
  var Result$__init__impl__6qmjmw = kotlin_kotlin.$_$.p;
  var createFailure = kotlin_kotlin.$_$.yg;
  var atomic$boolean$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.b;
  var CancellationException$CancellationException_init_$Create$ = kotlin_kotlin.$_$.x3;
  var Result$exceptionOrNull_impl_zaq091 = kotlin_kotlin.$_$.q;
  var Result$__get_value__impl__988e58 = kotlin_kotlin.$_$.s;
  var AbstractCoroutineContextKey = kotlin_kotlin.$_$.e9;
  var ContinuationInterceptor$Key$instance = kotlin_kotlin.$_$.h2;
  var AbstractCoroutineContextElement = kotlin_kotlin.$_$.d9;
  var get = kotlin_kotlin.$_$.f9;
  var minusKey = kotlin_kotlin.$_$.g9;
  var ContinuationInterceptor = kotlin_kotlin.$_$.h9;
  var RuntimeException$RuntimeException_init_$Create$ = kotlin_kotlin.$_$.c5;
  var addSuppressed = kotlin_kotlin.$_$.ug;
  var getStringHashCode = kotlin_kotlin.$_$.fb;
  var Enum = kotlin_kotlin.$_$.xf;
  var startCoroutine = kotlin_kotlin.$_$.p9;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.gh;
  var intercepted = kotlin_kotlin.$_$.z8;
  var Duration$isPositive_impl_ttj4hy = kotlin_kotlin.$_$.e;
  var Duration$Companion$getInstance = kotlin_kotlin.$_$.t2;
  var DurationUnit$NANOSECONDS$getInstance = kotlin_kotlin.$_$.e2;
  var toDuration = kotlin_kotlin.$_$.of;
  var Duration$plus_impl_49wltv = kotlin_kotlin.$_$.f;
  var Duration$__get_inWholeMilliseconds__impl__2gww1a = kotlin_kotlin.$_$.d;
  var ArrayDeque$ArrayDeque_init_$Create$ = kotlin_kotlin.$_$.g3;
  var add = kotlin_kotlin.$_$.w9;
  var subtract = kotlin_kotlin.$_$.ka;
  var RuntimeException = kotlin_kotlin.$_$.gg;
  var RuntimeException$RuntimeException_init_$Init$ = kotlin_kotlin.$_$.b5;
  var captureStack = kotlin_kotlin.$_$.qa;
  var Error_0 = kotlin_kotlin.$_$.yf;
  var Error$Error_init_$Init$ = kotlin_kotlin.$_$.d4;
  var CoroutineContext$Element = kotlin_kotlin.$_$.m9;
  var throwUninitializedPropertyAccessException = kotlin_kotlin.$_$.t9;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.h3;
  var ensureNotNull = kotlin_kotlin.$_$.zg;
  var CancellationException = kotlin_kotlin.$_$.v8;
  var ArrayList = kotlin_kotlin.$_$.h5;
  var IllegalStateException$IllegalStateException_init_$Create$_0 = kotlin_kotlin.$_$.t4;
  var plus = kotlin_kotlin.$_$.n9;
  var get_0 = kotlin_kotlin.$_$.k9;
  var fold = kotlin_kotlin.$_$.j9;
  var minusKey_0 = kotlin_kotlin.$_$.l9;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.c4;
  var anyToString = kotlin_kotlin.$_$.na;
  var constructCallableReference = kotlin_kotlin.$_$.ya;
  var UnsupportedOperationException = kotlin_kotlin.$_$.tg;
  var CancellationException$CancellationException_init_$Init$ = kotlin_kotlin.$_$.w3;
  var DurationUnit$MILLISECONDS$getInstance = kotlin_kotlin.$_$.d2;
  var charSequenceLength = kotlin_kotlin.$_$.va;
  var charCodeAt = kotlin_kotlin.$_$.ta;
  var toString_1 = kotlin_kotlin.$_$.o;
  var substring = kotlin_kotlin.$_$.re;
  var returnIfSuspended = kotlin_kotlin.$_$.f3;
  var atomicfu$AtomicRefArray$ofNulls = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.a;
  var fromInt = kotlin_kotlin.$_$.ba;
  var multiply = kotlin_kotlin.$_$.ea;
  var divide = kotlin_kotlin.$_$.aa;
  var modulo = kotlin_kotlin.$_$.da;
  var convertToInt = kotlin_kotlin.$_$.y9;
  var shiftRight = kotlin_kotlin.$_$.ja;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.n4;
  var atomic$long$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.c;
  var listOf = kotlin_kotlin.$_$.r7;
  var ArrayList$ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.i3;
  var NoSuchElementException$NoSuchElementException_init_$Create$ = kotlin_kotlin.$_$.v4;
  var compareTo = kotlin_kotlin.$_$.xa;
  var last = kotlin_kotlin.$_$.ee;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.h;
  var shiftLeft = kotlin_kotlin.$_$.ha;
  var initMetadataForCompanion = kotlin_kotlin.$_$.ib;
  var NoSuchElementException = kotlin_kotlin.$_$.cg;
  var NoSuchElementException$NoSuchElementException_init_$Init$ = kotlin_kotlin.$_$.w4;
  var IllegalStateException = kotlin_kotlin.$_$.bg;
  var IllegalStateException$IllegalStateException_init_$Init$ = kotlin_kotlin.$_$.q4;
  var getKClass = kotlin_kotlin.$_$.zc;
  var Unit = kotlin_kotlin.$_$.sg;
  var Exception = kotlin_kotlin.$_$.zf;
  var Exception$Exception_init_$Init$ = kotlin_kotlin.$_$.j4;
  var defineProp = kotlin_kotlin.$_$.za;
  var toLongOrNull = kotlin_kotlin.$_$.bf;
  var createCoroutineUnintercepted_0 = kotlin_kotlin.$_$.x8;
  var startCoroutineUninterceptedOrReturnNonGeneratorVersion = kotlin_kotlin.$_$.b9;
  var plus_0 = kotlin_kotlin.$_$.y7;
  var KtList = kotlin_kotlin.$_$.n5;
  var listOf_0 = kotlin_kotlin.$_$.q7;
  var getKClassFromExpression = kotlin_kotlin.$_$.yc;
  var Exception$Exception_init_$Create$ = kotlin_kotlin.$_$.i4;
  var CancellationException$CancellationException_init_$Create$_0 = kotlin_kotlin.$_$.z3;
  var CancellationException$CancellationException_init_$Init$_0 = kotlin_kotlin.$_$.y3;
  var HashSet$HashSet_init_$Create$ = kotlin_kotlin.$_$.n3;
  var RuntimeException$RuntimeException_init_$Init$_0 = kotlin_kotlin.$_$.z4;
  var LinkedHashSet$LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.u3;
  var stackTraceToString = kotlin_kotlin.$_$.ih;
  var removeFirstOrNull = kotlin_kotlin.$_$.z7;
  var KtMutableList = kotlin_kotlin.$_$.r5;
  var coerceIn = kotlin_kotlin.$_$.qc;
  //endregion
  //region block: pre-declaration
  function cancel$default(cause, $super) {
    cause = cause === VOID ? null : cause;
    var tmp;
    if ($super === VOID) {
      this.u1q(cause);
      tmp = Unit$instance;
    } else {
      tmp = $super.u1q.call(this, cause);
    }
    return tmp;
  }
  function invokeOnCompletion$default(onCancelling, invokeImmediately, handler, $super) {
    onCancelling = onCancelling === VOID ? false : onCancelling;
    invokeImmediately = invokeImmediately === VOID ? true : invokeImmediately;
    return $super === VOID ? this.o1q(onCancelling, invokeImmediately, handler) : $super.o1q.call(this, onCancelling, invokeImmediately, handler);
  }
  initMetadataForInterface(Job, 'Job', VOID, VOID, [CoroutineContext$Element], [0]);
  initMetadataForInterface(ParentJob, 'ParentJob', VOID, VOID, [Job], [0]);
  initMetadataForClass(JobSupport, 'JobSupport', VOID, VOID, [Job, ParentJob], [0]);
  initMetadataForInterface(CoroutineScope, 'CoroutineScope');
  initMetadataForClass(AbstractCoroutine, 'AbstractCoroutine', VOID, JobSupport, [Job, Continuation, CoroutineScope], [0]);
  initMetadataForClass(StandaloneCoroutine, 'StandaloneCoroutine', VOID, AbstractCoroutine, VOID, [0]);
  initMetadataForClass(LazyStandaloneCoroutine, 'LazyStandaloneCoroutine', VOID, StandaloneCoroutine, VOID, [0]);
  initMetadataForCoroutine(DeferredCoroutine$$awaitCOROUTINE$, CoroutineImpl);
  initMetadataForClass(DeferredCoroutine, 'DeferredCoroutine', VOID, AbstractCoroutine, [Job], [0]);
  initMetadataForClass(LazyDeferredCoroutine, 'LazyDeferredCoroutine', VOID, DeferredCoroutine, VOID, [0]);
  initMetadataForInterface(CancellableContinuation, 'CancellableContinuation', VOID, VOID, [Continuation]);
  initMetadataForInterface(NotCompleted, 'NotCompleted');
  initMetadataForInterface(CancelHandler, 'CancelHandler', VOID, VOID, [NotCompleted]);
  initMetadataForClass(DisposeOnCancel, 'DisposeOnCancel', VOID, VOID, [CancelHandler]);
  initMetadataForClass(CancelHandler$UserSupplied, 'UserSupplied', VOID, VOID, [CancelHandler]);
  initMetadataForInterface(Runnable, 'Runnable');
  initMetadataForClass(SchedulerTask, 'SchedulerTask', VOID, VOID, [Runnable]);
  initMetadataForClass(DispatchedTask, 'DispatchedTask', VOID, SchedulerTask);
  initMetadataForInterface(Waiter, 'Waiter');
  initMetadataForClass(CancellableContinuationImpl, 'CancellableContinuationImpl', VOID, DispatchedTask, [CancellableContinuation, Waiter]);
  initMetadataForObject(Active, 'Active', VOID, VOID, [NotCompleted]);
  initMetadataForClass(CompletedContinuation, 'CompletedContinuation');
  initMetadataForClass(LockFreeLinkedListNode, 'LockFreeLinkedListNode', LockFreeLinkedListNode);
  initMetadataForInterface(DisposableHandle, 'DisposableHandle');
  initMetadataForInterface(Incomplete, 'Incomplete');
  initMetadataForClass(JobNode, 'JobNode', VOID, LockFreeLinkedListNode, [DisposableHandle, Incomplete]);
  initMetadataForClass(ChildContinuation, 'ChildContinuation', VOID, JobNode);
  initMetadataForCoroutine(CompletableDeferredImpl$$awaitCOROUTINE$, CoroutineImpl);
  initMetadataForClass(CompletableDeferredImpl, 'CompletableDeferredImpl', VOID, JobSupport, [Job], [0]);
  initMetadataForInterface(CompletableJob, 'CompletableJob', VOID, VOID, [Job], [0]);
  initMetadataForClass(CompletedExceptionally, 'CompletedExceptionally');
  initMetadataForClass(CancelledContinuation, 'CancelledContinuation', VOID, CompletedExceptionally);
  initMetadataForObject(CoroutineDispatcher$Key, 'Key', VOID, AbstractCoroutineContextKey);
  initMetadataForClass(CoroutineDispatcher, 'CoroutineDispatcher', VOID, AbstractCoroutineContextElement, [ContinuationInterceptor]);
  initMetadataForObject(CoroutineExceptionHandler$Key, 'Key');
  initMetadataForObject(CoroutineName$Key, 'Key');
  initMetadataForClass(CoroutineName, 'CoroutineName', VOID, AbstractCoroutineContextElement);
  initMetadataForObject(GlobalScope, 'GlobalScope', VOID, VOID, [CoroutineScope]);
  initMetadataForClass(CoroutineStart, 'CoroutineStart', VOID, Enum);
  initMetadataForInterface(CopyableThrowable, 'CopyableThrowable');
  function invokeOnTimeout(timeMillis, block, context) {
    return get_DefaultDelay().o1w(timeMillis, block, context);
  }
  initMetadataForInterface(Delay, 'Delay', VOID, VOID, VOID, [1]);
  initMetadataForInterface(DelayWithTimeoutDiagnostics, 'DelayWithTimeoutDiagnostics', VOID, VOID, [Delay], [1]);
  initMetadataForClass(EventLoop, 'EventLoop', VOID, CoroutineDispatcher);
  initMetadataForObject(ThreadLocalEventLoop, 'ThreadLocalEventLoop');
  initMetadataForClass(CompletionHandlerException, 'CompletionHandlerException', VOID, RuntimeException);
  initMetadataForClass(CoroutinesInternalError, 'CoroutinesInternalError', VOID, Error_0);
  initMetadataForObject(Job$Key, 'Key');
  initMetadataForObject(NonDisposableHandle, 'NonDisposableHandle', VOID, VOID, [DisposableHandle]);
  initMetadataForClass(DisposeOnCompletion, 'DisposeOnCompletion', VOID, JobNode);
  initMetadataForClass(SynchronizedObject, 'SynchronizedObject', SynchronizedObject);
  initMetadataForClass(JobSupport$Finishing, 'Finishing', VOID, SynchronizedObject, [Incomplete]);
  initMetadataForClass(JobSupport$ChildCompletion, 'ChildCompletion', VOID, JobNode);
  initMetadataForClass(JobSupport$AwaitContinuation, 'AwaitContinuation', VOID, CancellableContinuationImpl);
  initMetadataForClass(JobImpl, 'JobImpl', VOID, JobSupport, [CompletableJob], [0]);
  initMetadataForClass(Empty, 'Empty', VOID, VOID, [Incomplete]);
  initMetadataForClass(LockFreeLinkedListHead, 'LockFreeLinkedListHead', LockFreeLinkedListHead, LockFreeLinkedListNode);
  initMetadataForClass(NodeList, 'NodeList', NodeList, LockFreeLinkedListHead, [Incomplete]);
  initMetadataForClass(IncompleteStateBox, 'IncompleteStateBox');
  initMetadataForClass(InactiveNodeList, 'InactiveNodeList', VOID, VOID, [Incomplete]);
  initMetadataForClass(InvokeOnCompletion, 'InvokeOnCompletion', VOID, JobNode);
  initMetadataForClass(InvokeOnCancelling, 'InvokeOnCancelling', VOID, JobNode);
  initMetadataForClass(ResumeOnCompletion, 'ResumeOnCompletion', VOID, JobNode);
  initMetadataForClass(ChildHandleNode, 'ChildHandleNode', VOID, JobNode, [DisposableHandle]);
  initMetadataForClass(ResumeAwaitOnCompletion, 'ResumeAwaitOnCompletion', VOID, JobNode);
  initMetadataForClass(MainCoroutineDispatcher, 'MainCoroutineDispatcher', VOID, CoroutineDispatcher);
  initMetadataForClass(SupervisorJobImpl, 'SupervisorJobImpl', VOID, JobImpl, VOID, [0]);
  initMetadataForClass(TimeoutCancellationException, 'TimeoutCancellationException', VOID, CancellationException, [CopyableThrowable]);
  initMetadataForClass(ScopeCoroutine, 'ScopeCoroutine', VOID, AbstractCoroutine, VOID, [0]);
  initMetadataForClass(TimeoutCoroutine, 'TimeoutCoroutine', VOID, ScopeCoroutine, [Runnable], [0]);
  initMetadataForCoroutine($withTimeoutOrNullCOROUTINE$, CoroutineImpl);
  initMetadataForObject(Unconfined, 'Unconfined', VOID, CoroutineDispatcher);
  initMetadataForObject(YieldContext$Key, 'Key');
  initMetadataForClass(BufferOverflow, 'BufferOverflow', VOID, Enum);
  initMetadataForClass(ConcurrentLinkedListNode, 'ConcurrentLinkedListNode');
  initMetadataForClass(Segment, 'Segment', VOID, ConcurrentLinkedListNode, [NotCompleted]);
  initMetadataForClass(ChannelSegment, 'ChannelSegment', VOID, Segment);
  initMetadataForCoroutine(BufferedChannel$BufferedChannelIterator$$hasNextCOROUTINE$, CoroutineImpl);
  initMetadataForClass(BufferedChannel$SendBroadcast, 'SendBroadcast', VOID, VOID, [Waiter]);
  initMetadataForClass(BufferedChannel$BufferedChannelIterator, 'BufferedChannelIterator', VOID, VOID, [Waiter], [0, 3]);
  initMetadataForCoroutine(BufferedChannel$$sendCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(BufferedChannel$$receiveCOROUTINE$, CoroutineImpl);
  function close$default(cause, $super) {
    cause = cause === VOID ? null : cause;
    return $super === VOID ? this.o26(cause) : $super.o26.call(this, cause);
  }
  initMetadataForInterface(SendChannel, 'SendChannel', VOID, VOID, VOID, [1]);
  function cancel$default_0(cause, $super) {
    cause = cause === VOID ? null : cause;
    var tmp;
    if ($super === VOID) {
      this.u1q(cause);
      tmp = Unit$instance;
    } else {
      tmp = $super.u1q.call(this, cause);
    }
    return tmp;
  }
  initMetadataForInterface(ReceiveChannel, 'ReceiveChannel', VOID, VOID, VOID, [0]);
  initMetadataForInterface(Channel, 'Channel', VOID, VOID, [SendChannel, ReceiveChannel], [1, 0]);
  initMetadataForClass(BufferedChannel, 'BufferedChannel', VOID, VOID, [Channel], [1, 4, 0, 3]);
  initMetadataForClass(WaiterEB, 'WaiterEB');
  initMetadataForClass(ReceiveCatching, 'ReceiveCatching', VOID, VOID, [Waiter]);
  initMetadataForObject(Channel$Factory, 'Factory');
  initMetadataForClass(ChannelResult$Failed, 'Failed', ChannelResult$Failed);
  initMetadataForClass(ChannelResult$Closed, 'Closed', VOID, ChannelResult$Failed);
  initMetadataForCompanion(ChannelResult$Companion);
  initMetadataForClass(ChannelResult, 'ChannelResult');
  initMetadataForClass(ClosedReceiveChannelException, 'ClosedReceiveChannelException', VOID, NoSuchElementException);
  initMetadataForClass(ClosedSendChannelException, 'ClosedSendChannelException', VOID, IllegalStateException);
  initMetadataForClass(ChannelCoroutine, 'ChannelCoroutine', VOID, AbstractCoroutine, [Channel], [1, 0]);
  initMetadataForClass(ConflatedBufferedChannel, 'ConflatedBufferedChannel', VOID, BufferedChannel, VOID, [1, 0]);
  initMetadataForInterface(ProducerScope, 'ProducerScope', VOID, VOID, [CoroutineScope, SendChannel], [1]);
  initMetadataForClass(ProducerCoroutine, 'ProducerCoroutine', VOID, ChannelCoroutine, [ProducerScope], [1, 0]);
  initMetadataForClass(SegmentOrClosed, 'SegmentOrClosed');
  initMetadataForObject(ExceptionSuccessfullyProcessed, 'ExceptionSuccessfullyProcessed', VOID, Exception);
  initMetadataForClass(DispatchedContinuation, 'DispatchedContinuation', VOID, DispatchedTask, [Continuation]);
  initMetadataForClass(DispatchException, 'DispatchException', VOID, Exception);
  initMetadataForClass(UndeliveredElementException, 'UndeliveredElementException', VOID, RuntimeException);
  initMetadataForClass(ContextScope, 'ContextScope', VOID, VOID, [CoroutineScope]);
  initMetadataForClass(Symbol, 'Symbol');
  initMetadataForInterface(SelectInstance, 'SelectInstance');
  initMetadataForClass(SelectImplementation$ClauseData, 'ClauseData', VOID, VOID, VOID, [1]);
  initMetadataForClass(SelectImplementation, 'SelectImplementation', VOID, VOID, [CancelHandler, SelectInstance, Waiter], [0, 2]);
  initMetadataForClass(TrySelectDetailedResult, 'TrySelectDetailedResult', VOID, Enum);
  initMetadataForClass(SetTimeoutBasedDispatcher, 'SetTimeoutBasedDispatcher', VOID, CoroutineDispatcher, [Delay], [1]);
  initMetadataForObject(NodeDispatcher, 'NodeDispatcher', VOID, SetTimeoutBasedDispatcher, VOID, [1]);
  initMetadataForClass(MessageQueue, 'MessageQueue', VOID, VOID, [KtMutableList]);
  initMetadataForClass(ScheduledMessageQueue, 'ScheduledMessageQueue', VOID, MessageQueue);
  initMetadataForClass(WindowMessageQueue, 'WindowMessageQueue', VOID, MessageQueue);
  initMetadataForObject(Dispatchers, 'Dispatchers');
  initMetadataForClass(JsMainDispatcher, 'JsMainDispatcher', VOID, MainCoroutineDispatcher);
  initMetadataForClass(JobCancellationException, 'JobCancellationException', VOID, CancellationException);
  initMetadataForClass(DiagnosticCoroutineContextException, 'DiagnosticCoroutineContextException', VOID, RuntimeException);
  initMetadataForClass(ListClosed, 'ListClosed', VOID, LockFreeLinkedListNode);
  initMetadataForClass(CommonThreadLocal, 'CommonThreadLocal', CommonThreadLocal);
  initMetadataForClass(UnconfinedEventLoop, 'UnconfinedEventLoop', UnconfinedEventLoop, EventLoop);
  initMetadataForObject(SetTimeoutDispatcher, 'SetTimeoutDispatcher', VOID, SetTimeoutBasedDispatcher, VOID, [1]);
  initMetadataForClass(ClearTimeout, 'ClearTimeout', VOID, VOID, [CancelHandler, DisposableHandle]);
  initMetadataForClass(WindowDispatcher$WindowClearTimeout, 'WindowClearTimeout', VOID, ClearTimeout);
  initMetadataForClass(WindowDispatcher, 'WindowDispatcher', VOID, CoroutineDispatcher, [Delay], [1]);
  //endregion
  var AbstractCoroutine$static_init_state;
  function AbstractCoroutine$static_init() {
    var state = AbstractCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(AbstractCoroutine);
    }
    AbstractCoroutine$static_init_state = 0;
    try {
      JobSupport$static_init();
    } catch ($p) {
      var reason = $p;
      AbstractCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function AbstractCoroutine(parentContext, initParentJob, active) {
    AbstractCoroutine$static_init();
    JobSupport.call(this, active);
    if (initParentJob) {
      this.h1p(parentContext.m9(Job$Key$instance));
    }
    this.k1p_1 = parentContext.og(this);
  }
  protoOf(AbstractCoroutine).f9 = function () {
    return this.k1p_1;
  };
  protoOf(AbstractCoroutine).l1p = function () {
    return this.k1p_1;
  };
  protoOf(AbstractCoroutine).m1p = function () {
    return protoOf(JobSupport).m1p.call(this);
  };
  protoOf(AbstractCoroutine).n1p = function (value) {
  };
  protoOf(AbstractCoroutine).o1p = function (cause, handled) {
  };
  protoOf(AbstractCoroutine).p1p = function () {
    return get_classSimpleName(this) + ' was cancelled';
  };
  protoOf(AbstractCoroutine).q1p = function (state) {
    if (state instanceof CompletedExceptionally) {
      this.o1p(state.r1p_1, state.t1p());
    } else {
      this.n1p(state);
    }
  };
  protoOf(AbstractCoroutine).k9 = function (result) {
    var state = this.u1p(toState_0(result));
    if (state === get_COMPLETING_WAITING_CHILDREN())
      return Unit$instance;
    this.v1p(state);
  };
  protoOf(AbstractCoroutine).v1p = function (state) {
    return this.w1p(state);
  };
  protoOf(AbstractCoroutine).x1p = function (exception) {
    handleCoroutineException(this.k1p_1, exception);
  };
  protoOf(AbstractCoroutine).y1p = function () {
    var tmp0_elvis_lhs = get_coroutineName(this.k1p_1);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return protoOf(JobSupport).y1p.call(this);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var coroutineName = tmp;
    return '"' + coroutineName + '":' + protoOf(JobSupport).y1p.call(this);
  };
  protoOf(AbstractCoroutine).z1p = function (start, receiver, block) {
    start.c1q(block, receiver, this);
  };
  function launch(_this__u8e3s4, context, start, block) {
    context = context === VOID ? EmptyCoroutineContext$instance : context;
    start = start === VOID ? CoroutineStart$DEFAULT$getInstance() : start;
    var newContext = newCoroutineContext(_this__u8e3s4, context);
    var coroutine = start.k1r() ? new LazyStandaloneCoroutine(newContext, block) : new StandaloneCoroutine(newContext, true);
    coroutine.z1p(start, coroutine, block);
    return coroutine;
  }
  function async(_this__u8e3s4, context, start, block) {
    context = context === VOID ? EmptyCoroutineContext$instance : context;
    start = start === VOID ? CoroutineStart$DEFAULT$getInstance() : start;
    var newContext = newCoroutineContext(_this__u8e3s4, context);
    var coroutine = start.k1r() ? new LazyDeferredCoroutine(newContext, block) : new DeferredCoroutine(newContext, true);
    coroutine.z1p(start, coroutine, block);
    return coroutine;
  }
  var StandaloneCoroutine$static_init_state;
  function StandaloneCoroutine$static_init() {
    var state = StandaloneCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(StandaloneCoroutine);
    }
    StandaloneCoroutine$static_init_state = 0;
    try {
      AbstractCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      StandaloneCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function StandaloneCoroutine(parentContext, active) {
    StandaloneCoroutine$static_init();
    AbstractCoroutine.call(this, parentContext, true, active);
  }
  protoOf(StandaloneCoroutine).h1r = function (exception) {
    handleCoroutineException(this.k1p_1, exception);
    return true;
  };
  var LazyStandaloneCoroutine$static_init_state;
  function LazyStandaloneCoroutine$static_init() {
    var state = LazyStandaloneCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LazyStandaloneCoroutine);
    }
    LazyStandaloneCoroutine$static_init_state = 0;
    try {
      StandaloneCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      LazyStandaloneCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function LazyStandaloneCoroutine(parentContext, block) {
    LazyStandaloneCoroutine$static_init();
    StandaloneCoroutine.call(this, parentContext, false);
    this.r1r_1 = createCoroutineUnintercepted(block, this, this);
  }
  protoOf(LazyStandaloneCoroutine).j1q = function () {
    startCoroutineCancellable_1(this.r1r_1, this);
  };
  var DeferredCoroutine$static_init_state;
  function DeferredCoroutine$static_init() {
    var state = DeferredCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(DeferredCoroutine);
    }
    DeferredCoroutine$static_init_state = 0;
    try {
      AbstractCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      DeferredCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function DeferredCoroutine$$awaitCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.a1s_1 = _this__u8e3s4;
  }
  protoOf(DeferredCoroutine$$awaitCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.z8_1 = 1;
            suspendResult = this.a1s_1.j1r(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 2) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function DeferredCoroutine(parentContext, active) {
    DeferredCoroutine$static_init();
    AbstractCoroutine.call(this, parentContext, true, active);
  }
  protoOf(DeferredCoroutine).e1s = function ($completion) {
    return (new DeferredCoroutine$$awaitCOROUTINE$(this, $completion)).h9();
  };
  var LazyDeferredCoroutine$static_init_state;
  function LazyDeferredCoroutine$static_init() {
    var state = LazyDeferredCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LazyDeferredCoroutine);
    }
    LazyDeferredCoroutine$static_init_state = 0;
    try {
      DeferredCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      LazyDeferredCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function LazyDeferredCoroutine(parentContext, block) {
    LazyDeferredCoroutine$static_init();
    DeferredCoroutine.call(this, parentContext, false);
    this.i1s_1 = createCoroutineUnintercepted(block, this, this);
  }
  protoOf(LazyDeferredCoroutine).j1q = function () {
    startCoroutineCancellable_1(this.i1s_1, this);
  };
  function CancellableContinuation() {
  }
  function invokeOnCancellation(_this__u8e3s4, handler) {
    var tmp;
    if (_this__u8e3s4 instanceof CancellableContinuationImpl) {
      _this__u8e3s4.t1s(handler);
      tmp = Unit$instance;
    } else {
      throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$('third-party implementation of CancellableContinuation is not supported');
    }
    return tmp;
  }
  function disposeOnCancellation(_this__u8e3s4, handle) {
    return invokeOnCancellation(_this__u8e3s4, new DisposeOnCancel(handle));
  }
  function DisposeOnCancel(handle) {
    this.u1s_1 = handle;
  }
  protoOf(DisposeOnCancel).v1s = function (cause) {
    return this.u1s_1.w1s();
  };
  protoOf(DisposeOnCancel).toString = function () {
    return 'DisposeOnCancel[' + toString(this.u1s_1) + ']';
  };
  function getOrCreateCancellableContinuation(delegate) {
    if (!(delegate instanceof DispatchedContinuation)) {
      return new CancellableContinuationImpl(delegate, 1);
    }
    var tmp0_safe_receiver = delegate.d1t();
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (tmp0_safe_receiver.e1t()) {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp1_elvis_lhs = tmp;
    var tmp_1;
    if (tmp1_elvis_lhs == null) {
      return new CancellableContinuationImpl(delegate, 2);
    } else {
      tmp_1 = tmp1_elvis_lhs;
    }
    return tmp_1;
  }
  function get_RESUME_TOKEN() {
    _init_properties_CancellableContinuationImpl_kt__6rrtdd();
    return RESUME_TOKEN;
  }
  var RESUME_TOKEN;
  function CancelHandler$UserSupplied(handler) {
    this.f1t_1 = handler;
  }
  protoOf(CancelHandler$UserSupplied).v1s = function (cause) {
    this.f1t_1(cause);
  };
  protoOf(CancelHandler$UserSupplied).toString = function () {
    return 'CancelHandler.UserSupplied[' + get_classSimpleName(this.f1t_1) + '@' + get_hexAddress(this) + ']';
  };
  function CancelHandler() {
  }
  function CancellableContinuationImpl$_get_parentHandle__vcyp5m($this) {
    return $this.s1s_1.kotlinx$atomicfu$value;
  }
  function CancellableContinuationImpl$_get_stateDebugRepresentation__t336t9($this) {
    var tmp0_subject = $this.f1q();
    var tmp;
    if (!(tmp0_subject == null) && isInterface(tmp0_subject, NotCompleted)) {
      tmp = 'Active';
    } else {
      if (tmp0_subject instanceof CancelledContinuation) {
        tmp = 'Cancelled';
      } else {
        tmp = 'Completed';
      }
    }
    return tmp;
  }
  function CancellableContinuationImpl$isReusable($this) {
    var tmp;
    if (get_isReusableMode($this.h1t_1)) {
      var tmp_0 = $this.o1s_1;
      tmp = (tmp_0 instanceof DispatchedContinuation ? tmp_0 : THROW_CCE()).g1t();
    } else {
      tmp = false;
    }
    return tmp;
  }
  function CancellableContinuationImpl$cancelLater($this, cause) {
    if (!CancellableContinuationImpl$isReusable($this))
      return false;
    var tmp = $this.o1s_1;
    var dispatched = tmp instanceof DispatchedContinuation ? tmp : THROW_CCE();
    return dispatched.i1t(cause);
  }
  function CancellableContinuationImpl$callSegmentOnCancellation($this, segment, cause) {
    // Inline function 'kotlinx.coroutines.index' call
    var index = $this.q1s_1.kotlinx$atomicfu$value & 536870911;
    // Inline function 'kotlin.check' call
    if (!!(index === 536870911)) {
      var message = 'The index for Segment.onCancellation(..) is broken';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    // Inline function 'kotlinx.coroutines.CancellableContinuationImpl.callCancelHandlerSafely' call
    try {
      segment.n1t(index, cause, $this.f9());
    } catch ($p) {
      if ($p instanceof Error) {
        var ex = $p;
        handleCoroutineException($this.f9(), new CompletionHandlerException('Exception in invokeOnCancellation handler for ' + $this.toString(), ex));
      } else {
        throw $p;
      }
    }
  }
  function CancellableContinuationImpl$trySuspend($this) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.q1s_1;
    while (true) {
      var cur = this_0.kotlinx$atomicfu$value;
      // Inline function 'kotlinx.coroutines.decision' call
      switch (cur >> 29) {
        case 0:
          // Inline function 'kotlinx.coroutines.index' call

          // Inline function 'kotlinx.coroutines.decisionAndIndex' call

          var tmp$ret$4 = (1 << 29) + (cur & 536870911) | 0;
          if ($this.q1s_1.atomicfu$compareAndSet(cur, tmp$ret$4))
            return true;
          break;
        case 2:
          return false;
        default:
          // Inline function 'kotlin.error' call

          var message = 'Already suspended';
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      }
    }
  }
  function CancellableContinuationImpl$tryResume($this) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.q1s_1;
    while (true) {
      var cur = this_0.kotlinx$atomicfu$value;
      // Inline function 'kotlinx.coroutines.decision' call
      switch (cur >> 29) {
        case 0:
          // Inline function 'kotlinx.coroutines.index' call

          // Inline function 'kotlinx.coroutines.decisionAndIndex' call

          var tmp$ret$4 = (2 << 29) + (cur & 536870911) | 0;
          if ($this.q1s_1.atomicfu$compareAndSet(cur, tmp$ret$4))
            return true;
          break;
        case 1:
          return false;
        default:
          // Inline function 'kotlin.error' call

          var message = 'Already resumed';
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      }
    }
  }
  function CancellableContinuationImpl$installParentHandle($this) {
    var tmp0_elvis_lhs = $this.f9().m9(Job$Key$instance);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var parent = tmp;
    var handle = invokeOnCompletion(parent, VOID, new ChildContinuation($this));
    $this.s1s_1.atomicfu$compareAndSet(null, handle);
    return handle;
  }
  function CancellableContinuationImpl$invokeOnCancellationImpl($this, handler) {
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.r1s_1;
    while (true) {
      var state = this_0.kotlinx$atomicfu$value;
      if (state instanceof Active) {
        if ($this.r1s_1.atomicfu$compareAndSet(state, handler))
          return Unit$instance;
      } else {
        var tmp;
        if (!(state == null) && isInterface(state, CancelHandler)) {
          tmp = true;
        } else {
          tmp = state instanceof Segment;
        }
        if (tmp) {
          CancellableContinuationImpl$multipleHandlersError($this, handler, state);
        } else {
          if (state instanceof CompletedExceptionally) {
            if (!state.w1t()) {
              CancellableContinuationImpl$multipleHandlersError($this, handler, state);
            }
            if (state instanceof CancelledContinuation) {
              var tmp1_safe_receiver = state instanceof CompletedExceptionally ? state : null;
              var cause = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.r1p_1;
              if (isInterface(handler, CancelHandler)) {
                $this.t1t(handler, cause);
              } else {
                var segment = handler instanceof Segment ? handler : THROW_CCE();
                CancellableContinuationImpl$callSegmentOnCancellation($this, segment, cause);
              }
            }
            return Unit$instance;
          } else {
            if (state instanceof CompletedContinuation) {
              if (!(state.p1t_1 == null)) {
                CancellableContinuationImpl$multipleHandlersError($this, handler, state);
              }
              if (handler instanceof Segment)
                return Unit$instance;
              if (!isInterface(handler, CancelHandler))
                THROW_CCE();
              if (state.u1t()) {
                $this.t1t(handler, state.s1t_1);
                return Unit$instance;
              }
              var update = state.v1t(VOID, handler);
              if ($this.r1s_1.atomicfu$compareAndSet(state, update))
                return Unit$instance;
            } else {
              if (handler instanceof Segment)
                return Unit$instance;
              if (!isInterface(handler, CancelHandler))
                THROW_CCE();
              var update_0 = new CompletedContinuation(state, handler);
              if ($this.r1s_1.atomicfu$compareAndSet(state, update_0))
                return Unit$instance;
            }
          }
        }
      }
    }
  }
  function CancellableContinuationImpl$multipleHandlersError($this, handler, state) {
    // Inline function 'kotlin.error' call
    var message = "It's prohibited to register multiple handlers, tried to register " + toString(handler) + ', already has ' + toString_0(state);
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  }
  function CancellableContinuationImpl$dispatchResume($this, mode) {
    if (CancellableContinuationImpl$tryResume($this))
      return Unit$instance;
    dispatch($this, mode);
  }
  function CancellableContinuationImpl$resumedState($this, state, proposedUpdate, resumeMode, onCancellation, idempotent) {
    var tmp;
    if (proposedUpdate instanceof CompletedExceptionally) {
      // Inline function 'kotlinx.coroutines.assert' call
      // Inline function 'kotlinx.coroutines.assert' call
      tmp = proposedUpdate;
    } else {
      if (!get_isCancellableMode(resumeMode) && idempotent == null) {
        tmp = proposedUpdate;
      } else {
        var tmp_0;
        var tmp_1;
        if (!(onCancellation == null)) {
          tmp_1 = true;
        } else {
          tmp_1 = isInterface(state, CancelHandler);
        }
        if (tmp_1) {
          tmp_0 = true;
        } else {
          tmp_0 = !(idempotent == null);
        }
        if (tmp_0) {
          tmp = new CompletedContinuation(proposedUpdate, isInterface(state, CancelHandler) ? state : null, onCancellation, idempotent);
        } else {
          tmp = proposedUpdate;
        }
      }
    }
    return tmp;
  }
  function CancellableContinuationImpl$tryResumeImpl($this, proposedUpdate, idempotent, onCancellation) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.r1s_1;
    while (true) {
      var tmp0 = this_0.kotlinx$atomicfu$value;
      $l$block: {
        if (!(tmp0 == null) && isInterface(tmp0, NotCompleted)) {
          var update = CancellableContinuationImpl$resumedState($this, tmp0, proposedUpdate, $this.h1t_1, onCancellation, idempotent);
          if (!$this.r1s_1.atomicfu$compareAndSet(tmp0, update)) {
            break $l$block;
          }
          CancellableContinuationImpl$detachChildIfNonReusable($this);
          return get_RESUME_TOKEN();
        } else {
          if (tmp0 instanceof CompletedContinuation) {
            var tmp;
            if (!(idempotent == null) && tmp0.r1t_1 === idempotent) {
              // Inline function 'kotlinx.coroutines.assert' call
              tmp = get_RESUME_TOKEN();
            } else {
              tmp = null;
            }
            return tmp;
          } else {
            return null;
          }
        }
      }
    }
  }
  function CancellableContinuationImpl$alreadyResumedError($this, proposedUpdate) {
    // Inline function 'kotlin.error' call
    var message = 'Already resumed, but proposed with update ' + toString_0(proposedUpdate);
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  }
  function CancellableContinuationImpl$detachChildIfNonReusable($this) {
    if (!CancellableContinuationImpl$isReusable($this)) {
      $this.x1t();
    }
  }
  function CancellableContinuationImpl(delegate, resumeMode) {
    DispatchedTask.call(this, resumeMode);
    this.o1s_1 = delegate;
    // Inline function 'kotlinx.coroutines.assert' call
    this.p1s_1 = this.o1s_1.f9();
    // Inline function 'kotlinx.coroutines.decisionAndIndex' call
    var tmp$ret$1 = (0 << 29) + 536870911 | 0;
    this.q1s_1 = atomic$int$1(tmp$ret$1);
    this.r1s_1 = atomic$ref$1(Active$instance);
    this.s1s_1 = atomic$ref$1(null);
  }
  protoOf(CancellableContinuationImpl).y1t = function () {
    return this.o1s_1;
  };
  protoOf(CancellableContinuationImpl).f9 = function () {
    return this.p1s_1;
  };
  protoOf(CancellableContinuationImpl).f1q = function () {
    return this.r1s_1.kotlinx$atomicfu$value;
  };
  protoOf(CancellableContinuationImpl).g1q = function () {
    var tmp = this.f1q();
    return !(!(tmp == null) && isInterface(tmp, NotCompleted));
  };
  protoOf(CancellableContinuationImpl).h1q = function () {
    return this.f1q() instanceof CancelledContinuation;
  };
  protoOf(CancellableContinuationImpl).z1t = function () {
    var tmp0_elvis_lhs = CancellableContinuationImpl$installParentHandle(this);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit$instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var handle = tmp;
    if (this.g1q()) {
      handle.w1s();
      this.s1s_1.kotlinx$atomicfu$value = NonDisposableHandle$instance;
    }
  };
  protoOf(CancellableContinuationImpl).e1t = function () {
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.coroutines.assert' call
    var state = this.r1s_1.kotlinx$atomicfu$value;
    // Inline function 'kotlinx.coroutines.assert' call
    var tmp;
    if (state instanceof CompletedContinuation) {
      tmp = !(state.r1t_1 == null);
    } else {
      tmp = false;
    }
    if (tmp) {
      this.x1t();
      return false;
    }
    // Inline function 'kotlinx.coroutines.decisionAndIndex' call
    this.q1s_1.kotlinx$atomicfu$value = (0 << 29) + 536870911 | 0;
    this.r1s_1.kotlinx$atomicfu$value = Active$instance;
    return true;
  };
  protoOf(CancellableContinuationImpl).a1u = function () {
    return this.f1q();
  };
  protoOf(CancellableContinuationImpl).b1u = function (takenState, cause) {
    var tmp$ret$0;
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.r1s_1;
    while (true) {
      var state = this_0.kotlinx$atomicfu$value;
      if (!(state == null) && isInterface(state, NotCompleted)) {
        // Inline function 'kotlin.error' call
        var message = 'Not completed';
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      } else {
        if (state instanceof CompletedExceptionally)
          return Unit$instance;
        else {
          if (state instanceof CompletedContinuation) {
            // Inline function 'kotlin.check' call
            if (!!state.u1t()) {
              var message_0 = 'Must be called at most once';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
            }
            var update = state.v1t(VOID, VOID, VOID, VOID, cause);
            if (this.r1s_1.atomicfu$compareAndSet(state, update)) {
              state.c1u(this, cause);
              return Unit$instance;
            }
          } else {
            if (this.r1s_1.atomicfu$compareAndSet(state, new CompletedContinuation(state, VOID, VOID, VOID, cause))) {
              return Unit$instance;
            }
          }
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(CancellableContinuationImpl).d1u = function (cause) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.r1s_1;
    while (true) {
      var tmp0 = this_0.kotlinx$atomicfu$value;
      $l$block: {
        if (!(!(tmp0 == null) && isInterface(tmp0, NotCompleted)))
          return false;
        var tmp;
        if (isInterface(tmp0, CancelHandler)) {
          tmp = true;
        } else {
          tmp = tmp0 instanceof Segment;
        }
        var update = new CancelledContinuation(this, cause, tmp);
        if (!this.r1s_1.atomicfu$compareAndSet(tmp0, update)) {
          break $l$block;
        }
        if (isInterface(tmp0, CancelHandler)) {
          this.t1t(tmp0, cause);
        } else {
          if (tmp0 instanceof Segment) {
            CancellableContinuationImpl$callSegmentOnCancellation(this, tmp0, cause);
          }
        }
        CancellableContinuationImpl$detachChildIfNonReusable(this);
        CancellableContinuationImpl$dispatchResume(this, this.h1t_1);
        return true;
      }
    }
  };
  protoOf(CancellableContinuationImpl).e1u = function (cause) {
    if (CancellableContinuationImpl$cancelLater(this, cause))
      return Unit$instance;
    this.d1u(cause);
    CancellableContinuationImpl$detachChildIfNonReusable(this);
  };
  protoOf(CancellableContinuationImpl).t1t = function (handler, cause) {
    // Inline function 'kotlinx.coroutines.CancellableContinuationImpl.callCancelHandlerSafely' call
    try {
      handler.v1s(cause);
    } catch ($p) {
      if ($p instanceof Error) {
        var ex = $p;
        handleCoroutineException(this.f9(), new CompletionHandlerException('Exception in invokeOnCancellation handler for ' + this.toString(), ex));
      } else {
        throw $p;
      }
    }
    return Unit$instance;
  };
  protoOf(CancellableContinuationImpl).f1u = function (onCancellation, cause, value) {
    try {
      onCancellation(cause, value, this.f9());
    } catch ($p) {
      if ($p instanceof Error) {
        var ex = $p;
        handleCoroutineException(this.f9(), new CompletionHandlerException('Exception in resume onCancellation handler for ' + this.toString(), ex));
      } else {
        throw $p;
      }
    }
  };
  protoOf(CancellableContinuationImpl).g1u = function (parent) {
    return parent.k1q();
  };
  protoOf(CancellableContinuationImpl).h1u = function () {
    var isReusable = CancellableContinuationImpl$isReusable(this);
    if (CancellableContinuationImpl$trySuspend(this)) {
      if (CancellableContinuationImpl$_get_parentHandle__vcyp5m(this) == null) {
        CancellableContinuationImpl$installParentHandle(this);
      }
      if (isReusable) {
        this.i1u();
      }
      return get_COROUTINE_SUSPENDED();
    }
    if (isReusable) {
      this.i1u();
    }
    var state = this.f1q();
    if (state instanceof CompletedExceptionally)
      throw recoverStackTrace(state.r1p_1, this);
    if (get_isCancellableMode(this.h1t_1)) {
      var job = this.f9().m9(Job$Key$instance);
      if (!(job == null) && !job.m1p()) {
        var cause = job.k1q();
        this.b1u(state, cause);
        throw recoverStackTrace(cause, this);
      }
    }
    return this.j1u(state);
  };
  protoOf(CancellableContinuationImpl).i1u = function () {
    var tmp = this.o1s_1;
    var tmp0_safe_receiver = tmp instanceof DispatchedContinuation ? tmp : null;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.k1u(this);
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return Unit$instance;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var cancellationCause = tmp_0;
    this.x1t();
    this.d1u(cancellationCause);
  };
  protoOf(CancellableContinuationImpl).k9 = function (result) {
    return this.l1u(toState(result, this), this.h1t_1);
  };
  protoOf(CancellableContinuationImpl).m1u = function (value, onCancellation) {
    return this.n1u(value, this.h1t_1, onCancellation);
  };
  protoOf(CancellableContinuationImpl).o1u = function (segment, index) {
    var tmp0 = this.q1s_1;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.update' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        // Inline function 'kotlinx.coroutines.index' call
        // Inline function 'kotlin.check' call
        if (!((cur & 536870911) === 536870911)) {
          var message = 'invokeOnCancellation should be called at most once';
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
        // Inline function 'kotlinx.coroutines.decision' call
        // Inline function 'kotlinx.coroutines.decisionAndIndex' call
        var upd = (cur >> 29 << 29) + index | 0;
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          break $l$block;
        }
      }
    }
    CancellableContinuationImpl$invokeOnCancellationImpl(this, segment);
  };
  protoOf(CancellableContinuationImpl).l1s = function (handler) {
    return invokeOnCancellation(this, new CancelHandler$UserSupplied(handler));
  };
  protoOf(CancellableContinuationImpl).t1s = function (handler) {
    return CancellableContinuationImpl$invokeOnCancellationImpl(this, handler);
  };
  protoOf(CancellableContinuationImpl).n1u = function (proposedUpdate, resumeMode, onCancellation) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.r1s_1;
    while (true) {
      var tmp0 = this_0.kotlinx$atomicfu$value;
      $l$block: {
        if (!(tmp0 == null) && isInterface(tmp0, NotCompleted)) {
          var update = CancellableContinuationImpl$resumedState(this, tmp0, proposedUpdate, resumeMode, onCancellation, null);
          if (!this.r1s_1.atomicfu$compareAndSet(tmp0, update)) {
            break $l$block;
          }
          CancellableContinuationImpl$detachChildIfNonReusable(this);
          CancellableContinuationImpl$dispatchResume(this, resumeMode);
          return Unit$instance;
        } else {
          if (tmp0 instanceof CancelledContinuation) {
            if (tmp0.s1u()) {
              if (onCancellation == null)
                null;
              else {
                // Inline function 'kotlin.let' call
                this.f1u(onCancellation, tmp0.r1p_1, proposedUpdate);
              }
              return Unit$instance;
            }
          }
        }
        CancellableContinuationImpl$alreadyResumedError(this, proposedUpdate);
      }
    }
  };
  protoOf(CancellableContinuationImpl).l1u = function (proposedUpdate, resumeMode, onCancellation, $super) {
    onCancellation = onCancellation === VOID ? null : onCancellation;
    var tmp;
    if ($super === VOID) {
      this.n1u(proposedUpdate, resumeMode, onCancellation);
      tmp = Unit$instance;
    } else {
      tmp = $super.n1u.call(this, proposedUpdate, resumeMode, onCancellation);
    }
    return tmp;
  };
  protoOf(CancellableContinuationImpl).x1t = function () {
    var tmp0_elvis_lhs = CancellableContinuationImpl$_get_parentHandle__vcyp5m(this);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit$instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var handle = tmp;
    handle.w1s();
    this.s1s_1.kotlinx$atomicfu$value = NonDisposableHandle$instance;
  };
  protoOf(CancellableContinuationImpl).j1s = function (value, idempotent, onCancellation) {
    return CancellableContinuationImpl$tryResumeImpl(this, value, idempotent, onCancellation);
  };
  protoOf(CancellableContinuationImpl).k1s = function (token) {
    // Inline function 'kotlinx.coroutines.assert' call
    CancellableContinuationImpl$dispatchResume(this, this.h1t_1);
  };
  protoOf(CancellableContinuationImpl).m1s = function (_this__u8e3s4, value) {
    var tmp = this.o1s_1;
    var dc = tmp instanceof DispatchedContinuation ? tmp : null;
    var tmp_0;
    if ((dc == null ? null : dc.y1s_1) === _this__u8e3s4) {
      tmp_0 = 4;
    } else {
      tmp_0 = this.h1t_1;
    }
    this.l1u(value, tmp_0);
  };
  protoOf(CancellableContinuationImpl).j1u = function (state) {
    var tmp;
    if (state instanceof CompletedContinuation) {
      tmp = state.o1t_1;
    } else {
      tmp = state;
    }
    return tmp;
  };
  protoOf(CancellableContinuationImpl).t1u = function (state) {
    var tmp0_safe_receiver = protoOf(DispatchedTask).t1u.call(this, state);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = recoverStackTrace(tmp0_safe_receiver, this.o1s_1);
    }
    return tmp;
  };
  protoOf(CancellableContinuationImpl).toString = function () {
    return this.u1u() + '(' + toDebugString(this.o1s_1) + '){' + CancellableContinuationImpl$_get_stateDebugRepresentation__t336t9(this) + '}@' + get_hexAddress(this);
  };
  protoOf(CancellableContinuationImpl).u1u = function () {
    return 'CancellableContinuation';
  };
  function NotCompleted() {
  }
  var Active$instance;
  function Active() {
  }
  protoOf(Active).toString = function () {
    return 'Active';
  };
  function CompletedContinuation(result, cancelHandler, onCancellation, idempotentResume, cancelCause) {
    cancelHandler = cancelHandler === VOID ? null : cancelHandler;
    onCancellation = onCancellation === VOID ? null : onCancellation;
    idempotentResume = idempotentResume === VOID ? null : idempotentResume;
    cancelCause = cancelCause === VOID ? null : cancelCause;
    this.o1t_1 = result;
    this.p1t_1 = cancelHandler;
    this.q1t_1 = onCancellation;
    this.r1t_1 = idempotentResume;
    this.s1t_1 = cancelCause;
  }
  protoOf(CompletedContinuation).u1t = function () {
    return !(this.s1t_1 == null);
  };
  protoOf(CompletedContinuation).c1u = function (cont, cause) {
    var tmp0_safe_receiver = this.p1t_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      cont.t1t(tmp0_safe_receiver, cause);
    }
    var tmp1_safe_receiver = this.q1t_1;
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      cont.f1u(tmp1_safe_receiver, cause, this.o1t_1);
    }
  };
  protoOf(CompletedContinuation).x1u = function (result, cancelHandler, onCancellation, idempotentResume, cancelCause) {
    return new CompletedContinuation(result, cancelHandler, onCancellation, idempotentResume, cancelCause);
  };
  protoOf(CompletedContinuation).v1t = function (result, cancelHandler, onCancellation, idempotentResume, cancelCause, $super) {
    result = result === VOID ? this.o1t_1 : result;
    cancelHandler = cancelHandler === VOID ? this.p1t_1 : cancelHandler;
    onCancellation = onCancellation === VOID ? this.q1t_1 : onCancellation;
    idempotentResume = idempotentResume === VOID ? this.r1t_1 : idempotentResume;
    cancelCause = cancelCause === VOID ? this.s1t_1 : cancelCause;
    return $super === VOID ? this.x1u(result, cancelHandler, onCancellation, idempotentResume, cancelCause) : $super.x1u.call(this, result, cancelHandler, onCancellation, idempotentResume, cancelCause);
  };
  protoOf(CompletedContinuation).toString = function () {
    return 'CompletedContinuation(' + 'result=' + toString_0(this.o1t_1) + ', ' + 'cancelHandler=' + toString_0(this.p1t_1) + ', ' + 'onCancellation=' + toString_0(this.q1t_1) + ', ' + 'idempotentResume=' + toString_0(this.r1t_1) + ', ' + 'cancelCause=' + toString_0(this.s1t_1) + ')';
  };
  protoOf(CompletedContinuation).hashCode = function () {
    var result = this.o1t_1 == null ? 0 : hashCode(this.o1t_1);
    result = imul(result, 31) + (this.p1t_1 == null ? 0 : hashCode(this.p1t_1)) | 0;
    result = imul(result, 31) + (this.q1t_1 == null ? 0 : hashCode(this.q1t_1)) | 0;
    result = imul(result, 31) + (this.r1t_1 == null ? 0 : hashCode(this.r1t_1)) | 0;
    result = imul(result, 31) + (this.s1t_1 == null ? 0 : hashCode(this.s1t_1)) | 0;
    return result;
  };
  protoOf(CompletedContinuation).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CompletedContinuation))
      return false;
    if (!equals(this.o1t_1, other.o1t_1))
      return false;
    if (!equals(this.p1t_1, other.p1t_1))
      return false;
    if (!equals(this.q1t_1, other.q1t_1))
      return false;
    if (!equals(this.r1t_1, other.r1t_1))
      return false;
    if (!equals(this.s1t_1, other.s1t_1))
      return false;
    return true;
  };
  function ChildContinuation(child) {
    JobNode.call(this);
    this.c1v_1 = child;
  }
  protoOf(ChildContinuation).d1v = function () {
    return true;
  };
  protoOf(ChildContinuation).v1s = function (cause) {
    this.c1v_1.e1u(this.c1v_1.g1u(this.i1v()));
  };
  var properties_initialized_CancellableContinuationImpl_kt_xtzb03;
  function _init_properties_CancellableContinuationImpl_kt__6rrtdd() {
    var state = properties_initialized_CancellableContinuationImpl_kt_xtzb03;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_CancellableContinuationImpl_kt_xtzb03 = 0;
    try {
      RESUME_TOKEN = new Symbol('RESUME_TOKEN');
    } catch ($p) {
      var reason = $p;
      properties_initialized_CancellableContinuationImpl_kt_xtzb03 = 2;
      staticInitializationFailure(reason);
    }
  }
  function CompletableDeferred(parent) {
    parent = parent === VOID ? null : parent;
    return new CompletableDeferredImpl(parent);
  }
  var CompletableDeferredImpl$static_init_state;
  function CompletableDeferredImpl$static_init() {
    var state = CompletableDeferredImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(CompletableDeferredImpl);
    }
    CompletableDeferredImpl$static_init_state = 0;
    try {
      JobSupport$static_init();
    } catch ($p) {
      var reason = $p;
      CompletableDeferredImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function CompletableDeferredImpl$$awaitCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.y1v_1 = _this__u8e3s4;
  }
  protoOf(CompletableDeferredImpl$$awaitCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.z8_1 = 1;
            suspendResult = this.y1v_1.j1r(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 2) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function CompletableDeferredImpl(parent) {
    CompletableDeferredImpl$static_init();
    JobSupport.call(this, true);
    this.h1p(parent);
  }
  protoOf(CompletableDeferredImpl).t1q = function () {
    return true;
  };
  protoOf(CompletableDeferredImpl).e1s = function ($completion) {
    return (new CompletableDeferredImpl$$awaitCOROUTINE$(this, $completion)).h9();
  };
  protoOf(CompletableDeferredImpl).b1w = function (value) {
    return this.c1r(value);
  };
  protoOf(CompletableDeferredImpl).c1w = function (exception) {
    return this.c1r(new CompletedExceptionally(exception));
  };
  function CompletableJob() {
  }
  function recoverResult(state, uCont) {
    var tmp;
    if (state instanceof CompletedExceptionally) {
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = recoverStackTrace(state.r1p_1, uCont);
      tmp = Result$__init__impl__6qmjmw(createFailure(exception));
    } else {
      // Inline function 'kotlin.Result$Companion.success' call
      tmp = Result$__init__impl__6qmjmw(state);
    }
    return tmp;
  }
  function CompletedExceptionally(cause, handled) {
    handled = handled === VOID ? false : handled;
    this.r1p_1 = cause;
    this.s1p_1 = atomic$boolean$1(handled);
  }
  protoOf(CompletedExceptionally).t1p = function () {
    return this.s1p_1.kotlinx$atomicfu$value;
  };
  protoOf(CompletedExceptionally).w1t = function () {
    return this.s1p_1.atomicfu$compareAndSet(false, true);
  };
  protoOf(CompletedExceptionally).toString = function () {
    return get_classSimpleName(this) + '[' + this.r1p_1.toString() + ']';
  };
  function CancelledContinuation(continuation, cause, handled) {
    CompletedExceptionally.call(this, cause == null ? CancellationException$CancellationException_init_$Create$('Continuation ' + toString(continuation) + ' was cancelled normally') : cause, handled);
    this.r1u_1 = atomic$boolean$1(false);
  }
  protoOf(CancelledContinuation).s1u = function () {
    return this.r1u_1.atomicfu$compareAndSet(false, true);
  };
  function toState(_this__u8e3s4, caller) {
    // Inline function 'kotlin.getOrElse' call
    var exception = Result$exceptionOrNull_impl_zaq091(_this__u8e3s4);
    var tmp;
    if (exception == null) {
      tmp = Result$__get_value__impl__988e58(_this__u8e3s4);
    } else {
      tmp = new CompletedExceptionally(recoverStackTrace(exception, caller));
    }
    return tmp;
  }
  function toState_0(_this__u8e3s4) {
    // Inline function 'kotlin.getOrElse' call
    var exception = Result$exceptionOrNull_impl_zaq091(_this__u8e3s4);
    var tmp;
    if (exception == null) {
      tmp = Result$__get_value__impl__988e58(_this__u8e3s4);
    } else {
      tmp = new CompletedExceptionally(exception);
    }
    return tmp;
  }
  var CoroutineDispatcher$Key$instance;
  function CoroutineDispatcher$Key$getInstance() {
    CoroutineDispatcher$static_init();
    return CoroutineDispatcher$Key$instance;
  }
  function CoroutineDispatcher$Key$CoroutineDispatcher$Key$_init_$lambda_qwfvtn(it) {
    return it instanceof CoroutineDispatcher ? it : null;
  }
  var CoroutineDispatcher$static_init_state;
  function CoroutineDispatcher$static_init() {
    var state = CoroutineDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(CoroutineDispatcher);
    }
    CoroutineDispatcher$static_init_state = 0;
    try {
      if (CoroutineDispatcher$Key$instance == null)
        new CoroutineDispatcher$Key();
    } catch ($p) {
      var reason = $p;
      CoroutineDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function CoroutineDispatcher$Key() {
    CoroutineDispatcher$Key$instance = this;
    AbstractCoroutineContextKey.call(this, ContinuationInterceptor$Key$instance, CoroutineDispatcher$Key$CoroutineDispatcher$Key$_init_$lambda_qwfvtn);
  }
  function CoroutineDispatcher() {
    CoroutineDispatcher$Key$getInstance();
    CoroutineDispatcher$static_init();
    AbstractCoroutineContextElement.call(this, ContinuationInterceptor$Key$instance);
  }
  protoOf(CoroutineDispatcher).f1w = function (context) {
    return true;
  };
  protoOf(CoroutineDispatcher).n9 = function (continuation) {
    return new DispatchedContinuation(this, continuation);
  };
  protoOf(CoroutineDispatcher).o9 = function (continuation) {
    var dispatched = continuation instanceof DispatchedContinuation ? continuation : THROW_CCE();
    dispatched.h1w();
  };
  protoOf(CoroutineDispatcher).toString = function () {
    return get_classSimpleName(this) + '@' + get_hexAddress(this);
  };
  var CoroutineExceptionHandler$Key$instance;
  function CoroutineExceptionHandler$Key() {
  }
  function handleCoroutineException(context, exception) {
    var tmp;
    if (exception instanceof DispatchException) {
      tmp = exception.i1w_1;
    } else {
      tmp = exception;
    }
    var reportException = tmp;
    try {
      var tmp0_safe_receiver = context.m9(CoroutineExceptionHandler$Key$instance);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        tmp0_safe_receiver.j1w(context, reportException);
        return Unit$instance;
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var t = $p;
        handleUncaughtCoroutineException(context, handlerException(reportException, t));
        return Unit$instance;
      } else {
        throw $p;
      }
    }
    handleUncaughtCoroutineException(context, reportException);
  }
  function handlerException(originalException, thrownException) {
    if (originalException === thrownException)
      return originalException;
    // Inline function 'kotlin.apply' call
    var this_0 = RuntimeException$RuntimeException_init_$Create$('Exception while trying to handle coroutine exception', thrownException);
    addSuppressed(this_0, originalException);
    return this_0;
  }
  var CoroutineName$Key$instance;
  function CoroutineName$Key() {
  }
  function CoroutineName(name) {
    AbstractCoroutineContextElement.call(this, CoroutineName$Key$instance);
    this.l1w_1 = name;
  }
  protoOf(CoroutineName).toString = function () {
    return 'CoroutineName(' + this.l1w_1 + ')';
  };
  protoOf(CoroutineName).hashCode = function () {
    return getStringHashCode(this.l1w_1);
  };
  protoOf(CoroutineName).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CoroutineName))
      return false;
    if (!(this.l1w_1 === other.l1w_1))
      return false;
    return true;
  };
  function CoroutineScope() {
  }
  function CoroutineScope_0(context) {
    return new ContextScope(!(context.m9(Job$Key$instance) == null) ? context : context.og(Job_0()));
  }
  function cancel(_this__u8e3s4, cause) {
    cause = cause === VOID ? null : cause;
    var tmp0_elvis_lhs = _this__u8e3s4.l1p().m9(Job$Key$instance);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = 'Scope cannot be cancelled because it does not have a job: ' + toString(_this__u8e3s4);
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var job = tmp;
    job.u1q(cause);
  }
  function cancel_0(_this__u8e3s4, message, cause) {
    cause = cause === VOID ? null : cause;
    return cancel(_this__u8e3s4, CancellationException_0(message, cause));
  }
  var GlobalScope$instance;
  function GlobalScope() {
  }
  protoOf(GlobalScope).l1p = function () {
    return EmptyCoroutineContext$instance;
  };
  var CoroutineStart$static_init_state;
  function CoroutineStart$static_init() {
    var state = CoroutineStart$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(CoroutineStart);
    }
    CoroutineStart$static_init_state = 0;
    try {
      CoroutineStart$DEFAULT$instance = new CoroutineStart('DEFAULT', 0);
      CoroutineStart$LAZY$instance = new CoroutineStart('LAZY', 1);
      CoroutineStart$ATOMIC$instance = new CoroutineStart('ATOMIC', 2);
      CoroutineStart$UNDISPATCHED$instance = new CoroutineStart('UNDISPATCHED', 3);
    } catch ($p) {
      var reason = $p;
      CoroutineStart$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var CoroutineStart$DEFAULT$instance;
  var CoroutineStart$LAZY$instance;
  var CoroutineStart$ATOMIC$instance;
  var CoroutineStart$UNDISPATCHED$instance;
  function CoroutineStart$DEFAULT$getInstance() {
    CoroutineStart$static_init();
    return CoroutineStart$DEFAULT$instance;
  }
  function CoroutineStart$LAZY$getInstance() {
    CoroutineStart$static_init();
    return CoroutineStart$LAZY$instance;
  }
  function CoroutineStart$UNDISPATCHED$getInstance() {
    CoroutineStart$static_init();
    return CoroutineStart$UNDISPATCHED$instance;
  }
  function CoroutineStart(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  protoOf(CoroutineStart).c1q = function (block, receiver, completion) {
    switch (this.a1_1) {
      case 0:
        startCoroutineCancellable_0(block, receiver, completion);
        var tmp = Unit$instance;
        break;
      case 2:
        startCoroutine(block, receiver, completion);
        tmp = Unit$instance;
        break;
      case 3:
        startCoroutineUndispatched(block, receiver, completion);
        tmp = Unit$instance;
        break;
      case 1:
        tmp = Unit$instance;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  };
  protoOf(CoroutineStart).k1r = function () {
    return this === CoroutineStart$LAZY$getInstance();
  };
  function CopyableThrowable() {
  }
  function delay(timeMillis, $completion) {
    if (timeMillis <= 0n)
      return Unit$instance;
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.z1t();
    if (timeMillis < 9223372036854775807n) {
      get_delay(cancellable.f9()).n1w(timeMillis, cancellable);
    }
    return cancellable.h1u();
  }
  function delay_0(duration, $completion) {
    return delay(toDelayMillis(duration), $completion);
  }
  function Delay() {
  }
  function get_delay(_this__u8e3s4) {
    var tmp = _this__u8e3s4.m9(ContinuationInterceptor$Key$instance);
    var tmp0_elvis_lhs = !(tmp == null) && isInterface(tmp, Delay) ? tmp : null;
    return tmp0_elvis_lhs == null ? get_DefaultDelay() : tmp0_elvis_lhs;
  }
  function toDelayMillis(_this__u8e3s4) {
    switch (Duration$isPositive_impl_ttj4hy(_this__u8e3s4)) {
      case true:
        // Inline function 'kotlin.time.Duration$Companion.nanoseconds' call

        Duration$Companion$getInstance();
        var tmp$ret$0 = toDuration(999999n, DurationUnit$NANOSECONDS$getInstance());
        var tmp = Duration$__get_inWholeMilliseconds__impl__2gww1a(Duration$plus_impl_49wltv(_this__u8e3s4, tmp$ret$0));
        break;
      case false:
        tmp = 0n;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function DelayWithTimeoutDiagnostics() {
  }
  var EventLoop$static_init_state;
  function EventLoop$static_init() {
    var state = EventLoop$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(EventLoop);
    }
    EventLoop$static_init_state = 0;
    try {
      CoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      EventLoop$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function EventLoop$delta($this, unconfined) {
    return unconfined ? 4294967296n : 1n;
  }
  function EventLoop() {
    EventLoop$static_init();
    CoroutineDispatcher.call(this);
    this.r1w_1 = 0n;
    this.s1w_1 = false;
    this.t1w_1 = null;
  }
  protoOf(EventLoop).u1w = function () {
    var tmp0_elvis_lhs = this.t1w_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var queue = tmp;
    var tmp1_elvis_lhs = queue.xe();
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return false;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var task = tmp_0;
    task.v1u();
    return true;
  };
  protoOf(EventLoop).v1w = function (task) {
    var tmp0_elvis_lhs = this.t1w_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = ArrayDeque$ArrayDeque_init_$Create$();
      this.t1w_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var queue = tmp;
    queue.ve(task);
  };
  protoOf(EventLoop).w1w = function () {
    return this.r1w_1 >= EventLoop$delta(this, true);
  };
  protoOf(EventLoop).x1w = function () {
    var tmp0_safe_receiver = this.t1w_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.r();
    return tmp1_elvis_lhs == null ? true : tmp1_elvis_lhs;
  };
  protoOf(EventLoop).y1w = function (unconfined) {
    this.r1w_1 = add(this.r1w_1, EventLoop$delta(this, unconfined));
    if (!unconfined)
      this.s1w_1 = true;
  };
  protoOf(EventLoop).z1w = function (unconfined) {
    this.r1w_1 = subtract(this.r1w_1, EventLoop$delta(this, unconfined));
    if (this.r1w_1 > 0n)
      return Unit$instance;
    // Inline function 'kotlinx.coroutines.assert' call
    if (this.s1w_1) {
      this.a1x();
    }
  };
  protoOf(EventLoop).a1x = function () {
  };
  var ThreadLocalEventLoop$instance;
  function ThreadLocalEventLoop$getInstance() {
    if (ThreadLocalEventLoop$instance == null)
      new ThreadLocalEventLoop();
    return ThreadLocalEventLoop$instance;
  }
  function ThreadLocalEventLoop() {
    ThreadLocalEventLoop$instance = this;
    this.b1x_1 = commonThreadLocal(new Symbol('ThreadLocalEventLoop'));
  }
  protoOf(ThreadLocalEventLoop).c1x = function () {
    var tmp0_elvis_lhs = this.b1x_1.e1x();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = createEventLoop();
      ThreadLocalEventLoop$getInstance().b1x_1.f1x(this_0);
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  function CompletionHandlerException(message, cause) {
    RuntimeException$RuntimeException_init_$Init$(message, cause, this);
    captureStack(this, CompletionHandlerException);
  }
  function CoroutinesInternalError(message, cause) {
    Error$Error_init_$Init$(message, cause, this);
    captureStack(this, CoroutinesInternalError);
  }
  var Job$Key$instance;
  function Job$Key() {
  }
  function Job() {
  }
  function DisposableHandle() {
  }
  function Job_0(parent) {
    parent = parent === VOID ? null : parent;
    return new JobImpl(parent);
  }
  function get_job(_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4.m9(Job$Key$instance);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = "Current context doesn't contain Job in it: " + toString(_this__u8e3s4);
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function cancel_1(_this__u8e3s4, message, cause) {
    cause = cause === VOID ? null : cause;
    return _this__u8e3s4.u1q(CancellationException_0(message, cause));
  }
  function cancel_2(_this__u8e3s4, cause) {
    cause = cause === VOID ? null : cause;
    var tmp0_safe_receiver = _this__u8e3s4.m9(Job$Key$instance);
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.u1q(cause);
    }
  }
  function invokeOnCompletion(_this__u8e3s4, invokeImmediately, handler) {
    invokeImmediately = invokeImmediately === VOID ? true : invokeImmediately;
    var tmp;
    if (_this__u8e3s4 instanceof JobSupport) {
      tmp = _this__u8e3s4.q1q(invokeImmediately, handler);
    } else {
      var tmp_0 = handler.d1v();
      tmp = _this__u8e3s4.o1q(tmp_0, invokeImmediately, JobNode$invoke$ref(handler));
    }
    return tmp;
  }
  function ensureActive(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.m9(Job$Key$instance);
    if (tmp0_safe_receiver == null)
      null;
    else {
      ensureActive_0(tmp0_safe_receiver);
    }
  }
  var NonDisposableHandle$instance;
  function NonDisposableHandle() {
  }
  protoOf(NonDisposableHandle).w1s = function () {
  };
  protoOf(NonDisposableHandle).y1q = function (cause) {
    return false;
  };
  protoOf(NonDisposableHandle).toString = function () {
    return 'NonDisposableHandle';
  };
  function ensureActive_0(_this__u8e3s4) {
    if (!_this__u8e3s4.m1p())
      throw _this__u8e3s4.k1q();
  }
  function ParentJob() {
  }
  function disposeOnCompletion(_this__u8e3s4, handle) {
    return invokeOnCompletion(_this__u8e3s4, VOID, new DisposeOnCompletion(handle));
  }
  function DisposeOnCompletion(handle) {
    JobNode.call(this);
    this.k1x_1 = handle;
  }
  protoOf(DisposeOnCompletion).d1v = function () {
    return false;
  };
  protoOf(DisposeOnCompletion).v1s = function (cause) {
    return this.k1x_1.w1s();
  };
  function get_COMPLETING_ALREADY() {
    _init_properties_JobSupport_kt__68f172();
    return COMPLETING_ALREADY;
  }
  var COMPLETING_ALREADY;
  function get_COMPLETING_WAITING_CHILDREN() {
    _init_properties_JobSupport_kt__68f172();
    return COMPLETING_WAITING_CHILDREN;
  }
  var COMPLETING_WAITING_CHILDREN;
  function get_COMPLETING_RETRY() {
    _init_properties_JobSupport_kt__68f172();
    return COMPLETING_RETRY;
  }
  var COMPLETING_RETRY;
  function get_TOO_LATE_TO_CANCEL() {
    _init_properties_JobSupport_kt__68f172();
    return TOO_LATE_TO_CANCEL;
  }
  var TOO_LATE_TO_CANCEL;
  function get_SEALED() {
    _init_properties_JobSupport_kt__68f172();
    return SEALED;
  }
  var SEALED;
  function get_EMPTY_NEW() {
    _init_properties_JobSupport_kt__68f172();
    return EMPTY_NEW;
  }
  var EMPTY_NEW;
  function get_EMPTY_ACTIVE() {
    _init_properties_JobSupport_kt__68f172();
    return EMPTY_ACTIVE;
  }
  var EMPTY_ACTIVE;
  function JobNode() {
    LockFreeLinkedListNode.call(this);
  }
  protoOf(JobNode).i1v = function () {
    var tmp = this.h1v_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('job');
    }
  };
  protoOf(JobNode).m1p = function () {
    return true;
  };
  protoOf(JobNode).j1v = function () {
    return null;
  };
  protoOf(JobNode).w1s = function () {
    return this.i1v().s1q(this);
  };
  protoOf(JobNode).toString = function () {
    return get_classSimpleName(this) + '@' + get_hexAddress(this) + '[job@' + get_hexAddress(this.i1v()) + ']';
  };
  function unboxState(_this__u8e3s4) {
    _init_properties_JobSupport_kt__68f172();
    var tmp0_safe_receiver = _this__u8e3s4 instanceof IncompleteStateBox ? _this__u8e3s4 : null;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.l1x_1;
    return tmp1_elvis_lhs == null ? _this__u8e3s4 : tmp1_elvis_lhs;
  }
  function JobSupport$Finishing$_set_exceptionsHolder__n8dkwi($this, value) {
    $this.p1x_1.kotlinx$atomicfu$value = value;
  }
  function JobSupport$Finishing$_get_exceptionsHolder__5uqo6a($this) {
    return $this.p1x_1.kotlinx$atomicfu$value;
  }
  function JobSupport$Finishing$allocateList($this) {
    return ArrayList$ArrayList_init_$Create$(4);
  }
  var JobSupport$static_init_state;
  function JobSupport$static_init() {
    var state = JobSupport$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JobSupport);
    }
    JobSupport$static_init_state = 0;
  }
  function JobSupport$finalizeFinishingState($this, state, proposedUpdate) {
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.coroutines.assert' call
    var tmp0_safe_receiver = proposedUpdate instanceof CompletedExceptionally ? proposedUpdate : null;
    var proposedException = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.r1p_1;
    var wasCancelling;
    // Inline function 'kotlinx.coroutines.internal.synchronized' call
    // Inline function 'kotlinx.coroutines.internal.synchronizedImpl' call
    wasCancelling = state.q1x();
    var exceptions = state.r1x(proposedException);
    var finalCause = JobSupport$getFinalRootCause($this, state, exceptions);
    if (!(finalCause == null)) {
      JobSupport$addSuppressedExceptions($this, finalCause, exceptions);
    }
    var finalException = finalCause;
    var finalState = finalException == null ? proposedUpdate : finalException === proposedException ? proposedUpdate : new CompletedExceptionally(finalException);
    if (!(finalException == null)) {
      var handled = JobSupport$cancelParent($this, finalException) || $this.h1r(finalException);
      if (handled) {
        var tmp = ensureNotNull(finalState);
        (tmp instanceof CompletedExceptionally ? tmp : THROW_CCE()).w1t();
      }
    }
    if (!wasCancelling) {
      $this.e1r(finalException);
    }
    $this.q1p(finalState);
    var casSuccess = $this.f1p_1.atomicfu$compareAndSet(state, boxIncomplete(finalState));
    // Inline function 'kotlinx.coroutines.assert' call
    JobSupport$completeStateFinalization($this, state, finalState);
    return finalState;
  }
  function JobSupport$getFinalRootCause($this, state, exceptions) {
    if (exceptions.r()) {
      if (state.q1x()) {
        // Inline function 'kotlinx.coroutines.JobSupport.defaultCancellationException' call
        return new JobCancellationException(null == null ? $this.p1p() : null, null, $this);
      }
      return null;
    }
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = exceptions.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        if (!(element instanceof CancellationException)) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var firstNonCancellation = tmp$ret$1;
    if (!(firstNonCancellation == null))
      return firstNonCancellation;
    var first = exceptions.i1(0);
    if (first instanceof TimeoutCancellationException) {
      var tmp$ret$3;
      $l$block_0: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s_0 = exceptions.t();
        while (_iterator__ex2g4s_0.u()) {
          var element_0 = _iterator__ex2g4s_0.v();
          var tmp;
          if (!(element_0 === first)) {
            tmp = element_0 instanceof TimeoutCancellationException;
          } else {
            tmp = false;
          }
          if (tmp) {
            tmp$ret$3 = element_0;
            break $l$block_0;
          }
        }
        tmp$ret$3 = null;
      }
      var detailedTimeoutException = tmp$ret$3;
      if (!(detailedTimeoutException == null))
        return detailedTimeoutException;
    }
    return first;
  }
  function JobSupport$addSuppressedExceptions($this, rootCause, exceptions) {
    if (exceptions.d1() <= 1)
      return Unit$instance;
    var seenExceptions = identitySet(exceptions.d1());
    var unwrappedCause = unwrap(rootCause);
    var _iterator__ex2g4s = exceptions.t();
    while (_iterator__ex2g4s.u()) {
      var exception = _iterator__ex2g4s.v();
      var unwrapped = unwrap(exception);
      var tmp;
      var tmp_0;
      if (!(unwrapped === rootCause) && !(unwrapped === unwrappedCause)) {
        tmp_0 = !(unwrapped instanceof CancellationException);
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = seenExceptions.c1(unwrapped);
      } else {
        tmp = false;
      }
      if (tmp) {
        addSuppressed(rootCause, unwrapped);
      }
    }
  }
  function JobSupport$tryFinalizeSimpleState($this, state, update) {
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.coroutines.assert' call
    if (!$this.f1p_1.atomicfu$compareAndSet(state, boxIncomplete(update)))
      return false;
    $this.e1r(null);
    $this.q1p(update);
    JobSupport$completeStateFinalization($this, state, update);
    return true;
  }
  function JobSupport$completeStateFinalization($this, state, update) {
    var tmp0_safe_receiver = $this.e1q();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      tmp0_safe_receiver.w1s();
      $this.d1q(NonDisposableHandle$instance);
    }
    var tmp1_safe_receiver = update instanceof CompletedExceptionally ? update : null;
    var cause = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.r1p_1;
    if (state instanceof JobNode) {
      try {
        state.v1s(cause);
      } catch ($p) {
        if ($p instanceof Error) {
          var ex = $p;
          $this.x1p(new CompletionHandlerException('Exception in completion handler ' + state.toString() + ' for ' + $this.toString(), ex));
        } else {
          throw $p;
        }
      }
    } else {
      var tmp2_safe_receiver = state.j1v();
      if (tmp2_safe_receiver == null)
        null;
      else {
        JobSupport$notifyCompletion($this, tmp2_safe_receiver, cause);
      }
    }
  }
  function JobSupport$notifyCancelling($this, list, cause) {
    $this.e1r(cause);
    list.s1x(4);
    // Inline function 'kotlinx.coroutines.JobSupport.notifyHandlers' call
    var exception = null;
    // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListHead.forEach' call
    var cur = list.k1v_1;
    while (!equals(cur, list)) {
      var node = cur;
      var tmp;
      if (node instanceof JobNode) {
        tmp = node.d1v();
      } else {
        tmp = false;
      }
      if (tmp) {
        try {
          node.v1s(cause);
        } catch ($p) {
          if ($p instanceof Error) {
            var ex = $p;
            var tmp0_safe_receiver = exception;
            var tmp_0;
            if (tmp0_safe_receiver == null) {
              tmp_0 = null;
            } else {
              // Inline function 'kotlin.apply' call
              addSuppressed(tmp0_safe_receiver, ex);
              tmp_0 = tmp0_safe_receiver;
            }
            if (tmp_0 == null) {
              // Inline function 'kotlin.run' call
              exception = new CompletionHandlerException('Exception in completion handler ' + node.toString() + ' for ' + $this.toString(), ex);
            }
          } else {
            throw $p;
          }
        }
      }
      cur = cur.k1v_1;
    }
    var tmp0_safe_receiver_0 = exception;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      $this.x1p(tmp0_safe_receiver_0);
    }
    JobSupport$cancelParent($this, cause);
  }
  function JobSupport$cancelParent($this, cause) {
    if ($this.f1r())
      return true;
    var isCancellation = cause instanceof CancellationException;
    var parent = $this.e1q();
    if (parent === null || parent === NonDisposableHandle$instance) {
      return isCancellation;
    }
    return parent.y1q(cause) || isCancellation;
  }
  function JobSupport$notifyCompletion($this, $receiver, cause) {
    $receiver.s1x(1);
    // Inline function 'kotlinx.coroutines.JobSupport.notifyHandlers' call
    var exception = null;
    // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListHead.forEach' call
    var cur = $receiver.k1v_1;
    while (!equals(cur, $receiver)) {
      var node = cur;
      var tmp;
      if (node instanceof JobNode) {
        tmp = true;
      } else {
        tmp = false;
      }
      if (tmp) {
        try {
          node.v1s(cause);
        } catch ($p) {
          if ($p instanceof Error) {
            var ex = $p;
            var tmp0_safe_receiver = exception;
            var tmp_0;
            if (tmp0_safe_receiver == null) {
              tmp_0 = null;
            } else {
              // Inline function 'kotlin.apply' call
              addSuppressed(tmp0_safe_receiver, ex);
              tmp_0 = tmp0_safe_receiver;
            }
            if (tmp_0 == null) {
              // Inline function 'kotlin.run' call
              exception = new CompletionHandlerException('Exception in completion handler ' + node.toString() + ' for ' + $this.toString(), ex);
            }
          } else {
            throw $p;
          }
        }
      }
      cur = cur.k1v_1;
    }
    var tmp0_safe_receiver_0 = exception;
    if (tmp0_safe_receiver_0 == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      $this.x1p(tmp0_safe_receiver_0);
    }
  }
  function JobSupport$startInternal($this, state) {
    if (state instanceof Empty) {
      if (state.u1x_1)
        return 0;
      if (!$this.f1p_1.atomicfu$compareAndSet(state, get_EMPTY_ACTIVE()))
        return -1;
      $this.j1q();
      return 1;
    } else {
      if (state instanceof InactiveNodeList) {
        if (!$this.f1p_1.atomicfu$compareAndSet(state, state.t1x_1))
          return -1;
        $this.j1q();
        return 1;
      } else {
        return 0;
      }
    }
  }
  function JobSupport$promoteEmptyToNodeList($this, state) {
    var list = new NodeList();
    var update = state.u1x_1 ? list : new InactiveNodeList(list);
    $this.f1p_1.atomicfu$compareAndSet(state, update);
  }
  function JobSupport$promoteSingleToNodeList($this, state) {
    state.p1v(new NodeList());
    // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListNode.nextNode' call
    var list = state.k1v_1;
    $this.f1p_1.atomicfu$compareAndSet(state, list);
  }
  function JobSupport$joinInternal($this) {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var state = $this.f1q();
      if (!(!(state == null) && isInterface(state, Incomplete)))
        return false;
      if (JobSupport$startInternal($this, state) >= 0)
        return true;
    }
  }
  function JobSupport$joinSuspend($this, $completion) {
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.z1t();
    disposeOnCancellation(cancellable, invokeOnCompletion($this, VOID, new ResumeOnCompletion(cancellable)));
    return cancellable.h1u();
  }
  function JobSupport$cancelMakeCompleting($this, cause) {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var state = $this.f1q();
      var tmp;
      if (!(!(state == null) && isInterface(state, Incomplete))) {
        tmp = true;
      } else {
        var tmp_0;
        if (state instanceof JobSupport$Finishing) {
          tmp_0 = state.v1x();
        } else {
          tmp_0 = false;
        }
        tmp = tmp_0;
      }
      if (tmp) {
        return get_COMPLETING_ALREADY();
      }
      var proposedUpdate = new CompletedExceptionally(JobSupport$createCauseException($this, cause));
      var finalState = JobSupport$tryMakeCompleting($this, state, proposedUpdate);
      if (!(finalState === get_COMPLETING_RETRY()))
        return finalState;
    }
  }
  function JobSupport$createCauseException($this, cause) {
    var tmp;
    if (cause == null || cause instanceof Error) {
      var tmp_0;
      if (cause == null) {
        // Inline function 'kotlinx.coroutines.JobSupport.defaultCancellationException' call
        tmp_0 = new JobCancellationException(null == null ? $this.p1p() : null, null, $this);
      } else {
        tmp_0 = cause;
      }
      tmp = tmp_0;
    } else {
      tmp = (isInterface(cause, ParentJob) ? cause : THROW_CCE()).b1r();
    }
    return tmp;
  }
  function JobSupport$makeCancelling($this, cause) {
    var causeExceptionCache = null;
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var tmp0 = $this.f1q();
      $l$block: {
        if (tmp0 instanceof JobSupport$Finishing) {
          // Inline function 'kotlinx.coroutines.internal.synchronized' call
          // Inline function 'kotlinx.coroutines.internal.synchronizedImpl' call
          if (tmp0.w1x())
            return get_TOO_LATE_TO_CANCEL();
          var wasCancelling = tmp0.q1x();
          if (!(cause == null) || !wasCancelling) {
            var tmp0_elvis_lhs = causeExceptionCache;
            var tmp;
            if (tmp0_elvis_lhs == null) {
              // Inline function 'kotlin.also' call
              var this_0 = JobSupport$createCauseException($this, cause);
              causeExceptionCache = this_0;
              tmp = this_0;
            } else {
              tmp = tmp0_elvis_lhs;
            }
            var causeException = tmp;
            tmp0.x1x(causeException);
          }
          // Inline function 'kotlin.takeIf' call
          var this_1 = tmp0.y1x();
          var tmp_0;
          if (!wasCancelling) {
            tmp_0 = this_1;
          } else {
            tmp_0 = null;
          }
          var notifyRootCause = tmp_0;
          if (notifyRootCause == null)
            null;
          else {
            // Inline function 'kotlin.let' call
            JobSupport$notifyCancelling($this, tmp0.m1x_1, notifyRootCause);
          }
          return get_COMPLETING_ALREADY();
        } else {
          if (!(tmp0 == null) && isInterface(tmp0, Incomplete)) {
            var tmp2_elvis_lhs = causeExceptionCache;
            var tmp_1;
            if (tmp2_elvis_lhs == null) {
              // Inline function 'kotlin.also' call
              var this_2 = JobSupport$createCauseException($this, cause);
              causeExceptionCache = this_2;
              tmp_1 = this_2;
            } else {
              tmp_1 = tmp2_elvis_lhs;
            }
            var causeException_0 = tmp_1;
            if (tmp0.m1p()) {
              if (JobSupport$tryMakeCancelling($this, tmp0, causeException_0))
                return get_COMPLETING_ALREADY();
            } else {
              var finalState = JobSupport$tryMakeCompleting($this, tmp0, new CompletedExceptionally(causeException_0));
              if (finalState === get_COMPLETING_ALREADY()) {
                // Inline function 'kotlin.error' call
                var message = 'Cannot happen in ' + toString(tmp0);
                throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
              } else if (finalState === get_COMPLETING_RETRY()) {
                break $l$block;
              } else
                return finalState;
            }
          } else {
            return get_TOO_LATE_TO_CANCEL();
          }
        }
      }
    }
  }
  function JobSupport$getOrPromoteCancellingList($this, state) {
    var tmp0_elvis_lhs = state.j1v();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var tmp_0;
      if (state instanceof Empty) {
        tmp_0 = new NodeList();
      } else {
        if (state instanceof JobNode) {
          JobSupport$promoteSingleToNodeList($this, state);
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.error' call
          var message = 'State should have list: ' + toString(state);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
      tmp = tmp_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function JobSupport$tryMakeCancelling($this, state, rootCause) {
    // Inline function 'kotlinx.coroutines.assert' call
    // Inline function 'kotlinx.coroutines.assert' call
    var tmp0_elvis_lhs = JobSupport$getOrPromoteCancellingList($this, state);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var list = tmp;
    var cancelling = new JobSupport$Finishing(list, false, rootCause);
    if (!$this.f1p_1.atomicfu$compareAndSet(state, cancelling))
      return false;
    JobSupport$notifyCancelling($this, list, rootCause);
    return true;
  }
  function JobSupport$tryMakeCompleting($this, state, proposedUpdate) {
    if (!(!(state == null) && isInterface(state, Incomplete)))
      return get_COMPLETING_ALREADY();
    var tmp;
    var tmp_0;
    var tmp_1;
    if (state instanceof Empty) {
      tmp_1 = true;
    } else {
      tmp_1 = state instanceof JobNode;
    }
    if (tmp_1) {
      tmp_0 = !(state instanceof ChildHandleNode);
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = !(proposedUpdate instanceof CompletedExceptionally);
    } else {
      tmp = false;
    }
    if (tmp) {
      if (JobSupport$tryFinalizeSimpleState($this, state, proposedUpdate)) {
        return proposedUpdate;
      }
      return get_COMPLETING_RETRY();
    }
    return JobSupport$tryMakeCompletingSlowPath($this, state, proposedUpdate);
  }
  function JobSupport$tryMakeCompletingSlowPath($this, state, proposedUpdate) {
    var tmp0_elvis_lhs = JobSupport$getOrPromoteCancellingList($this, state);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return get_COMPLETING_RETRY();
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var list = tmp;
    var tmp1_elvis_lhs = state instanceof JobSupport$Finishing ? state : null;
    var finishing = tmp1_elvis_lhs == null ? new JobSupport$Finishing(list, false, null) : tmp1_elvis_lhs;
    var notifyRootCause;
    // Inline function 'kotlinx.coroutines.internal.synchronized' call
    // Inline function 'kotlinx.coroutines.internal.synchronizedImpl' call
    if (finishing.v1x())
      return get_COMPLETING_ALREADY();
    finishing.z1x(true);
    if (!(finishing === state)) {
      if (!$this.f1p_1.atomicfu$compareAndSet(state, finishing))
        return get_COMPLETING_RETRY();
    }
    // Inline function 'kotlinx.coroutines.assert' call
    var wasCancelling = finishing.q1x();
    var tmp0_safe_receiver = proposedUpdate instanceof CompletedExceptionally ? proposedUpdate : null;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      finishing.x1x(tmp0_safe_receiver.r1p_1);
    }
    // Inline function 'kotlin.takeIf' call
    var this_0 = finishing.y1x();
    var tmp_0;
    if (!wasCancelling) {
      tmp_0 = this_0;
    } else {
      tmp_0 = null;
    }
    notifyRootCause = tmp_0;
    if (notifyRootCause == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      JobSupport$notifyCancelling($this, list, notifyRootCause);
    }
    var child = JobSupport$nextChild($this, list);
    if (!(child == null) && JobSupport$tryWaitForChild($this, finishing, child, proposedUpdate))
      return get_COMPLETING_WAITING_CHILDREN();
    list.s1x(2);
    var anotherChild = JobSupport$nextChild($this, list);
    if (!(anotherChild == null) && JobSupport$tryWaitForChild($this, finishing, anotherChild, proposedUpdate))
      return get_COMPLETING_WAITING_CHILDREN();
    return JobSupport$finalizeFinishingState($this, finishing, proposedUpdate);
  }
  function JobSupport$_get_exceptionOrNull__ik0h1i($this, $receiver) {
    var tmp0_safe_receiver = $receiver instanceof CompletedExceptionally ? $receiver : null;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.r1p_1;
  }
  function JobSupport$tryWaitForChild($this, state, child, proposedUpdate) {
    var $this_0 = $this;
    var state_0 = state;
    var child_0 = child;
    var proposedUpdate_0 = proposedUpdate;
    $l$1: do {
      $l$0: do {
        var handle = invokeOnCompletion(child_0.e1y_1, false, new JobSupport$ChildCompletion($this_0, state_0, child_0, proposedUpdate_0));
        if (!(handle === NonDisposableHandle$instance))
          return true;
        var tmp0_elvis_lhs = JobSupport$nextChild($this_0, child_0);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          return false;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        var nextChild = tmp;
        var tmp0 = $this_0;
        var tmp1 = state_0;
        var tmp3 = proposedUpdate_0;
        $this_0 = tmp0;
        state_0 = tmp1;
        child_0 = nextChild;
        proposedUpdate_0 = tmp3;
        continue $l$0;
      }
       while (false);
    }
     while (true);
  }
  function JobSupport$continueCompleting($this, state, lastChild, proposedUpdate) {
    // Inline function 'kotlinx.coroutines.assert' call
    var waitChild = JobSupport$nextChild($this, lastChild);
    if (!(waitChild == null) && JobSupport$tryWaitForChild($this, state, waitChild, proposedUpdate))
      return Unit$instance;
    state.m1x_1.s1x(2);
    var waitChildAgain = JobSupport$nextChild($this, lastChild);
    if (!(waitChildAgain == null) && JobSupport$tryWaitForChild($this, state, waitChildAgain, proposedUpdate)) {
      return Unit$instance;
    }
    var finalState = JobSupport$finalizeFinishingState($this, state, proposedUpdate);
    $this.w1p(finalState);
  }
  function JobSupport$nextChild($this, $receiver) {
    var cur = $receiver;
    $l$loop: while (true) {
      // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListNode.isRemoved' call
      if (!cur.m1v_1) {
        break $l$loop;
      }
      // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListNode.prevNode' call
      cur = cur.l1v_1;
    }
    $l$loop_0: while (true) {
      // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListNode.nextNode' call
      cur = cur.k1v_1;
      // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListNode.isRemoved' call
      if (cur.m1v_1)
        continue $l$loop_0;
      if (cur instanceof ChildHandleNode)
        return cur;
      if (cur instanceof NodeList)
        return null;
    }
  }
  function JobSupport$stateString($this, state) {
    var tmp;
    if (state instanceof JobSupport$Finishing) {
      tmp = state.q1x() ? 'Cancelling' : state.v1x() ? 'Completing' : 'Active';
    } else {
      if (!(state == null) && isInterface(state, Incomplete)) {
        tmp = state.m1p() ? 'Active' : 'New';
      } else {
        if (state instanceof CompletedExceptionally) {
          tmp = 'Cancelled';
        } else {
          tmp = 'Completed';
        }
      }
    }
    return tmp;
  }
  function JobSupport$Finishing(list, isCompleting, rootCause) {
    SynchronizedObject.call(this);
    this.m1x_1 = list;
    this.n1x_1 = atomic$boolean$1(isCompleting);
    this.o1x_1 = atomic$ref$1(rootCause);
    this.p1x_1 = atomic$ref$1(null);
  }
  protoOf(JobSupport$Finishing).j1v = function () {
    return this.m1x_1;
  };
  protoOf(JobSupport$Finishing).z1x = function (value) {
    this.n1x_1.kotlinx$atomicfu$value = value;
  };
  protoOf(JobSupport$Finishing).v1x = function () {
    return this.n1x_1.kotlinx$atomicfu$value;
  };
  protoOf(JobSupport$Finishing).f1y = function (value) {
    this.o1x_1.kotlinx$atomicfu$value = value;
  };
  protoOf(JobSupport$Finishing).y1x = function () {
    return this.o1x_1.kotlinx$atomicfu$value;
  };
  protoOf(JobSupport$Finishing).w1x = function () {
    return JobSupport$Finishing$_get_exceptionsHolder__5uqo6a(this) === get_SEALED();
  };
  protoOf(JobSupport$Finishing).q1x = function () {
    return !(this.y1x() == null);
  };
  protoOf(JobSupport$Finishing).m1p = function () {
    return this.y1x() == null;
  };
  protoOf(JobSupport$Finishing).r1x = function (proposedException) {
    var eh = JobSupport$Finishing$_get_exceptionsHolder__5uqo6a(this);
    var tmp;
    if (eh == null) {
      tmp = JobSupport$Finishing$allocateList(this);
    } else {
      if (eh instanceof Error) {
        // Inline function 'kotlin.also' call
        var this_0 = JobSupport$Finishing$allocateList(this);
        this_0.c1(eh);
        tmp = this_0;
      } else {
        if (eh instanceof ArrayList) {
          tmp = eh instanceof ArrayList ? eh : THROW_CCE();
        } else {
          // Inline function 'kotlin.error' call
          var message = 'State is ' + toString(eh);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
    }
    var list = tmp;
    var rootCause = this.y1x();
    if (rootCause == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      list.x2(0, rootCause);
    }
    if (!(proposedException == null) && !equals(proposedException, rootCause)) {
      list.c1(proposedException);
    }
    JobSupport$Finishing$_set_exceptionsHolder__n8dkwi(this, get_SEALED());
    return list;
  };
  protoOf(JobSupport$Finishing).x1x = function (exception) {
    var rootCause = this.y1x();
    if (rootCause == null) {
      this.f1y(exception);
      return Unit$instance;
    }
    if (exception === rootCause)
      return Unit$instance;
    var eh = JobSupport$Finishing$_get_exceptionsHolder__5uqo6a(this);
    if (eh == null) {
      JobSupport$Finishing$_set_exceptionsHolder__n8dkwi(this, exception);
    } else {
      if (eh instanceof Error) {
        if (exception === eh)
          return Unit$instance;
        // Inline function 'kotlin.apply' call
        var this_0 = JobSupport$Finishing$allocateList(this);
        this_0.c1(eh);
        this_0.c1(exception);
        JobSupport$Finishing$_set_exceptionsHolder__n8dkwi(this, this_0);
      } else {
        if (eh instanceof ArrayList) {
          (eh instanceof ArrayList ? eh : THROW_CCE()).c1(exception);
        } else {
          // Inline function 'kotlin.error' call
          var message = 'State is ' + toString(eh);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
    }
  };
  protoOf(JobSupport$Finishing).toString = function () {
    return 'Finishing[cancelling=' + this.q1x() + ', completing=' + this.v1x() + ', rootCause=' + toString_0(this.y1x()) + ', exceptions=' + toString_0(JobSupport$Finishing$_get_exceptionsHolder__5uqo6a(this)) + ', list=' + this.m1x_1.toString() + ']';
  };
  function JobSupport$ChildCompletion(parent, state, child, proposedUpdate) {
    JobNode.call(this);
    this.k1y_1 = parent;
    this.l1y_1 = state;
    this.m1y_1 = child;
    this.n1y_1 = proposedUpdate;
  }
  protoOf(JobSupport$ChildCompletion).d1v = function () {
    return false;
  };
  protoOf(JobSupport$ChildCompletion).v1s = function (cause) {
    JobSupport$continueCompleting(this.k1y_1, this.l1y_1, this.m1y_1, this.n1y_1);
  };
  function JobSupport$AwaitContinuation(delegate, job) {
    CancellableContinuationImpl.call(this, delegate, 1);
    this.u1y_1 = job;
  }
  protoOf(JobSupport$AwaitContinuation).g1u = function (parent) {
    var state = this.u1y_1.f1q();
    if (state instanceof JobSupport$Finishing) {
      var tmp0_safe_receiver = state.y1x();
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        return tmp0_safe_receiver;
      }
    }
    if (state instanceof CompletedExceptionally)
      return state.r1p_1;
    return parent.k1q();
  };
  protoOf(JobSupport$AwaitContinuation).u1u = function () {
    return 'AwaitContinuation';
  };
  function JobSupport$awaitSuspend($this, $completion) {
    var cont = new JobSupport$AwaitContinuation(intercepted($completion), $this);
    cont.z1t();
    disposeOnCancellation(cont, invokeOnCompletion($this, VOID, new ResumeAwaitOnCompletion(cont)));
    return cont.h1u();
  }
  function JobSupport(active) {
    JobSupport$static_init();
    this.f1p_1 = atomic$ref$1(active ? get_EMPTY_ACTIVE() : get_EMPTY_NEW());
    this.g1p_1 = atomic$ref$1(null);
  }
  protoOf(JobSupport).m1 = function () {
    return Job$Key$instance;
  };
  protoOf(JobSupport).d1q = function (value) {
    this.g1p_1.kotlinx$atomicfu$value = value;
  };
  protoOf(JobSupport).e1q = function () {
    return this.g1p_1.kotlinx$atomicfu$value;
  };
  protoOf(JobSupport).h1p = function (parent) {
    // Inline function 'kotlinx.coroutines.assert' call
    if (parent == null) {
      this.d1q(NonDisposableHandle$instance);
      return Unit$instance;
    }
    parent.i1q();
    var handle = parent.d1r(this);
    this.d1q(handle);
    if (this.g1q()) {
      handle.w1s();
      this.d1q(NonDisposableHandle$instance);
    }
  };
  protoOf(JobSupport).f1q = function () {
    return this.f1p_1.kotlinx$atomicfu$value;
  };
  protoOf(JobSupport).m1p = function () {
    var state = this.f1q();
    var tmp;
    if (!(state == null) && isInterface(state, Incomplete)) {
      tmp = state.m1p();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(JobSupport).g1q = function () {
    var tmp = this.f1q();
    return !(!(tmp == null) && isInterface(tmp, Incomplete));
  };
  protoOf(JobSupport).h1q = function () {
    var state = this.f1q();
    var tmp;
    if (state instanceof CompletedExceptionally) {
      tmp = true;
    } else {
      var tmp_0;
      if (state instanceof JobSupport$Finishing) {
        tmp_0 = state.q1x();
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(JobSupport).i1q = function () {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var state = this.f1q();
      var tmp0_subject = JobSupport$startInternal(this, state);
      if (tmp0_subject === 0)
        return false;
      else if (tmp0_subject === 1)
        return true;
    }
  };
  protoOf(JobSupport).j1q = function () {
  };
  protoOf(JobSupport).k1q = function () {
    var state = this.f1q();
    var tmp;
    if (state instanceof JobSupport$Finishing) {
      var tmp0_safe_receiver = state.y1x();
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : this.l1q(tmp0_safe_receiver, get_classSimpleName(this) + ' is cancelling');
      var tmp_0;
      if (tmp1_elvis_lhs == null) {
        // Inline function 'kotlin.error' call
        var message = 'Job is still new or active: ' + this.toString();
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      } else {
        tmp_0 = tmp1_elvis_lhs;
      }
      tmp = tmp_0;
    } else {
      if (!(state == null) && isInterface(state, Incomplete)) {
        // Inline function 'kotlin.error' call
        var message_0 = 'Job is still new or active: ' + this.toString();
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
      } else {
        if (state instanceof CompletedExceptionally) {
          tmp = this.m1q(state.r1p_1);
        } else {
          tmp = new JobCancellationException(get_classSimpleName(this) + ' has completed normally', null, this);
        }
      }
    }
    return tmp;
  };
  protoOf(JobSupport).l1q = function (_this__u8e3s4, message) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof CancellationException ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlinx.coroutines.JobSupport.defaultCancellationException' call
      tmp = new JobCancellationException(message == null ? this.p1p() : message, _this__u8e3s4, this);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(JobSupport).m1q = function (_this__u8e3s4, message, $super) {
    message = message === VOID ? null : message;
    return $super === VOID ? this.l1q(_this__u8e3s4, message) : $super.l1q.call(this, _this__u8e3s4, message);
  };
  protoOf(JobSupport).n1q = function (handler) {
    return this.q1q(true, new InvokeOnCompletion(handler));
  };
  protoOf(JobSupport).o1q = function (onCancelling, invokeImmediately, handler) {
    var tmp;
    if (onCancelling) {
      tmp = new InvokeOnCancelling(handler);
    } else {
      tmp = new InvokeOnCompletion(handler);
    }
    return this.q1q(invokeImmediately, tmp);
  };
  protoOf(JobSupport).q1q = function (invokeImmediately, node) {
    node.h1v_1 = this;
    var tmp$ret$0;
    $l$block_1: {
      // Inline function 'kotlinx.coroutines.JobSupport.tryPutNodeIntoList' call
      // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
      while (true) {
        var state = this.f1q();
        if (state instanceof Empty) {
          if (state.u1x_1) {
            if (this.f1p_1.atomicfu$compareAndSet(state, node)) {
              tmp$ret$0 = true;
              break $l$block_1;
            }
          } else {
            JobSupport$promoteEmptyToNodeList(this, state);
          }
        } else {
          if (!(state == null) && isInterface(state, Incomplete)) {
            var list = state.j1v();
            if (list == null) {
              JobSupport$promoteSingleToNodeList(this, state instanceof JobNode ? state : THROW_CCE());
            } else {
              var tmp;
              if (node.d1v()) {
                var tmp0_safe_receiver = state instanceof JobSupport$Finishing ? state : null;
                var rootCause = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.y1x();
                var tmp_0;
                if (rootCause == null) {
                  tmp_0 = list.n1v(node, 5);
                } else {
                  if (invokeImmediately) {
                    node.v1s(rootCause);
                  }
                  return NonDisposableHandle$instance;
                }
                tmp = tmp_0;
              } else {
                tmp = list.n1v(node, 1);
              }
              if (tmp) {
                tmp$ret$0 = true;
                break $l$block_1;
              }
            }
          } else {
            tmp$ret$0 = false;
            break $l$block_1;
          }
        }
      }
    }
    var added = tmp$ret$0;
    if (added)
      return node;
    else if (invokeImmediately) {
      var tmp_1 = this.f1q();
      var tmp0_safe_receiver_0 = tmp_1 instanceof CompletedExceptionally ? tmp_1 : null;
      node.v1s(tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.r1p_1);
    }
    return NonDisposableHandle$instance;
  };
  protoOf(JobSupport).r1q = function ($completion) {
    if (!JobSupport$joinInternal(this)) {
      // Inline function 'kotlin.js.getCoroutineContext' call
      var tmp$ret$0 = $completion.f9();
      ensureActive(tmp$ret$0);
      return Unit$instance;
    }
    return JobSupport$joinSuspend(this, $completion);
  };
  protoOf(JobSupport).s1q = function (node) {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var state = this.f1q();
      if (state instanceof JobNode) {
        if (!(state === node))
          return Unit$instance;
        if (this.f1p_1.atomicfu$compareAndSet(state, get_EMPTY_ACTIVE()))
          return Unit$instance;
      } else {
        if (!(state == null) && isInterface(state, Incomplete)) {
          if (!(state.j1v() == null)) {
            node.o1v();
          }
          return Unit$instance;
        } else {
          return Unit$instance;
        }
      }
    }
  };
  protoOf(JobSupport).t1q = function () {
    return false;
  };
  protoOf(JobSupport).u1q = function (cause) {
    var tmp;
    if (cause == null) {
      // Inline function 'kotlinx.coroutines.JobSupport.defaultCancellationException' call
      tmp = new JobCancellationException(null == null ? this.p1p() : null, null, this);
    } else {
      tmp = cause;
    }
    this.w1q(tmp);
  };
  protoOf(JobSupport).p1p = function () {
    return 'Job was cancelled';
  };
  protoOf(JobSupport).w1q = function (cause) {
    this.a1r(cause);
  };
  protoOf(JobSupport).x1q = function (parentJob) {
    this.a1r(parentJob);
  };
  protoOf(JobSupport).y1q = function (cause) {
    if (cause instanceof CancellationException)
      return true;
    return this.a1r(cause) && this.g1r();
  };
  protoOf(JobSupport).z1q = function (cause) {
    return this.a1r(cause);
  };
  protoOf(JobSupport).a1r = function (cause) {
    var finalState = get_COMPLETING_ALREADY();
    if (this.t1q()) {
      finalState = JobSupport$cancelMakeCompleting(this, cause);
      if (finalState === get_COMPLETING_WAITING_CHILDREN())
        return true;
    }
    if (finalState === get_COMPLETING_ALREADY()) {
      finalState = JobSupport$makeCancelling(this, cause);
    }
    var tmp;
    if (finalState === get_COMPLETING_ALREADY()) {
      tmp = true;
    } else if (finalState === get_COMPLETING_WAITING_CHILDREN()) {
      tmp = true;
    } else if (finalState === get_TOO_LATE_TO_CANCEL()) {
      tmp = false;
    } else {
      this.w1p(finalState);
      tmp = true;
    }
    return tmp;
  };
  protoOf(JobSupport).b1r = function () {
    var state = this.f1q();
    var tmp;
    if (state instanceof JobSupport$Finishing) {
      tmp = state.y1x();
    } else {
      if (state instanceof CompletedExceptionally) {
        tmp = state.r1p_1;
      } else {
        if (!(state == null) && isInterface(state, Incomplete)) {
          // Inline function 'kotlin.error' call
          var message = 'Cannot be cancelling child in this state: ' + toString(state);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        } else {
          tmp = null;
        }
      }
    }
    var rootCause = tmp;
    var tmp1_elvis_lhs = rootCause instanceof CancellationException ? rootCause : null;
    return tmp1_elvis_lhs == null ? new JobCancellationException('Parent job is ' + JobSupport$stateString(this, state), rootCause, this) : tmp1_elvis_lhs;
  };
  protoOf(JobSupport).c1r = function (proposedUpdate) {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var tmp0 = this.f1q();
      $l$block: {
        var finalState = JobSupport$tryMakeCompleting(this, tmp0, proposedUpdate);
        if (finalState === get_COMPLETING_ALREADY())
          return false;
        else if (finalState === get_COMPLETING_WAITING_CHILDREN())
          return true;
        else if (finalState === get_COMPLETING_RETRY()) {
          break $l$block;
        } else {
          this.w1p(finalState);
          return true;
        }
      }
    }
  };
  protoOf(JobSupport).u1p = function (proposedUpdate) {
    // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
    while (true) {
      var tmp0 = this.f1q();
      $l$block: {
        var finalState = JobSupport$tryMakeCompleting(this, tmp0, proposedUpdate);
        if (finalState === get_COMPLETING_ALREADY())
          throw IllegalStateException$IllegalStateException_init_$Create$_0('Job ' + this.toString() + ' is already complete or completing, ' + ('but is being completed with ' + toString_0(proposedUpdate)), JobSupport$_get_exceptionOrNull__ik0h1i(this, proposedUpdate));
        else if (finalState === get_COMPLETING_RETRY()) {
          break $l$block;
        } else
          return finalState;
      }
    }
  };
  protoOf(JobSupport).d1r = function (child) {
    // Inline function 'kotlin.also' call
    var this_0 = new ChildHandleNode(child);
    this_0.h1v_1 = this;
    var node = this_0;
    var tmp$ret$2;
    $l$block_1: {
      // Inline function 'kotlinx.coroutines.JobSupport.tryPutNodeIntoList' call
      // Inline function 'kotlinx.coroutines.JobSupport.loopOnState' call
      while (true) {
        var state = this.f1q();
        if (state instanceof Empty) {
          if (state.u1x_1) {
            if (this.f1p_1.atomicfu$compareAndSet(state, node)) {
              tmp$ret$2 = true;
              break $l$block_1;
            }
          } else {
            JobSupport$promoteEmptyToNodeList(this, state);
          }
        } else {
          if (!(state == null) && isInterface(state, Incomplete)) {
            var list = state.j1v();
            if (list == null) {
              JobSupport$promoteSingleToNodeList(this, state instanceof JobNode ? state : THROW_CCE());
            } else {
              var addedBeforeCancellation = list.n1v(node, 7);
              var tmp;
              if (addedBeforeCancellation) {
                tmp = true;
              } else {
                var addedBeforeCompletion = list.n1v(node, 3);
                var latestState = this.f1q();
                var tmp_0;
                if (latestState instanceof JobSupport$Finishing) {
                  tmp_0 = latestState.y1x();
                } else {
                  // Inline function 'kotlinx.coroutines.assert' call
                  var tmp0_safe_receiver = latestState instanceof CompletedExceptionally ? latestState : null;
                  tmp_0 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.r1p_1;
                }
                var rootCause = tmp_0;
                node.v1s(rootCause);
                var tmp_1;
                if (addedBeforeCompletion) {
                  // Inline function 'kotlinx.coroutines.assert' call
                  tmp_1 = true;
                } else {
                  return NonDisposableHandle$instance;
                }
                tmp = tmp_1;
              }
              if (tmp) {
                tmp$ret$2 = true;
                break $l$block_1;
              }
            }
          } else {
            tmp$ret$2 = false;
            break $l$block_1;
          }
        }
      }
    }
    var added = tmp$ret$2;
    if (added)
      return node;
    var tmp_2 = this.f1q();
    var tmp0_safe_receiver_0 = tmp_2 instanceof CompletedExceptionally ? tmp_2 : null;
    node.v1s(tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.r1p_1);
    return NonDisposableHandle$instance;
  };
  protoOf(JobSupport).x1p = function (exception) {
    throw exception;
  };
  protoOf(JobSupport).e1r = function (cause) {
  };
  protoOf(JobSupport).f1r = function () {
    return false;
  };
  protoOf(JobSupport).g1r = function () {
    return true;
  };
  protoOf(JobSupport).h1r = function (exception) {
    return false;
  };
  protoOf(JobSupport).q1p = function (state) {
  };
  protoOf(JobSupport).w1p = function (state) {
  };
  protoOf(JobSupport).toString = function () {
    return this.i1r() + '@' + get_hexAddress(this);
  };
  protoOf(JobSupport).i1r = function () {
    return this.y1p() + '{' + JobSupport$stateString(this, this.f1q()) + '}';
  };
  protoOf(JobSupport).y1p = function () {
    return get_classSimpleName(this);
  };
  protoOf(JobSupport).j1r = function ($completion) {
    $l$loop: while (true) {
      var state = this.f1q();
      if (!(!(state == null) && isInterface(state, Incomplete))) {
        if (state instanceof CompletedExceptionally) {
          // Inline function 'kotlinx.coroutines.internal.recoverAndThrow' call
          throw state.r1p_1;
        }
        return unboxState(state);
      }
      if (JobSupport$startInternal(this, state) >= 0)
        break $l$loop;
    }
    return JobSupport$awaitSuspend(this, $completion);
  };
  var JobImpl$static_init_state;
  function JobImpl$static_init() {
    var state = JobImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JobImpl);
    }
    JobImpl$static_init_state = 0;
    try {
      JobSupport$static_init();
    } catch ($p) {
      var reason = $p;
      JobImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function handlesExceptionF($this) {
    var tmp = $this.e1q();
    var tmp0_safe_receiver = tmp instanceof ChildHandleNode ? tmp : null;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.i1v();
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return false;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var parentJob = tmp_0;
    while (true) {
      if (parentJob.g1r())
        return true;
      var tmp_1 = parentJob.e1q();
      var tmp2_safe_receiver = tmp_1 instanceof ChildHandleNode ? tmp_1 : null;
      var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.i1v();
      var tmp_2;
      if (tmp3_elvis_lhs == null) {
        return false;
      } else {
        tmp_2 = tmp3_elvis_lhs;
      }
      parentJob = tmp_2;
    }
  }
  function JobImpl(parent) {
    JobImpl$static_init();
    JobSupport.call(this, true);
    this.h1p(parent);
    this.x1y_1 = handlesExceptionF(this);
  }
  protoOf(JobImpl).t1q = function () {
    return true;
  };
  protoOf(JobImpl).g1r = function () {
    return this.x1y_1;
  };
  protoOf(JobImpl).d1w = function () {
    return this.c1r(Unit$instance);
  };
  protoOf(JobImpl).c1w = function (exception) {
    return this.c1r(new CompletedExceptionally(exception));
  };
  function Empty(isActive) {
    this.u1x_1 = isActive;
  }
  protoOf(Empty).m1p = function () {
    return this.u1x_1;
  };
  protoOf(Empty).j1v = function () {
    return null;
  };
  protoOf(Empty).toString = function () {
    return 'Empty{' + (this.u1x_1 ? 'Active' : 'New') + '}';
  };
  function Incomplete() {
  }
  function NodeList() {
    LockFreeLinkedListHead.call(this);
  }
  protoOf(NodeList).m1p = function () {
    return true;
  };
  protoOf(NodeList).j1v = function () {
    return this;
  };
  protoOf(NodeList).b1z = function (state) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$();
    this_0.q('List{');
    this_0.q(state);
    this_0.q('}[');
    var first = true;
    // Inline function 'kotlinx.coroutines.internal.LockFreeLinkedListHead.forEach' call
    var cur = this.k1v_1;
    while (!equals(cur, this)) {
      var node = cur;
      if (node instanceof JobNode) {
        if (first) {
          first = false;
        } else
          this_0.q(', ');
        this_0.w(node);
      }
      cur = cur.k1v_1;
    }
    this_0.q(']');
    return this_0.toString();
  };
  protoOf(NodeList).toString = function () {
    return get_DEBUG() ? this.b1z('Active') : protoOf(LockFreeLinkedListHead).toString.call(this);
  };
  function IncompleteStateBox(state) {
    this.l1x_1 = state;
  }
  function boxIncomplete(_this__u8e3s4) {
    _init_properties_JobSupport_kt__68f172();
    var tmp;
    if (!(_this__u8e3s4 == null) && isInterface(_this__u8e3s4, Incomplete)) {
      tmp = new IncompleteStateBox(_this__u8e3s4);
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function InactiveNodeList(list) {
    this.t1x_1 = list;
  }
  protoOf(InactiveNodeList).j1v = function () {
    return this.t1x_1;
  };
  protoOf(InactiveNodeList).m1p = function () {
    return false;
  };
  protoOf(InactiveNodeList).toString = function () {
    return get_DEBUG() ? this.t1x_1.b1z('New') : anyToString(this);
  };
  function InvokeOnCompletion(handler) {
    JobNode.call(this);
    this.g1z_1 = handler;
  }
  protoOf(InvokeOnCompletion).d1v = function () {
    return false;
  };
  protoOf(InvokeOnCompletion).v1s = function (cause) {
    return this.g1z_1(cause);
  };
  function InvokeOnCancelling(handler) {
    JobNode.call(this);
    this.l1z_1 = handler;
    this.m1z_1 = atomic$boolean$1(false);
  }
  protoOf(InvokeOnCancelling).d1v = function () {
    return true;
  };
  protoOf(InvokeOnCancelling).v1s = function (cause) {
    if (this.m1z_1.atomicfu$compareAndSet(false, true))
      this.l1z_1(cause);
  };
  function ResumeOnCompletion(continuation) {
    JobNode.call(this);
    this.r1z_1 = continuation;
  }
  protoOf(ResumeOnCompletion).d1v = function () {
    return false;
  };
  protoOf(ResumeOnCompletion).v1s = function (cause) {
    // Inline function 'kotlin.coroutines.resume' call
    var this_0 = this.r1z_1;
    // Inline function 'kotlin.Result$Companion.success' call
    var tmp$ret$1 = Result$__init__impl__6qmjmw(Unit$instance);
    this_0.k9(tmp$ret$1);
    return Unit$instance;
  };
  function ChildHandleNode(childJob) {
    JobNode.call(this);
    this.e1y_1 = childJob;
  }
  protoOf(ChildHandleNode).d1v = function () {
    return true;
  };
  protoOf(ChildHandleNode).v1s = function (cause) {
    return this.e1y_1.x1q(this.i1v());
  };
  protoOf(ChildHandleNode).y1q = function (cause) {
    return this.i1v().y1q(cause);
  };
  function ResumeAwaitOnCompletion(continuation) {
    JobNode.call(this);
    this.w1z_1 = continuation;
  }
  protoOf(ResumeAwaitOnCompletion).d1v = function () {
    return false;
  };
  protoOf(ResumeAwaitOnCompletion).v1s = function (cause) {
    var state = this.i1v().f1q();
    // Inline function 'kotlinx.coroutines.assert' call
    if (state instanceof CompletedExceptionally) {
      var tmp0 = this.w1z_1;
      // Inline function 'kotlin.coroutines.resumeWithException' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = state.r1p_1;
      var tmp$ret$2 = Result$__init__impl__6qmjmw(createFailure(exception));
      tmp0.k9(tmp$ret$2);
    } else {
      var tmp0_0 = this.w1z_1;
      // Inline function 'kotlin.coroutines.resume' call
      // Inline function 'kotlin.Result$Companion.success' call
      var value = unboxState(state);
      var tmp$ret$4 = Result$__init__impl__6qmjmw(value);
      tmp0_0.k9(tmp$ret$4);
    }
  };
  var properties_initialized_JobSupport_kt_5iq8a4;
  function _init_properties_JobSupport_kt__68f172() {
    var state = properties_initialized_JobSupport_kt_5iq8a4;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_JobSupport_kt_5iq8a4 = 0;
    try {
      COMPLETING_ALREADY = new Symbol('COMPLETING_ALREADY');
      COMPLETING_WAITING_CHILDREN = new Symbol('COMPLETING_WAITING_CHILDREN');
      COMPLETING_RETRY = new Symbol('COMPLETING_RETRY');
      TOO_LATE_TO_CANCEL = new Symbol('TOO_LATE_TO_CANCEL');
      SEALED = new Symbol('SEALED');
      EMPTY_NEW = new Empty(false);
      EMPTY_ACTIVE = new Empty(true);
    } catch ($p) {
      var reason = $p;
      properties_initialized_JobSupport_kt_5iq8a4 = 2;
      staticInitializationFailure(reason);
    }
  }
  function JobNode$invoke$ref(p0) {
    return constructCallableReference(function (p0_0) {
      p0.v1s(p0_0);
      return Unit$instance;
    }, 1, 0, 11, 'invoke', [p0]);
  }
  var MainCoroutineDispatcher$static_init_state;
  function MainCoroutineDispatcher$static_init() {
    var state = MainCoroutineDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(MainCoroutineDispatcher);
    }
    MainCoroutineDispatcher$static_init_state = 0;
    try {
      CoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      MainCoroutineDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function MainCoroutineDispatcher() {
    MainCoroutineDispatcher$static_init();
    CoroutineDispatcher.call(this);
  }
  protoOf(MainCoroutineDispatcher).toString = function () {
    var tmp0_elvis_lhs = this.z1z();
    return tmp0_elvis_lhs == null ? get_classSimpleName(this) + '@' + get_hexAddress(this) : tmp0_elvis_lhs;
  };
  protoOf(MainCoroutineDispatcher).z1z = function () {
    var main = Dispatchers$getInstance().e20();
    if (this === main)
      return 'Dispatchers.Main';
    var tmp;
    try {
      tmp = main.y1z();
    } catch ($p) {
      var tmp_0;
      if ($p instanceof UnsupportedOperationException) {
        var e = $p;
        tmp_0 = null;
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    var immediate = tmp;
    if (this === immediate)
      return 'Dispatchers.Main.immediate';
    return null;
  };
  function SupervisorJob(parent) {
    parent = parent === VOID ? null : parent;
    return new SupervisorJobImpl(parent);
  }
  var SupervisorJobImpl$static_init_state;
  function SupervisorJobImpl$static_init() {
    var state = SupervisorJobImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(SupervisorJobImpl);
    }
    SupervisorJobImpl$static_init_state = 0;
    try {
      JobImpl$static_init();
    } catch ($p) {
      var reason = $p;
      SupervisorJobImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function SupervisorJobImpl(parent) {
    SupervisorJobImpl$static_init();
    JobImpl.call(this, parent);
  }
  protoOf(SupervisorJobImpl).y1q = function (cause) {
    return false;
  };
  function withTimeoutOrNull(timeMillis, block, $completion) {
    return (new $withTimeoutOrNullCOROUTINE$(timeMillis, block, $completion)).h9();
  }
  function TimeoutCancellationException(message, coroutine) {
    CancellationException$CancellationException_init_$Init$(message, this);
    captureStack(this, TimeoutCancellationException);
    this.t20_1 = coroutine;
  }
  protoOf(TimeoutCancellationException).m1w = function () {
    var tmp0_elvis_lhs = this.message;
    // Inline function 'kotlin.also' call
    var this_0 = new TimeoutCancellationException(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs, this.t20_1);
    initCause(this_0, this);
    return this_0;
  };
  var TimeoutCoroutine$static_init_state;
  function TimeoutCoroutine$static_init() {
    var state = TimeoutCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(TimeoutCoroutine);
    }
    TimeoutCoroutine$static_init_state = 0;
    try {
      ScopeCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      TimeoutCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function TimeoutCoroutine(time, uCont) {
    TimeoutCoroutine$static_init();
    ScopeCoroutine.call(this, uCont.f9(), uCont);
    this.y20_1 = time;
  }
  protoOf(TimeoutCoroutine).v1u = function () {
    var delay = get_delay(this.k1p_1);
    var tmp0_safe_receiver = this.k1p_1.m9(CoroutineName$Key$instance);
    var name = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.l1w_1;
    this.z1q(TimeoutCancellationException_0(this.y20_1, delay, this, name));
  };
  protoOf(TimeoutCoroutine).y1p = function () {
    return protoOf(ScopeCoroutine).y1p.call(this) + '(timeMillis=' + this.y20_1.toString() + ')';
  };
  function setupTimeout(coroutine, block) {
    var cont = coroutine.c21_1;
    var context = cont.f9();
    disposeOnCompletion(coroutine, get_delay(context).o1w(coroutine.y20_1, coroutine, coroutine.k1p_1));
    return startUndispatchedOrReturnIgnoreTimeout(coroutine, coroutine, block);
  }
  function TimeoutCancellationException_0(time, delay, coroutine, coroutineName) {
    var tmp0_safe_receiver = isInterface(delay, DelayWithTimeoutDiagnostics) ? delay : null;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.time.Duration$Companion.milliseconds' call
      Duration$Companion$getInstance();
      var tmp$ret$0 = toDuration(time, DurationUnit$MILLISECONDS$getInstance());
      tmp = tmp0_safe_receiver.p1w(tmp$ret$0);
    }
    var tmp1_elvis_lhs = tmp;
    var baseMessage = tmp1_elvis_lhs == null ? 'Timed out waiting for ' + time.toString() + ' ms' : tmp1_elvis_lhs;
    var tmp_0;
    if (!(coroutineName == null)) {
      // Inline function 'kotlin.text.replaceFirstChar' call
      var tmp_1;
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(baseMessage) > 0) {
        // Inline function 'kotlin.text.lowercaseChar' call
        // Inline function 'kotlin.text.lowercase' call
        var this_0 = charCodeAt(baseMessage, 0);
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        var tmp$ret$5 = toString_1(this_0).toLowerCase();
        var tmp0 = charCodeAt(tmp$ret$5, 0);
        // Inline function 'kotlin.text.plus' call
        var other = substring(baseMessage, 1);
        tmp_1 = toString_1(tmp0) + other;
      } else {
        tmp_1 = baseMessage;
      }
      tmp_0 = 'Coroutine "' + coroutineName + '" ' + tmp_1;
    } else {
      tmp_0 = baseMessage;
    }
    var message = tmp_0;
    return new TimeoutCancellationException(message, coroutine);
  }
  function $withTimeoutOrNullCOROUTINE$(timeMillis, block, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.q20_1 = timeMillis;
    this.r20_1 = block;
  }
  protoOf($withTimeoutOrNullCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            if (this.q20_1 <= 0n)
              return null;
            this.s20_1 = {_v: null};
            this.a9_1 = 2;
            this.z8_1 = 1;
            var timeoutCoroutine = new TimeoutCoroutine(this.q20_1, this);
            this.s20_1._v = timeoutCoroutine;
            suspendResult = returnIfSuspended(setupTimeout(timeoutCoroutine, this.r20_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult;
          case 2:
            this.a9_1 = 3;
            if (this.c9_1 instanceof TimeoutCancellationException) {
              var e = this.c9_1;
              if (e.t20_1 === this.s20_1._v) {
                return null;
              }
              throw e;
            } else {
              throw this.c9_1;
            }

          case 3:
            throw this.c9_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.a9_1 === 3) {
          throw e_0;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e_0;
        }
      }
     while (true);
  };
  var Unconfined$static_init_state;
  function Unconfined$static_init() {
    var state = Unconfined$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Unconfined);
    }
    Unconfined$static_init_state = 0;
    try {
      CoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      Unconfined$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var Unconfined$instance;
  function Unconfined$getInstance() {
    Unconfined$static_init();
    if (Unconfined$instance == null)
      new Unconfined();
    return Unconfined$instance;
  }
  function Unconfined() {
    Unconfined$instance = this;
    Unconfined$static_init();
    CoroutineDispatcher.call(this);
  }
  protoOf(Unconfined).f1w = function (context) {
    return false;
  };
  protoOf(Unconfined).g1w = function (context, block) {
    var yieldContext = context.m9(YieldContext$Key$instance);
    if (!(yieldContext == null)) {
      yieldContext.g21_1 = true;
      return Unit$instance;
    }
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$('Dispatchers.Unconfined.dispatch function can only be used by the yield function. If you wrap Unconfined dispatcher in your code, make sure you properly delegate isDispatchNeeded and dispatch calls.');
  };
  protoOf(Unconfined).toString = function () {
    return 'Dispatchers.Unconfined';
  };
  var YieldContext$Key$instance;
  function YieldContext$Key() {
  }
  function Waiter() {
  }
  var BufferOverflow$static_init_state;
  function BufferOverflow$static_init() {
    var state = BufferOverflow$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(BufferOverflow);
    }
    BufferOverflow$static_init_state = 0;
    try {
      BufferOverflow$SUSPEND$instance = new BufferOverflow('SUSPEND', 0);
      BufferOverflow$DROP_OLDEST$instance = new BufferOverflow('DROP_OLDEST', 1);
      BufferOverflow$DROP_LATEST$instance = new BufferOverflow('DROP_LATEST', 2);
    } catch ($p) {
      var reason = $p;
      BufferOverflow$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var BufferOverflow$SUSPEND$instance;
  var BufferOverflow$DROP_OLDEST$instance;
  var BufferOverflow$DROP_LATEST$instance;
  function BufferOverflow$SUSPEND$getInstance() {
    BufferOverflow$static_init();
    return BufferOverflow$SUSPEND$instance;
  }
  function BufferOverflow$DROP_OLDEST$getInstance() {
    BufferOverflow$static_init();
    return BufferOverflow$DROP_OLDEST$instance;
  }
  function BufferOverflow$DROP_LATEST$getInstance() {
    BufferOverflow$static_init();
    return BufferOverflow$DROP_LATEST$instance;
  }
  function BufferOverflow(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function get_NULL_SEGMENT() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return NULL_SEGMENT;
  }
  var NULL_SEGMENT;
  function get_SEGMENT_SIZE() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return SEGMENT_SIZE;
  }
  var SEGMENT_SIZE;
  function get_EXPAND_BUFFER_COMPLETION_WAIT_ITERATIONS() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return EXPAND_BUFFER_COMPLETION_WAIT_ITERATIONS;
  }
  var EXPAND_BUFFER_COMPLETION_WAIT_ITERATIONS;
  function get_BUFFERED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return BUFFERED;
  }
  var BUFFERED;
  function get_IN_BUFFER() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return IN_BUFFER;
  }
  var IN_BUFFER;
  function get_RESUMING_BY_RCV() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return RESUMING_BY_RCV;
  }
  var RESUMING_BY_RCV;
  function get_RESUMING_BY_EB() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return RESUMING_BY_EB;
  }
  var RESUMING_BY_EB;
  function get_POISONED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return POISONED;
  }
  var POISONED;
  function get_DONE_RCV() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return DONE_RCV;
  }
  var DONE_RCV;
  function get_INTERRUPTED_SEND() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return INTERRUPTED_SEND;
  }
  var INTERRUPTED_SEND;
  function get_INTERRUPTED_RCV() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return INTERRUPTED_RCV;
  }
  var INTERRUPTED_RCV;
  function get_CHANNEL_CLOSED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return CHANNEL_CLOSED;
  }
  var CHANNEL_CLOSED;
  function get_SUSPEND() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return SUSPEND;
  }
  var SUSPEND;
  function get_SUSPEND_NO_WAITER() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return SUSPEND_NO_WAITER;
  }
  var SUSPEND_NO_WAITER;
  function get_FAILED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return FAILED;
  }
  var FAILED;
  function get_NO_RECEIVE_RESULT() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return NO_RECEIVE_RESULT;
  }
  var NO_RECEIVE_RESULT;
  function get_CLOSE_HANDLER_CLOSED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return CLOSE_HANDLER_CLOSED;
  }
  var CLOSE_HANDLER_CLOSED;
  function get_CLOSE_HANDLER_INVOKED() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return CLOSE_HANDLER_INVOKED;
  }
  var CLOSE_HANDLER_INVOKED;
  function get_NO_CLOSE_CAUSE() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return NO_CLOSE_CAUSE;
  }
  var NO_CLOSE_CAUSE;
  function ChannelSegment$setElementLazy($this, index, value) {
    // Inline function 'kotlinx.atomicfu.AtomicRef.lazySet' call
    $this.m21_1.atomicfu$get(imul(index, 2)).kotlinx$atomicfu$value = value;
  }
  function ChannelSegment(id, prev, channel, pointers) {
    Segment.call(this, id, prev, pointers);
    this.l21_1 = channel;
    this.m21_1 = atomicfu$AtomicRefArray$ofNulls(imul(get_SEGMENT_SIZE(), 2));
  }
  protoOf(ChannelSegment).n21 = function () {
    return ensureNotNull(this.l21_1);
  };
  protoOf(ChannelSegment).o21 = function () {
    return get_SEGMENT_SIZE();
  };
  protoOf(ChannelSegment).p21 = function (index, element) {
    ChannelSegment$setElementLazy(this, index, element);
  };
  protoOf(ChannelSegment).q21 = function (index) {
    return this.m21_1.atomicfu$get(imul(index, 2)).kotlinx$atomicfu$value;
  };
  protoOf(ChannelSegment).r21 = function (index) {
    // Inline function 'kotlin.also' call
    var this_0 = this.q21(index);
    this.s21(index);
    return this_0;
  };
  protoOf(ChannelSegment).s21 = function (index) {
    ChannelSegment$setElementLazy(this, index, null);
  };
  protoOf(ChannelSegment).t21 = function (index) {
    return this.m21_1.atomicfu$get(imul(index, 2) + 1 | 0).kotlinx$atomicfu$value;
  };
  protoOf(ChannelSegment).u21 = function (index, value) {
    this.m21_1.atomicfu$get(imul(index, 2) + 1 | 0).kotlinx$atomicfu$value = value;
  };
  protoOf(ChannelSegment).v21 = function (index, from, to) {
    return this.m21_1.atomicfu$get(imul(index, 2) + 1 | 0).atomicfu$compareAndSet(from, to);
  };
  protoOf(ChannelSegment).w21 = function (index, update) {
    return this.m21_1.atomicfu$get(imul(index, 2) + 1 | 0).atomicfu$getAndSet(update);
  };
  protoOf(ChannelSegment).n1t = function (index, cause, context) {
    var isSender = index >= get_SEGMENT_SIZE();
    var index_0 = isSender ? index - get_SEGMENT_SIZE() | 0 : index;
    var element = this.q21(index_0);
    $l$loop: while (true) {
      var cur = this.t21(index_0);
      var tmp;
      if (!(cur == null) && isInterface(cur, Waiter)) {
        tmp = true;
      } else {
        tmp = cur instanceof WaiterEB;
      }
      if (tmp) {
        var update = isSender ? get_INTERRUPTED_SEND() : get_INTERRUPTED_RCV();
        if (this.v21(index_0, cur, update)) {
          this.s21(index_0);
          this.j22(index_0, !isSender);
          if (isSender) {
            var tmp0_safe_receiver = this.n21().y21_1;
            if (tmp0_safe_receiver == null)
              null;
            else {
              callUndeliveredElement(tmp0_safe_receiver, element, context);
            }
          }
          return Unit$instance;
        }
      } else {
        if (cur === get_INTERRUPTED_SEND() || cur === get_INTERRUPTED_RCV()) {
          this.s21(index_0);
          if (isSender) {
            var tmp1_safe_receiver = this.n21().y21_1;
            if (tmp1_safe_receiver == null)
              null;
            else {
              callUndeliveredElement(tmp1_safe_receiver, element, context);
            }
          }
          return Unit$instance;
        } else {
          if (cur === get_RESUMING_BY_EB() || cur === get_RESUMING_BY_RCV())
            continue $l$loop;
          else {
            if (cur === get_DONE_RCV() || cur === get_BUFFERED())
              return Unit$instance;
            else {
              if (cur === get_CHANNEL_CLOSED())
                return Unit$instance;
              else {
                // Inline function 'kotlin.error' call
                var message = 'unexpected state: ' + toString_0(cur);
                throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
              }
            }
          }
        }
      }
    }
  };
  protoOf(ChannelSegment).j22 = function (index, receiver) {
    if (receiver) {
      var tmp = this.n21();
      var tmp0 = this.l1t_1;
      // Inline function 'kotlin.Long.times' call
      var other = get_SEGMENT_SIZE();
      // Inline function 'kotlin.Long.plus' call
      var this_0 = multiply(tmp0, fromInt(other));
      var tmp$ret$1 = add(this_0, fromInt(index));
      tmp.k22(tmp$ret$1);
    }
    this.l22();
  };
  function BufferedChannel$BufferedChannelIterator$onClosedHasNext($this) {
    $this.x22_1 = get_CHANNEL_CLOSED();
    var tmp0_elvis_lhs = $this.z22_1.a23();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var cause = tmp;
    throw recoverStackTrace_0(cause);
  }
  function BufferedChannel$BufferedChannelIterator$hasNextOnNoWaiterSuspend($this, segment, index, r, $completion) {
    var cancellable = getOrCreateCancellableContinuation(intercepted($completion));
    try {
      $this.y22_1 = cancellable;
      // Inline function 'kotlinx.coroutines.channels.BufferedChannel.receiveImplOnNoWaiter' call
      var this_0 = $this.z22_1;
      var updCellResult = BufferedChannel$updateCellReceive(this_0, segment, index, r, $this);
      if (updCellResult === get_SUSPEND()) {
        BufferedChannel$prepareReceiverForSuspension(this_0, $this, segment, index);
      } else if (updCellResult === get_FAILED()) {
        if (r < this_0.b23()) {
          segment.v22();
        }
        $l$block_0: {
          // Inline function 'kotlinx.coroutines.channels.BufferedChannel.receiveImpl' call
          var segment_0 = this_0.e22_1.kotlinx$atomicfu$value;
          $l$loop_0: while (true) {
            if (this_0.c23()) {
              BufferedChannel$BufferedChannelIterator$onClosedHasNextNoWaiterSuspend($this);
              break $l$block_0;
            }
            var r_0 = this_0.a22_1.atomicfu$getAndIncrement$long();
            // Inline function 'kotlin.Long.div' call
            var other = get_SEGMENT_SIZE();
            var id = divide(r_0, fromInt(other));
            // Inline function 'kotlin.Long.rem' call
            var other_0 = get_SEGMENT_SIZE();
            var tmp$ret$6 = modulo(r_0, fromInt(other_0));
            var i = convertToInt(tmp$ret$6);
            if (!(segment_0.l1t_1 === id)) {
              var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive(this_0, id, segment_0);
              var tmp;
              if (tmp0_elvis_lhs == null) {
                continue $l$loop_0;
              } else {
                tmp = tmp0_elvis_lhs;
              }
              segment_0 = tmp;
            }
            var updCellResult_0 = BufferedChannel$updateCellReceive(this_0, segment_0, i, r_0, $this);
            if (updCellResult_0 === get_SUSPEND()) {
              var tmp1_safe_receiver = !($this == null) && isInterface($this, Waiter) ? $this : null;
              if (tmp1_safe_receiver == null)
                null;
              else {
                BufferedChannel$prepareReceiverForSuspension(this_0, tmp1_safe_receiver, segment_0, i);
              }
            } else if (updCellResult_0 === get_FAILED()) {
              if (r_0 < this_0.b23()) {
                segment_0.v22();
              }
              continue $l$loop_0;
            } else if (updCellResult_0 === get_SUSPEND_NO_WAITER()) {
              // Inline function 'kotlin.error' call
              var message = 'unexpected';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            } else {
              segment_0.v22();
              $this.x22_1 = updCellResult_0;
              $this.y22_1 = null;
              var tmp0_safe_receiver = $this.z22_1.y21_1;
              cancellable.m1u(true, tmp0_safe_receiver == null ? null : BufferedChannel$bindCancellationFun($this.z22_1, tmp0_safe_receiver, updCellResult_0));
            }
            break $l$block_0;
          }
        }
      } else {
        segment.v22();
        $this.x22_1 = updCellResult;
        $this.y22_1 = null;
        var tmp0_safe_receiver_0 = $this.z22_1.y21_1;
        cancellable.m1u(true, tmp0_safe_receiver_0 == null ? null : BufferedChannel$bindCancellationFun($this.z22_1, tmp0_safe_receiver_0, updCellResult));
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        cancellable.i1u();
        throw e;
      } else {
        throw $p;
      }
    }
    return cancellable.h1u();
  }
  function BufferedChannel$BufferedChannelIterator$onClosedHasNextNoWaiterSuspend($this) {
    var cont = ensureNotNull($this.y22_1);
    $this.y22_1 = null;
    $this.x22_1 = get_CHANNEL_CLOSED();
    var cause = $this.z22_1.a23();
    if (cause == null) {
      // Inline function 'kotlin.coroutines.resume' call
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(false);
      cont.k9(tmp$ret$1);
    } else {
      // Inline function 'kotlin.coroutines.resumeWithException' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = recoverStackTrace(cause, cont);
      var tmp$ret$3 = Result$__init__impl__6qmjmw(createFailure(exception));
      cont.k9(tmp$ret$3);
    }
  }
  function BufferedChannel$BufferedChannelIterator$$hasNextCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.l23_1 = _this__u8e3s4;
  }
  protoOf(BufferedChannel$BufferedChannelIterator$$hasNextCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 8;
            if (!(this.l23_1.x22_1 === get_NO_RECEIVE_RESULT()) && !(this.l23_1.x22_1 === get_CHANNEL_CLOSED())) {
              this.m23_1 = true;
              this.z8_1 = 11;
              continue $sm;
            } else {
              this.w23_1 = this.l23_1.z22_1;
              this.v23_1 = null;
              this.z8_1 = 1;
              continue $sm;
            }

          case 1:
            this.s23_1 = this.w23_1;
            this.t23_1 = this.v23_1;
            this.p23_1 = this.s23_1.e22_1.kotlinx$atomicfu$value;
            this.z8_1 = 2;
            continue $sm;
          case 2:
            if (!true) {
              this.z8_1 = 9;
              continue $sm;
            }

            if (this.s23_1.c23()) {
              this.n23_1 = BufferedChannel$BufferedChannelIterator$onClosedHasNext(this.l23_1);
              this.z8_1 = 10;
              continue $sm;
            } else {
              this.z8_1 = 3;
              continue $sm;
            }

          case 3:
            this.q23_1 = this.s23_1.a22_1.atomicfu$getAndIncrement$long();
            var tmp0 = this.q23_1;
            var other = get_SEGMENT_SIZE();
            var id = divide(tmp0, fromInt(other));
            var tmp0_0 = this.q23_1;
            var other_0 = get_SEGMENT_SIZE();
            this.r23_1 = convertToInt(modulo(tmp0_0, fromInt(other_0)));
            if (!(this.p23_1.l1t_1 === id)) {
              var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive(this.s23_1, id, this.p23_1);
              if (tmp0_elvis_lhs == null) {
                this.z8_1 = 2;
                continue $sm;
              } else {
                this.u23_1 = tmp0_elvis_lhs;
                this.z8_1 = 4;
                continue $sm;
              }
            } else {
              this.z8_1 = 5;
              continue $sm;
            }

          case 4:
            this.p23_1 = this.u23_1;
            this.z8_1 = 5;
            continue $sm;
          case 5:
            var updCellResult = BufferedChannel$updateCellReceive(this.s23_1, this.p23_1, this.r23_1, this.q23_1, this.t23_1);
            if (updCellResult === get_SUSPEND()) {
              var tmp_0 = this.t23_1;
              var tmp1_safe_receiver = !(tmp_0 == null) && isInterface(tmp_0, Waiter) ? tmp_0 : null;
              if (tmp1_safe_receiver == null)
                null;
              else {
                BufferedChannel$prepareReceiverForSuspension(this.s23_1, tmp1_safe_receiver, this.p23_1, this.r23_1);
              }
              this.p23_1;
              this.r23_1;
              this.q23_1;
              var message = 'unreachable';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            } else {
              if (updCellResult === get_FAILED()) {
                if (this.q23_1 < this.s23_1.b23()) {
                  this.p23_1.v22();
                }
                this.z8_1 = 2;
                continue $sm;
              } else {
                if (updCellResult === get_SUSPEND_NO_WAITER()) {
                  var tmp0_1 = this.p23_1;
                  var tmp2 = this.r23_1;
                  var r = this.q23_1;
                  this.z8_1 = 6;
                  suspendResult = BufferedChannel$BufferedChannelIterator$hasNextOnNoWaiterSuspend(this.l23_1, tmp0_1, tmp2, r, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  this.p23_1.v22();
                  this.l23_1.x22_1 = updCellResult;
                  this.o23_1 = true;
                  this.z8_1 = 7;
                  continue $sm;
                }
              }
            }

          case 6:
            return suspendResult;
          case 7:
            this.n23_1 = this.o23_1;
            this.z8_1 = 10;
            continue $sm;
          case 8:
            throw this.c9_1;
          case 9:
            if (false) {
              this.z8_1 = 1;
              continue $sm;
            }

            this.z8_1 = 10;
            continue $sm;
          case 10:
            this.m23_1 = this.n23_1;
            this.z8_1 = 11;
            continue $sm;
          case 11:
            return this.m23_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 8) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function BufferedChannel$_get_bufferEndCounter__5q9ugm($this) {
    return $this.b22_1.kotlinx$atomicfu$value;
  }
  function BufferedChannel$_get_isRendezvousOrUnlimited__7nul1u($this) {
    // Inline function 'kotlin.let' call
    var it = BufferedChannel$_get_bufferEndCounter__5q9ugm($this);
    return it === 0n || it === 9223372036854775807n;
  }
  function BufferedChannel$onClosedSend($this, element, $completion) {
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.z1t();
    $l$block: {
      var tmp0_safe_receiver = $this.y21_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : callUndeliveredElementCatchingException(tmp0_safe_receiver, element);
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        addSuppressed(tmp1_safe_receiver, $this.x23());
        // Inline function 'kotlinx.coroutines.resumeWithStackTrace' call
        // Inline function 'kotlin.Result$Companion.failure' call
        var exception = recoverStackTrace(tmp1_safe_receiver, cancellable);
        var tmp$ret$5 = Result$__init__impl__6qmjmw(createFailure(exception));
        cancellable.k9(tmp$ret$5);
        break $l$block;
      }
      // Inline function 'kotlinx.coroutines.resumeWithStackTrace' call
      var exception_0 = $this.x23();
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception_1 = recoverStackTrace(exception_0, cancellable);
      var tmp$ret$7 = Result$__init__impl__6qmjmw(createFailure(exception_1));
      cancellable.k9(tmp$ret$7);
    }
    return cancellable.h1u();
  }
  function BufferedChannel$sendOnNoWaiterSuspend($this, segment, index, element, s, $completion) {
    var cancellable = getOrCreateCancellableContinuation(intercepted($completion));
    try {
      // Inline function 'kotlinx.coroutines.channels.BufferedChannel.sendImplOnNoWaiter' call
      switch (BufferedChannel$updateCellSend($this, segment, index, element, s, cancellable, false)) {
        case 0:
          segment.v22();
          // Inline function 'kotlin.coroutines.resume' call

          // Inline function 'kotlin.Result$Companion.success' call

          var tmp$ret$5 = Result$__init__impl__6qmjmw(Unit$instance);
          cancellable.k9(tmp$ret$5);
          break;
        case 1:
          // Inline function 'kotlin.coroutines.resume' call

          // Inline function 'kotlin.Result$Companion.success' call

          var tmp$ret$8 = Result$__init__impl__6qmjmw(Unit$instance);
          cancellable.k9(tmp$ret$8);
          break;
        case 2:
          BufferedChannel$prepareSenderForSuspension($this, cancellable, segment, index);
          break;
        case 4:
          if (s < $this.y23()) {
            segment.v22();
          }

          BufferedChannel$onClosedSendOnNoWaiterSuspend($this, element, cancellable);
          break;
        case 5:
          segment.v22();
          $l$block_5: {
            // Inline function 'kotlinx.coroutines.channels.BufferedChannel.sendImpl' call
            var segment_0 = BufferedChannel$access$_get_sendSegment__wdza2u($this).kotlinx$atomicfu$value;
            $l$loop_0: while (true) {
              var sendersAndCloseStatusCur = BufferedChannel$access$_get_sendersAndCloseStatus__p41fds($this).atomicfu$getAndIncrement$long();
              // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
              var s_0 = sendersAndCloseStatusCur & 1152921504606846975n;
              var closed = BufferedChannel$access$_get_isClosedForSend0__v4n7ai($this, sendersAndCloseStatusCur);
              // Inline function 'kotlin.Long.div' call
              var other = get_SEGMENT_SIZE();
              var id = divide(s_0, fromInt(other));
              // Inline function 'kotlin.Long.rem' call
              var other_0 = get_SEGMENT_SIZE();
              var tmp$ret$13 = modulo(s_0, fromInt(other_0));
              var i = convertToInt(tmp$ret$13);
              if (!(segment_0.l1t_1 === id)) {
                var tmp0_elvis_lhs = BufferedChannel$access$findSegmentSend($this, id, segment_0);
                var tmp;
                if (tmp0_elvis_lhs == null) {
                  if (closed) {
                    BufferedChannel$onClosedSendOnNoWaiterSuspend($this, element, cancellable);
                    break $l$block_5;
                  } else {
                    continue $l$loop_0;
                  }
                } else {
                  tmp = tmp0_elvis_lhs;
                }
                segment_0 = tmp;
              }
              switch (BufferedChannel$access$updateCellSend($this, segment_0, i, element, s_0, cancellable, closed)) {
                case 0:
                  segment_0.v22();
                  // Inline function 'kotlin.coroutines.resume' call

                  // Inline function 'kotlin.Result$Companion.success' call

                  var tmp$ret$17 = Result$__init__impl__6qmjmw(Unit$instance);
                  cancellable.k9(tmp$ret$17);
                  break $l$block_5;
                case 1:
                  // Inline function 'kotlin.coroutines.resume' call

                  // Inline function 'kotlin.Result$Companion.success' call

                  var tmp$ret$20 = Result$__init__impl__6qmjmw(Unit$instance);
                  cancellable.k9(tmp$ret$20);
                  break $l$block_5;
                case 2:
                  if (closed) {
                    segment_0.l22();
                    BufferedChannel$onClosedSendOnNoWaiterSuspend($this, element, cancellable);
                    break $l$block_5;
                  }

                  var tmp2_safe_receiver = !(cancellable == null) && isInterface(cancellable, Waiter) ? cancellable : null;
                  if (tmp2_safe_receiver == null)
                    null;
                  else {
                    BufferedChannel$access$prepareSenderForSuspension($this, tmp2_safe_receiver, segment_0, i);
                  }

                  break $l$block_5;
                case 4:
                  if (s_0 < $this.y23()) {
                    segment_0.v22();
                  }

                  BufferedChannel$onClosedSendOnNoWaiterSuspend($this, element, cancellable);
                  break $l$block_5;
                case 5:
                  segment_0.v22();
                  continue $l$loop_0;
                case 3:
                  // Inline function 'kotlin.error' call

                  var message = 'unexpected';
                  throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
              }
            }
          }

          break;
        default:
          // Inline function 'kotlin.error' call

          var message_0 = 'unexpected';
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        cancellable.i1u();
        throw e;
      } else {
        throw $p;
      }
    }
    return cancellable.h1u();
  }
  function BufferedChannel$prepareSenderForSuspension($this, $receiver, segment, index) {
    $receiver.o1u(segment, index + get_SEGMENT_SIZE() | 0);
  }
  function BufferedChannel$onClosedSendOnNoWaiterSuspend($this, element, cont) {
    var tmp0_safe_receiver = $this.y21_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      callUndeliveredElement(tmp0_safe_receiver, element, cont.f9());
    }
    // Inline function 'kotlin.coroutines.resumeWithException' call
    // Inline function 'kotlin.Result$Companion.failure' call
    var exception = recoverStackTrace($this.x23(), cont);
    var tmp$ret$1 = Result$__init__impl__6qmjmw(createFailure(exception));
    cont.k9(tmp$ret$1);
  }
  function BufferedChannel$SendBroadcast() {
  }
  function BufferedChannel$updateCellSend($this, segment, index, element, s, waiter, closed) {
    segment.p21(index, element);
    if (closed)
      return BufferedChannel$updateCellSendSlow($this, segment, index, element, s, waiter, closed);
    var state = segment.t21(index);
    if (state === null) {
      if (BufferedChannel$bufferOrRendezvousSend($this, s)) {
        if (segment.v21(index, null, get_BUFFERED())) {
          return 1;
        }
      } else {
        if (waiter == null) {
          return 3;
        } else {
          if (segment.v21(index, null, waiter))
            return 2;
        }
      }
    } else {
      if (isInterface(state, Waiter)) {
        segment.s21(index);
        var tmp;
        if (BufferedChannel$tryResumeReceiver($this, state, element)) {
          segment.u21(index, get_DONE_RCV());
          $this.z23();
          tmp = 0;
        } else {
          if (!(segment.w21(index, get_INTERRUPTED_RCV()) === get_INTERRUPTED_RCV())) {
            segment.j22(index, true);
          }
          tmp = 5;
        }
        return tmp;
      }
    }
    return BufferedChannel$updateCellSendSlow($this, segment, index, element, s, waiter, closed);
  }
  function BufferedChannel$updateCellSendSlow($this, segment, index, element, s, waiter, closed) {
    while (true) {
      var state = segment.t21(index);
      if (state === null) {
        if (BufferedChannel$bufferOrRendezvousSend($this, s) && !closed) {
          if (segment.v21(index, null, get_BUFFERED())) {
            return 1;
          }
        } else {
          if (closed) {
            if (segment.v21(index, null, get_INTERRUPTED_SEND())) {
              segment.j22(index, false);
              return 4;
            }
          } else if (waiter == null)
            return 3;
          else if (segment.v21(index, null, waiter))
            return 2;
        }
      } else if (state === get_IN_BUFFER()) {
        if (segment.v21(index, state, get_BUFFERED())) {
          return 1;
        }
      } else if (state === get_INTERRUPTED_RCV()) {
        segment.s21(index);
        return 5;
      } else if (state === get_POISONED()) {
        segment.s21(index);
        return 5;
      } else if (state === get_CHANNEL_CLOSED()) {
        segment.s21(index);
        BufferedChannel$completeCloseOrCancel($this);
        return 4;
      } else {
        // Inline function 'kotlinx.coroutines.assert' call
        segment.s21(index);
        var tmp;
        if (state instanceof WaiterEB) {
          tmp = state.a24_1;
        } else {
          tmp = state;
        }
        var receiver = tmp;
        var tmp_0;
        if (BufferedChannel$tryResumeReceiver($this, receiver, element)) {
          segment.u21(index, get_DONE_RCV());
          $this.z23();
          tmp_0 = 0;
        } else {
          if (!(segment.w21(index, get_INTERRUPTED_RCV()) === get_INTERRUPTED_RCV())) {
            segment.j22(index, true);
          }
          tmp_0 = 5;
        }
        return tmp_0;
      }
    }
  }
  function shouldSendSuspend0($this, curSendersAndCloseStatus) {
    if (BufferedChannel$_get_isClosedForSend0__oalsbu($this, curSendersAndCloseStatus))
      return false;
    // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
    var tmp$ret$0 = curSendersAndCloseStatus & 1152921504606846975n;
    return !BufferedChannel$bufferOrRendezvousSend($this, tmp$ret$0);
  }
  function BufferedChannel$bufferOrRendezvousSend($this, curSenders) {
    var tmp;
    if (curSenders < BufferedChannel$_get_bufferEndCounter__5q9ugm($this)) {
      tmp = true;
    } else {
      var tmp0 = $this.y23();
      // Inline function 'kotlin.Long.plus' call
      var other = $this.x21_1;
      tmp = curSenders < add(tmp0, fromInt(other));
    }
    return tmp;
  }
  function BufferedChannel$tryResumeReceiver($this, $receiver, element) {
    var tmp;
    if (isInterface($receiver, SelectInstance)) {
      tmp = $receiver.f24($this, element);
    } else {
      if ($receiver instanceof ReceiveCatching) {
        if (!($receiver instanceof ReceiveCatching))
          THROW_CCE();
        var tmp_0 = ChannelResult$Companion$getInstance().d24(element);
        var tmp1_safe_receiver = $this.y21_1;
        tmp = tryResume0($receiver.e24_1, new ChannelResult(tmp_0), tmp1_safe_receiver == null ? null : BufferedChannel$bindCancellationFunResult($this, tmp1_safe_receiver));
      } else {
        if ($receiver instanceof BufferedChannel$BufferedChannelIterator) {
          if (!($receiver instanceof BufferedChannel$BufferedChannelIterator))
            THROW_CCE();
          tmp = $receiver.b24(element);
        } else {
          if (isInterface($receiver, CancellableContinuation)) {
            if (!isInterface($receiver, CancellableContinuation))
              THROW_CCE();
            var tmp2_safe_receiver = $this.y21_1;
            tmp = tryResume0($receiver, element, tmp2_safe_receiver == null ? null : BufferedChannel$bindCancellationFun_0($this, tmp2_safe_receiver));
          } else {
            // Inline function 'kotlin.error' call
            var message = 'Unexpected receiver type: ' + toString($receiver);
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
          }
        }
      }
    }
    return tmp;
  }
  function BufferedChannel$receiveOnNoWaiterSuspend($this, segment, index, r, $completion) {
    var cancellable = getOrCreateCancellableContinuation(intercepted($completion));
    try {
      // Inline function 'kotlinx.coroutines.channels.BufferedChannel.receiveImplOnNoWaiter' call
      var updCellResult = BufferedChannel$updateCellReceive($this, segment, index, r, cancellable);
      if (updCellResult === get_SUSPEND()) {
        BufferedChannel$prepareReceiverForSuspension($this, cancellable, segment, index);
      } else if (updCellResult === get_FAILED()) {
        if (r < $this.b23()) {
          segment.v22();
        }
        $l$block_0: {
          // Inline function 'kotlinx.coroutines.channels.BufferedChannel.receiveImpl' call
          var segment_0 = $this.e22_1.kotlinx$atomicfu$value;
          $l$loop_0: while (true) {
            if ($this.c23()) {
              BufferedChannel$onClosedReceiveOnNoWaiterSuspend($this, cancellable);
              break $l$block_0;
            }
            var r_0 = $this.a22_1.atomicfu$getAndIncrement$long();
            // Inline function 'kotlin.Long.div' call
            var other = get_SEGMENT_SIZE();
            var id = divide(r_0, fromInt(other));
            // Inline function 'kotlin.Long.rem' call
            var other_0 = get_SEGMENT_SIZE();
            var tmp$ret$6 = modulo(r_0, fromInt(other_0));
            var i = convertToInt(tmp$ret$6);
            if (!(segment_0.l1t_1 === id)) {
              var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive($this, id, segment_0);
              var tmp;
              if (tmp0_elvis_lhs == null) {
                continue $l$loop_0;
              } else {
                tmp = tmp0_elvis_lhs;
              }
              segment_0 = tmp;
            }
            var updCellResult_0 = BufferedChannel$updateCellReceive($this, segment_0, i, r_0, cancellable);
            if (updCellResult_0 === get_SUSPEND()) {
              var tmp1_safe_receiver = !(cancellable == null) && isInterface(cancellable, Waiter) ? cancellable : null;
              if (tmp1_safe_receiver == null)
                null;
              else {
                BufferedChannel$prepareReceiverForSuspension($this, tmp1_safe_receiver, segment_0, i);
              }
            } else if (updCellResult_0 === get_FAILED()) {
              if (r_0 < $this.b23()) {
                segment_0.v22();
              }
              continue $l$loop_0;
            } else if (updCellResult_0 === get_SUSPEND_NO_WAITER()) {
              // Inline function 'kotlin.error' call
              var message = 'unexpected';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            } else {
              segment_0.v22();
              var tmp0_safe_receiver = $this.y21_1;
              var onCancellation = tmp0_safe_receiver == null ? null : BufferedChannel$bindCancellationFun_0($this, tmp0_safe_receiver);
              cancellable.m1u(updCellResult_0, onCancellation);
            }
            break $l$block_0;
          }
        }
      } else {
        segment.v22();
        var tmp0_safe_receiver_0 = $this.y21_1;
        var onCancellation_0 = tmp0_safe_receiver_0 == null ? null : BufferedChannel$bindCancellationFun_0($this, tmp0_safe_receiver_0);
        cancellable.m1u(updCellResult, onCancellation_0);
      }
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        cancellable.i1u();
        throw e;
      } else {
        throw $p;
      }
    }
    return cancellable.h1u();
  }
  function BufferedChannel$prepareReceiverForSuspension($this, $receiver, segment, index) {
    $this.g24();
    $receiver.o1u(segment, index);
  }
  function BufferedChannel$onClosedReceiveOnNoWaiterSuspend($this, cont) {
    // Inline function 'kotlin.coroutines.resumeWithException' call
    // Inline function 'kotlin.Result$Companion.failure' call
    var exception = BufferedChannel$_get_receiveException__j1u4e9($this);
    var tmp$ret$1 = Result$__init__impl__6qmjmw(createFailure(exception));
    cont.k9(tmp$ret$1);
  }
  function BufferedChannel$updateCellReceive($this, segment, index, r, waiter) {
    var state = segment.t21(index);
    if (state === null) {
      // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
      var senders = $this.z21_1.kotlinx$atomicfu$value & 1152921504606846975n;
      if (r >= senders) {
        if (waiter === null) {
          return get_SUSPEND_NO_WAITER();
        }
        if (segment.v21(index, state, waiter)) {
          BufferedChannel$expandBuffer($this);
          return get_SUSPEND();
        }
      }
    } else if (state === get_BUFFERED())
      if (segment.v21(index, state, get_DONE_RCV())) {
        BufferedChannel$expandBuffer($this);
        return segment.r21(index);
      }
    return BufferedChannel$updateCellReceiveSlow($this, segment, index, r, waiter);
  }
  function BufferedChannel$updateCellReceiveSlow($this, segment, index, r, waiter) {
    $l$loop: while (true) {
      var state = segment.t21(index);
      if (state === null || state === get_IN_BUFFER()) {
        // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
        var senders = $this.z21_1.kotlinx$atomicfu$value & 1152921504606846975n;
        if (r < senders) {
          if (segment.v21(index, state, get_POISONED())) {
            BufferedChannel$expandBuffer($this);
            return get_FAILED();
          }
        } else {
          if (waiter === null) {
            return get_SUSPEND_NO_WAITER();
          }
          if (segment.v21(index, state, waiter)) {
            BufferedChannel$expandBuffer($this);
            return get_SUSPEND();
          }
        }
      } else if (state === get_BUFFERED()) {
        if (segment.v21(index, state, get_DONE_RCV())) {
          BufferedChannel$expandBuffer($this);
          return segment.r21(index);
        }
      } else if (state === get_INTERRUPTED_SEND())
        return get_FAILED();
      else if (state === get_POISONED())
        return get_FAILED();
      else if (state === get_CHANNEL_CLOSED()) {
        BufferedChannel$expandBuffer($this);
        return get_FAILED();
      } else if (state === get_RESUMING_BY_EB())
        continue $l$loop;
      else {
        if (segment.v21(index, state, get_RESUMING_BY_RCV())) {
          var helpExpandBuffer = state instanceof WaiterEB;
          var tmp;
          if (state instanceof WaiterEB) {
            tmp = state.a24_1;
          } else {
            tmp = state;
          }
          var sender = tmp;
          var tmp_0;
          if (BufferedChannel$tryResumeSender($this, sender, segment, index)) {
            segment.u21(index, get_DONE_RCV());
            BufferedChannel$expandBuffer($this);
            tmp_0 = segment.r21(index);
          } else {
            segment.u21(index, get_INTERRUPTED_SEND());
            segment.j22(index, false);
            if (helpExpandBuffer) {
              BufferedChannel$expandBuffer($this);
            }
            tmp_0 = get_FAILED();
          }
          return tmp_0;
        }
      }
    }
  }
  function BufferedChannel$tryResumeSender($this, $receiver, segment, index) {
    var tmp;
    if (isInterface($receiver, CancellableContinuation)) {
      if (!isInterface($receiver, CancellableContinuation))
        THROW_CCE();
      tmp = tryResume0($receiver, Unit$instance);
    } else {
      if (isInterface($receiver, SelectInstance)) {
        if (!($receiver instanceof SelectImplementation))
          THROW_CCE();
        var trySelectResult = $receiver.l24($this, Unit$instance);
        if (trySelectResult === TrySelectDetailedResult$REREGISTER$getInstance()) {
          segment.s21(index);
        }
        tmp = trySelectResult === TrySelectDetailedResult$SUCCESSFUL$getInstance();
      } else {
        if ($receiver instanceof BufferedChannel$SendBroadcast) {
          tmp = tryResume0($receiver.h24_1, true);
        } else {
          // Inline function 'kotlin.error' call
          var message = 'Unexpected waiter: ' + toString($receiver);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
    }
    return tmp;
  }
  function BufferedChannel$expandBuffer($this) {
    if (BufferedChannel$_get_isRendezvousOrUnlimited__7nul1u($this))
      return Unit$instance;
    var segment = $this.f22_1.kotlinx$atomicfu$value;
    try_again: while (true) {
      var b = $this.b22_1.atomicfu$getAndIncrement$long();
      // Inline function 'kotlin.Long.div' call
      var other = get_SEGMENT_SIZE();
      var id = divide(b, fromInt(other));
      var s = $this.b23();
      if (s <= b) {
        if (segment.l1t_1 < id && !(segment.r22() == null)) {
          BufferedChannel$moveSegmentBufferEndToSpecifiedOrLast($this, id, segment);
        }
        BufferedChannel$incCompletedExpandBufferAttempts($this);
        return Unit$instance;
      }
      if (!(segment.l1t_1 === id)) {
        var tmp0_elvis_lhs = BufferedChannel$findSegmentBufferEnd($this, id, segment, b);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          continue try_again;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        segment = tmp;
      }
      // Inline function 'kotlin.Long.rem' call
      var other_0 = get_SEGMENT_SIZE();
      var tmp$ret$1 = modulo(b, fromInt(other_0));
      var i = convertToInt(tmp$ret$1);
      if (BufferedChannel$updateCellExpandBuffer($this, segment, i, b)) {
        BufferedChannel$incCompletedExpandBufferAttempts($this);
        return Unit$instance;
      } else {
        BufferedChannel$incCompletedExpandBufferAttempts($this);
        continue try_again;
      }
    }
  }
  function BufferedChannel$updateCellExpandBuffer($this, segment, index, b) {
    var state = segment.t21(index);
    if (!(state == null) && isInterface(state, Waiter)) {
      if (b >= $this.a22_1.kotlinx$atomicfu$value) {
        if (segment.v21(index, state, get_RESUMING_BY_EB())) {
          var tmp;
          if (BufferedChannel$tryResumeSender($this, state, segment, index)) {
            segment.u21(index, get_BUFFERED());
            tmp = true;
          } else {
            segment.u21(index, get_INTERRUPTED_SEND());
            segment.j22(index, false);
            tmp = false;
          }
          return tmp;
        }
      }
    }
    return BufferedChannel$updateCellExpandBufferSlow($this, segment, index, b);
  }
  function BufferedChannel$updateCellExpandBufferSlow($this, segment, index, b) {
    $l$loop: while (true) {
      var state = segment.t21(index);
      if (!(state == null) && isInterface(state, Waiter)) {
        if (b < $this.a22_1.kotlinx$atomicfu$value) {
          if (segment.v21(index, state, new WaiterEB(state)))
            return true;
        } else {
          if (segment.v21(index, state, get_RESUMING_BY_EB())) {
            var tmp;
            if (BufferedChannel$tryResumeSender($this, state, segment, index)) {
              segment.u21(index, get_BUFFERED());
              tmp = true;
            } else {
              segment.u21(index, get_INTERRUPTED_SEND());
              segment.j22(index, false);
              tmp = false;
            }
            return tmp;
          }
        }
      } else {
        if (state === get_INTERRUPTED_SEND())
          return false;
        else {
          if (state === null) {
            if (segment.v21(index, state, get_IN_BUFFER()))
              return true;
          } else {
            if (state === get_BUFFERED())
              return true;
            else {
              if (state === get_POISONED() || state === get_DONE_RCV() || state === get_INTERRUPTED_RCV())
                return true;
              else {
                if (state === get_CHANNEL_CLOSED())
                  return true;
                else {
                  if (state === get_RESUMING_BY_RCV())
                    continue $l$loop;
                  else {
                    // Inline function 'kotlin.error' call
                    var message = 'Unexpected cell state: ' + toString(state);
                    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
                  }
                }
              }
            }
          }
        }
      }
    }
  }
  function BufferedChannel$incCompletedExpandBufferAttempts($this, nAttempts) {
    nAttempts = nAttempts === VOID ? 1n : nAttempts;
    // Inline function 'kotlin.also' call
    // Inline function 'kotlinx.coroutines.channels.ebPauseExpandBuffers' call
    if (!(($this.c22_1.atomicfu$addAndGet$long(nAttempts) & 4611686018427387904n) === 0n)) {
      $l$loop: while (true) {
        // Inline function 'kotlinx.coroutines.channels.ebPauseExpandBuffers' call
        if (!!(($this.c22_1.kotlinx$atomicfu$value & 4611686018427387904n) === 0n)) {
          break $l$loop;
        }
      }
    }
  }
  function BufferedChannel$BufferedChannelIterator($outer) {
    this.z22_1 = $outer;
    this.x22_1 = get_NO_RECEIVE_RESULT();
    this.y22_1 = null;
  }
  protoOf(BufferedChannel$BufferedChannelIterator).m24 = function ($completion) {
    return (new BufferedChannel$BufferedChannelIterator$$hasNextCOROUTINE$(this, $completion)).h9();
  };
  protoOf(BufferedChannel$BufferedChannelIterator).o1u = function (segment, index) {
    var tmp0_safe_receiver = this.y22_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.o1u(segment, index);
    }
  };
  protoOf(BufferedChannel$BufferedChannelIterator).v = function () {
    var result = this.x22_1;
    // Inline function 'kotlin.check' call
    if (!!(result === get_NO_RECEIVE_RESULT())) {
      var message = '`hasNext()` has not been invoked';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    this.x22_1 = get_NO_RECEIVE_RESULT();
    if (result === get_CHANNEL_CLOSED())
      throw recoverStackTrace_0(BufferedChannel$_get_receiveException__j1u4e9(this.z22_1));
    return result;
  };
  protoOf(BufferedChannel$BufferedChannelIterator).b24 = function (element) {
    var cont = ensureNotNull(this.y22_1);
    this.y22_1 = null;
    this.x22_1 = element;
    var tmp0_safe_receiver = this.z22_1.y21_1;
    return tryResume0(cont, true, tmp0_safe_receiver == null ? null : BufferedChannel$bindCancellationFun(this.z22_1, tmp0_safe_receiver, element));
  };
  protoOf(BufferedChannel$BufferedChannelIterator).n24 = function () {
    var cont = ensureNotNull(this.y22_1);
    this.y22_1 = null;
    this.x22_1 = get_CHANNEL_CLOSED();
    var cause = this.z22_1.a23();
    if (cause == null) {
      // Inline function 'kotlin.coroutines.resume' call
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(false);
      cont.k9(tmp$ret$1);
    } else {
      // Inline function 'kotlin.coroutines.resumeWithException' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = recoverStackTrace(cause, cont);
      var tmp$ret$3 = Result$__init__impl__6qmjmw(createFailure(exception));
      cont.k9(tmp$ret$3);
    }
  };
  function BufferedChannel$_get_receiveException__j1u4e9($this) {
    var tmp0_elvis_lhs = $this.a23();
    return tmp0_elvis_lhs == null ? new ClosedReceiveChannelException('Channel was closed') : tmp0_elvis_lhs;
  }
  function BufferedChannel$invokeCloseHandler($this) {
    var tmp0 = $this.i22_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.getAndUpdate' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        var tmp;
        if (cur === null) {
          tmp = get_CLOSE_HANDLER_CLOSED();
        } else {
          tmp = get_CLOSE_HANDLER_INVOKED();
        }
        var upd = tmp;
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          tmp$ret$0 = cur;
          break $l$block;
        }
      }
    }
    var tmp0_elvis_lhs = tmp$ret$0;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      return Unit$instance;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var closeHandler = tmp_0;
    if (typeof closeHandler !== 'function')
      THROW_CCE();
    closeHandler($this.a23());
  }
  function BufferedChannel$markClosed($this) {
    var tmp0 = $this.z21_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.update' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call
        switch (convertToInt(shiftRight(cur, 60))) {
          case 0:
            // Inline function 'kotlinx.coroutines.channels.sendersCounter' call

            var tmp$ret$3 = cur & 1152921504606846975n;
            var tmp = constructSendersAndCloseStatus(tmp$ret$3, 2);
            break;
          case 1:
            // Inline function 'kotlinx.coroutines.channels.sendersCounter' call

            var tmp$ret$4 = cur & 1152921504606846975n;
            tmp = constructSendersAndCloseStatus(tmp$ret$4, 3);
            break;
          default:
            return Unit$instance;
        }
        var upd = tmp;
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          tmp$ret$0 = Unit$instance;
          break $l$block;
        }
      }
      tmp$ret$0 = Unit$instance;
    }
    return tmp$ret$0;
  }
  function BufferedChannel$markCancelled($this) {
    var tmp0 = $this.z21_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.update' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
        var tmp$ret$2 = cur & 1152921504606846975n;
        var upd = constructSendersAndCloseStatus(tmp$ret$2, 3);
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          tmp$ret$0 = Unit$instance;
          break $l$block;
        }
      }
      tmp$ret$0 = Unit$instance;
    }
    return tmp$ret$0;
  }
  function BufferedChannel$markCancellationStarted($this) {
    var tmp0 = $this.z21_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.update' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        var tmp;
        // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call
        if (convertToInt(shiftRight(cur, 60)) === 0) {
          // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
          var tmp$ret$3 = cur & 1152921504606846975n;
          tmp = constructSendersAndCloseStatus(tmp$ret$3, 1);
        } else {
          return Unit$instance;
        }
        var upd = tmp;
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          tmp$ret$0 = Unit$instance;
          break $l$block;
        }
      }
      tmp$ret$0 = Unit$instance;
    }
    return tmp$ret$0;
  }
  function BufferedChannel$completeCloseOrCancel($this) {
    $this.o24();
  }
  function BufferedChannel$completeClose($this, sendersCur) {
    var lastSegment = BufferedChannel$closeLinkedList($this);
    if ($this.q24()) {
      var lastBufferedCellGlobalIndex = BufferedChannel$markAllEmptyCellsAsClosed($this, lastSegment);
      if (!(lastBufferedCellGlobalIndex === -1n)) {
        $this.p24(lastBufferedCellGlobalIndex);
      }
    }
    BufferedChannel$cancelSuspendedReceiveRequests($this, lastSegment, sendersCur);
    return lastSegment;
  }
  function BufferedChannel$completeCancel($this, sendersCur) {
    var lastSegment = BufferedChannel$completeClose($this, sendersCur);
    BufferedChannel$removeUnprocessedElements($this, lastSegment);
  }
  function BufferedChannel$closeLinkedList($this) {
    var lastSegment = $this.f22_1.kotlinx$atomicfu$value;
    // Inline function 'kotlin.let' call
    var it = $this.d22_1.kotlinx$atomicfu$value;
    if (it.l1t_1 > lastSegment.l1t_1)
      lastSegment = it;
    // Inline function 'kotlin.let' call
    var it_0 = $this.e22_1.kotlinx$atomicfu$value;
    if (it_0.l1t_1 > lastSegment.l1t_1)
      lastSegment = it_0;
    return close(lastSegment);
  }
  function BufferedChannel$markAllEmptyCellsAsClosed($this, lastSegment) {
    var segment = lastSegment;
    while (true) {
      var inductionVariable = get_SEGMENT_SIZE() - 1 | 0;
      if (0 <= inductionVariable)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + -1 | 0;
          var tmp0 = segment.l1t_1;
          // Inline function 'kotlin.Long.times' call
          var other = get_SEGMENT_SIZE();
          // Inline function 'kotlin.Long.plus' call
          var this_0 = multiply(tmp0, fromInt(other));
          var globalIndex = add(this_0, fromInt(index));
          if (globalIndex < $this.y23())
            return -1n;
          cell_update: while (true) {
            var state = segment.t21(index);
            if (state === null || state === get_IN_BUFFER()) {
              if (segment.v21(index, state, get_CHANNEL_CLOSED())) {
                segment.l22();
                break cell_update;
              }
            } else if (state === get_BUFFERED())
              return globalIndex;
            else
              break cell_update;
          }
        }
         while (0 <= inductionVariable);
      var tmp0_elvis_lhs = segment.u22();
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return -1n;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      segment = tmp;
    }
  }
  function BufferedChannel$removeUnprocessedElements($this, lastSegment) {
    var onUndeliveredElement = $this.y21_1;
    var undeliveredElementException = null;
    var suspendedSenders = InlineList$__init__impl__o68toy();
    var segment = lastSegment;
    process_segments: while (true) {
      var inductionVariable = get_SEGMENT_SIZE() - 1 | 0;
      if (0 <= inductionVariable)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + -1 | 0;
          var tmp0 = segment.l1t_1;
          // Inline function 'kotlin.Long.times' call
          var other = get_SEGMENT_SIZE();
          // Inline function 'kotlin.Long.plus' call
          var this_0 = multiply(tmp0, fromInt(other));
          var globalIndex = add(this_0, fromInt(index));
          update_cell: while (true) {
            var state = segment.t21(index);
            if (state === get_DONE_RCV())
              break process_segments;
            else {
              if (state === get_BUFFERED()) {
                if (globalIndex < $this.y23())
                  break process_segments;
                if (segment.v21(index, state, get_CHANNEL_CLOSED())) {
                  if (!(onUndeliveredElement == null)) {
                    var element = segment.q21(index);
                    undeliveredElementException = callUndeliveredElementCatchingException(onUndeliveredElement, element, undeliveredElementException);
                  }
                  segment.s21(index);
                  segment.l22();
                  break update_cell;
                }
              } else {
                if (state === get_IN_BUFFER() || state === null) {
                  if (segment.v21(index, state, get_CHANNEL_CLOSED())) {
                    segment.l22();
                    break update_cell;
                  }
                } else {
                  var tmp;
                  if (isInterface(state, Waiter)) {
                    tmp = true;
                  } else {
                    tmp = state instanceof WaiterEB;
                  }
                  if (tmp) {
                    if (globalIndex < $this.y23())
                      break process_segments;
                    var tmp_0;
                    if (state instanceof WaiterEB) {
                      tmp_0 = state.a24_1;
                    } else {
                      tmp_0 = isInterface(state, Waiter) ? state : THROW_CCE();
                    }
                    var sender = tmp_0;
                    if (segment.v21(index, state, get_CHANNEL_CLOSED())) {
                      if (!(onUndeliveredElement == null)) {
                        var element_0 = segment.q21(index);
                        undeliveredElementException = callUndeliveredElementCatchingException(onUndeliveredElement, element_0, undeliveredElementException);
                      }
                      suspendedSenders = InlineList$plus_impl_rekzju(suspendedSenders, sender);
                      segment.s21(index);
                      segment.l22();
                      break update_cell;
                    }
                  } else {
                    if (state === get_RESUMING_BY_EB() || state === get_RESUMING_BY_RCV())
                      break process_segments;
                    else {
                      if (state === get_RESUMING_BY_EB())
                        continue update_cell;
                      else {
                        break update_cell;
                      }
                    }
                  }
                }
              }
            }
          }
        }
         while (0 <= inductionVariable);
      var tmp0_elvis_lhs = segment.u22();
      var tmp_1;
      if (tmp0_elvis_lhs == null) {
        break process_segments;
      } else {
        tmp_1 = tmp0_elvis_lhs;
      }
      segment = tmp_1;
    }
    var tmp0_0 = suspendedSenders;
    $l$block: {
      // Inline function 'kotlinx.coroutines.internal.InlineList.forEachReversed' call
      var tmp0_subject = InlineList$access$_get_holder__h2fieq(tmp0_0);
      if (tmp0_subject == null) {
        break $l$block;
      } else {
        if (!(tmp0_subject instanceof ArrayList)) {
          var tmp_2 = InlineList$access$_get_holder__h2fieq(tmp0_0);
          var it = !(tmp_2 == null) ? tmp_2 : THROW_CCE();
          BufferedChannel$resumeSenderOnCancelledChannel($this, it);
        } else {
          var tmp_3 = InlineList$access$_get_holder__h2fieq(tmp0_0);
          var list = tmp_3 instanceof ArrayList ? tmp_3 : THROW_CCE();
          var inductionVariable_0 = list.d1() - 1 | 0;
          if (0 <= inductionVariable_0)
            do {
              var i = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + -1 | 0;
              var it_0 = list.i1(i);
              BufferedChannel$resumeSenderOnCancelledChannel($this, it_0);
            }
             while (0 <= inductionVariable_0);
        }
      }
    }
    var tmp1_safe_receiver = undeliveredElementException;
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp1_safe_receiver;
    }
  }
  function BufferedChannel$cancelSuspendedReceiveRequests($this, lastSegment, sendersCounter) {
    var suspendedReceivers = InlineList$__init__impl__o68toy();
    var segment = lastSegment;
    process_segments: while (!(segment == null)) {
      var inductionVariable = get_SEGMENT_SIZE() - 1 | 0;
      if (0 <= inductionVariable)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + -1 | 0;
          var tmp0 = segment.l1t_1;
          // Inline function 'kotlin.Long.times' call
          var other = get_SEGMENT_SIZE();
          // Inline function 'kotlin.Long.plus' call
          var this_0 = multiply(tmp0, fromInt(other));
          if (add(this_0, fromInt(index)) < sendersCounter)
            break process_segments;
          cell_update: while (true) {
            var state = segment.t21(index);
            if (state === null || state === get_IN_BUFFER()) {
              if (segment.v21(index, state, get_CHANNEL_CLOSED())) {
                segment.l22();
                break cell_update;
              }
            } else {
              if (state instanceof WaiterEB) {
                if (segment.v21(index, state, get_CHANNEL_CLOSED())) {
                  suspendedReceivers = InlineList$plus_impl_rekzju(suspendedReceivers, state.a24_1);
                  segment.j22(index, true);
                  break cell_update;
                }
              } else {
                if (isInterface(state, Waiter)) {
                  if (segment.v21(index, state, get_CHANNEL_CLOSED())) {
                    suspendedReceivers = InlineList$plus_impl_rekzju(suspendedReceivers, state);
                    segment.j22(index, true);
                    break cell_update;
                  }
                } else {
                  break cell_update;
                }
              }
            }
          }
        }
         while (0 <= inductionVariable);
      segment = segment.u22();
    }
    var tmp0_0 = suspendedReceivers;
    $l$block: {
      // Inline function 'kotlinx.coroutines.internal.InlineList.forEachReversed' call
      var tmp0_subject = InlineList$access$_get_holder__h2fieq(tmp0_0);
      if (tmp0_subject == null) {
        break $l$block;
      } else {
        if (!(tmp0_subject instanceof ArrayList)) {
          var tmp = InlineList$access$_get_holder__h2fieq(tmp0_0);
          var it = !(tmp == null) ? tmp : THROW_CCE();
          BufferedChannel$resumeReceiverOnClosedChannel($this, it);
        } else {
          var tmp_0 = InlineList$access$_get_holder__h2fieq(tmp0_0);
          var list = tmp_0 instanceof ArrayList ? tmp_0 : THROW_CCE();
          var inductionVariable_0 = list.d1() - 1 | 0;
          if (0 <= inductionVariable_0)
            do {
              var i = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + -1 | 0;
              var it_0 = list.i1(i);
              BufferedChannel$resumeReceiverOnClosedChannel($this, it_0);
            }
             while (0 <= inductionVariable_0);
        }
      }
    }
  }
  function BufferedChannel$resumeReceiverOnClosedChannel($this, $receiver) {
    return BufferedChannel$resumeWaiterOnClosedChannel($this, $receiver, true);
  }
  function BufferedChannel$resumeSenderOnCancelledChannel($this, $receiver) {
    return BufferedChannel$resumeWaiterOnClosedChannel($this, $receiver, false);
  }
  function BufferedChannel$resumeWaiterOnClosedChannel($this, $receiver, receiver) {
    if ($receiver instanceof BufferedChannel$SendBroadcast) {
      // Inline function 'kotlin.coroutines.resume' call
      var this_0 = $receiver.h24_1;
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(false);
      this_0.k9(tmp$ret$1);
    } else {
      if (isInterface($receiver, CancellableContinuation)) {
        // Inline function 'kotlin.coroutines.resumeWithException' call
        // Inline function 'kotlin.Result$Companion.failure' call
        var exception = receiver ? BufferedChannel$_get_receiveException__j1u4e9($this) : $this.x23();
        var tmp$ret$3 = Result$__init__impl__6qmjmw(createFailure(exception));
        $receiver.k9(tmp$ret$3);
      } else {
        if ($receiver instanceof ReceiveCatching) {
          var tmp0 = $receiver.e24_1;
          // Inline function 'kotlin.coroutines.resume' call
          // Inline function 'kotlin.Result$Companion.success' call
          var value = new ChannelResult(ChannelResult$Companion$getInstance().r24($this.a23()));
          var tmp$ret$5 = Result$__init__impl__6qmjmw(value);
          tmp0.k9(tmp$ret$5);
        } else {
          if ($receiver instanceof BufferedChannel$BufferedChannelIterator) {
            $receiver.n24();
          } else {
            if (isInterface($receiver, SelectInstance))
              $receiver.f24($this, get_CHANNEL_CLOSED());
            else {
              // Inline function 'kotlin.error' call
              var message = 'Unexpected waiter: ' + toString($receiver);
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            }
          }
        }
      }
    }
  }
  function BufferedChannel$_get_isClosedForSend0__oalsbu($this, $receiver) {
    return BufferedChannel$isClosed($this, $receiver, false);
  }
  function BufferedChannel$_get_isClosedForReceive0__eb7y4v($this, $receiver) {
    return BufferedChannel$isClosed($this, $receiver, true);
  }
  function BufferedChannel$isClosed($this, sendersAndCloseStatusCur, isClosedForReceive) {
    // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call
    switch (convertToInt(shiftRight(sendersAndCloseStatusCur, 60))) {
      case 0:
        var tmp = false;
        break;
      case 1:
        tmp = false;
        break;
      case 2:
        // Inline function 'kotlinx.coroutines.channels.sendersCounter' call

        var tmp$ret$1 = sendersAndCloseStatusCur & 1152921504606846975n;
        BufferedChannel$completeClose($this, tmp$ret$1);
        tmp = isClosedForReceive ? !$this.s24() : true;
        break;
      case 3:
        // Inline function 'kotlinx.coroutines.channels.sendersCounter' call

        var tmp$ret$2 = sendersAndCloseStatusCur & 1152921504606846975n;
        BufferedChannel$completeCancel($this, tmp$ret$2);
        tmp = true;
        break;
      default:
        // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call

        // Inline function 'kotlin.error' call

        var message = 'unexpected close status: ' + convertToInt(shiftRight(sendersAndCloseStatusCur, 60));
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return tmp;
  }
  function BufferedChannel$isCellNonEmpty($this, segment, index, globalIndex) {
    while (true) {
      var state = segment.t21(index);
      if (state === null || state === get_IN_BUFFER()) {
        if (segment.v21(index, state, get_POISONED())) {
          BufferedChannel$expandBuffer($this);
          return false;
        }
      } else if (state === get_BUFFERED())
        return true;
      else if (state === get_INTERRUPTED_SEND())
        return false;
      else if (state === get_CHANNEL_CLOSED())
        return false;
      else if (state === get_DONE_RCV())
        return false;
      else if (state === get_POISONED())
        return false;
      else if (state === get_RESUMING_BY_EB())
        return true;
      else if (state === get_RESUMING_BY_RCV())
        return false;
      else
        return globalIndex === $this.y23();
    }
  }
  function BufferedChannel$findSegmentSend($this, id, startFrom) {
    var tmp0 = $this.d22_1;
    var tmp6 = createSegmentFunction();
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.coroutines.internal.findSegmentAndMoveForward' call
      while (true) {
        var s = findSegmentInternal(startFrom, id, tmp6);
        var tmp;
        if (SegmentOrClosed$__get_isClosed__impl__begusg(s)) {
          tmp = true;
        } else {
          var tmp2 = SegmentOrClosed$__get_segment__impl__76qqdx(s);
          var tmp$ret$1;
          $l$block_1: {
            // Inline function 'kotlinx.coroutines.internal.moveForward' call
            var tmp$ret$2;
            // Inline function 'kotlinx.atomicfu.loop' call
            while (true) {
              var cur = tmp0.kotlinx$atomicfu$value;
              if (cur.l1t_1 >= tmp2.l1t_1) {
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (!tmp2.n22()) {
                tmp$ret$1 = false;
                break $l$block_1;
              }
              if (tmp0.atomicfu$compareAndSet(cur, tmp2)) {
                if (cur.o22()) {
                  cur.l4();
                }
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (tmp2.o22()) {
                tmp2.l4();
              }
            }
            tmp$ret$1 = tmp$ret$2;
          }
          tmp = tmp$ret$1;
        }
        if (tmp) {
          tmp$ret$0 = s;
          break $l$block_2;
        }
      }
    }
    // Inline function 'kotlin.let' call
    var it = tmp$ret$0;
    var tmp_0;
    if (SegmentOrClosed$__get_isClosed__impl__begusg(it)) {
      BufferedChannel$completeCloseOrCancel($this);
      var tmp0_0 = startFrom.l1t_1;
      // Inline function 'kotlin.Long.times' call
      var other = get_SEGMENT_SIZE();
      if (multiply(tmp0_0, fromInt(other)) < $this.y23()) {
        startFrom.v22();
      }
      tmp_0 = null;
    } else {
      var segment = SegmentOrClosed$__get_segment__impl__76qqdx(it);
      var tmp_1;
      if (segment.l1t_1 > id) {
        var tmp0_1 = segment.l1t_1;
        // Inline function 'kotlin.Long.times' call
        var other_0 = get_SEGMENT_SIZE();
        var tmp$ret$7 = multiply(tmp0_1, fromInt(other_0));
        BufferedChannel$updateSendersCounterIfLower($this, tmp$ret$7);
        var tmp0_2 = segment.l1t_1;
        // Inline function 'kotlin.Long.times' call
        var other_1 = get_SEGMENT_SIZE();
        if (multiply(tmp0_2, fromInt(other_1)) < $this.y23()) {
          segment.v22();
        }
        tmp_1 = null;
      } else {
        // Inline function 'kotlinx.coroutines.assert' call
        tmp_1 = segment;
      }
      tmp_0 = tmp_1;
    }
    return tmp_0;
  }
  function BufferedChannel$findSegmentReceive($this, id, startFrom) {
    var tmp0 = $this.e22_1;
    var tmp6 = createSegmentFunction();
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.coroutines.internal.findSegmentAndMoveForward' call
      while (true) {
        var s = findSegmentInternal(startFrom, id, tmp6);
        var tmp;
        if (SegmentOrClosed$__get_isClosed__impl__begusg(s)) {
          tmp = true;
        } else {
          var tmp2 = SegmentOrClosed$__get_segment__impl__76qqdx(s);
          var tmp$ret$1;
          $l$block_1: {
            // Inline function 'kotlinx.coroutines.internal.moveForward' call
            var tmp$ret$2;
            // Inline function 'kotlinx.atomicfu.loop' call
            while (true) {
              var cur = tmp0.kotlinx$atomicfu$value;
              if (cur.l1t_1 >= tmp2.l1t_1) {
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (!tmp2.n22()) {
                tmp$ret$1 = false;
                break $l$block_1;
              }
              if (tmp0.atomicfu$compareAndSet(cur, tmp2)) {
                if (cur.o22()) {
                  cur.l4();
                }
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (tmp2.o22()) {
                tmp2.l4();
              }
            }
            tmp$ret$1 = tmp$ret$2;
          }
          tmp = tmp$ret$1;
        }
        if (tmp) {
          tmp$ret$0 = s;
          break $l$block_2;
        }
      }
    }
    // Inline function 'kotlin.let' call
    var it = tmp$ret$0;
    var tmp_0;
    if (SegmentOrClosed$__get_isClosed__impl__begusg(it)) {
      BufferedChannel$completeCloseOrCancel($this);
      var tmp0_0 = startFrom.l1t_1;
      // Inline function 'kotlin.Long.times' call
      var other = get_SEGMENT_SIZE();
      if (multiply(tmp0_0, fromInt(other)) < $this.b23()) {
        startFrom.v22();
      }
      tmp_0 = null;
    } else {
      var segment = SegmentOrClosed$__get_segment__impl__76qqdx(it);
      var tmp_1;
      if (!BufferedChannel$_get_isRendezvousOrUnlimited__7nul1u($this)) {
        var tmp0_1 = BufferedChannel$_get_bufferEndCounter__5q9ugm($this);
        // Inline function 'kotlin.Long.div' call
        var other_0 = get_SEGMENT_SIZE();
        tmp_1 = id <= divide(tmp0_1, fromInt(other_0));
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        var tmp0_2 = $this.f22_1;
        $l$block_5: {
          // Inline function 'kotlinx.coroutines.internal.moveForward' call
          // Inline function 'kotlinx.atomicfu.loop' call
          while (true) {
            var cur_0 = tmp0_2.kotlinx$atomicfu$value;
            if (cur_0.l1t_1 >= segment.l1t_1) {
              break $l$block_5;
            }
            if (!segment.n22()) {
              break $l$block_5;
            }
            if (tmp0_2.atomicfu$compareAndSet(cur_0, segment)) {
              if (cur_0.o22()) {
                cur_0.l4();
              }
              break $l$block_5;
            }
            if (segment.o22()) {
              segment.l4();
            }
          }
        }
      }
      var tmp_2;
      if (segment.l1t_1 > id) {
        var tmp0_3 = segment.l1t_1;
        // Inline function 'kotlin.Long.times' call
        var other_1 = get_SEGMENT_SIZE();
        var tmp$ret$11 = multiply(tmp0_3, fromInt(other_1));
        BufferedChannel$updateReceiversCounterIfLower($this, tmp$ret$11);
        var tmp0_4 = segment.l1t_1;
        // Inline function 'kotlin.Long.times' call
        var other_2 = get_SEGMENT_SIZE();
        if (multiply(tmp0_4, fromInt(other_2)) < $this.b23()) {
          segment.v22();
        }
        tmp_2 = null;
      } else {
        // Inline function 'kotlinx.coroutines.assert' call
        tmp_2 = segment;
      }
      tmp_0 = tmp_2;
    }
    return tmp_0;
  }
  function BufferedChannel$findSegmentBufferEnd($this, id, startFrom, currentBufferEndCounter) {
    var tmp0 = $this.f22_1;
    var tmp6 = createSegmentFunction();
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.coroutines.internal.findSegmentAndMoveForward' call
      while (true) {
        var s = findSegmentInternal(startFrom, id, tmp6);
        var tmp;
        if (SegmentOrClosed$__get_isClosed__impl__begusg(s)) {
          tmp = true;
        } else {
          var tmp2 = SegmentOrClosed$__get_segment__impl__76qqdx(s);
          var tmp$ret$1;
          $l$block_1: {
            // Inline function 'kotlinx.coroutines.internal.moveForward' call
            var tmp$ret$2;
            // Inline function 'kotlinx.atomicfu.loop' call
            while (true) {
              var cur = tmp0.kotlinx$atomicfu$value;
              if (cur.l1t_1 >= tmp2.l1t_1) {
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (!tmp2.n22()) {
                tmp$ret$1 = false;
                break $l$block_1;
              }
              if (tmp0.atomicfu$compareAndSet(cur, tmp2)) {
                if (cur.o22()) {
                  cur.l4();
                }
                tmp$ret$1 = true;
                break $l$block_1;
              }
              if (tmp2.o22()) {
                tmp2.l4();
              }
            }
            tmp$ret$1 = tmp$ret$2;
          }
          tmp = tmp$ret$1;
        }
        if (tmp) {
          tmp$ret$0 = s;
          break $l$block_2;
        }
      }
    }
    // Inline function 'kotlin.let' call
    var it = tmp$ret$0;
    var tmp_0;
    if (SegmentOrClosed$__get_isClosed__impl__begusg(it)) {
      BufferedChannel$completeCloseOrCancel($this);
      BufferedChannel$moveSegmentBufferEndToSpecifiedOrLast($this, id, startFrom);
      BufferedChannel$incCompletedExpandBufferAttempts($this);
      tmp_0 = null;
    } else {
      var segment = SegmentOrClosed$__get_segment__impl__76qqdx(it);
      var tmp_1;
      if (segment.l1t_1 > id) {
        // Inline function 'kotlin.Long.plus' call
        var tmp_2 = add(currentBufferEndCounter, fromInt(1));
        var tmp0_0 = segment.l1t_1;
        // Inline function 'kotlin.Long.times' call
        var other = get_SEGMENT_SIZE();
        var tmp$ret$7 = multiply(tmp0_0, fromInt(other));
        if ($this.b22_1.atomicfu$compareAndSet(tmp_2, tmp$ret$7)) {
          var tmp0_1 = segment.l1t_1;
          // Inline function 'kotlin.Long.times' call
          var other_0 = get_SEGMENT_SIZE();
          var tmp$ret$8 = multiply(tmp0_1, fromInt(other_0));
          BufferedChannel$incCompletedExpandBufferAttempts($this, subtract(tmp$ret$8, currentBufferEndCounter));
        } else {
          BufferedChannel$incCompletedExpandBufferAttempts($this);
        }
        tmp_1 = null;
      } else {
        // Inline function 'kotlinx.coroutines.assert' call
        tmp_1 = segment;
      }
      tmp_0 = tmp_1;
    }
    return tmp_0;
  }
  function BufferedChannel$moveSegmentBufferEndToSpecifiedOrLast($this, id, startFrom) {
    var segment = startFrom;
    $l$loop: while (segment.l1t_1 < id) {
      var tmp0_elvis_lhs = segment.r22();
      var tmp;
      if (tmp0_elvis_lhs == null) {
        break $l$loop;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      segment = tmp;
    }
    while (true) {
      $l$loop_0: while (segment.m22()) {
        var tmp1_elvis_lhs = segment.r22();
        var tmp_0;
        if (tmp1_elvis_lhs == null) {
          break $l$loop_0;
        } else {
          tmp_0 = tmp1_elvis_lhs;
        }
        segment = tmp_0;
      }
      var tmp0 = $this.f22_1;
      var tmp2 = segment;
      var tmp$ret$0;
      $l$block_1: {
        // Inline function 'kotlinx.coroutines.internal.moveForward' call
        var tmp$ret$1;
        // Inline function 'kotlinx.atomicfu.loop' call
        while (true) {
          var cur = tmp0.kotlinx$atomicfu$value;
          if (cur.l1t_1 >= tmp2.l1t_1) {
            tmp$ret$0 = true;
            break $l$block_1;
          }
          if (!tmp2.n22()) {
            tmp$ret$0 = false;
            break $l$block_1;
          }
          if (tmp0.atomicfu$compareAndSet(cur, tmp2)) {
            if (cur.o22()) {
              cur.l4();
            }
            tmp$ret$0 = true;
            break $l$block_1;
          }
          if (tmp2.o22()) {
            tmp2.l4();
          }
        }
        tmp$ret$0 = tmp$ret$1;
      }
      if (tmp$ret$0)
        return Unit$instance;
    }
  }
  function BufferedChannel$updateSendersCounterIfLower($this, value) {
    var tmp$ret$0;
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.z21_1;
    while (true) {
      var cur = this_0.kotlinx$atomicfu$value;
      // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
      var curCounter = cur & 1152921504606846975n;
      if (curCounter >= value)
        return Unit$instance;
      // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call
      var tmp$ret$3 = convertToInt(shiftRight(cur, 60));
      var update = constructSendersAndCloseStatus(curCounter, tmp$ret$3);
      if ($this.z21_1.atomicfu$compareAndSet(cur, update))
        return Unit$instance;
    }
    return tmp$ret$0;
  }
  function BufferedChannel$updateReceiversCounterIfLower($this, value) {
    var tmp$ret$0;
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = $this.a22_1;
    while (true) {
      var cur = this_0.kotlinx$atomicfu$value;
      if (cur >= value)
        return Unit$instance;
      if ($this.a22_1.atomicfu$compareAndSet(cur, value))
        return Unit$instance;
    }
    return tmp$ret$0;
  }
  function BufferedChannel$bindCancellationFunResult($this, $receiver) {
    return BufferedChannel$BufferedChannel$onCancellationChannelResultImplDoNotCall$ref($this);
  }
  function BufferedChannel$onCancellationChannelResultImplDoNotCall($this, cause, element, context) {
    callUndeliveredElement(ensureNotNull($this.y21_1), ensureNotNull(ChannelResult$getOrNull_impl_wuf2zz(element)), context);
  }
  function BufferedChannel$bindCancellationFun($this, $receiver, element) {
    return BufferedChannel$BufferedChannel$bindCancellationFun$lambda($receiver, element);
  }
  function BufferedChannel$bindCancellationFun_0($this, $receiver) {
    return BufferedChannel$BufferedChannel$onCancellationImplDoNotCall$ref($this);
  }
  function BufferedChannel$onCancellationImplDoNotCall($this, cause, element, context) {
    callUndeliveredElement(ensureNotNull($this.y21_1), element, context);
  }
  function BufferedChannel$access$_get_sendersAndCloseStatus__p41fds($this) {
    return $this.z21_1;
  }
  function BufferedChannel$access$_get_sendSegment__wdza2u($this) {
    return $this.d22_1;
  }
  function BufferedChannel$access$prepareSenderForSuspension($this, $receiver, segment, index) {
    return BufferedChannel$prepareSenderForSuspension($this, $receiver, segment, index);
  }
  function BufferedChannel$access$updateCellSend($this, segment, index, element, s, waiter, closed) {
    return BufferedChannel$updateCellSend($this, segment, index, element, s, waiter, closed);
  }
  function BufferedChannel$access$_get_isClosedForSend0__v4n7ai($this, $receiver) {
    return BufferedChannel$_get_isClosedForSend0__oalsbu($this, $receiver);
  }
  function BufferedChannel$access$findSegmentSend($this, id, startFrom) {
    return BufferedChannel$findSegmentSend($this, id, startFrom);
  }
  function BufferedChannel$BufferedChannel$onUndeliveredElementReceiveCancellationConstructor$lambda$lambda($element, this$0, $select) {
    return function (_unused_var__etf5q3, _unused_var__etf5q3_0, _unused_var__etf5q3_1) {
      if (!($element === get_CHANNEL_CLOSED())) {
        callUndeliveredElement(this$0.y21_1, $element, $select.f9());
      }
      return Unit$instance;
    };
  }
  function BufferedChannel$BufferedChannel$onUndeliveredElementReceiveCancellationConstructor$lambda(this$0) {
    return function (select, _unused_var__etf5q3, element) {
      return BufferedChannel$BufferedChannel$onUndeliveredElementReceiveCancellationConstructor$lambda$lambda(element, this$0, select);
    };
  }
  function BufferedChannel$BufferedChannel$onCancellationChannelResultImplDoNotCall$ref(p0) {
    return constructCallableReference(function (p0_0, p1, p2) {
      var tmp0 = p0;
      BufferedChannel$onCancellationChannelResultImplDoNotCall(tmp0, p0_0, p1.u24_1, p2);
      return Unit$instance;
    }, 3, 0, 12, 'onCancellationChannelResultImplDoNotCall', [p0]);
  }
  function BufferedChannel$BufferedChannel$bindCancellationFun$lambda($this_bindCancellationFun, $element) {
    return function (_unused_var__etf5q3, _unused_var__etf5q3_0, context) {
      callUndeliveredElement($this_bindCancellationFun, $element, context);
      return Unit$instance;
    };
  }
  function BufferedChannel$BufferedChannel$onCancellationImplDoNotCall$ref(p0) {
    return constructCallableReference(function (p0_0, p1, p2) {
      var tmp0 = p0;
      BufferedChannel$onCancellationImplDoNotCall(tmp0, p0_0, p1, p2);
      return Unit$instance;
    }, 3, 0, 13, 'onCancellationImplDoNotCall', [p0]);
  }
  function BufferedChannel$$sendCOROUTINE$(_this__u8e3s4, element, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.d25_1 = _this__u8e3s4;
    this.e25_1 = element;
  }
  protoOf(BufferedChannel$$sendCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 11;
            this.p25_1 = this.d25_1;
            this.o25_1 = this.e25_1;
            this.n25_1 = null;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            this.h25_1 = this.p25_1;
            this.k25_1 = this.o25_1;
            this.i25_1 = this.n25_1;
            this.g25_1 = BufferedChannel$access$_get_sendSegment__wdza2u(this.h25_1).kotlinx$atomicfu$value;
            this.z8_1 = 2;
            continue $sm;
          case 2:
            if (!true) {
              this.z8_1 = 12;
              continue $sm;
            }

            var sendersAndCloseStatusCur = BufferedChannel$access$_get_sendersAndCloseStatus__p41fds(this.h25_1).atomicfu$getAndIncrement$long();
            this.j25_1 = sendersAndCloseStatusCur & 1152921504606846975n;
            this.l25_1 = BufferedChannel$access$_get_isClosedForSend0__v4n7ai(this.h25_1, sendersAndCloseStatusCur);
            var tmp0 = this.j25_1;
            var other = get_SEGMENT_SIZE();
            var id = divide(tmp0, fromInt(other));
            var tmp0_0 = this.j25_1;
            var other_0 = get_SEGMENT_SIZE();
            this.f25_1 = convertToInt(modulo(tmp0_0, fromInt(other_0)));
            if (!(this.g25_1.l1t_1 === id)) {
              var tmp0_elvis_lhs = BufferedChannel$access$findSegmentSend(this.h25_1, id, this.g25_1);
              if (tmp0_elvis_lhs == null) {
                if (this.l25_1) {
                  this.z8_1 = 10;
                  suspendResult = BufferedChannel$onClosedSend(this.d25_1, this.e25_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  this.z8_1 = 2;
                  continue $sm;
                }
              } else {
                this.m25_1 = tmp0_elvis_lhs;
                this.z8_1 = 3;
                continue $sm;
              }
            } else {
              this.z8_1 = 4;
              continue $sm;
            }

          case 3:
            this.g25_1 = this.m25_1;
            this.z8_1 = 4;
            continue $sm;
          case 4:
            var tmp1_subject = BufferedChannel$access$updateCellSend(this.h25_1, this.g25_1, this.f25_1, this.k25_1, this.j25_1, this.i25_1, this.l25_1);
            if (tmp1_subject === 0) {
              this.g25_1.v22();
              this.z8_1 = 13;
              continue $sm;
            } else {
              if (tmp1_subject === 1) {
                this.z8_1 = 13;
                continue $sm;
              } else {
                if (tmp1_subject === 2) {
                  if (this.l25_1) {
                    this.g25_1.l22();
                    this.z8_1 = 9;
                    suspendResult = BufferedChannel$onClosedSend(this.d25_1, this.e25_1, this);
                    if (suspendResult === get_COROUTINE_SUSPENDED()) {
                      return suspendResult;
                    }
                    continue $sm;
                  } else {
                    this.z8_1 = 8;
                    continue $sm;
                  }
                } else {
                  if (tmp1_subject === 4) {
                    if (this.j25_1 < this.h25_1.y23()) {
                      this.g25_1.v22();
                    }
                    this.z8_1 = 7;
                    suspendResult = BufferedChannel$onClosedSend(this.d25_1, this.e25_1, this);
                    if (suspendResult === get_COROUTINE_SUSPENDED()) {
                      return suspendResult;
                    }
                    continue $sm;
                  } else {
                    if (tmp1_subject === 5) {
                      this.g25_1.v22();
                      this.z8_1 = 2;
                      continue $sm;
                    } else {
                      if (tmp1_subject === 3) {
                        var tmp0_1 = this.g25_1;
                        var tmp2 = this.f25_1;
                        var tmp4 = this.k25_1;
                        var s = this.j25_1;
                        this.z8_1 = 6;
                        suspendResult = BufferedChannel$sendOnNoWaiterSuspend(this.d25_1, tmp0_1, tmp2, tmp4, s, this);
                        if (suspendResult === get_COROUTINE_SUSPENDED()) {
                          return suspendResult;
                        }
                        continue $sm;
                      } else {
                        this.z8_1 = 5;
                        continue $sm;
                      }
                    }
                  }
                }
              }
            }

          case 5:
            this.z8_1 = 2;
            continue $sm;
          case 6:
            this.z8_1 = 13;
            continue $sm;
          case 7:
            this.z8_1 = 13;
            continue $sm;
          case 8:
            var tmp_0 = this.i25_1;
            var tmp2_safe_receiver = !(tmp_0 == null) && isInterface(tmp_0, Waiter) ? tmp_0 : null;
            if (tmp2_safe_receiver == null)
              null;
            else {
              BufferedChannel$access$prepareSenderForSuspension(this.h25_1, tmp2_safe_receiver, this.g25_1, this.f25_1);
            }

            this.g25_1;
            this.f25_1;
            this.z8_1 = 13;
            continue $sm;
          case 9:
            this.z8_1 = 13;
            continue $sm;
          case 10:
            this.z8_1 = 13;
            continue $sm;
          case 11:
            throw this.c9_1;
          case 12:
            if (false) {
              this.z8_1 = 1;
              continue $sm;
            }

            this.z8_1 = 13;
            continue $sm;
          case 13:
            return Unit$instance;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 11) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function BufferedChannel$$receiveCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.y25_1 = _this__u8e3s4;
  }
  protoOf(BufferedChannel$$receiveCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 8;
            this.i26_1 = this.y25_1;
            this.h26_1 = null;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            this.e26_1 = this.i26_1;
            this.f26_1 = this.h26_1;
            this.b26_1 = this.e26_1.e22_1.kotlinx$atomicfu$value;
            this.z8_1 = 2;
            continue $sm;
          case 2:
            if (!true) {
              this.z8_1 = 9;
              continue $sm;
            }

            if (this.e26_1.c23()) {
              throw recoverStackTrace_0(BufferedChannel$_get_receiveException__j1u4e9(this.y25_1));
            } else {
              this.z8_1 = 3;
              continue $sm;
            }

          case 3:
            this.c26_1 = this.e26_1.a22_1.atomicfu$getAndIncrement$long();
            var tmp0 = this.c26_1;
            var other = get_SEGMENT_SIZE();
            var id = divide(tmp0, fromInt(other));
            var tmp0_0 = this.c26_1;
            var other_0 = get_SEGMENT_SIZE();
            this.d26_1 = convertToInt(modulo(tmp0_0, fromInt(other_0)));
            if (!(this.b26_1.l1t_1 === id)) {
              var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive(this.e26_1, id, this.b26_1);
              if (tmp0_elvis_lhs == null) {
                this.z8_1 = 2;
                continue $sm;
              } else {
                this.g26_1 = tmp0_elvis_lhs;
                this.z8_1 = 4;
                continue $sm;
              }
            } else {
              this.z8_1 = 5;
              continue $sm;
            }

          case 4:
            this.b26_1 = this.g26_1;
            this.z8_1 = 5;
            continue $sm;
          case 5:
            var updCellResult = BufferedChannel$updateCellReceive(this.e26_1, this.b26_1, this.d26_1, this.c26_1, this.f26_1);
            if (updCellResult === get_SUSPEND()) {
              var tmp_0 = this.f26_1;
              var tmp1_safe_receiver = !(tmp_0 == null) && isInterface(tmp_0, Waiter) ? tmp_0 : null;
              if (tmp1_safe_receiver == null)
                null;
              else {
                BufferedChannel$prepareReceiverForSuspension(this.e26_1, tmp1_safe_receiver, this.b26_1, this.d26_1);
              }
              this.b26_1;
              this.d26_1;
              this.c26_1;
              var message = 'unexpected';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            } else {
              if (updCellResult === get_FAILED()) {
                if (this.c26_1 < this.e26_1.b23()) {
                  this.b26_1.v22();
                }
                this.z8_1 = 2;
                continue $sm;
              } else {
                if (updCellResult === get_SUSPEND_NO_WAITER()) {
                  var tmp0_1 = this.b26_1;
                  var tmp2 = this.d26_1;
                  var r = this.c26_1;
                  this.z8_1 = 6;
                  suspendResult = BufferedChannel$receiveOnNoWaiterSuspend(this.y25_1, tmp0_1, tmp2, r, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  this.b26_1.v22();
                  return updCellResult;
                }
              }
            }

          case 6:
            this.a26_1 = suspendResult;
            this.z8_1 = 7;
            continue $sm;
          case 7:
            this.z25_1 = this.a26_1;
            this.z8_1 = 10;
            continue $sm;
          case 8:
            throw this.c9_1;
          case 9:
            if (false) {
              this.z8_1 = 1;
              continue $sm;
            }

            this.z8_1 = 10;
            continue $sm;
          case 10:
            return this.z25_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 8) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function BufferedChannel(capacity, onUndeliveredElement) {
    onUndeliveredElement = onUndeliveredElement === VOID ? null : onUndeliveredElement;
    this.x21_1 = capacity;
    this.y21_1 = onUndeliveredElement;
    // Inline function 'kotlin.require' call
    if (!(this.x21_1 >= 0)) {
      var message = 'Invalid channel capacity: ' + this.x21_1 + ', should be >=0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    this.z21_1 = atomic$long$1(0n);
    this.a22_1 = atomic$long$1(0n);
    this.b22_1 = atomic$long$1(initialBufferEnd(this.x21_1));
    this.c22_1 = atomic$long$1(BufferedChannel$_get_bufferEndCounter__5q9ugm(this));
    var firstSegment = new ChannelSegment(0n, null, this, 3);
    this.d22_1 = atomic$ref$1(firstSegment);
    this.e22_1 = atomic$ref$1(firstSegment);
    var tmp;
    if (BufferedChannel$_get_isRendezvousOrUnlimited__7nul1u(this)) {
      var tmp_0 = get_NULL_SEGMENT();
      tmp = tmp_0 instanceof ChannelSegment ? tmp_0 : THROW_CCE();
    } else {
      tmp = firstSegment;
    }
    this.f22_1 = atomic$ref$1(tmp);
    var tmp_1;
    if (this.y21_1 == null) {
      tmp_1 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_1 = BufferedChannel$BufferedChannel$onUndeliveredElementReceiveCancellationConstructor$lambda(this);
    }
    this.g22_1 = tmp_1;
    this.h22_1 = atomic$ref$1(get_NO_CLOSE_CAUSE());
    this.i22_1 = atomic$ref$1(null);
  }
  protoOf(BufferedChannel).b23 = function () {
    // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
    return this.z21_1.kotlinx$atomicfu$value & 1152921504606846975n;
  };
  protoOf(BufferedChannel).y23 = function () {
    return this.a22_1.kotlinx$atomicfu$value;
  };
  protoOf(BufferedChannel).j26 = function (element, $completion) {
    return (new BufferedChannel$$sendCOROUTINE$(this, element, $completion)).h9();
  };
  protoOf(BufferedChannel).k26 = function (element) {
    if (shouldSendSuspend0(this, this.z21_1.kotlinx$atomicfu$value))
      return ChannelResult$Companion$getInstance().l26();
    var tmp4 = get_INTERRUPTED_SEND();
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.coroutines.channels.BufferedChannel.sendImpl' call
      var segment = BufferedChannel$access$_get_sendSegment__wdza2u(this).kotlinx$atomicfu$value;
      $l$loop_0: while (true) {
        var sendersAndCloseStatusCur = BufferedChannel$access$_get_sendersAndCloseStatus__p41fds(this).atomicfu$getAndIncrement$long();
        // Inline function 'kotlinx.coroutines.channels.sendersCounter' call
        var s = sendersAndCloseStatusCur & 1152921504606846975n;
        var closed = BufferedChannel$access$_get_isClosedForSend0__v4n7ai(this, sendersAndCloseStatusCur);
        // Inline function 'kotlin.Long.div' call
        var other = get_SEGMENT_SIZE();
        var id = divide(s, fromInt(other));
        // Inline function 'kotlin.Long.rem' call
        var other_0 = get_SEGMENT_SIZE();
        var tmp$ret$3 = modulo(s, fromInt(other_0));
        var i = convertToInt(tmp$ret$3);
        if (!(segment.l1t_1 === id)) {
          var tmp0_elvis_lhs = BufferedChannel$access$findSegmentSend(this, id, segment);
          var tmp;
          if (tmp0_elvis_lhs == null) {
            if (closed) {
              tmp$ret$0 = ChannelResult$Companion$getInstance().r24(this.x23());
              break $l$block_5;
            } else {
              continue $l$loop_0;
            }
          } else {
            tmp = tmp0_elvis_lhs;
          }
          segment = tmp;
        }
        switch (BufferedChannel$access$updateCellSend(this, segment, i, element, s, tmp4, closed)) {
          case 0:
            segment.v22();
            tmp$ret$0 = ChannelResult$Companion$getInstance().d24(Unit$instance);
            break $l$block_5;
          case 1:
            tmp$ret$0 = ChannelResult$Companion$getInstance().d24(Unit$instance);
            break $l$block_5;
          case 2:
            if (closed) {
              segment.l22();
              tmp$ret$0 = ChannelResult$Companion$getInstance().r24(this.x23());
              break $l$block_5;
            }

            var tmp2_safe_receiver = !(tmp4 == null) && isInterface(tmp4, Waiter) ? tmp4 : null;
            if (tmp2_safe_receiver == null)
              null;
            else {
              BufferedChannel$access$prepareSenderForSuspension(this, tmp2_safe_receiver, segment, i);
            }

            segment.l22();
            tmp$ret$0 = ChannelResult$Companion$getInstance().l26();
            break $l$block_5;
          case 4:
            if (s < this.y23()) {
              segment.v22();
            }

            tmp$ret$0 = ChannelResult$Companion$getInstance().r24(this.x23());
            break $l$block_5;
          case 5:
            segment.v22();
            continue $l$loop_0;
          case 3:
            // Inline function 'kotlin.error' call

            var message = 'unexpected';
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(BufferedChannel).g24 = function () {
  };
  protoOf(BufferedChannel).z23 = function () {
  };
  protoOf(BufferedChannel).m26 = function ($completion) {
    return (new BufferedChannel$$receiveCOROUTINE$(this, $completion)).h9();
  };
  protoOf(BufferedChannel).p24 = function (globalCellIndex) {
    // Inline function 'kotlinx.coroutines.assert' call
    var segment = this.e22_1.kotlinx$atomicfu$value;
    $l$loop_0: while (true) {
      var r = this.a22_1.kotlinx$atomicfu$value;
      // Inline function 'kotlin.Long.plus' call
      var other = this.x21_1;
      var tmp0 = add(r, fromInt(other));
      // Inline function 'kotlin.math.max' call
      var b = BufferedChannel$_get_bufferEndCounter__5q9ugm(this);
      if (globalCellIndex < (tmp0 >= b ? tmp0 : b))
        return Unit$instance;
      // Inline function 'kotlin.Long.plus' call
      var tmp$ret$3 = add(r, fromInt(1));
      if (!this.a22_1.atomicfu$compareAndSet(r, tmp$ret$3))
        continue $l$loop_0;
      // Inline function 'kotlin.Long.div' call
      var other_0 = get_SEGMENT_SIZE();
      var id = divide(r, fromInt(other_0));
      // Inline function 'kotlin.Long.rem' call
      var other_1 = get_SEGMENT_SIZE();
      var tmp$ret$5 = modulo(r, fromInt(other_1));
      var i = convertToInt(tmp$ret$5);
      if (!(segment.l1t_1 === id)) {
        var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive(this, id, segment);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          continue $l$loop_0;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        segment = tmp;
      }
      var updCellResult = BufferedChannel$updateCellReceive(this, segment, i, r, null);
      if (updCellResult === get_FAILED()) {
        if (r < this.b23()) {
          segment.v22();
        }
      } else {
        segment.v22();
        var tmp1_safe_receiver = this.y21_1;
        var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : callUndeliveredElementCatchingException(tmp1_safe_receiver, updCellResult);
        if (tmp2_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          throw tmp2_safe_receiver;
        }
      }
    }
  };
  protoOf(BufferedChannel).k22 = function (globalIndex) {
    if (BufferedChannel$_get_isRendezvousOrUnlimited__7nul1u(this))
      return Unit$instance;
    while (BufferedChannel$_get_bufferEndCounter__5q9ugm(this) <= globalIndex) {
    }
    // Inline function 'kotlin.repeat' call
    var times = get_EXPAND_BUFFER_COMPLETION_WAIT_ITERATIONS();
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var b = BufferedChannel$_get_bufferEndCounter__5q9ugm(this);
        // Inline function 'kotlinx.coroutines.channels.ebCompletedCounter' call
        var ebCompleted = this.c22_1.kotlinx$atomicfu$value & 4611686018427387903n;
        if (b === ebCompleted && b === BufferedChannel$_get_bufferEndCounter__5q9ugm(this))
          return Unit$instance;
      }
       while (inductionVariable < times);
    var tmp0 = this.c22_1;
    $l$block: {
      // Inline function 'kotlinx.atomicfu.update' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        // Inline function 'kotlinx.coroutines.channels.ebCompletedCounter' call
        var tmp$ret$5 = cur & 4611686018427387903n;
        var upd = constructEBCompletedAndPauseFlag(tmp$ret$5, true);
        if (tmp0.atomicfu$compareAndSet(cur, upd)) {
          break $l$block;
        }
      }
    }
    while (true) {
      var b_0 = BufferedChannel$_get_bufferEndCounter__5q9ugm(this);
      var ebCompletedAndBit = this.c22_1.kotlinx$atomicfu$value;
      // Inline function 'kotlinx.coroutines.channels.ebCompletedCounter' call
      var ebCompleted_0 = ebCompletedAndBit & 4611686018427387903n;
      // Inline function 'kotlinx.coroutines.channels.ebPauseExpandBuffers' call
      var pauseExpandBuffers = !((ebCompletedAndBit & 4611686018427387904n) === 0n);
      if (b_0 === ebCompleted_0 && b_0 === BufferedChannel$_get_bufferEndCounter__5q9ugm(this)) {
        var tmp0_0 = this.c22_1;
        $l$block_0: {
          // Inline function 'kotlinx.atomicfu.update' call
          while (true) {
            var cur_0 = tmp0_0.kotlinx$atomicfu$value;
            // Inline function 'kotlinx.coroutines.channels.ebCompletedCounter' call
            var tmp$ret$10 = cur_0 & 4611686018427387903n;
            var upd_0 = constructEBCompletedAndPauseFlag(tmp$ret$10, false);
            if (tmp0_0.atomicfu$compareAndSet(cur_0, upd_0)) {
              break $l$block_0;
            }
          }
        }
        return Unit$instance;
      }
      if (!pauseExpandBuffers) {
        this.c22_1.atomicfu$compareAndSet(ebCompletedAndBit, constructEBCompletedAndPauseFlag(ebCompleted_0, true));
      }
    }
  };
  protoOf(BufferedChannel).t = function () {
    return new BufferedChannel$BufferedChannelIterator(this);
  };
  protoOf(BufferedChannel).a23 = function () {
    var tmp = this.h22_1.kotlinx$atomicfu$value;
    return tmp == null || tmp instanceof Error ? tmp : THROW_CCE();
  };
  protoOf(BufferedChannel).x23 = function () {
    var tmp0_elvis_lhs = this.a23();
    return tmp0_elvis_lhs == null ? new ClosedSendChannelException('Channel was closed') : tmp0_elvis_lhs;
  };
  protoOf(BufferedChannel).n26 = function () {
  };
  protoOf(BufferedChannel).o26 = function (cause) {
    return this.p26(cause, false);
  };
  protoOf(BufferedChannel).u1q = function (cause) {
    this.r26(cause);
  };
  protoOf(BufferedChannel).r26 = function (cause) {
    return this.p26(cause == null ? CancellationException$CancellationException_init_$Create$('Channel was cancelled') : cause, true);
  };
  protoOf(BufferedChannel).p26 = function (cause, cancel) {
    if (cancel) {
      BufferedChannel$markCancellationStarted(this);
    }
    var closedByThisOperation = this.h22_1.atomicfu$compareAndSet(get_NO_CLOSE_CAUSE(), cause);
    if (cancel) {
      BufferedChannel$markCancelled(this);
    } else {
      BufferedChannel$markClosed(this);
    }
    BufferedChannel$completeCloseOrCancel(this);
    // Inline function 'kotlin.also' call
    this.n26();
    if (closedByThisOperation) {
      BufferedChannel$invokeCloseHandler(this);
    }
    return closedByThisOperation;
  };
  protoOf(BufferedChannel).q24 = function () {
    return false;
  };
  protoOf(BufferedChannel).o24 = function () {
    return BufferedChannel$_get_isClosedForSend0__oalsbu(this, this.z21_1.kotlinx$atomicfu$value);
  };
  protoOf(BufferedChannel).c23 = function () {
    return BufferedChannel$_get_isClosedForReceive0__eb7y4v(this, this.z21_1.kotlinx$atomicfu$value);
  };
  protoOf(BufferedChannel).s24 = function () {
    $l$loop: while (true) {
      var segment = this.e22_1.kotlinx$atomicfu$value;
      var r = this.y23();
      var s = this.b23();
      if (s <= r)
        return false;
      // Inline function 'kotlin.Long.div' call
      var other = get_SEGMENT_SIZE();
      var id = divide(r, fromInt(other));
      if (!(segment.l1t_1 === id)) {
        var tmp0_elvis_lhs = BufferedChannel$findSegmentReceive(this, id, segment);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          if (this.e22_1.kotlinx$atomicfu$value.l1t_1 < id) {
            return false;
          } else {
            continue $l$loop;
          }
        } else {
          tmp = tmp0_elvis_lhs;
        }
        segment = tmp;
      }
      segment.v22();
      // Inline function 'kotlin.Long.rem' call
      var other_0 = get_SEGMENT_SIZE();
      var tmp$ret$1 = modulo(r, fromInt(other_0));
      var i = convertToInt(tmp$ret$1);
      if (BufferedChannel$isCellNonEmpty(this, segment, i, r))
        return true;
      // Inline function 'kotlin.Long.plus' call
      var tmp$ret$2 = add(r, fromInt(1));
      this.a22_1.atomicfu$compareAndSet(r, tmp$ret$2);
    }
  };
  protoOf(BufferedChannel).toString = function () {
    var sb = StringBuilder$StringBuilder_init_$Create$();
    // Inline function 'kotlinx.coroutines.channels.sendersCloseStatus' call
    var this_0 = this.z21_1.kotlinx$atomicfu$value;
    var tmp0_subject = convertToInt(shiftRight(this_0, 60));
    if (tmp0_subject === 2) {
      sb.q('closed,');
    } else if (tmp0_subject === 3) {
      sb.q('cancelled,');
    }
    sb.q('capacity=' + this.x21_1 + ',');
    sb.q('data=[');
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = listOf([this.e22_1.kotlinx$atomicfu$value, this.d22_1.kotlinx$atomicfu$value, this.f22_1.kotlinx$atomicfu$value]);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0();
    var _iterator__ex2g4s = tmp0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      if (!(element === get_NULL_SEGMENT())) {
        destination.c1(element);
      }
    }
    var tmp$ret$4;
    $l$block: {
      // Inline function 'kotlin.collections.minBy' call
      var iterator = destination.t();
      if (!iterator.u())
        throw NoSuchElementException$NoSuchElementException_init_$Create$();
      var minElem = iterator.v();
      if (!iterator.u()) {
        tmp$ret$4 = minElem;
        break $l$block;
      }
      var minValue = minElem.l1t_1;
      do {
        var e = iterator.v();
        var v = e.l1t_1;
        if (compareTo(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.u());
      tmp$ret$4 = minElem;
    }
    var firstSegment = tmp$ret$4;
    var r = this.y23();
    var s = this.b23();
    var segment = firstSegment;
    append_elements: while (true) {
      var inductionVariable = 0;
      var last_0 = get_SEGMENT_SIZE();
      if (inductionVariable < last_0)
        process_cell: do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp0_0 = segment.l1t_1;
          // Inline function 'kotlin.Long.times' call
          var other = get_SEGMENT_SIZE();
          // Inline function 'kotlin.Long.plus' call
          var this_1 = multiply(tmp0_0, fromInt(other));
          var globalCellIndex = add(this_1, fromInt(i));
          if (globalCellIndex >= s && globalCellIndex >= r)
            break append_elements;
          var cellState = segment.t21(i);
          var element_0 = segment.q21(i);
          var tmp;
          if (!(cellState == null) && isInterface(cellState, CancellableContinuation)) {
            tmp = (s <= globalCellIndex ? globalCellIndex < r : false) ? 'receive' : (r <= globalCellIndex ? globalCellIndex < s : false) ? 'send' : 'cont';
          } else {
            if (!(cellState == null) && isInterface(cellState, SelectInstance)) {
              tmp = (s <= globalCellIndex ? globalCellIndex < r : false) ? 'onReceive' : (r <= globalCellIndex ? globalCellIndex < s : false) ? 'onSend' : 'select';
            } else {
              if (cellState instanceof ReceiveCatching) {
                tmp = 'receiveCatching';
              } else {
                if (cellState instanceof BufferedChannel$SendBroadcast) {
                  tmp = 'sendBroadcast';
                } else {
                  if (cellState instanceof WaiterEB) {
                    tmp = 'EB(' + cellState.toString() + ')';
                  } else {
                    if (equals(cellState, get_RESUMING_BY_RCV()) || equals(cellState, get_RESUMING_BY_EB())) {
                      tmp = 'resuming_sender';
                    } else {
                      if (cellState == null || (equals(cellState, get_IN_BUFFER()) || equals(cellState, get_DONE_RCV())) || (equals(cellState, get_POISONED()) || equals(cellState, get_INTERRUPTED_RCV()) || (equals(cellState, get_INTERRUPTED_SEND()) || equals(cellState, get_CHANNEL_CLOSED())))) {
                        continue process_cell;
                      } else {
                        tmp = toString(cellState);
                      }
                    }
                  }
                }
              }
            }
          }
          var cellStateString = tmp;
          if (!(element_0 == null)) {
            sb.q('(' + cellStateString + ',' + toString(element_0) + '),');
          } else {
            sb.q(cellStateString + ',');
          }
        }
         while (inductionVariable < last_0);
      var tmp4_elvis_lhs = segment.r22();
      var tmp_0;
      if (tmp4_elvis_lhs == null) {
        break append_elements;
      } else {
        tmp_0 = tmp4_elvis_lhs;
      }
      segment = tmp_0;
    }
    if (last(sb) === Char$__init__impl__fq95zl(44)) {
      sb.zc(sb.a() - 1 | 0);
    }
    sb.q(']');
    return sb.toString();
  };
  function WaiterEB(waiter) {
    this.a24_1 = waiter;
  }
  protoOf(WaiterEB).toString = function () {
    return 'WaiterEB(' + toString(this.a24_1) + ')';
  };
  function initialBufferEnd(capacity) {
    _init_properties_BufferedChannel_kt__d6uc4y();
    switch (capacity) {
      case 0:
        return 0n;
      case 2147483647:
        return 9223372036854775807n;
      default:
        return fromInt(capacity);
    }
  }
  function ReceiveCatching() {
  }
  function tryResume0(_this__u8e3s4, value, onCancellation) {
    onCancellation = onCancellation === VOID ? null : onCancellation;
    _init_properties_BufferedChannel_kt__d6uc4y();
    // Inline function 'kotlin.let' call
    var token = _this__u8e3s4.j1s(value, null, onCancellation);
    var tmp;
    if (!(token == null)) {
      _this__u8e3s4.k1s(token);
      tmp = true;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function constructEBCompletedAndPauseFlag(counter, pauseEB) {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return add(pauseEB ? 4611686018427387904n : 0n, counter);
  }
  function constructSendersAndCloseStatus(counter, closeStatus) {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return add(shiftLeft(fromInt(closeStatus), 60), counter);
  }
  function createSegmentFunction() {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return createSegment$ref();
  }
  function createSegment(id, prev) {
    _init_properties_BufferedChannel_kt__d6uc4y();
    return new ChannelSegment(id, prev, prev.n21(), 0);
  }
  function createSegment$ref() {
    return constructCallableReference(function (p0, p1) {
      return createSegment(p0, p1);
    }, 2, 0, 14, 'createSegment');
  }
  var properties_initialized_BufferedChannel_kt_58tjvw;
  function _init_properties_BufferedChannel_kt__d6uc4y() {
    var state = properties_initialized_BufferedChannel_kt_58tjvw;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_BufferedChannel_kt_58tjvw = 0;
    try {
      NULL_SEGMENT = new ChannelSegment(-1n, null, null, 0);
      SEGMENT_SIZE = systemProp('kotlinx.coroutines.bufferedChannel.segmentSize', 32);
      EXPAND_BUFFER_COMPLETION_WAIT_ITERATIONS = systemProp('kotlinx.coroutines.bufferedChannel.expandBufferCompletionWaitIterations', 10000);
      BUFFERED = new Symbol('BUFFERED');
      IN_BUFFER = new Symbol('SHOULD_BUFFER');
      RESUMING_BY_RCV = new Symbol('S_RESUMING_BY_RCV');
      RESUMING_BY_EB = new Symbol('RESUMING_BY_EB');
      POISONED = new Symbol('POISONED');
      DONE_RCV = new Symbol('DONE_RCV');
      INTERRUPTED_SEND = new Symbol('INTERRUPTED_SEND');
      INTERRUPTED_RCV = new Symbol('INTERRUPTED_RCV');
      CHANNEL_CLOSED = new Symbol('CHANNEL_CLOSED');
      SUSPEND = new Symbol('SUSPEND');
      SUSPEND_NO_WAITER = new Symbol('SUSPEND_NO_WAITER');
      FAILED = new Symbol('FAILED');
      NO_RECEIVE_RESULT = new Symbol('NO_RECEIVE_RESULT');
      CLOSE_HANDLER_CLOSED = new Symbol('CLOSE_HANDLER_CLOSED');
      CLOSE_HANDLER_INVOKED = new Symbol('CLOSE_HANDLER_INVOKED');
      NO_CLOSE_CAUSE = new Symbol('NO_CLOSE_CAUSE');
    } catch ($p) {
      var reason = $p;
      properties_initialized_BufferedChannel_kt_58tjvw = 2;
      staticInitializationFailure(reason);
    }
  }
  var Channel$Factory$instance;
  function Channel$Factory$getInstance() {
    Channel$static_init();
    return Channel$Factory$instance;
  }
  var Channel$static_init_state;
  function Channel$static_init() {
    var state = Channel$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Channel);
    }
    Channel$static_init_state = 0;
    try {
      if (Channel$Factory$instance == null)
        new Channel$Factory();
    } catch ($p) {
      var reason = $p;
      Channel$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Channel$Factory() {
    Channel$Factory$instance = this;
    this.t26_1 = 2147483647;
    this.u26_1 = 0;
    this.v26_1 = -1;
    this.w26_1 = -2;
    this.x26_1 = -3;
    this.y26_1 = 'kotlinx.coroutines.channels.defaultBuffer';
    this.z26_1 = systemProp('kotlinx.coroutines.channels.defaultBuffer', 64, 1, 2147483646);
  }
  function Channel() {
  }
  function ReceiveChannel() {
  }
  function SendChannel() {
  }
  var ChannelResult$Companion$instance;
  function ChannelResult$Companion$getInstance() {
    ChannelResult$static_init();
    return ChannelResult$Companion$instance;
  }
  var ChannelResult$static_init_state;
  function ChannelResult$static_init() {
    var state = ChannelResult$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ChannelResult);
    }
    ChannelResult$static_init_state = 0;
    try {
      if (ChannelResult$Companion$instance == null)
        new ChannelResult$Companion();
    } catch ($p) {
      var reason = $p;
      ChannelResult$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ChannelResult$__init__impl__l10mez(holder) {
    ChannelResult$static_init();
    return holder;
  }
  function ChannelResult$__get_holder__impl__df50ig($this) {
    return $this;
  }
  function ChannelResult$__get_isSuccess__impl__hfis29($this) {
    return !(ChannelResult$__get_holder__impl__df50ig($this) instanceof ChannelResult$Failed);
  }
  function ChannelResult$__get_isClosed__impl__kdsl42($this) {
    return ChannelResult$__get_holder__impl__df50ig($this) instanceof ChannelResult$Closed;
  }
  function ChannelResult$getOrNull_impl_wuf2zz($this) {
    var tmp;
    if (!(ChannelResult$__get_holder__impl__df50ig($this) instanceof ChannelResult$Failed)) {
      tmp = ChannelResult$__get_holder__impl__df50ig($this);
    } else {
      tmp = null;
    }
    return tmp;
  }
  function ChannelResult$exceptionOrNull_impl_s0ay60($this) {
    var tmp = ChannelResult$__get_holder__impl__df50ig($this);
    var tmp0_safe_receiver = tmp instanceof ChannelResult$Closed ? tmp : null;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.a27_1;
  }
  function ChannelResult$Failed() {
  }
  protoOf(ChannelResult$Failed).toString = function () {
    return 'Failed';
  };
  function ChannelResult$Closed(cause) {
    ChannelResult$Failed.call(this);
    this.a27_1 = cause;
  }
  protoOf(ChannelResult$Closed).equals = function (other) {
    var tmp;
    if (other instanceof ChannelResult$Closed) {
      tmp = equals(this.a27_1, other.a27_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(ChannelResult$Closed).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.a27_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(ChannelResult$Closed).toString = function () {
    return 'Closed(' + toString_0(this.a27_1) + ')';
  };
  function ChannelResult$Companion() {
    ChannelResult$Companion$instance = this;
    this.c24_1 = new ChannelResult$Failed();
  }
  protoOf(ChannelResult$Companion).d24 = function (value) {
    return ChannelResult$__init__impl__l10mez(value);
  };
  protoOf(ChannelResult$Companion).l26 = function () {
    return ChannelResult$__init__impl__l10mez(this.c24_1);
  };
  protoOf(ChannelResult$Companion).r24 = function (cause) {
    return ChannelResult$__init__impl__l10mez(new ChannelResult$Closed(cause));
  };
  function ChannelResult$toString_impl_1t8moz($this) {
    var tmp;
    if (ChannelResult$__get_holder__impl__df50ig($this) instanceof ChannelResult$Closed) {
      tmp = ChannelResult$__get_holder__impl__df50ig($this).toString();
    } else {
      tmp = 'Value(' + toString_0(ChannelResult$__get_holder__impl__df50ig($this)) + ')';
    }
    return tmp;
  }
  function ChannelResult$hashCode_impl_nkejhu($this) {
    return $this == null ? 0 : hashCode($this);
  }
  function ChannelResult$equals_impl_8ya4pi($this, other) {
    if (!(other instanceof ChannelResult))
      return false;
    var tmp0_other_with_cast = other.u24_1;
    if (!equals($this, tmp0_other_with_cast))
      return false;
    return true;
  }
  function ChannelResult(holder) {
    ChannelResult$Companion$getInstance();
    this.u24_1 = holder;
  }
  protoOf(ChannelResult).toString = function () {
    return ChannelResult$toString_impl_1t8moz(this.u24_1);
  };
  protoOf(ChannelResult).hashCode = function () {
    return ChannelResult$hashCode_impl_nkejhu(this.u24_1);
  };
  protoOf(ChannelResult).equals = function (other) {
    return ChannelResult$equals_impl_8ya4pi(this.u24_1, other);
  };
  function ClosedReceiveChannelException(message) {
    NoSuchElementException$NoSuchElementException_init_$Init$(message, this);
    captureStack(this, ClosedReceiveChannelException);
  }
  function ClosedSendChannelException(message) {
    IllegalStateException$IllegalStateException_init_$Init$(message, this);
    captureStack(this, ClosedSendChannelException);
  }
  function Channel_0(capacity, onBufferOverflow, onUndeliveredElement) {
    capacity = capacity === VOID ? 0 : capacity;
    onBufferOverflow = onBufferOverflow === VOID ? BufferOverflow$SUSPEND$getInstance() : onBufferOverflow;
    onUndeliveredElement = onUndeliveredElement === VOID ? null : onUndeliveredElement;
    switch (capacity) {
      case 0:
        var tmp = onBufferOverflow.equals(BufferOverflow$SUSPEND$getInstance()) ? new BufferedChannel(0, onUndeliveredElement) : new ConflatedBufferedChannel(1, onBufferOverflow, onUndeliveredElement);
        break;
      case -1:
        // Inline function 'kotlin.require' call

        if (!onBufferOverflow.equals(BufferOverflow$SUSPEND$getInstance())) {
          var message = 'CONFLATED capacity cannot be used with non-default onBufferOverflow';
          throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
        }

        tmp = new ConflatedBufferedChannel(1, BufferOverflow$DROP_OLDEST$getInstance(), onUndeliveredElement);
        break;
      case 2147483647:
        tmp = new BufferedChannel(2147483647, onUndeliveredElement);
        break;
      case -2:
        tmp = onBufferOverflow.equals(BufferOverflow$SUSPEND$getInstance()) ? new BufferedChannel(Channel$Factory$getInstance().z26_1, onUndeliveredElement) : new ConflatedBufferedChannel(1, onBufferOverflow, onUndeliveredElement);
        break;
      default:
        tmp = onBufferOverflow === BufferOverflow$SUSPEND$getInstance() ? new BufferedChannel(capacity, onUndeliveredElement) : new ConflatedBufferedChannel(capacity, onBufferOverflow, onUndeliveredElement);
        break;
    }
    return tmp;
  }
  var ChannelCoroutine$static_init_state;
  function ChannelCoroutine$static_init() {
    var state = ChannelCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ChannelCoroutine);
    }
    ChannelCoroutine$static_init_state = 0;
    try {
      AbstractCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      ChannelCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ChannelCoroutine(parentContext, _channel, initParentJob, active) {
    ChannelCoroutine$static_init();
    AbstractCoroutine.call(this, parentContext, initParentJob, active);
    this.e27_1 = _channel;
  }
  protoOf(ChannelCoroutine).u1q = function (cause) {
    if (this.h1q())
      return Unit$instance;
    var tmp;
    if (cause == null) {
      // Inline function 'kotlinx.coroutines.JobSupport.defaultCancellationException' call
      tmp = new JobCancellationException(null == null ? this.p1p() : null, null, this);
    } else {
      tmp = cause;
    }
    this.w1q(tmp);
  };
  protoOf(ChannelCoroutine).s26 = function (cause, $super) {
    return this.v1q(cause, $super == null || $super instanceof ChannelCoroutine ? $super : THROW_CCE());
  };
  protoOf(ChannelCoroutine).w1q = function (cause) {
    var exception = this.m1q(cause);
    this.e27_1.u1q(exception);
    this.z1q(exception);
  };
  protoOf(ChannelCoroutine).o24 = function () {
    return this.e27_1.o24();
  };
  protoOf(ChannelCoroutine).j26 = function (element, $completion) {
    return this.e27_1.j26(element, $completion);
  };
  protoOf(ChannelCoroutine).k26 = function (element) {
    return this.e27_1.k26(element);
  };
  protoOf(ChannelCoroutine).o26 = function (cause) {
    return this.e27_1.o26(cause);
  };
  protoOf(ChannelCoroutine).m26 = function ($completion) {
    return this.e27_1.m26($completion);
  };
  protoOf(ChannelCoroutine).t = function () {
    return this.e27_1.t();
  };
  function cancelConsumed(_this__u8e3s4, cause) {
    var tmp;
    if (cause == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp0_elvis_lhs = cause instanceof CancellationException ? cause : null;
      tmp = tmp0_elvis_lhs == null ? CancellationException_0('Channel was consumed, consumer had failed', cause) : tmp0_elvis_lhs;
    }
    _this__u8e3s4.u1q(tmp);
  }
  function ConflatedBufferedChannel$trySendImpl($this, element, isSendOp) {
    return $this.s27_1 === BufferOverflow$DROP_LATEST$getInstance() ? ConflatedBufferedChannel$trySendDropLatest($this, element, isSendOp) : ConflatedBufferedChannel$trySendDropOldest($this, element);
  }
  function ConflatedBufferedChannel$trySendDropLatest($this, element, isSendOp) {
    var result = protoOf(BufferedChannel).k26.call($this, element);
    if (ChannelResult$__get_isSuccess__impl__hfis29(result) || ChannelResult$__get_isClosed__impl__kdsl42(result))
      return result;
    if (isSendOp) {
      var tmp0_safe_receiver = $this.y21_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : callUndeliveredElementCatchingException(tmp0_safe_receiver, element);
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        throw tmp1_safe_receiver;
      }
    }
    return ChannelResult$Companion$getInstance().d24(Unit$instance);
  }
  function ConflatedBufferedChannel$trySendDropOldest($this, element) {
    var tmp4 = get_BUFFERED();
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.coroutines.channels.BufferedChannel.sendImpl' call
      var segment = BufferedChannel$access$_get_sendSegment__wdza2u($this).kotlinx$atomicfu$value;
      $l$loop_0: while (true) {
        var sendersAndCloseStatusCur = BufferedChannel$access$_get_sendersAndCloseStatus__p41fds($this).atomicfu$getAndIncrement$long();
        var s = sendersAndCloseStatusCur & 1152921504606846975n;
        var closed = BufferedChannel$access$_get_isClosedForSend0__v4n7ai($this, sendersAndCloseStatusCur);
        // Inline function 'kotlin.Long.div' call
        var other = get_SEGMENT_SIZE();
        var id = divide(s, fromInt(other));
        // Inline function 'kotlin.Long.rem' call
        var other_0 = get_SEGMENT_SIZE();
        var tmp$ret$3 = modulo(s, fromInt(other_0));
        var i = convertToInt(tmp$ret$3);
        if (!(segment.l1t_1 === id)) {
          var tmp0_elvis_lhs = BufferedChannel$access$findSegmentSend($this, id, segment);
          var tmp;
          if (tmp0_elvis_lhs == null) {
            if (closed) {
              return ChannelResult$Companion$getInstance().r24($this.x23());
            } else {
              continue $l$loop_0;
            }
          } else {
            tmp = tmp0_elvis_lhs;
          }
          segment = tmp;
        }
        switch (BufferedChannel$access$updateCellSend($this, segment, i, element, s, tmp4, closed)) {
          case 0:
            segment.v22();
            return ChannelResult$Companion$getInstance().d24(Unit$instance);
          case 1:
            return ChannelResult$Companion$getInstance().d24(Unit$instance);
          case 2:
            if (closed) {
              segment.l22();
              return ChannelResult$Companion$getInstance().r24($this.x23());
            }

            var tmp2_safe_receiver = !(tmp4 == null) && isInterface(tmp4, Waiter) ? tmp4 : null;
            if (tmp2_safe_receiver == null)
              null;
            else {
              BufferedChannel$access$prepareSenderForSuspension($this, tmp2_safe_receiver, segment, i);
            }

            var tmp0 = segment.l1t_1;
            // Inline function 'kotlin.Long.times' call

            var other_1 = get_SEGMENT_SIZE();
            // Inline function 'kotlin.Long.plus' call

            var this_0 = multiply(tmp0, fromInt(other_1));
            var tmp$ret$10 = add(this_0, fromInt(i));
            $this.p24(tmp$ret$10);
            return ChannelResult$Companion$getInstance().d24(Unit$instance);
          case 4:
            if (s < $this.y23()) {
              segment.v22();
            }

            return ChannelResult$Companion$getInstance().r24($this.x23());
          case 5:
            segment.v22();
            continue $l$loop_0;
          case 3:
            // Inline function 'kotlin.error' call

            var message = 'unexpected';
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
        }
      }
    }
    return tmp$ret$0;
  }
  function ConflatedBufferedChannel(capacity, onBufferOverflow, onUndeliveredElement) {
    onUndeliveredElement = onUndeliveredElement === VOID ? null : onUndeliveredElement;
    BufferedChannel.call(this, capacity, onUndeliveredElement);
    this.r27_1 = capacity;
    this.s27_1 = onBufferOverflow;
    // Inline function 'kotlin.require' call
    if (!!(this.s27_1 === BufferOverflow$SUSPEND$getInstance())) {
      var message = 'This implementation does not support suspension for senders, use ' + getKClass(BufferedChannel).o() + ' instead';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(this.r27_1 >= 1)) {
      var message_0 = 'Buffered channel capacity must be at least 1, but ' + this.r27_1 + ' was specified';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
  }
  protoOf(ConflatedBufferedChannel).q24 = function () {
    return this.s27_1.equals(BufferOverflow$DROP_OLDEST$getInstance());
  };
  protoOf(ConflatedBufferedChannel).j26 = function (element, $completion) {
    // Inline function 'kotlinx.coroutines.channels.onClosed' call
    var this_0 = ConflatedBufferedChannel$trySendImpl(this, element, true);
    if (ChannelResult$__get_holder__impl__df50ig(this_0) instanceof ChannelResult$Closed) {
      ChannelResult$exceptionOrNull_impl_s0ay60(this_0);
      var tmp0_safe_receiver = this.y21_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : callUndeliveredElementCatchingException(tmp0_safe_receiver, element);
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        addSuppressed(tmp1_safe_receiver, this.x23());
        throw tmp1_safe_receiver;
      }
      throw this.x23();
    }
    return Unit$instance;
  };
  protoOf(ConflatedBufferedChannel).k26 = function (element) {
    return ConflatedBufferedChannel$trySendImpl(this, element, false);
  };
  function produce(_this__u8e3s4, context, capacity, block) {
    context = context === VOID ? EmptyCoroutineContext$instance : context;
    capacity = capacity === VOID ? 0 : capacity;
    return produce_0(_this__u8e3s4, context, capacity, BufferOverflow$SUSPEND$getInstance(), CoroutineStart$DEFAULT$getInstance(), null, block);
  }
  function ProducerScope() {
  }
  function produce_0(_this__u8e3s4, context, capacity, onBufferOverflow, start, onCompletion, block) {
    context = context === VOID ? EmptyCoroutineContext$instance : context;
    capacity = capacity === VOID ? 0 : capacity;
    onBufferOverflow = onBufferOverflow === VOID ? BufferOverflow$SUSPEND$getInstance() : onBufferOverflow;
    start = start === VOID ? CoroutineStart$DEFAULT$getInstance() : start;
    onCompletion = onCompletion === VOID ? null : onCompletion;
    var channel = Channel_0(capacity, onBufferOverflow);
    var newContext = newCoroutineContext(_this__u8e3s4, context);
    var coroutine = new ProducerCoroutine(newContext, channel);
    if (!(onCompletion == null)) {
      coroutine.n1q(onCompletion);
    }
    coroutine.z1p(start, coroutine, block);
    return coroutine;
  }
  var ProducerCoroutine$static_init_state;
  function ProducerCoroutine$static_init() {
    var state = ProducerCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ProducerCoroutine);
    }
    ProducerCoroutine$static_init_state = 0;
    try {
      ChannelCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      ProducerCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ProducerCoroutine(parentContext, channel) {
    ProducerCoroutine$static_init();
    ChannelCoroutine.call(this, parentContext, channel, true, true);
  }
  protoOf(ProducerCoroutine).m1p = function () {
    return protoOf(ChannelCoroutine).m1p.call(this);
  };
  protoOf(ProducerCoroutine).x27 = function (value) {
    this.e27_1.q26();
  };
  protoOf(ProducerCoroutine).n1p = function (value) {
    var tmp = ensureNotNull(value);
    return this.x27(tmp instanceof Unit ? tmp : THROW_CCE());
  };
  protoOf(ProducerCoroutine).o1p = function (cause, handled) {
    var processed = this.e27_1.o26(cause);
    if (!processed && !handled) {
      handleCoroutineException(this.k1p_1, cause);
    }
  };
  protoOf(ProducerCoroutine).s26 = function (cause, $super) {
    return this.v1q(cause, $super == null || $super instanceof ProducerCoroutine ? $super : THROW_CCE());
  };
  function get_CLOSED() {
    _init_properties_ConcurrentLinkedList_kt__5gcgzy();
    return CLOSED;
  }
  var CLOSED;
  function Segment(id, prev, pointers) {
    ConcurrentLinkedListNode.call(this, prev);
    this.l1t_1 = id;
    this.m1t_1 = atomic$int$1(pointers << 16);
  }
  protoOf(Segment).m22 = function () {
    return this.m1t_1.kotlinx$atomicfu$value === this.o21() && !this.t22();
  };
  protoOf(Segment).n22 = function () {
    var tmp0 = this.m1t_1;
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlinx.coroutines.internal.addConditionally' call
      while (true) {
        var cur = tmp0.kotlinx$atomicfu$value;
        if (!(!(cur === this.o21()) || this.t22())) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        if (tmp0.atomicfu$compareAndSet(cur, cur + 65536 | 0)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(Segment).o22 = function () {
    return this.m1t_1.atomicfu$addAndGet(-65536) === this.o21() && !this.t22();
  };
  protoOf(Segment).l22 = function () {
    if (this.m1t_1.atomicfu$incrementAndGet() === this.o21()) {
      this.l4();
    }
  };
  function close(_this__u8e3s4) {
    _init_properties_ConcurrentLinkedList_kt__5gcgzy();
    var cur = _this__u8e3s4;
    while (true) {
      // Inline function 'kotlinx.coroutines.internal.ConcurrentLinkedListNode.nextOrIfClosed' call
      var this_0 = cur;
      // Inline function 'kotlin.let' call
      var it = ConcurrentLinkedListNode$access$_get_nextOrClosed__u59or9(this_0);
      var tmp;
      if (it === access$_get_CLOSED_$tConcurrentLinkedListKt_wmtpdy()) {
        return cur;
      } else {
        tmp = it == null || it instanceof ConcurrentLinkedListNode ? it : THROW_CCE();
      }
      var next = tmp;
      if (next === null) {
        if (cur.w22())
          return cur;
      } else {
        cur = next;
      }
    }
  }
  function SegmentOrClosed$__init__impl__70wtqb(value) {
    return value;
  }
  function SegmentOrClosed$_get_value__yn4urm($this) {
    return $this;
  }
  function SegmentOrClosed$__get_isClosed__impl__begusg($this) {
    return SegmentOrClosed$_get_value__yn4urm($this) === get_CLOSED();
  }
  function SegmentOrClosed$__get_segment__impl__76qqdx($this) {
    var tmp;
    if (SegmentOrClosed$_get_value__yn4urm($this) === get_CLOSED()) {
      // Inline function 'kotlin.error' call
      var message = 'Does not contain segment';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      var tmp_0 = ensureNotNull(SegmentOrClosed$_get_value__yn4urm($this));
      tmp = tmp_0 instanceof Segment ? tmp_0 : THROW_CCE();
    }
    return tmp;
  }
  function SegmentOrClosed$toString_impl_tv62u9($this) {
    return 'SegmentOrClosed(' + 'value=' + toString_0($this) + ')';
  }
  function SegmentOrClosed$hashCode_impl_jes2c0($this) {
    return $this == null ? 0 : hashCode($this);
  }
  function SegmentOrClosed$equals_impl_vlht7w($this, other) {
    if (!(other instanceof SegmentOrClosed))
      return false;
    var tmp0_other_with_cast = other.t24_1;
    if (!equals($this, tmp0_other_with_cast))
      return false;
    return true;
  }
  function SegmentOrClosed(value) {
    this.t24_1 = value;
  }
  protoOf(SegmentOrClosed).toString = function () {
    return SegmentOrClosed$toString_impl_tv62u9(this.t24_1);
  };
  protoOf(SegmentOrClosed).hashCode = function () {
    return SegmentOrClosed$hashCode_impl_jes2c0(this.t24_1);
  };
  protoOf(SegmentOrClosed).equals = function (other) {
    return SegmentOrClosed$equals_impl_vlht7w(this.t24_1, other);
  };
  function ConcurrentLinkedListNode$_get_nextOrClosed__46i2wz($this) {
    return $this.p22_1.kotlinx$atomicfu$value;
  }
  function ConcurrentLinkedListNode$_get_aliveSegmentLeft__fmgsgi($this) {
    var cur = $this.u22();
    while (!(cur === null) && cur.m22())
      cur = cur.q22_1.kotlinx$atomicfu$value;
    return cur;
  }
  function ConcurrentLinkedListNode$_get_aliveSegmentRight__9yujg9($this) {
    // Inline function 'kotlinx.coroutines.assert' call
    var cur = ensureNotNull($this.r22());
    while (cur.m22()) {
      var tmp0_elvis_lhs = cur.r22();
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return cur;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      cur = tmp;
    }
    return cur;
  }
  function ConcurrentLinkedListNode$access$_get_nextOrClosed__u59or9($this) {
    return ConcurrentLinkedListNode$_get_nextOrClosed__46i2wz($this);
  }
  function ConcurrentLinkedListNode(prev) {
    this.p22_1 = atomic$ref$1(null);
    this.q22_1 = atomic$ref$1(prev);
  }
  protoOf(ConcurrentLinkedListNode).r22 = function () {
    // Inline function 'kotlinx.coroutines.internal.ConcurrentLinkedListNode.nextOrIfClosed' call
    // Inline function 'kotlin.let' call
    var it = ConcurrentLinkedListNode$access$_get_nextOrClosed__u59or9(this);
    var tmp;
    if (it === access$_get_CLOSED_$tConcurrentLinkedListKt_wmtpdy()) {
      return null;
    } else {
      tmp = it == null || it instanceof ConcurrentLinkedListNode ? it : THROW_CCE();
    }
    return tmp;
  };
  protoOf(ConcurrentLinkedListNode).s22 = function (value) {
    return this.p22_1.atomicfu$compareAndSet(null, value);
  };
  protoOf(ConcurrentLinkedListNode).t22 = function () {
    return this.r22() == null;
  };
  protoOf(ConcurrentLinkedListNode).u22 = function () {
    return this.q22_1.kotlinx$atomicfu$value;
  };
  protoOf(ConcurrentLinkedListNode).v22 = function () {
    // Inline function 'kotlinx.atomicfu.AtomicRef.lazySet' call
    this.q22_1.kotlinx$atomicfu$value = null;
  };
  protoOf(ConcurrentLinkedListNode).w22 = function () {
    return this.p22_1.atomicfu$compareAndSet(null, get_CLOSED());
  };
  protoOf(ConcurrentLinkedListNode).l4 = function () {
    // Inline function 'kotlinx.coroutines.assert' call
    if (this.t22())
      return Unit$instance;
    $l$loop_0: while (true) {
      var prev = ConcurrentLinkedListNode$_get_aliveSegmentLeft__fmgsgi(this);
      var next = ConcurrentLinkedListNode$_get_aliveSegmentRight__9yujg9(this);
      var tmp0 = next.q22_1;
      $l$block: {
        // Inline function 'kotlinx.atomicfu.update' call
        while (true) {
          var cur = tmp0.kotlinx$atomicfu$value;
          var upd = cur === null ? null : prev;
          if (tmp0.atomicfu$compareAndSet(cur, upd)) {
            break $l$block;
          }
        }
      }
      if (!(prev === null))
        prev.p22_1.kotlinx$atomicfu$value = next;
      if (next.m22() && !next.t22())
        continue $l$loop_0;
      if (!(prev === null) && prev.m22())
        continue $l$loop_0;
      return Unit$instance;
    }
  };
  function findSegmentInternal(_this__u8e3s4, id, createNewSegment) {
    _init_properties_ConcurrentLinkedList_kt__5gcgzy();
    var cur = _this__u8e3s4;
    $l$loop: while (cur.l1t_1 < id || cur.m22()) {
      // Inline function 'kotlinx.coroutines.internal.ConcurrentLinkedListNode.nextOrIfClosed' call
      var this_0 = cur;
      // Inline function 'kotlin.let' call
      var it = ConcurrentLinkedListNode$access$_get_nextOrClosed__u59or9(this_0);
      var tmp;
      if (it === access$_get_CLOSED_$tConcurrentLinkedListKt_wmtpdy()) {
        return SegmentOrClosed$__init__impl__70wtqb(get_CLOSED());
      } else {
        tmp = it == null || it instanceof ConcurrentLinkedListNode ? it : THROW_CCE();
      }
      var next = tmp;
      if (!(next == null)) {
        cur = next;
        continue $l$loop;
      }
      // Inline function 'kotlin.Long.plus' call
      var this_1 = cur.l1t_1;
      var newTail = createNewSegment(add(this_1, fromInt(1)), cur);
      if (cur.s22(newTail)) {
        if (cur.m22()) {
          cur.l4();
        }
        cur = newTail;
      }
    }
    return SegmentOrClosed$__init__impl__70wtqb(cur);
  }
  function access$_get_CLOSED_$tConcurrentLinkedListKt_wmtpdy() {
    return get_CLOSED();
  }
  var properties_initialized_ConcurrentLinkedList_kt_kwt434;
  function _init_properties_ConcurrentLinkedList_kt__5gcgzy() {
    var state = properties_initialized_ConcurrentLinkedList_kt_kwt434;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ConcurrentLinkedList_kt_kwt434 = 0;
    try {
      CLOSED = new Symbol('CLOSED');
    } catch ($p) {
      var reason = $p;
      properties_initialized_ConcurrentLinkedList_kt_kwt434 = 2;
      staticInitializationFailure(reason);
    }
  }
  function handleUncaughtCoroutineException(context, exception) {
    var _iterator__ex2g4s = get_platformExceptionHandlers().t();
    while (_iterator__ex2g4s.u()) {
      var handler = _iterator__ex2g4s.v();
      try {
        handler.j1w(context, exception);
      } catch ($p) {
        if ($p instanceof ExceptionSuccessfullyProcessed) {
          var _unused_var__etf5q3 = $p;
          return Unit$instance;
        } else {
          if ($p instanceof Error) {
            var t = $p;
            propagateExceptionFinalResort(handlerException(exception, t));
          } else {
            throw $p;
          }
        }
      }
    }
    try {
      addSuppressed(exception, new DiagnosticCoroutineContextException(context));
    } catch ($p_0) {
      if ($p_0 instanceof Error) {
        var e = $p_0;
      } else {
        throw $p_0;
      }
    }
    propagateExceptionFinalResort(exception);
  }
  function ExceptionSuccessfullyProcessed() {
  }
  function get_UNDEFINED() {
    _init_properties_DispatchedContinuation_kt__tnmqc0();
    return UNDEFINED;
  }
  var UNDEFINED;
  function get_REUSABLE_CLAIMED() {
    _init_properties_DispatchedContinuation_kt__tnmqc0();
    return REUSABLE_CLAIMED;
  }
  var REUSABLE_CLAIMED;
  function resumeCancellableWithInternal(_this__u8e3s4, result) {
    _init_properties_DispatchedContinuation_kt__tnmqc0();
    var tmp;
    if (_this__u8e3s4 instanceof DispatchedContinuation) {
      // Inline function 'kotlinx.coroutines.internal.DispatchedContinuation.resumeCancellableWith' call
      var state = toState_0(result);
      if (safeIsDispatchNeeded(_this__u8e3s4.y1s_1, _this__u8e3s4.f9())) {
        _this__u8e3s4.a1t_1 = state;
        _this__u8e3s4.h1t_1 = 1;
        safeDispatch(_this__u8e3s4.y1s_1, _this__u8e3s4.f9(), _this__u8e3s4);
      } else {
        $l$block: {
          // Inline function 'kotlinx.coroutines.internal.executeUnconfined' call
          // Inline function 'kotlinx.coroutines.assert' call
          var eventLoop = ThreadLocalEventLoop$getInstance().c1x();
          if (false && eventLoop.x1w()) {
            break $l$block;
          }
          if (eventLoop.w1w()) {
            _this__u8e3s4.a1t_1 = state;
            _this__u8e3s4.h1t_1 = 1;
            eventLoop.v1w(_this__u8e3s4);
          } else {
            // Inline function 'kotlinx.coroutines.runUnconfinedEventLoop' call
            eventLoop.y1w(true);
            try {
              var tmp$ret$5;
              $l$block_0: {
                // Inline function 'kotlinx.coroutines.internal.DispatchedContinuation.resumeCancelled' call
                var job = _this__u8e3s4.f9().m9(Job$Key$instance);
                if (!(job == null) && !job.m1p()) {
                  var cause = job.k1q();
                  _this__u8e3s4.b1u(state, cause);
                  // Inline function 'kotlin.coroutines.resumeWithException' call
                  // Inline function 'kotlin.Result$Companion.failure' call
                  var tmp$ret$7 = Result$__init__impl__6qmjmw(createFailure(cause));
                  _this__u8e3s4.k9(tmp$ret$7);
                  tmp$ret$5 = true;
                  break $l$block_0;
                }
                tmp$ret$5 = false;
              }
              if (!tmp$ret$5) {
                // Inline function 'kotlinx.coroutines.internal.DispatchedContinuation.resumeUndispatchedWith' call
                _this__u8e3s4.z1s_1;
                // Inline function 'kotlinx.coroutines.withContinuationContext' call
                _this__u8e3s4.b1t_1;
                _this__u8e3s4.z1s_1.k9(result);
              }
              while (!!eventLoop.u1w()) {
              }
            } catch ($p) {
              if ($p instanceof Error) {
                var e = $p;
                _this__u8e3s4.w1u(e);
              } else {
                throw $p;
              }
            }
            finally {
              eventLoop.z1w(true);
            }
          }
        }
      }
      tmp = Unit$instance;
    } else {
      _this__u8e3s4.k9(result);
      tmp = Unit$instance;
    }
    return tmp;
  }
  function DispatchedContinuation$_get_reusableCancellableContinuation__77pdvf($this) {
    var tmp = $this.c1t_1.kotlinx$atomicfu$value;
    return tmp instanceof CancellableContinuationImpl ? tmp : null;
  }
  function DispatchedContinuation(dispatcher, continuation) {
    DispatchedTask.call(this, -1);
    this.y1s_1 = dispatcher;
    this.z1s_1 = continuation;
    this.a1t_1 = get_UNDEFINED();
    this.b1t_1 = threadContextElements(this.f9());
    this.c1t_1 = atomic$ref$1(null);
  }
  protoOf(DispatchedContinuation).g1t = function () {
    return !(this.c1t_1.kotlinx$atomicfu$value == null);
  };
  protoOf(DispatchedContinuation).y27 = function () {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.c1t_1;
    while (true) {
      if (!(this_0.kotlinx$atomicfu$value === get_REUSABLE_CLAIMED()))
        return Unit$instance;
    }
  };
  protoOf(DispatchedContinuation).h1w = function () {
    this.y27();
    var tmp0_safe_receiver = DispatchedContinuation$_get_reusableCancellableContinuation__77pdvf(this);
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.x1t();
    }
  };
  protoOf(DispatchedContinuation).d1t = function () {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.c1t_1;
    while (true) {
      var state = this_0.kotlinx$atomicfu$value;
      if (state === null) {
        this.c1t_1.kotlinx$atomicfu$value = get_REUSABLE_CLAIMED();
        return null;
      } else {
        if (state instanceof CancellableContinuationImpl) {
          if (this.c1t_1.atomicfu$compareAndSet(state, get_REUSABLE_CLAIMED())) {
            return state instanceof CancellableContinuationImpl ? state : THROW_CCE();
          }
        } else {
          if (state !== get_REUSABLE_CLAIMED()) {
            if (!(state instanceof Error)) {
              // Inline function 'kotlin.error' call
              var message = 'Inconsistent state ' + toString(state);
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            }
          }
        }
      }
    }
  };
  protoOf(DispatchedContinuation).k1u = function (continuation) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.c1t_1;
    while (true) {
      var state = this_0.kotlinx$atomicfu$value;
      if (state === get_REUSABLE_CLAIMED()) {
        if (this.c1t_1.atomicfu$compareAndSet(get_REUSABLE_CLAIMED(), continuation))
          return null;
      } else {
        if (state instanceof Error) {
          // Inline function 'kotlin.require' call
          // Inline function 'kotlin.require' call
          if (!this.c1t_1.atomicfu$compareAndSet(state, null)) {
            var message = 'Failed requirement.';
            throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
          }
          return state;
        } else {
          // Inline function 'kotlin.error' call
          var message_0 = 'Inconsistent state ' + toString_0(state);
          throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
        }
      }
    }
  };
  protoOf(DispatchedContinuation).i1t = function (cause) {
    // Inline function 'kotlinx.atomicfu.loop' call
    var this_0 = this.c1t_1;
    while (true) {
      var state = this_0.kotlinx$atomicfu$value;
      if (equals(state, get_REUSABLE_CLAIMED())) {
        if (this.c1t_1.atomicfu$compareAndSet(get_REUSABLE_CLAIMED(), cause))
          return true;
      } else {
        if (state instanceof Error)
          return true;
        else {
          if (this.c1t_1.atomicfu$compareAndSet(state, null))
            return false;
        }
      }
    }
  };
  protoOf(DispatchedContinuation).a1u = function () {
    var state = this.a1t_1;
    // Inline function 'kotlinx.coroutines.assert' call
    this.a1t_1 = get_UNDEFINED();
    return state;
  };
  protoOf(DispatchedContinuation).y1t = function () {
    return this;
  };
  protoOf(DispatchedContinuation).k9 = function (result) {
    var state = toState_0(result);
    if (safeIsDispatchNeeded(this.y1s_1, this.f9())) {
      this.a1t_1 = state;
      this.h1t_1 = 0;
      safeDispatch(this.y1s_1, this.f9(), this);
    } else {
      $l$block: {
        // Inline function 'kotlinx.coroutines.internal.executeUnconfined' call
        // Inline function 'kotlinx.coroutines.assert' call
        var eventLoop = ThreadLocalEventLoop$getInstance().c1x();
        if (false && eventLoop.x1w()) {
          break $l$block;
        }
        if (eventLoop.w1w()) {
          this.a1t_1 = state;
          this.h1t_1 = 0;
          eventLoop.v1w(this);
        } else {
          // Inline function 'kotlinx.coroutines.runUnconfinedEventLoop' call
          eventLoop.y1w(true);
          try {
            this.f9();
            // Inline function 'kotlinx.coroutines.withCoroutineContext' call
            this.b1t_1;
            this.z1s_1.k9(result);
            while (!!eventLoop.u1w()) {
            }
          } catch ($p) {
            if ($p instanceof Error) {
              var e = $p;
              this.w1u(e);
            } else {
              throw $p;
            }
          }
          finally {
            eventLoop.z1w(true);
          }
        }
      }
    }
  };
  protoOf(DispatchedContinuation).toString = function () {
    return 'DispatchedContinuation[' + this.y1s_1.toString() + ', ' + toDebugString(this.z1s_1) + ']';
  };
  protoOf(DispatchedContinuation).f9 = function () {
    return this.z1s_1.f9();
  };
  function safeDispatch(_this__u8e3s4, context, runnable) {
    _init_properties_DispatchedContinuation_kt__tnmqc0();
    try {
      _this__u8e3s4.g1w(context, runnable);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        throw new DispatchException(e, _this__u8e3s4, context);
      } else {
        throw $p;
      }
    }
  }
  function safeIsDispatchNeeded(_this__u8e3s4, context) {
    _init_properties_DispatchedContinuation_kt__tnmqc0();
    try {
      return _this__u8e3s4.f1w(context);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        throw new DispatchException(e, _this__u8e3s4, context);
      } else {
        throw $p;
      }
    }
  }
  var properties_initialized_DispatchedContinuation_kt_2siadq;
  function _init_properties_DispatchedContinuation_kt__tnmqc0() {
    var state = properties_initialized_DispatchedContinuation_kt_2siadq;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_DispatchedContinuation_kt_2siadq = 0;
    try {
      UNDEFINED = new Symbol('UNDEFINED');
      REUSABLE_CLAIMED = new Symbol('REUSABLE_CLAIMED');
    } catch ($p) {
      var reason = $p;
      properties_initialized_DispatchedContinuation_kt_2siadq = 2;
      staticInitializationFailure(reason);
    }
  }
  function DispatchedTask(resumeMode) {
    SchedulerTask.call(this);
    this.h1t_1 = resumeMode;
  }
  protoOf(DispatchedTask).b1u = function (takenState, cause) {
  };
  protoOf(DispatchedTask).j1u = function (state) {
    return state;
  };
  protoOf(DispatchedTask).t1u = function (state) {
    var tmp0_safe_receiver = state instanceof CompletedExceptionally ? state : null;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.r1p_1;
  };
  protoOf(DispatchedTask).v1u = function () {
    // Inline function 'kotlinx.coroutines.assert' call
    try {
      var tmp = this.y1t();
      var delegate = tmp instanceof DispatchedContinuation ? tmp : THROW_CCE();
      var continuation = delegate.z1s_1;
      // Inline function 'kotlinx.coroutines.withContinuationContext' call
      delegate.b1t_1;
      var context = continuation.f9();
      var state = this.a1u();
      var exception = this.t1u(state);
      var job = exception == null && get_isCancellableMode(this.h1t_1) ? context.m9(Job$Key$instance) : null;
      if (!(job == null) && !job.m1p()) {
        var cause = job.k1q();
        this.b1u(state, cause);
        // Inline function 'kotlinx.coroutines.resumeWithStackTrace' call
        // Inline function 'kotlin.Result$Companion.failure' call
        var exception_0 = recoverStackTrace(cause, continuation);
        var tmp$ret$4 = Result$__init__impl__6qmjmw(createFailure(exception_0));
        continuation.k9(tmp$ret$4);
      } else {
        if (!(exception == null)) {
          // Inline function 'kotlin.coroutines.resumeWithException' call
          // Inline function 'kotlin.Result$Companion.failure' call
          var tmp$ret$6 = Result$__init__impl__6qmjmw(createFailure(exception));
          continuation.k9(tmp$ret$6);
        } else {
          // Inline function 'kotlin.coroutines.resume' call
          // Inline function 'kotlin.Result$Companion.success' call
          var value = this.j1u(state);
          var tmp$ret$8 = Result$__init__impl__6qmjmw(value);
          continuation.k9(tmp$ret$8);
        }
      }
    } catch ($p) {
      if ($p instanceof DispatchException) {
        var e = $p;
        handleCoroutineException(this.y1t().f9(), e.i1w_1);
      } else {
        if ($p instanceof Error) {
          var e_0 = $p;
          this.w1u(e_0);
        } else {
          throw $p;
        }
      }
    }
  };
  protoOf(DispatchedTask).w1u = function (exception) {
    var reason = new CoroutinesInternalError('Fatal exception in coroutines machinery for ' + toString(this) + '. ' + "Please read KDoc to 'handleFatalException' method and report this incident to maintainers", exception);
    handleCoroutineException(this.y1t().f9(), reason);
  };
  function get_isReusableMode(_this__u8e3s4) {
    return _this__u8e3s4 === 2;
  }
  function get_isCancellableMode(_this__u8e3s4) {
    return _this__u8e3s4 === 1 || _this__u8e3s4 === 2;
  }
  function dispatch(_this__u8e3s4, mode) {
    // Inline function 'kotlinx.coroutines.assert' call
    var delegate = _this__u8e3s4.y1t();
    var undispatched = mode === 4;
    var tmp;
    var tmp_0;
    if (!undispatched) {
      tmp_0 = delegate instanceof DispatchedContinuation;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = get_isCancellableMode(mode) === get_isCancellableMode(_this__u8e3s4.h1t_1);
    } else {
      tmp = false;
    }
    if (tmp) {
      var dispatcher = delegate.y1s_1;
      var context = delegate.f9();
      if (safeIsDispatchNeeded(dispatcher, context)) {
        safeDispatch(dispatcher, context, _this__u8e3s4);
      } else {
        resumeUnconfined(_this__u8e3s4);
      }
    } else {
      resume(_this__u8e3s4, delegate, undispatched);
    }
  }
  function DispatchException(cause, dispatcher, context) {
    Exception$Exception_init_$Init$('Coroutine dispatcher ' + dispatcher.toString() + ' threw an exception, context = ' + toString(context), cause, this);
    captureStack(this, DispatchException);
    this.i1w_1 = cause;
    delete this.cause;
  }
  protoOf(DispatchException).f = function () {
    return this.i1w_1;
  };
  function resumeUnconfined(_this__u8e3s4) {
    var eventLoop = ThreadLocalEventLoop$getInstance().c1x();
    if (eventLoop.w1w()) {
      eventLoop.v1w(_this__u8e3s4);
    } else {
      // Inline function 'kotlinx.coroutines.runUnconfinedEventLoop' call
      eventLoop.y1w(true);
      try {
        resume(_this__u8e3s4, _this__u8e3s4.y1t(), true);
        while (!!eventLoop.u1w()) {
        }
      } catch ($p) {
        if ($p instanceof Error) {
          var e = $p;
          _this__u8e3s4.w1u(e);
        } else {
          throw $p;
        }
      }
      finally {
        eventLoop.z1w(true);
      }
    }
  }
  function resume(_this__u8e3s4, delegate, undispatched) {
    var state = _this__u8e3s4.a1u();
    var exception = _this__u8e3s4.t1u(state);
    var tmp;
    if (!(exception == null)) {
      // Inline function 'kotlin.Result$Companion.failure' call
      tmp = Result$__init__impl__6qmjmw(createFailure(exception));
    } else {
      // Inline function 'kotlin.Result$Companion.success' call
      var value = _this__u8e3s4.j1u(state);
      tmp = Result$__init__impl__6qmjmw(value);
    }
    var result = tmp;
    if (undispatched) {
      // Inline function 'kotlinx.coroutines.internal.DispatchedContinuation.resumeUndispatchedWith' call
      var this_0 = delegate instanceof DispatchedContinuation ? delegate : THROW_CCE();
      this_0.z1s_1;
      // Inline function 'kotlinx.coroutines.withContinuationContext' call
      this_0.b1t_1;
      this_0.z1s_1.k9(result);
    } else {
      delegate.k9(result);
    }
  }
  function InlineList$__init__impl__o68toy(holder) {
    holder = holder === VOID ? null : holder;
    return holder;
  }
  function InlineList$_get_holder__kpzvro($this) {
    return $this;
  }
  function InlineList$plus_impl_rekzju($this, element) {
    // Inline function 'kotlinx.coroutines.assert' call
    var tmp0_subject = InlineList$_get_holder__kpzvro($this);
    var tmp;
    if (tmp0_subject == null) {
      tmp = InlineList$__init__impl__o68toy(element);
    } else {
      if (tmp0_subject instanceof ArrayList) {
        var tmp_0 = InlineList$_get_holder__kpzvro($this);
        (tmp_0 instanceof ArrayList ? tmp_0 : THROW_CCE()).c1(element);
        tmp = InlineList$__init__impl__o68toy(InlineList$_get_holder__kpzvro($this));
      } else {
        var list = ArrayList$ArrayList_init_$Create$(4);
        list.c1(InlineList$_get_holder__kpzvro($this));
        list.c1(element);
        tmp = InlineList$__init__impl__o68toy(list);
      }
    }
    return tmp;
  }
  function InlineList$access$_get_holder__h2fieq($this) {
    return InlineList$_get_holder__kpzvro($this);
  }
  function callUndeliveredElement(_this__u8e3s4, element, context) {
    var tmp0_safe_receiver = callUndeliveredElementCatchingException(_this__u8e3s4, element, null);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      handleCoroutineException(context, tmp0_safe_receiver);
    }
  }
  function UndeliveredElementException(message, cause) {
    RuntimeException$RuntimeException_init_$Init$(message, cause, this);
    captureStack(this, UndeliveredElementException);
  }
  function callUndeliveredElementCatchingException(_this__u8e3s4, element, undeliveredElementException) {
    undeliveredElementException = undeliveredElementException === VOID ? null : undeliveredElementException;
    try {
      _this__u8e3s4(element);
    } catch ($p) {
      if ($p instanceof Error) {
        var ex = $p;
        if (!(undeliveredElementException == null) && !(undeliveredElementException.cause === ex)) {
          addSuppressed(undeliveredElementException, ex);
        } else {
          return new UndeliveredElementException('Exception in undelivered element handler for ' + toString_0(element), ex);
        }
      } else {
        throw $p;
      }
    }
    return undeliveredElementException;
  }
  var ScopeCoroutine$static_init_state;
  function ScopeCoroutine$static_init() {
    var state = ScopeCoroutine$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ScopeCoroutine);
    }
    ScopeCoroutine$static_init_state = 0;
    try {
      AbstractCoroutine$static_init();
    } catch ($p) {
      var reason = $p;
      ScopeCoroutine$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ScopeCoroutine(context, uCont) {
    ScopeCoroutine$static_init();
    AbstractCoroutine.call(this, context, true, true);
    this.c21_1 = uCont;
  }
  protoOf(ScopeCoroutine).f1r = function () {
    return true;
  };
  protoOf(ScopeCoroutine).w1p = function (state) {
    resumeCancellableWithInternal(intercepted(this.c21_1), recoverResult(state, this.c21_1));
  };
  protoOf(ScopeCoroutine).d21 = function () {
  };
  protoOf(ScopeCoroutine).v1p = function (state) {
    this.c21_1.k9(recoverResult(state, this.c21_1));
  };
  function ContextScope(context) {
    this.z27_1 = context;
  }
  protoOf(ContextScope).l1p = function () {
    return this.z27_1;
  };
  protoOf(ContextScope).toString = function () {
    return 'CoroutineScope(coroutineContext=' + toString(this.z27_1) + ')';
  };
  function Symbol(symbol) {
    this.a28_1 = symbol;
  }
  protoOf(Symbol).toString = function () {
    return '<' + this.a28_1 + '>';
  };
  function systemProp(propertyName, defaultValue, minValue, maxValue) {
    minValue = minValue === VOID ? 1 : minValue;
    maxValue = maxValue === VOID ? 2147483647 : maxValue;
    return convertToInt(systemProp_0(propertyName, fromInt(defaultValue), fromInt(minValue), fromInt(maxValue)));
  }
  function systemProp_0(propertyName, defaultValue, minValue, maxValue) {
    minValue = minValue === VOID ? 1n : minValue;
    maxValue = maxValue === VOID ? 9223372036854775807n : maxValue;
    var tmp0_elvis_lhs = systemProp_1(propertyName);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return defaultValue;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var value = tmp;
    var tmp1_elvis_lhs = toLongOrNull(value);
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = "System property '" + propertyName + "' has unrecognized value '" + value + "'";
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var parsed = tmp_0;
    if (!(minValue <= parsed ? parsed <= maxValue : false)) {
      // Inline function 'kotlin.error' call
      var message_0 = "System property '" + propertyName + "' should be in range " + minValue.toString() + '..' + maxValue.toString() + ", but is '" + parsed.toString() + "'";
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
    }
    return parsed;
  }
  function startCoroutineCancellable(_this__u8e3s4, completion) {
    // Inline function 'kotlinx.coroutines.intrinsics.runSafely' call
    try {
      var tmp = intercepted(createCoroutineUnintercepted_0(_this__u8e3s4, completion));
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$2 = Result$__init__impl__6qmjmw(Unit$instance);
      resumeCancellableWithInternal(tmp, tmp$ret$2);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        dispatcherFailure(completion, e);
      } else {
        throw $p;
      }
    }
    return Unit$instance;
  }
  function startCoroutineCancellable_0(_this__u8e3s4, receiver, completion) {
    // Inline function 'kotlinx.coroutines.intrinsics.runSafely' call
    try {
      var tmp = intercepted(createCoroutineUnintercepted(_this__u8e3s4, receiver, completion));
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$2 = Result$__init__impl__6qmjmw(Unit$instance);
      resumeCancellableWithInternal(tmp, tmp$ret$2);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        dispatcherFailure(completion, e);
      } else {
        throw $p;
      }
    }
    return Unit$instance;
  }
  function startCoroutineCancellable_1(_this__u8e3s4, fatalCompletion) {
    // Inline function 'kotlinx.coroutines.intrinsics.runSafely' call
    try {
      var tmp = intercepted(_this__u8e3s4);
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$2 = Result$__init__impl__6qmjmw(Unit$instance);
      resumeCancellableWithInternal(tmp, tmp$ret$2);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        dispatcherFailure(fatalCompletion, e);
      } else {
        throw $p;
      }
    }
    return Unit$instance;
  }
  function dispatcherFailure(completion, e) {
    var tmp;
    if (e instanceof DispatchException) {
      tmp = e.i1w_1;
    } else {
      tmp = e;
    }
    var reportException = tmp;
    // Inline function 'kotlin.Result$Companion.failure' call
    var tmp$ret$0 = Result$__init__impl__6qmjmw(createFailure(reportException));
    completion.k9(tmp$ret$0);
    throw reportException;
  }
  function startCoroutineUndispatched(_this__u8e3s4, receiver, completion) {
    // Inline function 'kotlinx.coroutines.internal.probeCoroutineCreated' call
    var actualCompletion = completion;
    var tmp;
    try {
      // Inline function 'kotlinx.coroutines.withCoroutineContext' call
      actualCompletion.f9();
      // Inline function 'kotlinx.coroutines.internal.probeCoroutineResumed' call
      // Inline function 'kotlin.coroutines.intrinsics.startCoroutineUninterceptedOrReturn' call
      tmp = startCoroutineUninterceptedOrReturnNonGeneratorVersion(_this__u8e3s4, receiver, actualCompletion);
    } catch ($p) {
      if ($p instanceof Error) {
        var e = $p;
        var tmp_0;
        if (e instanceof DispatchException) {
          tmp_0 = e.i1w_1;
        } else {
          tmp_0 = e;
        }
        var reportException = tmp_0;
        // Inline function 'kotlin.coroutines.resumeWithException' call
        // Inline function 'kotlin.Result$Companion.failure' call
        var tmp$ret$6 = Result$__init__impl__6qmjmw(createFailure(reportException));
        actualCompletion.k9(tmp$ret$6);
        return Unit$instance;
      } else {
        throw $p;
      }
    }
    var value = tmp;
    if (!(value === get_COROUTINE_SUSPENDED())) {
      // Inline function 'kotlin.coroutines.resume' call
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$8 = Result$__init__impl__6qmjmw(value);
      actualCompletion.k9(tmp$ret$8);
    }
  }
  function startUndispatchedOrReturnIgnoreTimeout(_this__u8e3s4, receiver, block) {
    return startUndispatched(_this__u8e3s4, false, receiver, block);
  }
  function startUndispatched(_this__u8e3s4, alwaysRethrow, receiver, block) {
    var tmp;
    try {
      // Inline function 'kotlin.coroutines.intrinsics.startCoroutineUninterceptedOrReturn' call
      tmp = startCoroutineUninterceptedOrReturnNonGeneratorVersion(block, receiver, _this__u8e3s4);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof DispatchException) {
        var e = $p;
        dispatchExceptionAndMakeCompleting(_this__u8e3s4, e);
      } else {
        if ($p instanceof Error) {
          var e_0 = $p;
          tmp_0 = new CompletedExceptionally(e_0);
        } else {
          throw $p;
        }
      }
      tmp = tmp_0;
    }
    var result = tmp;
    if (result === get_COROUTINE_SUSPENDED())
      return get_COROUTINE_SUSPENDED();
    var state = _this__u8e3s4.u1p(result);
    if (state === get_COMPLETING_WAITING_CHILDREN())
      return get_COROUTINE_SUSPENDED();
    _this__u8e3s4.d21();
    var tmp_1;
    if (state instanceof CompletedExceptionally) {
      var tmp_2;
      if (alwaysRethrow || notOwnTimeout(_this__u8e3s4, state.r1p_1)) {
        throw recoverStackTrace(state.r1p_1, _this__u8e3s4.c21_1);
      } else {
        if (result instanceof CompletedExceptionally) {
          throw recoverStackTrace(result.r1p_1, _this__u8e3s4.c21_1);
        } else {
          tmp_2 = result;
        }
      }
      tmp_1 = tmp_2;
    } else {
      tmp_1 = unboxState(state);
    }
    return tmp_1;
  }
  function dispatchExceptionAndMakeCompleting(_this__u8e3s4, e) {
    _this__u8e3s4.c1r(new CompletedExceptionally(e.i1w_1));
    throw recoverStackTrace(e.i1w_1, _this__u8e3s4.c21_1);
  }
  function notOwnTimeout(_this__u8e3s4, cause) {
    var tmp;
    if (!(cause instanceof TimeoutCancellationException)) {
      tmp = true;
    } else {
      tmp = !(cause.t20_1 === _this__u8e3s4);
    }
    return tmp;
  }
  var DUMMY_PROCESS_RESULT_FUNCTION;
  function get_STATE_REG() {
    _init_properties_Select_kt__zhm2jg();
    return STATE_REG;
  }
  var STATE_REG;
  function get_STATE_COMPLETED() {
    _init_properties_Select_kt__zhm2jg();
    return STATE_COMPLETED;
  }
  var STATE_COMPLETED;
  function get_STATE_CANCELLED() {
    _init_properties_Select_kt__zhm2jg();
    return STATE_CANCELLED;
  }
  var STATE_CANCELLED;
  function get_NO_RESULT() {
    _init_properties_Select_kt__zhm2jg();
    return NO_RESULT;
  }
  var NO_RESULT;
  var PARAM_CLAUSE_0;
  function SelectInstance() {
  }
  function SelectImplementation$trySelectInternal($this, clauseObject, internalResult) {
    $l$loop: while (true) {
      var curState = $this.i24_1.kotlinx$atomicfu$value;
      if (isInterface(curState, CancellableContinuation)) {
        var tmp0_elvis_lhs = SelectImplementation$findClause($this, clauseObject);
        var tmp;
        if (tmp0_elvis_lhs == null) {
          continue $l$loop;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        var clause = tmp;
        var onCancellation = clause.e28($this, internalResult);
        if ($this.i24_1.atomicfu$compareAndSet(curState, clause)) {
          var cont = isInterface(curState, CancellableContinuation) ? curState : THROW_CCE();
          $this.k24_1 = internalResult;
          if (tryResume(cont, onCancellation))
            return 0;
          $this.k24_1 = get_NO_RESULT();
          return 2;
        }
      } else {
        var tmp_0;
        if (equals(curState, get_STATE_COMPLETED())) {
          tmp_0 = true;
        } else {
          tmp_0 = curState instanceof SelectImplementation$ClauseData;
        }
        if (tmp_0)
          return 3;
        else {
          if (equals(curState, get_STATE_CANCELLED()))
            return 2;
          else {
            if (equals(curState, get_STATE_REG())) {
              if ($this.i24_1.atomicfu$compareAndSet(curState, listOf_0(clauseObject)))
                return 1;
            } else {
              if (isInterface(curState, KtList)) {
                if ($this.i24_1.atomicfu$compareAndSet(curState, plus_0(curState, clauseObject)))
                  return 1;
              } else {
                // Inline function 'kotlin.error' call
                var message = 'Unexpected state: ' + toString(curState);
                throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
              }
            }
          }
        }
      }
    }
  }
  function SelectImplementation$findClause($this, clauseObject) {
    var tmp0_elvis_lhs = $this.j24_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var clauses = tmp;
    // Inline function 'kotlin.collections.find' call
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = clauses.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        if (element.b28_1 === clauseObject) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp1_elvis_lhs = tmp$ret$1;
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = 'Clause with object ' + toString(clauseObject) + ' is not found';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    return tmp_0;
  }
  function SelectImplementation$ClauseData() {
  }
  protoOf(SelectImplementation$ClauseData).e28 = function (select, internalResult) {
    var tmp0_safe_receiver = this.d28_1;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver(select, this.c28_1, internalResult);
  };
  function SelectImplementation() {
  }
  protoOf(SelectImplementation).l24 = function (clauseObject, result) {
    return TrySelectDetailedResult_0(SelectImplementation$trySelectInternal(this, clauseObject, result));
  };
  var TrySelectDetailedResult$static_init_state;
  function TrySelectDetailedResult$static_init() {
    var state = TrySelectDetailedResult$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(TrySelectDetailedResult);
    }
    TrySelectDetailedResult$static_init_state = 0;
    try {
      TrySelectDetailedResult$SUCCESSFUL$instance = new TrySelectDetailedResult('SUCCESSFUL', 0);
      TrySelectDetailedResult$REREGISTER$instance = new TrySelectDetailedResult('REREGISTER', 1);
      TrySelectDetailedResult$CANCELLED$instance = new TrySelectDetailedResult('CANCELLED', 2);
      TrySelectDetailedResult$ALREADY_SELECTED$instance = new TrySelectDetailedResult('ALREADY_SELECTED', 3);
    } catch ($p) {
      var reason = $p;
      TrySelectDetailedResult$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var TrySelectDetailedResult$SUCCESSFUL$instance;
  var TrySelectDetailedResult$REREGISTER$instance;
  var TrySelectDetailedResult$CANCELLED$instance;
  var TrySelectDetailedResult$ALREADY_SELECTED$instance;
  function TrySelectDetailedResult$SUCCESSFUL$getInstance() {
    TrySelectDetailedResult$static_init();
    return TrySelectDetailedResult$SUCCESSFUL$instance;
  }
  function TrySelectDetailedResult$REREGISTER$getInstance() {
    TrySelectDetailedResult$static_init();
    return TrySelectDetailedResult$REREGISTER$instance;
  }
  function TrySelectDetailedResult$CANCELLED$getInstance() {
    TrySelectDetailedResult$static_init();
    return TrySelectDetailedResult$CANCELLED$instance;
  }
  function TrySelectDetailedResult$ALREADY_SELECTED$getInstance() {
    TrySelectDetailedResult$static_init();
    return TrySelectDetailedResult$ALREADY_SELECTED$instance;
  }
  function TrySelectDetailedResult(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function TrySelectDetailedResult_0(trySelectInternalResult) {
    _init_properties_Select_kt__zhm2jg();
    switch (trySelectInternalResult) {
      case 0:
        var tmp = TrySelectDetailedResult$SUCCESSFUL$getInstance();
        break;
      case 1:
        tmp = TrySelectDetailedResult$REREGISTER$getInstance();
        break;
      case 2:
        tmp = TrySelectDetailedResult$CANCELLED$getInstance();
        break;
      case 3:
        tmp = TrySelectDetailedResult$ALREADY_SELECTED$getInstance();
        break;
      default:
        // Inline function 'kotlin.error' call

        var message = 'Unexpected internal result: ' + trySelectInternalResult;
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return tmp;
  }
  function tryResume(_this__u8e3s4, onCancellation) {
    _init_properties_Select_kt__zhm2jg();
    var tmp0_elvis_lhs = _this__u8e3s4.j1s(Unit$instance, null, onCancellation);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var token = tmp;
    _this__u8e3s4.k1s(token);
    return true;
  }
  function DUMMY_PROCESS_RESULT_FUNCTION$lambda(_unused_var__etf5q3, _unused_var__etf5q3_0, _unused_var__etf5q3_1) {
    _init_properties_Select_kt__zhm2jg();
    return null;
  }
  var properties_initialized_Select_kt_7rpl36;
  function _init_properties_Select_kt__zhm2jg() {
    var state = properties_initialized_Select_kt_7rpl36;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Select_kt_7rpl36 = 0;
    try {
      DUMMY_PROCESS_RESULT_FUNCTION = DUMMY_PROCESS_RESULT_FUNCTION$lambda;
      STATE_REG = new Symbol('STATE_REG');
      STATE_COMPLETED = new Symbol('STATE_COMPLETED');
      STATE_CANCELLED = new Symbol('STATE_CANCELLED');
      NO_RESULT = new Symbol('NO_RESULT');
      PARAM_CLAUSE_0 = new Symbol('PARAM_CLAUSE_0');
    } catch ($p) {
      var reason = $p;
      properties_initialized_Select_kt_7rpl36 = 2;
      staticInitializationFailure(reason);
    }
  }
  function createDefaultDispatcher() {
    var tmp;
    if (isJsdom()) {
      tmp = NodeDispatcher$getInstance();
    } else {
      var tmp_0;
      var tmp_1;
      if (!(typeof window === 'undefined')) {
        // Inline function 'kotlin.js.asDynamic' call
        tmp_1 = window != null;
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        // Inline function 'kotlin.js.asDynamic' call
        tmp_0 = !(typeof window.addEventListener === 'undefined');
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = asCoroutineDispatcher(window);
      } else {
        if (typeof process === 'undefined' || typeof process.nextTick === 'undefined') {
          tmp = SetTimeoutDispatcher$getInstance();
        } else {
          tmp = NodeDispatcher$getInstance();
        }
      }
    }
    return tmp;
  }
  function isJsdom() {
    return !(typeof navigator === 'undefined') && navigator != null && navigator.userAgent != null && !(typeof navigator.userAgent === 'undefined') && !(typeof navigator.userAgent.match === 'undefined') && navigator.userAgent.match('\\bjsdom\\b');
  }
  var counter;
  function get_DEBUG() {
    return DEBUG;
  }
  var DEBUG;
  function get_classSimpleName(_this__u8e3s4) {
    var tmp0_elvis_lhs = getKClassFromExpression(_this__u8e3s4).o();
    return tmp0_elvis_lhs == null ? 'Unknown' : tmp0_elvis_lhs;
  }
  function get_hexAddress(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    var result = _this__u8e3s4.__debug_counter;
    if (!(typeof result === 'number')) {
      counter = counter + 1 | 0;
      result = counter;
      // Inline function 'kotlin.js.asDynamic' call
      _this__u8e3s4.__debug_counter = result;
    }
    var tmp = ensureNotNull(result);
    return (typeof tmp === 'number' ? tmp : THROW_CCE()).toString();
  }
  var NodeDispatcher$static_init_state;
  function NodeDispatcher$static_init() {
    var state = NodeDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(NodeDispatcher);
    }
    NodeDispatcher$static_init_state = 0;
    try {
      SetTimeoutBasedDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      NodeDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var NodeDispatcher$instance;
  function NodeDispatcher$getInstance() {
    NodeDispatcher$static_init();
    if (NodeDispatcher$instance == null)
      new NodeDispatcher();
    return NodeDispatcher$instance;
  }
  function NodeDispatcher() {
    NodeDispatcher$instance = this;
    NodeDispatcher$static_init();
    SetTimeoutBasedDispatcher.call(this);
  }
  protoOf(NodeDispatcher).h28 = function () {
    process.nextTick(this.o28_1.m28_1);
  };
  function ScheduledMessageQueue$ScheduledMessageQueue$processQueue$lambda(this$0) {
    return function () {
      this$0.s28();
      return Unit$instance;
    };
  }
  function ScheduledMessageQueue(dispatcher) {
    MessageQueue.call(this);
    this.l28_1 = dispatcher;
    this.m28_1 = ScheduledMessageQueue$ScheduledMessageQueue$processQueue$lambda(this);
  }
  protoOf(ScheduledMessageQueue).t28 = function () {
    this.l28_1.h28();
  };
  protoOf(ScheduledMessageQueue).u28 = function () {
    setTimeout(this.m28_1, 0);
  };
  protoOf(ScheduledMessageQueue).v28 = function (timeout) {
    setTimeout(this.m28_1, timeout);
  };
  function w3cSetTimeout(handler, timeout) {
    return setTimeout(handler, timeout);
  }
  function WindowMessageQueue$WindowMessageQueue$lambda(this$0) {
    return function (event) {
      if (event.source == this$0.i29_1 && event.data == this$0.j29_1) {
        event.stopPropagation();
        this$0.s28();
      }
      return Unit$instance;
    };
  }
  function WindowMessageQueue$WindowMessageQueue$schedule$lambda(this$0) {
    return function (it) {
      this$0.s28();
      return Unit$instance;
    };
  }
  function WindowMessageQueue(window_0) {
    MessageQueue.call(this);
    this.i29_1 = window_0;
    this.j29_1 = 'dispatchCoroutine';
    this.i29_1.addEventListener('message', WindowMessageQueue$WindowMessageQueue$lambda(this), true);
  }
  protoOf(WindowMessageQueue).t28 = function () {
    Promise.resolve(Unit$instance).then(WindowMessageQueue$WindowMessageQueue$schedule$lambda(this));
  };
  protoOf(WindowMessageQueue).u28 = function () {
    this.i29_1.postMessage(this.j29_1, '*');
  };
  function w3cSetTimeout_0(window_0, handler, timeout) {
    return setTimeout_0(window_0, handler, timeout);
  }
  function w3cClearTimeout(window_0, handle) {
    return window_0.clearTimeout(handle);
  }
  function w3cClearTimeout_0(handle) {
    return clearTimeout(handle);
  }
  function setTimeout_0(window_0, handler, timeout) {
    return window_0.setTimeout(handler, timeout);
  }
  function toThrowable(_this__u8e3s4) {
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof Error ? _this__u8e3s4 : null;
    return tmp0_elvis_lhs == null ? Exception$Exception_init_$Create$("Promise resolved with a non-Throwable exception '" + _this__u8e3s4.toString() + "' (type " + toString(getKClassFromExpression(_this__u8e3s4)) + ')') : tmp0_elvis_lhs;
  }
  function asCoroutineDispatcher(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    var tmp0_elvis_lhs = _this__u8e3s4.coroutineDispatcher;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new WindowDispatcher(_this__u8e3s4);
      // Inline function 'kotlin.js.asDynamic' call
      _this__u8e3s4.coroutineDispatcher = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function newCoroutineContext(_this__u8e3s4, context) {
    var combined = _this__u8e3s4.l1p().og(context);
    return !(combined === Dispatchers$getInstance().a20_1) && combined.m9(ContinuationInterceptor$Key$instance) == null ? combined.og(Dispatchers$getInstance().a20_1) : combined;
  }
  function toDebugString(_this__u8e3s4) {
    return toString(_this__u8e3s4);
  }
  function get_DefaultDelay() {
    var tmp = Dispatchers$getInstance().a20_1;
    return isInterface(tmp, Delay) ? tmp : THROW_CCE();
  }
  function get_coroutineName(_this__u8e3s4) {
    return null;
  }
  var Dispatchers$instance;
  function Dispatchers$getInstance() {
    if (Dispatchers$instance == null)
      new Dispatchers();
    return Dispatchers$instance;
  }
  function Dispatchers() {
    Dispatchers$instance = this;
    this.a20_1 = createDefaultDispatcher();
    this.b20_1 = Unconfined$getInstance();
    this.c20_1 = new JsMainDispatcher(this.a20_1, false);
    this.d20_1 = null;
  }
  protoOf(Dispatchers).e20 = function () {
    var tmp0_elvis_lhs = this.d20_1;
    return tmp0_elvis_lhs == null ? this.c20_1 : tmp0_elvis_lhs;
  };
  var JsMainDispatcher$static_init_state;
  function JsMainDispatcher$static_init() {
    var state = JsMainDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsMainDispatcher);
    }
    JsMainDispatcher$static_init_state = 0;
    try {
      MainCoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      JsMainDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsMainDispatcher(delegate, invokeImmediately) {
    JsMainDispatcher$static_init();
    MainCoroutineDispatcher.call(this);
    this.l29_1 = delegate;
    this.m29_1 = invokeImmediately;
    this.n29_1 = this.m29_1 ? this : new JsMainDispatcher(this.l29_1, true);
  }
  protoOf(JsMainDispatcher).y1z = function () {
    return this.n29_1;
  };
  protoOf(JsMainDispatcher).f1w = function (context) {
    return !this.m29_1;
  };
  protoOf(JsMainDispatcher).g1w = function (context, block) {
    return this.l29_1.g1w(context, block);
  };
  protoOf(JsMainDispatcher).toString = function () {
    var tmp0_elvis_lhs = this.z1z();
    return tmp0_elvis_lhs == null ? this.l29_1.toString() : tmp0_elvis_lhs;
  };
  function CancellationException_0(message, cause) {
    return CancellationException$CancellationException_init_$Create$_0(message, cause);
  }
  function JobCancellationException(message, cause, job) {
    CancellationException$CancellationException_init_$Init$_0(message, cause, this);
    captureStack(this, JobCancellationException);
    this.o29_1 = job;
  }
  protoOf(JobCancellationException).toString = function () {
    return protoOf(CancellationException).toString.call(this) + '; job=' + toString(this.o29_1);
  };
  protoOf(JobCancellationException).equals = function (other) {
    var tmp;
    if (other === this) {
      tmp = true;
    } else {
      var tmp_0;
      var tmp_1;
      var tmp_2;
      if (other instanceof JobCancellationException) {
        tmp_2 = other.message == this.message;
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        tmp_1 = equals(other.o29_1, this.o29_1);
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp_0 = equals(other.cause, this.cause);
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(JobCancellationException).hashCode = function () {
    var tmp = imul(imul(getStringHashCode(ensureNotNull(this.message)), 31) + hashCode(this.o29_1) | 0, 31);
    var tmp0_safe_receiver = this.cause;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
    return tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  };
  function Runnable() {
  }
  function WindowDispatcher$Runnable$run$ref(p0) {
    return constructCallableReference(function () {
      p0.v1u();
      return Unit$instance;
    }, 0, 0, 15, 'run', [p0]);
  }
  function SchedulerTask() {
  }
  function identitySet(expectedSize) {
    return HashSet$HashSet_init_$Create$(expectedSize);
  }
  function get_platformExceptionHandlers_() {
    _init_properties_CoroutineExceptionHandlerImpl_kt__37d7wf();
    return platformExceptionHandlers_;
  }
  var platformExceptionHandlers_;
  function get_platformExceptionHandlers() {
    _init_properties_CoroutineExceptionHandlerImpl_kt__37d7wf();
    return get_platformExceptionHandlers_();
  }
  function DiagnosticCoroutineContextException(context) {
    RuntimeException$RuntimeException_init_$Init$_0(toString(context), this);
    captureStack(this, DiagnosticCoroutineContextException);
  }
  var properties_initialized_CoroutineExceptionHandlerImpl_kt_qhrgvx;
  function _init_properties_CoroutineExceptionHandlerImpl_kt__37d7wf() {
    var state = properties_initialized_CoroutineExceptionHandlerImpl_kt_qhrgvx;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_CoroutineExceptionHandlerImpl_kt_qhrgvx = 0;
    try {
      // Inline function 'kotlin.collections.mutableSetOf' call
      platformExceptionHandlers_ = LinkedHashSet$LinkedHashSet_init_$Create$();
    } catch ($p) {
      var reason = $p;
      properties_initialized_CoroutineExceptionHandlerImpl_kt_qhrgvx = 2;
      staticInitializationFailure(reason);
    }
  }
  function LockFreeLinkedListNode() {
    this.k1v_1 = this;
    this.l1v_1 = this;
    this.m1v_1 = false;
  }
  protoOf(LockFreeLinkedListNode).n1v = function (node, permissionsBitmask) {
    var prev = this.l1v_1;
    var tmp;
    if (prev instanceof ListClosed) {
      tmp = ((prev.s29_1 & permissionsBitmask) === 0 && prev.n1v(node, permissionsBitmask));
    } else {
      node.k1v_1 = this;
      node.l1v_1 = prev;
      prev.k1v_1 = node;
      this.l1v_1 = node;
      tmp = true;
    }
    return tmp;
  };
  protoOf(LockFreeLinkedListNode).s1x = function (forbiddenElementsBit) {
    this.n1v(new ListClosed(forbiddenElementsBit), forbiddenElementsBit);
  };
  protoOf(LockFreeLinkedListNode).o1v = function () {
    if (this.m1v_1)
      return false;
    var prev = this.l1v_1;
    var next = this.k1v_1;
    prev.k1v_1 = next;
    next.l1v_1 = prev;
    this.m1v_1 = true;
    return true;
  };
  protoOf(LockFreeLinkedListNode).p1v = function (node) {
    if (!(this.k1v_1 === this))
      return false;
    this.n1v(node, -2147483648);
    return true;
  };
  function LockFreeLinkedListHead() {
    LockFreeLinkedListNode.call(this);
  }
  function ListClosed(forbiddenElementsBitmask) {
    LockFreeLinkedListNode.call(this);
    this.s29_1 = forbiddenElementsBitmask;
  }
  function recoverStackTrace(exception, continuation) {
    return exception;
  }
  function unwrap(exception) {
    return exception;
  }
  function initCause(_this__u8e3s4, cause) {
  }
  function recoverStackTrace_0(exception) {
    return exception;
  }
  function SynchronizedObject() {
  }
  function systemProp_1(propertyName) {
    return null;
  }
  function threadContextElements(context) {
    return 0;
  }
  function CommonThreadLocal() {
    this.d1x_1 = null;
  }
  protoOf(CommonThreadLocal).e1x = function () {
    return this.d1x_1;
  };
  protoOf(CommonThreadLocal).f1x = function (value) {
    this.d1x_1 = value;
  };
  function commonThreadLocal(name) {
    return new CommonThreadLocal();
  }
  function createEventLoop() {
    return new UnconfinedEventLoop();
  }
  var UnconfinedEventLoop$static_init_state;
  function UnconfinedEventLoop$static_init() {
    var state = UnconfinedEventLoop$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(UnconfinedEventLoop);
    }
    UnconfinedEventLoop$static_init_state = 0;
    try {
      EventLoop$static_init();
    } catch ($p) {
      var reason = $p;
      UnconfinedEventLoop$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function UnconfinedEventLoop() {
    UnconfinedEventLoop$static_init();
    EventLoop.call(this);
  }
  protoOf(UnconfinedEventLoop).g1w = function (context, block) {
    unsupported();
  };
  function unsupported() {
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$('runBlocking event loop is not supported');
  }
  function await_0(_this__u8e3s4, $completion) {
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.z1t();
    var tmp = await$lambda(cancellable);
    _this__u8e3s4.then(tmp, await$lambda_0(cancellable));
    return cancellable.h1u();
  }
  function await$lambda($cont) {
    return function (it) {
      // Inline function 'kotlin.coroutines.resume' call
      var this_0 = $cont;
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(it);
      this_0.k9(tmp$ret$1);
      return null;
    };
  }
  function await$lambda_0($cont) {
    return function (it) {
      var tmp0 = $cont;
      // Inline function 'kotlin.coroutines.resumeWithException' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = toThrowable(it);
      var tmp$ret$1 = Result$__init__impl__6qmjmw(createFailure(exception));
      tmp0.k9(tmp$ret$1);
      return null;
    };
  }
  function propagateExceptionFinalResort(exception) {
    // Inline function 'kotlin.with' call
    throwAsyncJsError(exception.message, getKClassFromExpression(exception).o(), stackTraceToString(exception));
    return Unit$instance;
  }
  function throwAsyncJsError(message, className, stack) {
    var error = new Error();
    error.message = message;
    error.name = className;
    error.stack = stack;
    if (typeof globalThis.reportError === 'function') {
      // Up-to-date browsers and some non-browser JS runtimes (Deno, Bun)
      globalThis.reportError(error);
    } else {
      // Fallback for old browsers (pre-2022), Node.js
      setTimeout(function () {
        throw error;
      }, 0);
    }
  }
  var SetTimeoutDispatcher$static_init_state;
  function SetTimeoutDispatcher$static_init() {
    var state = SetTimeoutDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(SetTimeoutDispatcher);
    }
    SetTimeoutDispatcher$static_init_state = 0;
    try {
      SetTimeoutBasedDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      SetTimeoutDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var SetTimeoutDispatcher$instance;
  function SetTimeoutDispatcher$getInstance() {
    SetTimeoutDispatcher$static_init();
    if (SetTimeoutDispatcher$instance == null)
      new SetTimeoutDispatcher();
    return SetTimeoutDispatcher$instance;
  }
  function SetTimeoutDispatcher() {
    SetTimeoutDispatcher$instance = this;
    SetTimeoutDispatcher$static_init();
    SetTimeoutBasedDispatcher.call(this);
  }
  protoOf(SetTimeoutDispatcher).h28 = function () {
    this.o28_1.v28(0);
  };
  var SetTimeoutBasedDispatcher$static_init_state;
  function SetTimeoutBasedDispatcher$static_init() {
    var state = SetTimeoutBasedDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(SetTimeoutBasedDispatcher);
    }
    SetTimeoutBasedDispatcher$static_init_state = 0;
    try {
      CoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      SetTimeoutBasedDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function SetTimeoutBasedDispatcher$SetTimeoutBasedDispatcher$invokeOnTimeout$lambda($block) {
    return function () {
      $block.v1u();
      return Unit$instance;
    };
  }
  function SetTimeoutBasedDispatcher$SetTimeoutBasedDispatcher$scheduleResumeAfterDelay$lambda($continuation, this$0) {
    return function () {
      // Inline function 'kotlin.with' call
      $continuation.m1s(this$0, Unit$instance);
      return Unit$instance;
    };
  }
  function SetTimeoutBasedDispatcher() {
    SetTimeoutBasedDispatcher$static_init();
    CoroutineDispatcher.call(this);
    this.o28_1 = new ScheduledMessageQueue(this);
  }
  protoOf(SetTimeoutBasedDispatcher).g1w = function (context, block) {
    this.o28_1.w28(block);
  };
  protoOf(SetTimeoutBasedDispatcher).o1w = function (timeMillis, block, context) {
    var handle = w3cSetTimeout(SetTimeoutBasedDispatcher$SetTimeoutBasedDispatcher$invokeOnTimeout$lambda(block), delayToInt(timeMillis));
    return new ClearTimeout(handle);
  };
  protoOf(SetTimeoutBasedDispatcher).n1w = function (timeMillis, continuation) {
    var handle = w3cSetTimeout(SetTimeoutBasedDispatcher$SetTimeoutBasedDispatcher$scheduleResumeAfterDelay$lambda(continuation, this), delayToInt(timeMillis));
    invokeOnCancellation(continuation, new ClearTimeout(handle));
  };
  function MessageQueue() {
    this.p28_1 = ArrayDeque$ArrayDeque_init_$Create$();
    this.q28_1 = 16;
    this.r28_1 = false;
  }
  protoOf(MessageQueue).w28 = function (element) {
    this.x28(element);
    if (!this.r28_1) {
      this.r28_1 = true;
      this.t28();
    }
  };
  protoOf(MessageQueue).s28 = function () {
    try {
      // Inline function 'kotlin.repeat' call
      var times = this.q28_1;
      var inductionVariable = 0;
      if (inductionVariable < times)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp0_elvis_lhs = removeFirstOrNull(this);
          var tmp;
          if (tmp0_elvis_lhs == null) {
            return Unit$instance;
          } else {
            tmp = tmp0_elvis_lhs;
          }
          var element = tmp;
          element.v1u();
        }
         while (inductionVariable < times);
    }finally {
      if (this.r()) {
        this.r28_1 = false;
      } else {
        this.u28();
      }
    }
  };
  protoOf(MessageQueue).x28 = function (element) {
    return this.p28_1.c1(element);
  };
  protoOf(MessageQueue).c1 = function (element) {
    var tmp = ensureNotNull(element);
    return this.x28(isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).y28 = function (index, element) {
    this.p28_1.x2(index, element);
  };
  protoOf(MessageQueue).x2 = function (index, element) {
    var tmp = ensureNotNull(element);
    return this.y28(index, isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).z28 = function (elements) {
    return this.p28_1.h1(elements);
  };
  protoOf(MessageQueue).h1 = function (elements) {
    return this.z28(elements);
  };
  protoOf(MessageQueue).v2 = function () {
    this.p28_1.v2();
  };
  protoOf(MessageQueue).a29 = function (index, element) {
    return this.p28_1.w2(index, element);
  };
  protoOf(MessageQueue).w2 = function (index, element) {
    var tmp = ensureNotNull(element);
    return this.a29(index, isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).y2 = function (index) {
    return this.p28_1.y2(index);
  };
  protoOf(MessageQueue).n2 = function () {
    return this.p28_1.n2();
  };
  protoOf(MessageQueue).j1 = function (index) {
    return this.p28_1.j1(index);
  };
  protoOf(MessageQueue).o2 = function (fromIndex, toIndex) {
    return this.p28_1.o2(fromIndex, toIndex);
  };
  protoOf(MessageQueue).r = function () {
    return this.p28_1.r();
  };
  protoOf(MessageQueue).b29 = function (element) {
    return this.p28_1.i2(element);
  };
  protoOf(MessageQueue).i2 = function (element) {
    if (!(!(element == null) && isInterface(element, Runnable)))
      return false;
    var tmp = ensureNotNull(element);
    return this.b29(isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).t = function () {
    return this.p28_1.t();
  };
  protoOf(MessageQueue).c29 = function (elements) {
    return this.p28_1.j2(elements);
  };
  protoOf(MessageQueue).j2 = function (elements) {
    return this.c29(elements);
  };
  protoOf(MessageQueue).i1 = function (index) {
    return this.p28_1.i1(index);
  };
  protoOf(MessageQueue).d29 = function (element) {
    return this.p28_1.l2(element);
  };
  protoOf(MessageQueue).l2 = function (element) {
    if (!(!(element == null) && isInterface(element, Runnable)))
      return -1;
    var tmp = ensureNotNull(element);
    return this.d29(isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).e29 = function (element) {
    return this.p28_1.m2(element);
  };
  protoOf(MessageQueue).m2 = function (element) {
    if (!(!(element == null) && isInterface(element, Runnable)))
      return -1;
    var tmp = ensureNotNull(element);
    return this.e29(isInterface(tmp, Runnable) ? tmp : THROW_CCE());
  };
  protoOf(MessageQueue).asJsReadonlyArrayView = function () {
    return this.p28_1.asJsReadonlyArrayView();
  };
  protoOf(MessageQueue).d1 = function () {
    return this.p28_1.re_1;
  };
  var WindowDispatcher$static_init_state;
  function WindowDispatcher$static_init() {
    var state = WindowDispatcher$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(WindowDispatcher);
    }
    WindowDispatcher$static_init_state = 0;
    try {
      CoroutineDispatcher$static_init();
    } catch ($p) {
      var reason = $p;
      WindowDispatcher$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function WindowDispatcher$WindowClearTimeout($outer, handle) {
    this.a2a_1 = $outer;
    ClearTimeout.call(this, handle);
  }
  protoOf(WindowDispatcher$WindowClearTimeout).w1s = function () {
    w3cClearTimeout(this.a2a_1.c2a_1, this.e2a_1);
  };
  function WindowDispatcher$WindowDispatcher$scheduleResumeAfterDelay$lambda($continuation, this$0) {
    return function () {
      // Inline function 'kotlin.with' call
      $continuation.m1s(this$0, Unit$instance);
      return Unit$instance;
    };
  }
  function WindowDispatcher(window_0) {
    WindowDispatcher$static_init();
    CoroutineDispatcher.call(this);
    this.c2a_1 = window_0;
    this.d2a_1 = new WindowMessageQueue(this.c2a_1);
  }
  protoOf(WindowDispatcher).g1w = function (context, block) {
    return this.d2a_1.w28(block);
  };
  protoOf(WindowDispatcher).n1w = function (timeMillis, continuation) {
    var handle = w3cSetTimeout_0(this.c2a_1, WindowDispatcher$WindowDispatcher$scheduleResumeAfterDelay$lambda(continuation, this), delayToInt(timeMillis));
    invokeOnCancellation(continuation, new WindowDispatcher$WindowClearTimeout(this, handle));
  };
  protoOf(WindowDispatcher).o1w = function (timeMillis, block, context) {
    var handle = w3cSetTimeout_0(this.c2a_1, WindowDispatcher$Runnable$run$ref(block), delayToInt(timeMillis));
    return new WindowDispatcher$WindowClearTimeout(this, handle);
  };
  function delayToInt(timeMillis) {
    return convertToInt(coerceIn(timeMillis, 0n, 2147483647n));
  }
  function ClearTimeout(handle) {
    this.e2a_1 = handle;
  }
  protoOf(ClearTimeout).w1s = function () {
    w3cClearTimeout_0(this.e2a_1);
  };
  protoOf(ClearTimeout).v1s = function (cause) {
    this.w1s();
  };
  protoOf(ClearTimeout).toString = function () {
    return 'ClearTimeout[' + this.e2a_1 + ']';
  };
  //region block: post-declaration
  protoOf(JobSupport).p1q = invokeOnCompletion$default;
  protoOf(JobSupport).v1q = cancel$default;
  protoOf(JobSupport).og = plus;
  protoOf(JobSupport).m9 = get_0;
  protoOf(JobSupport).ng = fold;
  protoOf(JobSupport).mg = minusKey_0;
  protoOf(CoroutineDispatcher).m9 = get;
  protoOf(CoroutineDispatcher).mg = minusKey;
  protoOf(BufferedChannel).q26 = close$default;
  protoOf(BufferedChannel).s26 = cancel$default_0;
  protoOf(ChannelCoroutine).q26 = close$default;
  defineProp(protoOf(DispatchException), 'cause', function () {
    return this.f();
  });
  //endregion
  //region block: init
  AbstractCoroutine$static_init_state = 1;
  StandaloneCoroutine$static_init_state = 1;
  LazyStandaloneCoroutine$static_init_state = 1;
  DeferredCoroutine$static_init_state = 1;
  LazyDeferredCoroutine$static_init_state = 1;
  Active$instance = new Active();
  properties_initialized_CancellableContinuationImpl_kt_xtzb03 = 1;
  CompletableDeferredImpl$static_init_state = 1;
  CoroutineDispatcher$static_init_state = 1;
  CoroutineExceptionHandler$Key$instance = new CoroutineExceptionHandler$Key();
  CoroutineName$Key$instance = new CoroutineName$Key();
  GlobalScope$instance = new GlobalScope();
  CoroutineStart$static_init_state = 1;
  EventLoop$static_init_state = 1;
  Job$Key$instance = new Job$Key();
  NonDisposableHandle$instance = new NonDisposableHandle();
  JobSupport$static_init_state = 1;
  JobImpl$static_init_state = 1;
  properties_initialized_JobSupport_kt_5iq8a4 = 1;
  MainCoroutineDispatcher$static_init_state = 1;
  SupervisorJobImpl$static_init_state = 1;
  TimeoutCoroutine$static_init_state = 1;
  Unconfined$static_init_state = 1;
  YieldContext$Key$instance = new YieldContext$Key();
  BufferOverflow$static_init_state = 1;
  properties_initialized_BufferedChannel_kt_58tjvw = 1;
  Channel$static_init_state = 1;
  ChannelResult$static_init_state = 1;
  ChannelCoroutine$static_init_state = 1;
  ProducerCoroutine$static_init_state = 1;
  properties_initialized_ConcurrentLinkedList_kt_kwt434 = 1;
  properties_initialized_DispatchedContinuation_kt_2siadq = 1;
  ScopeCoroutine$static_init_state = 1;
  TrySelectDetailedResult$static_init_state = 1;
  properties_initialized_Select_kt_7rpl36 = 1;
  counter = 0;
  DEBUG = false;
  NodeDispatcher$static_init_state = 1;
  JsMainDispatcher$static_init_state = 1;
  properties_initialized_CoroutineExceptionHandlerImpl_kt_qhrgvx = 1;
  UnconfinedEventLoop$static_init_state = 1;
  SetTimeoutDispatcher$static_init_state = 1;
  SetTimeoutBasedDispatcher$static_init_state = 1;
  WindowDispatcher$static_init_state = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = ChannelResult$__get_isClosed__impl__kdsl42;
  _.$_$.b = ChannelResult$__get_isSuccess__impl__hfis29;
  _.$_$.c = BufferOverflow$DROP_OLDEST$getInstance;
  _.$_$.d = BufferOverflow$SUSPEND$getInstance;
  _.$_$.e = CoroutineStart$UNDISPATCHED$getInstance;
  _.$_$.f = Channel$Factory$getInstance;
  _.$_$.g = CoroutineExceptionHandler$Key$instance;
  _.$_$.h = Dispatchers$getInstance;
  _.$_$.i = GlobalScope$instance;
  _.$_$.j = Job$Key$instance;
  _.$_$.k = await_0;
  _.$_$.l = delay;
  _.$_$.m = delay_0;
  _.$_$.n = withTimeoutOrNull;
  _.$_$.o = cancel$default_0;
  _.$_$.p = close$default;
  _.$_$.q = ChannelResult;
  _.$_$.r = Channel_0;
  _.$_$.s = Channel;
  _.$_$.t = ClosedReceiveChannelException;
  _.$_$.u = ClosedSendChannelException;
  _.$_$.v = ProducerScope;
  _.$_$.w = cancelConsumed;
  _.$_$.x = produce;
  _.$_$.y = recoverStackTrace;
  _.$_$.z = startCoroutineCancellable;
  _.$_$.a1 = CancellableContinuationImpl;
  _.$_$.b1 = CancellationException_0;
  _.$_$.c1 = CompletableDeferred;
  _.$_$.d1 = CompletableJob;
  _.$_$.e1 = CopyableThrowable;
  _.$_$.f1 = CoroutineDispatcher;
  _.$_$.g1 = CoroutineName;
  _.$_$.h1 = CoroutineScope_0;
  _.$_$.i1 = CoroutineScope;
  _.$_$.j1 = DisposableHandle;
  _.$_$.k1 = Job_0;
  _.$_$.l1 = SupervisorJob;
  _.$_$.m1 = async;
  _.$_$.n1 = cancel;
  _.$_$.o1 = cancel_2;
  _.$_$.p1 = cancel_0;
  _.$_$.q1 = cancel_1;
  _.$_$.r1 = get_job;
  _.$_$.s1 = launch;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-coroutines-core.js.map
