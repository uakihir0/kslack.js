(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-coroutines-core.js', './kotlinx-io-kotlinx-io-core.js', './kotlinx-atomicfu.js', './kotlinx-io-kotlinx-io-bytestring.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-coroutines-core.js'), require('./kotlinx-io-kotlinx-io-core.js'), require('./kotlinx-atomicfu.js'), require('./kotlinx-io-kotlinx-io-bytestring.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'ktor-ktor-io'.");
    }
    if (typeof globalThis['kotlinx-coroutines-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlinx-coroutines-core' was not found. Please, check whether 'kotlinx-coroutines-core' is loaded prior to 'ktor-ktor-io'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlinx-io-kotlinx-io-core' was not found. Please, check whether 'kotlinx-io-kotlinx-io-core' is loaded prior to 'ktor-ktor-io'.");
    }
    if (typeof globalThis['kotlinx-atomicfu'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlinx-atomicfu' was not found. Please, check whether 'kotlinx-atomicfu' is loaded prior to 'ktor-ktor-io'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-bytestring'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-io'. Its dependency 'kotlinx-io-kotlinx-io-bytestring' was not found. Please, check whether 'kotlinx-io-kotlinx-io-bytestring' is loaded prior to 'ktor-ktor-io'.");
    }
    globalThis['ktor-ktor-io'] = factory(typeof globalThis['ktor-ktor-io'] === 'undefined' ? {} : globalThis['ktor-ktor-io'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-coroutines-core'], globalThis['kotlinx-io-kotlinx-io-core'], globalThis['kotlinx-atomicfu'], globalThis['kotlinx-io-kotlinx-io-bytestring']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core, kotlin_org_jetbrains_kotlinx_kotlinx_io_core, kotlin_org_jetbrains_kotlinx_atomicfu, kotlin_org_jetbrains_kotlinx_kotlinx_io_bytestring) {
  'use strict';
  //region block: imports
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.gc;
  var staticInitializationFailure = kotlin_kotlin.$_$.r9;
  var Result$Companion$instance = kotlin_kotlin.$_$.y2;
  var Result$__init__impl__6qmjmw = kotlin_kotlin.$_$.p;
  var protoOf = kotlin_kotlin.$_$.fc;
  var initMetadataForCompanion = kotlin_kotlin.$_$.ib;
  var initMetadataForObject = kotlin_kotlin.$_$.nb;
  var VOID = kotlin_kotlin.$_$.c;
  var toString = kotlin_kotlin.$_$.jh;
  var hashCode = kotlin_kotlin.$_$.gb;
  var equals = kotlin_kotlin.$_$.ab;
  var initMetadataForClass = kotlin_kotlin.$_$.hb;
  var createFailure = kotlin_kotlin.$_$.yg;
  var Result = kotlin_kotlin.$_$.fg;
  var initMetadataForInterface = kotlin_kotlin.$_$.lb;
  var toString_0 = kotlin_kotlin.$_$.df;
  var newThrowable = kotlin_kotlin.$_$.bc;
  var stackTraceToString = kotlin_kotlin.$_$.ih;
  var isInterface = kotlin_kotlin.$_$.wb;
  var FunctionAdapter = kotlin_kotlin.$_$.ma;
  var DisposableHandle = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j1;
  var CoroutineImpl = kotlin_kotlin.$_$.o9;
  var fromInt = kotlin_kotlin.$_$.ba;
  var numberToLong = kotlin_kotlin.$_$.ga;
  var add = kotlin_kotlin.$_$.w9;
  var intercepted = kotlin_kotlin.$_$.z8;
  var CancellableContinuationImpl = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.a1;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.gh;
  var returnIfSuspended = kotlin_kotlin.$_$.f3;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.w8;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.jb;
  var Buffer = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.f;
  var atomic$ref$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.d;
  var CancellationException$CancellationException_init_$Create$ = kotlin_kotlin.$_$.z3;
  var CancellationException = kotlin_kotlin.$_$.v8;
  var CopyableThrowable = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.e1;
  var convertToInt = kotlin_kotlin.$_$.y9;
  var toString_1 = kotlin_kotlin.$_$.jc;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.r4;
  var IllegalStateException = kotlin_kotlin.$_$.bg;
  var IllegalStateException$IllegalStateException_init_$Init$ = kotlin_kotlin.$_$.s4;
  var captureStack = kotlin_kotlin.$_$.qa;
  var IOException$IOException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.c;
  var decodeToString = kotlin_org_jetbrains_kotlinx_kotlinx_io_bytestring.$_$.d;
  var replace = kotlin_kotlin.$_$.ge;
  var indexOf = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.i;
  var THROW_CCE = kotlin_kotlin.$_$.hg;
  var get_ONE = kotlin_kotlin.$_$.v9;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.n4;
  var EOFException$EOFException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.a;
  var readString = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.n;
  var subtract = kotlin_kotlin.$_$.ka;
  var readByteString = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.l;
  var readString_0 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.o;
  var constructCallableReference = kotlin_kotlin.$_$.ya;
  var EmptyCoroutineContext$instance = kotlin_kotlin.$_$.i2;
  var launch = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.s1;
  var CoroutineScope = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.i1;
  var startCoroutineCancellable = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.z;
  var Continuation = kotlin_kotlin.$_$.i9;
  var ensureNotNull = kotlin_kotlin.$_$.zg;
  var get_job = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.r1;
  var Job = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.k1;
  var cancel = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.q1;
  var initMetadataForLambda = kotlin_kotlin.$_$.mb;
  var KFunctionImpl = kotlin_kotlin.$_$.uc;
  var initMetadataForFunctionReference = kotlin_kotlin.$_$.kb;
  var readString_1 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.m;
  var IOException = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.g;
  var IOException$IOException_init_$Init$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.d;
  var Enum = kotlin_kotlin.$_$.xf;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.i3;
  var listOf = kotlin_kotlin.$_$.r7;
  var IOException$IOException_init_$Create$_0 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.e;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.b4;
  var charSequenceLength = kotlin_kotlin.$_$.va;
  var readByteArray = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.j;
  var encodeToByteArray = kotlin_kotlin.$_$.od;
  var writeString = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.p;
  var AutoCloseable = kotlin_kotlin.$_$.qf;
  var IOException$IOException_init_$Init$_0 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.b;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.h;
  var replace_0 = kotlin_kotlin.$_$.he;
  var getStringHashCode = kotlin_kotlin.$_$.fb;
  var charSequenceSubSequence = kotlin_kotlin.$_$.wa;
  var readByteArray_0 = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.k;
  var isCharSequence = kotlin_kotlin.$_$.sb;
  var trim = kotlin_kotlin.$_$.lf;
  var toByte = kotlin_kotlin.$_$.hc;
  var decodeToString_0 = kotlin_kotlin.$_$.md;
  var setOf = kotlin_kotlin.$_$.d8;
  var Dispatchers$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.h;
  var charSequenceGet = kotlin_kotlin.$_$.ua;
  var Char$toInt_impl_972ymf = kotlin_kotlin.$_$.n;
  //endregion
  //region block: pre-declaration
  initMetadataForCompanion(ByteChannel$Slot$Companion);
  initMetadataForInterface(ByteChannel$Slot, 'Slot');
  initMetadataForObject(ByteChannel$Slot$Empty, 'Empty', VOID, VOID, [ByteChannel$Slot]);
  initMetadataForClass(ByteChannel$Slot$Closed, 'Closed', VOID, VOID, [ByteChannel$Slot]);
  function resume() {
    return this.j2a().k9(ByteChannel$Slot$Companion$getInstance().g2a_1);
  }
  function resume_0(throwable) {
    var tmp = this.j2a();
    var tmp_0;
    if (throwable == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var tmp$ret$0 = Result$__init__impl__6qmjmw(createFailure(throwable));
      tmp_0 = new Result(tmp$ret$0);
    }
    var tmp1_elvis_lhs = tmp_0;
    return tmp.k9(tmp1_elvis_lhs == null ? ByteChannel$Slot$Companion$getInstance().g2a_1 : tmp1_elvis_lhs.an_1);
  }
  initMetadataForInterface(ByteChannel$Slot$Task, 'Task', VOID, VOID, [ByteChannel$Slot]);
  initMetadataForClass(ByteChannel$Slot$Read, 'Read', VOID, VOID, [ByteChannel$Slot$Task]);
  initMetadataForClass(ByteChannel$Slot$Write, 'Write', VOID, VOID, [ByteChannel$Slot$Task]);
  initMetadataForClass(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0, 'sam$kotlinx_coroutines_DisposableHandle$0', VOID, VOID, [DisposableHandle, FunctionAdapter]);
  initMetadataForCoroutine(ByteChannel$$awaitContentCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ByteChannel$$flushCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ByteChannel$$flushAndCloseCOROUTINE$, CoroutineImpl);
  function awaitContent$default(min, $completion, $super) {
    min = min === VOID ? 1 : min;
    return $super === VOID ? this.s2c(min, $completion) : $super.s2c.call(this, min, $completion);
  }
  initMetadataForInterface(ByteReadChannel_1, 'ByteReadChannel', VOID, VOID, VOID, [1]);
  function get_autoFlush() {
    return false;
  }
  initMetadataForInterface(ByteWriteChannel, 'ByteWriteChannel', VOID, VOID, VOID, [0]);
  initMetadataForClass(ByteChannel, 'ByteChannel', ByteChannel, VOID, [ByteReadChannel_1, ByteWriteChannel], [1, 0]);
  initMetadataForClass(ConcurrentIOException, 'ConcurrentIOException', VOID, IllegalStateException);
  initMetadataForCoroutine(ByteChannelScanner$$findNextCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ByteChannelScanner$$advanceToNextPotentialMatchCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(ByteChannelScanner$$checkFullMatchCOROUTINE$, CoroutineImpl);
  initMetadataForClass(ByteChannelScanner, 'ByteChannelScanner', VOID, VOID, VOID, [1, 0]);
  initMetadataForClass(ByteReadChannel$Companion$Empty$1, VOID, VOID, VOID, [ByteReadChannel_1], [1]);
  initMetadataForCompanion(ByteReadChannel$Companion);
  initMetadataForCoroutine($readBufferCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($toByteArrayCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($copyToCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($discardCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($copyToCOROUTINE$_0, CoroutineImpl);
  initMetadataForCoroutine($readAvailableCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($skipIfFoundCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($readPacketCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($peekCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($internalReadLineToCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($internalReadLineTo$discardCrlfOrCrCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($flushIfNeededCOROUTINE$, CoroutineImpl);
  initMetadataForClass(WriterJob, 'WriterJob');
  initMetadataForClass(WriterScope, 'WriterScope', VOID, VOID, [CoroutineScope]);
  initMetadataForClass(NO_CALLBACK$1, VOID, VOID, VOID, [Continuation]);
  initMetadataForLambda(writer$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForFunctionReference(ByteWriteChannel$flushAndClose$ref_0, KFunctionImpl, VOID, [0]);
  initMetadataForCoroutine($writePacketCOROUTINE$, CoroutineImpl);
  initMetadataForCompanion(CloseToken$Companion);
  initMetadataForClass(CloseToken, 'CloseToken');
  initMetadataForCoroutine(CountedByteReadChannel$$awaitContentCOROUTINE$, CoroutineImpl);
  initMetadataForClass(CountedByteReadChannel, 'CountedByteReadChannel', VOID, VOID, [ByteReadChannel_1], [1]);
  initMetadataForClass(ClosedByteChannelException, 'ClosedByteChannelException', ClosedByteChannelException, IOException);
  initMetadataForClass(ClosedReadChannelException, 'ClosedReadChannelException', ClosedReadChannelException, ClosedByteChannelException);
  initMetadataForClass(ClosedWriteChannelException, 'ClosedWriteChannelException', ClosedWriteChannelException, ClosedByteChannelException);
  initMetadataForClass(LineEnding, 'LineEnding', VOID, Enum);
  initMetadataForCompanion(LineEndingMode$Companion);
  initMetadataForClass(LineEndingMode, 'LineEndingMode');
  initMetadataForClass(SourceByteReadChannel, 'SourceByteReadChannel', VOID, VOID, [ByteReadChannel_1], [1]);
  initMetadataForClass(MalformedInputException, 'MalformedInputException', VOID, IOException);
  initMetadataForClass(TooLongLineException, 'TooLongLineException', VOID, MalformedInputException);
  function close() {
    this.w1s();
  }
  initMetadataForInterface(ObjectPool, 'ObjectPool', VOID, VOID, [AutoCloseable]);
  initMetadataForClass(DefaultPool, 'DefaultPool', VOID, VOID, [ObjectPool]);
  initMetadataForClass(ByteArrayPool$1, VOID, VOID, DefaultPool);
  initMetadataForClass(NoPoolImpl, 'NoPoolImpl', VOID, VOID, [ObjectPool]);
  initMetadataForCompanion(Charset$Companion);
  initMetadataForClass(Charset, 'Charset');
  initMetadataForObject(Charsets, 'Charsets');
  initMetadataForClass(CharsetDecoder, 'CharsetDecoder');
  initMetadataForClass(CharsetEncoder, 'CharsetEncoder');
  initMetadataForClass(CharsetImpl, 'CharsetImpl', VOID, Charset);
  initMetadataForClass(CharsetEncoderImpl, 'CharsetEncoderImpl', VOID, CharsetEncoder);
  initMetadataForClass(CharsetDecoderImpl, 'CharsetDecoderImpl', VOID, CharsetDecoder);
  initMetadataForClass(toKtor$1);
  initMetadataForClass(TextDecoderFallback, 'TextDecoderFallback');
  //endregion
  var ByteChannel$Slot$Companion$instance;
  function ByteChannel$Slot$Companion$getInstance() {
    ByteChannel$Slot$static_init();
    return ByteChannel$Slot$Companion$instance;
  }
  var ByteChannel$Slot$Empty$instance;
  var ByteChannel$Slot$static_init_state;
  function ByteChannel$Slot$static_init() {
    var state = ByteChannel$Slot$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ByteChannel$Slot);
    }
    ByteChannel$Slot$static_init_state = 0;
    try {
      if (ByteChannel$Slot$Companion$instance == null)
        new ByteChannel$Slot$Companion();
    } catch ($p) {
      var reason = $p;
      ByteChannel$Slot$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ByteChannel$Slot$Companion() {
    ByteChannel$Slot$Companion$instance = this;
    this.f2a_1 = new ByteChannel$Slot$Closed(null);
    // Inline function 'kotlin.Result$Companion.success' call
    this.g2a_1 = Result$__init__impl__6qmjmw(Unit$instance);
  }
  function ByteChannel$Slot$Empty() {
  }
  protoOf(ByteChannel$Slot$Empty).toString = function () {
    return 'Empty';
  };
  protoOf(ByteChannel$Slot$Empty).hashCode = function () {
    return -231472095;
  };
  protoOf(ByteChannel$Slot$Empty).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ByteChannel$Slot$Empty))
      return false;
    return true;
  };
  function ByteChannel$Slot$Closed(cause) {
    this.h2a_1 = cause;
  }
  protoOf(ByteChannel$Slot$Closed).toString = function () {
    return 'Closed(' + 'cause=' + toString(this.h2a_1) + ')';
  };
  protoOf(ByteChannel$Slot$Closed).hashCode = function () {
    return this.h2a_1 == null ? 0 : hashCode(this.h2a_1);
  };
  protoOf(ByteChannel$Slot$Closed).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ByteChannel$Slot$Closed))
      return false;
    if (!equals(this.h2a_1, other.h2a_1))
      return false;
    return true;
  };
  function ByteChannel$Slot$Task() {
  }
  function ByteChannel$Slot$Read(continuation) {
    this.n2a_1 = continuation;
    this.o2a_1 = null;
    if (get_DEVELOPMENT_MODE()) {
      // Inline function 'kotlin.also' call
      var this_0 = newThrowable('ReadTask 0x' + toString_0(hashCode(this.n2a_1), 16));
      stackTraceToString(this_0);
      this.o2a_1 = this_0;
    }
  }
  protoOf(ByteChannel$Slot$Read).j2a = function () {
    return this.n2a_1;
  };
  protoOf(ByteChannel$Slot$Read).i2a = function () {
    return this.o2a_1;
  };
  protoOf(ByteChannel$Slot$Read).k2a = function () {
    return 'read';
  };
  function ByteChannel$Slot$Write(continuation) {
    this.p2a_1 = continuation;
    this.q2a_1 = null;
    if (get_DEVELOPMENT_MODE()) {
      // Inline function 'kotlin.also' call
      var this_0 = newThrowable('WriteTask 0x' + toString_0(hashCode(this.p2a_1), 16));
      stackTraceToString(this_0);
      this.q2a_1 = this_0;
    }
  }
  protoOf(ByteChannel$Slot$Write).j2a = function () {
    return this.p2a_1;
  };
  protoOf(ByteChannel$Slot$Write).i2a = function () {
    return this.q2a_1;
  };
  protoOf(ByteChannel$Slot$Write).k2a = function () {
    return 'write';
  };
  function ByteChannel$rethrowCloseCauseIfNeeded($this) {
    var tmp0_safe_receiver = $this.a2b();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
  }
  function ByteChannel$moveFlushToReadBuffer($this) {
    // Inline function 'io.ktor.utils.io.locks.synchronized' call
    $this.u2a_1;
    $this.s2a_1.d1n($this.w2a_1);
    $this.t2a_1 = 0;
    // Inline function 'io.ktor.utils.io.ByteChannel.resumeSlot' call
    var current = $this.v2a_1.kotlinx$atomicfu$value;
    var tmp;
    if (current instanceof ByteChannel$Slot$Write) {
      tmp = $this.v2a_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
    } else {
      tmp = false;
    }
    if (tmp) {
      current.l2a();
    }
  }
  function ByteChannel$closeSlot($this, cause) {
    var closeContinuation = !(cause == null) ? new ByteChannel$Slot$Closed(cause) : ByteChannel$Slot$Companion$getInstance().f2a_1;
    var continuation = $this.v2a_1.atomicfu$getAndSet(closeContinuation);
    if (isInterface(continuation, ByteChannel$Slot$Task)) {
      continuation.m2a(cause);
    }
    var tmp0_safe_receiver = $this.z2a_1.atomicfu$getAndSet(null);
    if (tmp0_safe_receiver == null)
      null;
    else
      tmp0_safe_receiver(cause);
  }
  function ByteChannel$Slot() {
  }
  function ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(function_0) {
    this.b2b_1 = function_0;
  }
  protoOf(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0).w1s = function () {
    return this.b2b_1();
  };
  protoOf(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0).i3 = function () {
    return this.b2b_1;
  };
  protoOf(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, DisposableHandle)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.i3(), other.i3());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0).hashCode = function () {
    return hashCode(this.i3());
  };
  function ByteChannel$ByteChannel$invokeOnClose$lambda() {
    return Unit$instance;
  }
  function ByteChannel$ByteChannel$invokeOnClose$lambda_0() {
    return Unit$instance;
  }
  function ByteChannel$ByteChannel$invokeOnClose$lambda_1(this$0, $handler) {
    return function () {
      this$0.z2a_1.atomicfu$compareAndSet($handler, null);
      return Unit$instance;
    };
  }
  function ByteChannel$$awaitContentCOROUTINE$(_this__u8e3s4, min, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.k2b_1 = _this__u8e3s4;
    this.l2b_1 = min;
  }
  protoOf(ByteChannel$$awaitContentCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 4;
            ByteChannel$rethrowCloseCauseIfNeeded(this.k2b_1);
            if (this.k2b_1.w2a_1.d1() >= fromInt(this.l2b_1))
              return true;
            this.m2b_1 = this.k2b_1;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            if (!(add(numberToLong(this.k2b_1.t2a_1), this.k2b_1.w2a_1.d1()) < fromInt(this.l2b_1) && this.k2b_1.y2a_1.kotlinx$atomicfu$value == null)) {
              this.z8_1 = 3;
              continue $sm;
            }

            this.z8_1 = 2;
            var cancellable = new CancellableContinuationImpl(intercepted(this), 1);
            cancellable.z1t();
            var tmp0 = this.m2b_1;
            var tmp2 = new ByteChannel$Slot$Read(cancellable);
            l$ret$1: do {
              var previous = tmp0.v2a_1.kotlinx$atomicfu$value;
              if (!(previous instanceof ByteChannel$Slot$Closed)) {
                if (!tmp0.v2a_1.atomicfu$compareAndSet(previous, tmp2)) {
                  tmp2.l2a();
                  break l$ret$1;
                }
              }
              if (previous instanceof ByteChannel$Slot$Read) {
                previous.m2a(new ConcurrentIOException(tmp2.k2a(), previous.i2a()));
              } else {
                if (isInterface(previous, ByteChannel$Slot$Task)) {
                  previous.l2a();
                } else {
                  if (previous instanceof ByteChannel$Slot$Closed) {
                    tmp2.m2a(previous.h2a_1);
                    break l$ret$1;
                  } else {
                    if (!equals(previous, ByteChannel$Slot$Empty$instance)) {
                      noWhenBranchMatchedException();
                    }
                  }
                }
              }
              if (!(add(numberToLong(this.k2b_1.t2a_1), this.k2b_1.w2a_1.d1()) < fromInt(this.l2b_1) && this.k2b_1.y2a_1.kotlinx$atomicfu$value == null)) {
                var current = tmp0.v2a_1.kotlinx$atomicfu$value;
                var tmp_0;
                if (current instanceof ByteChannel$Slot$Read) {
                  tmp_0 = tmp0.v2a_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
                } else {
                  tmp_0 = false;
                }
                if (tmp_0) {
                  current.l2a();
                }
              }
            }
             while (false);
            suspendResult = returnIfSuspended(cancellable.h1u(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.z8_1 = 1;
            continue $sm;
          case 3:
            ByteChannel$rethrowCloseCauseIfNeeded(this.k2b_1);
            if (this.k2b_1.w2a_1.d1() < 1048576n) {
              ByteChannel$moveFlushToReadBuffer(this.k2b_1);
            }

            return this.k2b_1.w2a_1.d1() >= fromInt(this.l2b_1);
          case 4:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 4) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function ByteChannel$$flushCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.v2b_1 = _this__u8e3s4;
  }
  protoOf(ByteChannel$$flushCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 4;
            ByteChannel$rethrowCloseCauseIfNeeded(this.v2b_1);
            this.v2b_1.x2b();
            if (this.v2b_1.y2b())
              return Unit$instance;
            this.w2b_1 = this.v2b_1;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            if (!(!this.v2b_1.y2b() && this.v2b_1.y2a_1.kotlinx$atomicfu$value == null)) {
              this.z8_1 = 3;
              continue $sm;
            }

            this.z8_1 = 2;
            var cancellable = new CancellableContinuationImpl(intercepted(this), 1);
            cancellable.z1t();
            var tmp0 = this.w2b_1;
            var tmp2 = new ByteChannel$Slot$Write(cancellable);
            l$ret$1: do {
              var previous = tmp0.v2a_1.kotlinx$atomicfu$value;
              if (!(previous instanceof ByteChannel$Slot$Closed)) {
                if (!tmp0.v2a_1.atomicfu$compareAndSet(previous, tmp2)) {
                  tmp2.l2a();
                  break l$ret$1;
                }
              }
              if (previous instanceof ByteChannel$Slot$Write) {
                previous.m2a(new ConcurrentIOException(tmp2.k2a(), previous.i2a()));
              } else {
                if (isInterface(previous, ByteChannel$Slot$Task)) {
                  previous.l2a();
                } else {
                  if (previous instanceof ByteChannel$Slot$Closed) {
                    tmp2.m2a(previous.h2a_1);
                    break l$ret$1;
                  } else {
                    if (!equals(previous, ByteChannel$Slot$Empty$instance)) {
                      noWhenBranchMatchedException();
                    }
                  }
                }
              }
              if (!(!this.v2b_1.y2b() && this.v2b_1.y2a_1.kotlinx$atomicfu$value == null)) {
                var current = tmp0.v2a_1.kotlinx$atomicfu$value;
                var tmp_0;
                if (current instanceof ByteChannel$Slot$Write) {
                  tmp_0 = tmp0.v2a_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
                } else {
                  tmp_0 = false;
                }
                if (tmp_0) {
                  current.l2a();
                }
              }
            }
             while (false);
            suspendResult = returnIfSuspended(cancellable.h1u(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.z8_1 = 1;
            continue $sm;
          case 3:
            return Unit$instance;
          case 4:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 4) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function ByteChannel$$flushAndCloseCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.h2c_1 = _this__u8e3s4;
  }
  protoOf(ByteChannel$$flushAndCloseCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 4;
            var this_0 = this.h2c_1;
            this.a9_1 = 2;
            this.j2c_1 = Result$Companion$instance;
            this.z8_1 = 1;
            suspendResult = this_0.k2c(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.j2c_1;
            this.i2c_1 = Result$__init__impl__6qmjmw(Unit$instance);
            this.a9_1 = 4;
            this.z8_1 = 3;
            continue $sm;
          case 2:
            this.a9_1 = 4;
            if (this.c9_1 instanceof Error) {
              var e = this.c9_1;
              this.i2c_1 = Result$__init__impl__6qmjmw(createFailure(e));
              this.z8_1 = 3;
              continue $sm;
            } else {
              throw this.c9_1;
            }

          case 3:
            this.a9_1 = 4;
            if (!this.h2c_1.y2a_1.atomicfu$compareAndSet(null, get_CLOSED()))
              return Unit$instance;
            ByteChannel$closeSlot(this.h2c_1, null);
            return Unit$instance;
          case 4:
            throw this.c9_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.a9_1 === 4) {
          throw e_0;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e_0;
        }
      }
     while (true);
  };
  function ByteChannel(autoFlush) {
    autoFlush = autoFlush === VOID ? false : autoFlush;
    this.r2a_1 = autoFlush;
    this.s2a_1 = new Buffer();
    this.t2a_1 = 0;
    this.u2a_1 = new Object();
    this.v2a_1 = atomic$ref$1(ByteChannel$Slot$Empty$instance);
    this.w2a_1 = new Buffer();
    this.x2a_1 = new Buffer();
    this.y2a_1 = atomic$ref$1(null);
    this.z2a_1 = atomic$ref$1(null);
  }
  protoOf(ByteChannel).l2c = function () {
    return this.r2a_1;
  };
  protoOf(ByteChannel).y2b = function () {
    return this.t2a_1 < 1048576;
  };
  protoOf(ByteChannel).m2c = function () {
    var tmp0_safe_receiver = this.y2a_1.kotlinx$atomicfu$value;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.throwOrNull' call
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
      var tmp;
      if (tmp0_subject == null) {
        tmp = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).m1w();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
            tmp = new ClosedReadChannelException(p0);
          }
        }
      }
      var tmp0_safe_receiver_0 = tmp;
      if (tmp0_safe_receiver_0 != null) {
        // Inline function 'kotlin.let' call
        throw tmp0_safe_receiver_0;
      }
    }
    if (this.w2a_1.a1m()) {
      ByteChannel$moveFlushToReadBuffer(this);
    }
    return this.w2a_1;
  };
  protoOf(ByteChannel).n2c = function () {
    if (this.o2c()) {
      var tmp0_safe_receiver = this.y2a_1.kotlinx$atomicfu$value;
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'io.ktor.utils.io.CloseToken$Companion.throwOrNull' call
        // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
        var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
        var tmp_0;
        if (tmp0_subject == null) {
          tmp_0 = null;
        } else {
          if (isInterface(tmp0_subject, CopyableThrowable)) {
            tmp_0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).m1w();
          } else {
            if (tmp0_subject instanceof CancellationException) {
              tmp_0 = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
            } else {
              var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
              tmp_0 = new ClosedWriteChannelException(p0);
            }
          }
        }
        var tmp0_safe_receiver_0 = tmp_0;
        var tmp_1;
        if (tmp0_safe_receiver_0 == null) {
          tmp_1 = null;
        } else {
          // Inline function 'kotlin.let' call
          throw tmp0_safe_receiver_0;
        }
        tmp = tmp_1;
      }
      if (tmp == null)
        throw new ClosedWriteChannelException();
    }
    return this.x2a_1;
  };
  protoOf(ByteChannel).a2b = function () {
    var tmp0_safe_receiver = this.y2a_1.kotlinx$atomicfu$value;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
      var tmp_0;
      if (tmp0_subject == null) {
        tmp_0 = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp_0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).m1w();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp_0 = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
            tmp_0 = new ClosedByteChannelException(p0);
          }
        }
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(ByteChannel).o2c = function () {
    return !(this.y2a_1.kotlinx$atomicfu$value == null);
  };
  protoOf(ByteChannel).p2c = function () {
    var tmp;
    var tmp0_safe_receiver = this.y2a_1.kotlinx$atomicfu$value;
    if ((tmp0_safe_receiver == null ? null : tmp0_safe_receiver.r2c()) === true) {
      tmp = true;
    } else {
      tmp = (this.o2c() && this.t2a_1 === 0 && this.w2a_1.a1m());
    }
    return tmp;
  };
  protoOf(ByteChannel).s2c = function (min, $completion) {
    return (new ByteChannel$$awaitContentCOROUTINE$(this, min, $completion)).h9();
  };
  protoOf(ByteChannel).k2c = function ($completion) {
    return (new ByteChannel$$flushCOROUTINE$(this, $completion)).h9();
  };
  protoOf(ByteChannel).x2b = function () {
    if (this.x2a_1.a1m())
      return Unit$instance;
    // Inline function 'io.ktor.utils.io.locks.synchronized' call
    this.u2a_1;
    var count = convertToInt(this.x2a_1.d1());
    this.s2a_1.s1n(this.x2a_1);
    this.t2a_1 = this.t2a_1 + count | 0;
    // Inline function 'io.ktor.utils.io.ByteChannel.resumeSlot' call
    var current = this.v2a_1.kotlinx$atomicfu$value;
    var tmp;
    if (current instanceof ByteChannel$Slot$Read) {
      tmp = this.v2a_1.atomicfu$compareAndSet(current, ByteChannel$Slot$Empty$instance);
    } else {
      tmp = false;
    }
    if (tmp) {
      current.l2a();
    }
  };
  protoOf(ByteChannel).j4 = function () {
    this.x2b();
    if (!this.y2a_1.atomicfu$compareAndSet(null, get_CLOSED()))
      return Unit$instance;
    ByteChannel$closeSlot(this, null);
  };
  protoOf(ByteChannel).u2c = function ($completion) {
    return (new ByteChannel$$flushAndCloseCOROUTINE$(this, $completion)).h9();
  };
  protoOf(ByteChannel).v2c = function (cause) {
    if (!(this.y2a_1.kotlinx$atomicfu$value == null))
      return Unit$instance;
    var closedToken = new CloseToken(cause);
    this.y2a_1.atomicfu$compareAndSet(null, closedToken);
    // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
    var tmp0_subject = CloseToken$access$_get_origin__2c8fum(closedToken);
    var tmp;
    if (tmp0_subject == null) {
      tmp = null;
    } else {
      if (isInterface(tmp0_subject, CopyableThrowable)) {
        tmp = CloseToken$access$_get_origin__2c8fum(closedToken).m1w();
      } else {
        if (tmp0_subject instanceof CancellationException) {
          tmp = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(closedToken).message, CloseToken$access$_get_origin__2c8fum(closedToken));
        } else {
          var p0 = CloseToken$access$_get_origin__2c8fum(closedToken);
          tmp = new ClosedByteChannelException(p0);
        }
      }
    }
    var wrappedCause = tmp;
    ByteChannel$closeSlot(this, wrappedCause);
  };
  protoOf(ByteChannel).w2c = function (handler) {
    var existingCause = this.y2a_1.kotlinx$atomicfu$value;
    if (!(existingCause == null)) {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(existingCause);
      var tmp;
      if (tmp0_subject == null) {
        tmp = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp = CloseToken$access$_get_origin__2c8fum(existingCause).m1w();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(existingCause).message, CloseToken$access$_get_origin__2c8fum(existingCause));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(existingCause);
            tmp = new ClosedByteChannelException(p0);
          }
        }
      }
      handler(tmp);
      var tmp_0 = ByteChannel$ByteChannel$invokeOnClose$lambda;
      return new ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(tmp_0);
    }
    if (!this.z2a_1.atomicfu$compareAndSet(null, handler)) {
      // Inline function 'kotlin.error' call
      var message = 'Only one invokeOnClose handler is supported per channel';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString_1(message));
    }
    var cause = this.y2a_1.kotlinx$atomicfu$value;
    if (!(cause == null) && this.z2a_1.atomicfu$compareAndSet(handler, null)) {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject_0 = CloseToken$access$_get_origin__2c8fum(cause);
      var tmp_1;
      if (tmp0_subject_0 == null) {
        tmp_1 = null;
      } else {
        if (isInterface(tmp0_subject_0, CopyableThrowable)) {
          tmp_1 = CloseToken$access$_get_origin__2c8fum(cause).m1w();
        } else {
          if (tmp0_subject_0 instanceof CancellationException) {
            tmp_1 = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(cause).message, CloseToken$access$_get_origin__2c8fum(cause));
          } else {
            var p0_0 = CloseToken$access$_get_origin__2c8fum(cause);
            tmp_1 = new ClosedByteChannelException(p0_0);
          }
        }
      }
      handler(tmp_1);
      var tmp_2 = ByteChannel$ByteChannel$invokeOnClose$lambda_0;
      return new ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(tmp_2);
    }
    var tmp_3 = ByteChannel$ByteChannel$invokeOnClose$lambda_1(this, handler);
    return new ByteChannel$sam$kotlinx_coroutines_DisposableHandle$0(tmp_3);
  };
  protoOf(ByteChannel).toString = function () {
    return 'ByteChannel[' + hashCode(this) + ']';
  };
  function ConcurrentIOException(taskName, cause) {
    cause = cause === VOID ? null : cause;
    IllegalStateException$IllegalStateException_init_$Init$('Concurrent ' + taskName + ' attempts', cause, this);
    captureStack(this, ConcurrentIOException);
  }
  function ByteReadChannel(content, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? content.length : length;
    // Inline function 'kotlin.also' call
    var this_0 = new Buffer();
    this_0.j1n(content, offset, offset + length | 0);
    var source = this_0;
    return ByteReadChannel_0(source);
  }
  function ByteReadChannel_0(source) {
    return new SourceByteReadChannel(source);
  }
  function ByteChannelScanner$buildPartialMatchTable($this) {
    var table = new Int32Array($this.y2c_1.d1());
    var j = 0;
    var inductionVariable = 1;
    var last = $this.y2c_1.d1();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        while (j > 0 && !($this.y2c_1.i1(i) === $this.y2c_1.i1(j))) {
          j = table[j - 1 | 0];
        }
        if ($this.y2c_1.i1(i) === $this.y2c_1.i1(j)) {
          j = j + 1 | 0;
        }
        table[i] = j;
      }
       while (inductionVariable < last);
    return table;
  }
  function ByteChannelScanner$advanceToNextPotentialMatch($this, $completion) {
    return (new ByteChannelScanner$$advanceToNextPotentialMatchCOROUTINE$($this, $completion)).h9();
  }
  function ByteChannelScanner$checkFullMatch($this, $completion) {
    return (new ByteChannelScanner$$checkFullMatchCOROUTINE$($this, $completion)).h9();
  }
  function ByteChannelScanner$checkBounds($this, extra) {
    if (add($this.e2d_1, extra) > $this.a2d_1) {
      throw IOException$IOException_init_$Create$('Limit of ' + $this.a2d_1.toString() + ' bytes exceeded ' + ('while searching for "' + ByteChannelScanner$toSingleLineString($this, $this.y2c_1) + '"'));
    }
  }
  function ByteChannelScanner$toSingleLineString($this, $receiver) {
    return replace(decodeToString($receiver), '\n', '\\n');
  }
  function ByteChannelScanner$$findNextCOROUTINE$(_this__u8e3s4, ignoreMissing, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.j2e_1 = _this__u8e3s4;
    this.k2e_1 = ignoreMissing;
  }
  protoOf(ByteChannelScanner$$findNextCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 9;
            this.j2e_1.e2d_1 = 0n;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            if (!this.j2e_1.b2d_1.a1m()) {
              this.l2e_1 = true;
              this.z8_1 = 3;
              continue $sm;
            } else {
              this.z8_1 = 2;
              suspendResult = this.j2e_1.x2c_1.t2c(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 2:
            this.l2e_1 = suspendResult;
            this.z8_1 = 3;
            continue $sm;
          case 3:
            if (!this.l2e_1) {
              this.z8_1 = 7;
              continue $sm;
            }

            this.z8_1 = 4;
            suspendResult = ByteChannelScanner$advanceToNextPotentialMatch(this.j2e_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            this.z8_1 = 5;
            suspendResult = ByteChannelScanner$checkFullMatch(this.j2e_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            if (suspendResult) {
              return this.j2e_1.e2d_1;
            } else {
              this.z8_1 = 6;
              continue $sm;
            }

          case 6:
            this.z8_1 = 1;
            continue $sm;
          case 7:
            if (!this.k2e_1) {
              throw IOException$IOException_init_$Create$('Expected "' + ByteChannelScanner$toSingleLineString(this.j2e_1, this.j2e_1.y2c_1) + '" but encountered end of input');
            }

            this.j2e_1.e2d_1 = add(this.j2e_1.e2d_1, this.j2e_1.d2d_1.d1n(this.j2e_1.z2c_1.n2c()));
            this.z8_1 = 8;
            suspendResult = this.j2e_1.z2c_1.k2c(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 8:
            return this.j2e_1.e2d_1;
          case 9:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 9) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function ByteChannelScanner$$advanceToNextPotentialMatchCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.o2d_1 = _this__u8e3s4;
  }
  protoOf(ByteChannelScanner$$advanceToNextPotentialMatchCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 8;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            if (!this.o2d_1.b2d_1.a1m()) {
              this.p2d_1 = true;
              this.z8_1 = 3;
              continue $sm;
            } else {
              this.z8_1 = 2;
              suspendResult = this.o2d_1.x2c_1.t2c(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 2:
            this.p2d_1 = suspendResult;
            this.z8_1 = 3;
            continue $sm;
          case 3:
            if (!this.p2d_1) {
              this.z8_1 = 7;
              continue $sm;
            }

            var nextMatch = indexOf(this.o2d_1.b2d_1, this.o2d_1.y2c_1.i1(0));
            if (nextMatch === -1n) {
              var tmp_0 = this.o2d_1.b2d_1;
              ByteChannelScanner$checkBounds(this.o2d_1, (tmp_0 instanceof Buffer ? tmp_0 : THROW_CCE()).d1());
              this.o2d_1.e2d_1 = add(this.o2d_1.e2d_1, this.o2d_1.b2d_1.d1n(this.o2d_1.z2c_1.n2c()));
              this.z8_1 = 5;
              suspendResult = flushIfNeeded(this.o2d_1.z2c_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              ByteChannelScanner$checkBounds(this.o2d_1, nextMatch);
              var tmp_1 = this.o2d_1;
              var tmp_2 = this.o2d_1.e2d_1;
              var tmp_3 = this.o2d_1.z2c_1.n2c();
              tmp_1.e2d_1 = add(tmp_2, this.o2d_1.b2d_1.a1n(tmp_3 instanceof Buffer ? tmp_3 : THROW_CCE(), nextMatch));
              this.z8_1 = 4;
              suspendResult = flushIfNeeded(this.o2d_1.z2c_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 4:
            return Unit$instance;
          case 5:
            this.z8_1 = 6;
            continue $sm;
          case 6:
            this.z8_1 = 1;
            continue $sm;
          case 7:
            return Unit$instance;
          case 8:
            throw this.c9_1;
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
  function ByteChannelScanner$$checkFullMatchCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.y2d_1 = _this__u8e3s4;
  }
  protoOf(ByteChannelScanner$$checkFullMatchCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 8;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            if (!this.y2d_1.b2d_1.a1m()) {
              this.a2e_1 = true;
              this.z8_1 = 3;
              continue $sm;
            } else {
              this.z8_1 = 2;
              suspendResult = this.y2d_1.x2c_1.t2c(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 2:
            this.a2e_1 = suspendResult;
            this.z8_1 = 3;
            continue $sm;
          case 3:
            if (!this.a2e_1) {
              this.z8_1 = 7;
              continue $sm;
            }

            this.z2d_1 = this.y2d_1.b2d_1.d1m();
            if (this.y2d_1.f2d_1 > 0 && !(this.z2d_1 === this.y2d_1.y2c_1.i1(this.y2d_1.f2d_1))) {
              var oldMatchIndex = this.y2d_1.f2d_1;
              while (this.y2d_1.f2d_1 > 0 && !(this.z2d_1 === this.y2d_1.y2c_1.i1(this.y2d_1.f2d_1))) {
                this.y2d_1.f2d_1 = this.y2d_1.c2d_1[this.y2d_1.f2d_1 - 1 | 0];
              }
              var retained = fromInt(oldMatchIndex - this.y2d_1.f2d_1 | 0);
              ByteChannelScanner$checkBounds(this.y2d_1, retained);
              var tmp_0 = this.y2d_1;
              var tmp_1 = this.y2d_1.e2d_1;
              var tmp_2 = this.y2d_1.z2c_1.n2c();
              tmp_0.e2d_1 = add(tmp_1, this.y2d_1.d2d_1.a1n(tmp_2 instanceof Buffer ? tmp_2 : THROW_CCE(), retained));
              if (this.y2d_1.f2d_1 === 0 && !(this.z2d_1 === this.y2d_1.y2c_1.i1(this.y2d_1.f2d_1))) {
                this.z8_1 = 6;
                suspendResult = writeByte(this.y2d_1.z2c_1, this.z2d_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.z8_1 = 4;
                continue $sm;
              }
            } else {
              this.z8_1 = 5;
              continue $sm;
            }

          case 4:
            this.z8_1 = 5;
            continue $sm;
          case 5:
            this.y2d_1.f2d_1 = this.y2d_1.f2d_1 + 1 | 0;
            if (this.y2d_1.f2d_1 === this.y2d_1.y2c_1.d1()) {
              return true;
            }

            this.y2d_1.d2d_1.t1n(this.z2d_1);
            this.z8_1 = 1;
            continue $sm;
          case 6:
            var _unary__edvuaz = this.y2d_1.e2d_1;
            this.y2d_1.e2d_1 = add(_unary__edvuaz, get_ONE());
            return false;
          case 7:
            return false;
          case 8:
            throw this.c9_1;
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
  function ByteChannelScanner(channel, matchString, writeChannel, limit) {
    limit = limit === VOID ? 9223372036854775807n : limit;
    this.x2c_1 = channel;
    this.y2c_1 = matchString;
    this.z2c_1 = writeChannel;
    this.a2d_1 = limit;
    // Inline function 'kotlin.require' call
    if (!(this.y2c_1.d1() > 0)) {
      var message = 'Empty match string not permitted for scanning';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_1(message));
    }
    this.b2d_1 = this.x2c_1.m2c();
    this.c2d_1 = ByteChannelScanner$buildPartialMatchTable(this);
    this.d2d_1 = new Buffer();
    this.e2d_1 = 0n;
    this.f2d_1 = 0;
  }
  protoOf(ByteChannelScanner).m2e = function (ignoreMissing, $completion) {
    return (new ByteChannelScanner$$findNextCOROUTINE$(this, ignoreMissing, $completion)).h9();
  };
  function attachJob(_this__u8e3s4, job) {
    job.p1q(true, VOID, attachJob$lambda(_this__u8e3s4));
  }
  function attachWriterJob(_this__u8e3s4, writerJob) {
    var tmp = writerJob.n2e_1;
    var tmp0_safe_receiver = tmp instanceof ByteChannel ? tmp : null;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.w2c(attachWriterJob$lambda(_this__u8e3s4));
    }
  }
  function attachJob$lambda($this_attachJob) {
    return function (it) {
      if (!(it == null)) {
        $this_attachJob.v2c(it);
      }
      return Unit$instance;
    };
  }
  function attachWriterJob$lambda($this_attachWriterJob) {
    return function (cause) {
      if (!(cause == null)) {
        $this_attachWriterJob.v2c(cause);
      }
      return Unit$instance;
    };
  }
  var ByteReadChannel$Companion$instance;
  function ByteReadChannel$Companion$getInstance() {
    ByteReadChannel$static_init();
    return ByteReadChannel$Companion$instance;
  }
  function ByteReadChannel$Companion$Empty$1() {
    this.p2e_1 = null;
    this.q2e_1 = new Buffer();
  }
  protoOf(ByteReadChannel$Companion$Empty$1).a2b = function () {
    return this.p2e_1;
  };
  protoOf(ByteReadChannel$Companion$Empty$1).p2c = function () {
    return true;
  };
  protoOf(ByteReadChannel$Companion$Empty$1).m2c = function () {
    return this.q2e_1;
  };
  protoOf(ByteReadChannel$Companion$Empty$1).s2c = function (min, $completion) {
    return false;
  };
  protoOf(ByteReadChannel$Companion$Empty$1).v2c = function (cause) {
  };
  var ByteReadChannel$static_init_state;
  function ByteReadChannel$static_init() {
    var state = ByteReadChannel$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ByteReadChannel_1);
    }
    ByteReadChannel$static_init_state = 0;
    try {
      if (ByteReadChannel$Companion$instance == null)
        new ByteReadChannel$Companion();
    } catch ($p) {
      var reason = $p;
      ByteReadChannel$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ByteReadChannel$Companion() {
    ByteReadChannel$Companion$instance = this;
    this.r2e_1 = new ByteReadChannel$Companion$Empty$1();
  }
  function ByteReadChannel_1() {
  }
  function cancel_0(_this__u8e3s4) {
    _this__u8e3s4.v2c(IOException$IOException_init_$Create$('Channel was cancelled'));
  }
  function readBuffer(_this__u8e3s4, $completion) {
    return (new $readBufferCOROUTINE$(_this__u8e3s4, $completion)).h9();
  }
  function toByteArray(_this__u8e3s4, $completion) {
    return (new $toByteArrayCOROUTINE$(_this__u8e3s4, $completion)).h9();
  }
  function copyTo(_this__u8e3s4, channel, limit, $completion) {
    return (new $copyToCOROUTINE$(_this__u8e3s4, channel, limit, $completion)).h9();
  }
  function rethrowCloseCauseIfNeeded(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.a2b();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
  }
  function discard(_this__u8e3s4, max, $completion) {
    max = max === VOID ? 9223372036854775807n : max;
    return (new $discardCOROUTINE$(_this__u8e3s4, max, $completion)).h9();
  }
  function copyTo_0(_this__u8e3s4, channel, $completion) {
    return (new $copyToCOROUTINE$_0(_this__u8e3s4, channel, $completion)).h9();
  }
  function readAvailable(_this__u8e3s4, buffer, offset, length, $completion) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? buffer.length - offset | 0 : length;
    return (new $readAvailableCOROUTINE$(_this__u8e3s4, buffer, offset, length, $completion)).h9();
  }
  function skipIfFound(_this__u8e3s4, byteString, $completion) {
    return (new $skipIfFoundCOROUTINE$(_this__u8e3s4, byteString, $completion)).h9();
  }
  function readPacket(_this__u8e3s4, packet, $completion) {
    return (new $readPacketCOROUTINE$(_this__u8e3s4, packet, $completion)).h9();
  }
  function readUntil(_this__u8e3s4, matchString, writeChannel, limit, ignoreMissing, $completion) {
    limit = limit === VOID ? 9223372036854775807n : limit;
    ignoreMissing = ignoreMissing === VOID ? false : ignoreMissing;
    return (new ByteChannelScanner(_this__u8e3s4, matchString, writeChannel, limit)).m2e(ignoreMissing, $completion);
  }
  function readLineStrictTo(_this__u8e3s4, out, limit, lineEnding, $completion) {
    limit = limit === VOID ? 9223372036854775807n : limit;
    lineEnding = lineEnding === VOID ? LineEnding$Default$getInstance() : lineEnding;
    // Inline function 'kotlin.require' call
    if (!(limit >= 0n)) {
      var message = 'Limit (' + limit.toString() + ') should be non-negative';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_1(message));
    }
    return internalReadLineTo(_this__u8e3s4, out, limit, lineEnding.equals(LineEnding$Lenient$getInstance()), true, $completion);
  }
  function get_availableForRead(_this__u8e3s4) {
    return convertToInt(_this__u8e3s4.m2c().z1l().d1());
  }
  function peek(_this__u8e3s4, count, $completion) {
    return (new $peekCOROUTINE$(_this__u8e3s4, count, $completion)).h9();
  }
  function internalReadLineTo(_this__u8e3s4, out, limit, lenientLineEnding, throwOnIncompleteLine, $completion) {
    return (new $internalReadLineToCOROUTINE$(_this__u8e3s4, out, limit, lenientLineEnding, throwOnIncompleteLine, $completion)).h9();
  }
  function throwEndOfStreamException(consumed) {
    throw EOFException$EOFException_init_$Create$('Unexpected end of stream after reading ' + consumed.toString() + ' bytes');
  }
  function throwTooLongLineException(limit) {
    throw new TooLongLineException('Line exceeds limit of ' + limit.toString() + ' bytes');
  }
  function rethrowCloseCauseIfNeeded_0(_this__u8e3s4) {
    var tmp0_safe_receiver = _this__u8e3s4.a2b();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
  }
  function internalReadLineTo$bufferBytes(outBuffer, readBuffer, consumed, count) {
    if (count > 0n) {
      if (outBuffer._v == null) {
        outBuffer._v = new Buffer();
      }
      outBuffer._v.n1n(readBuffer, count);
      consumed._v = add(consumed._v, count);
    }
  }
  function internalReadLineTo$appendOrBuffer(outBuffer, $out, readBuffer, consumed, count) {
    if (outBuffer._v == null) {
      if (count > 0n) {
        $out.b1(readString(readBuffer, count));
        consumed._v = add(consumed._v, count);
      }
    } else {
      internalReadLineTo$bufferBytes(outBuffer, readBuffer, consumed, count);
    }
  }
  function internalReadLineTo$scanForSoleCr(_this__u8e3s4, $lenientLineEnding, lfIndex, limitLeft) {
    if (!$lenientLineEnding)
      return -1n;
    var tmp;
    if (lfIndex === -1n) {
      // Inline function 'kotlin.Long.minus' call
      var this_0 = get_remaining(_this__u8e3s4);
      // Inline function 'kotlin.comparisons.minOf' call
      var b = subtract(this_0, fromInt(1));
      tmp = limitLeft <= b ? limitLeft : b;
    } else if (lfIndex === 0n) {
      tmp = 0n;
    } else {
      // Inline function 'kotlin.Long.minus' call
      tmp = subtract(lfIndex, fromInt(1));
    }
    var endIndex = tmp;
    return indexOf(_this__u8e3s4, 13, VOID, endIndex);
  }
  function internalReadLineTo$discardCrlfOrCr(_this__u8e3s4, $this_internalReadLineTo, $lenientLineEnding, $completion) {
    return (new $internalReadLineTo$discardCrlfOrCrCOROUTINE$(_this__u8e3s4, $this_internalReadLineTo, $lenientLineEnding, $completion)).h9();
  }
  function $readBufferCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.a2f_1 = _this__u8e3s4;
  }
  protoOf($readBufferCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 5;
            this.b2f_1 = new Buffer();
            this.z8_1 = 1;
            continue $sm;
          case 1:
            if (!!this.a2f_1.p2c()) {
              this.z8_1 = 4;
              continue $sm;
            }

            if (this.a2f_1.m2c().a1m()) {
              this.z8_1 = 2;
              suspendResult = this.a2f_1.t2c(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.z8_1 = 3;
              continue $sm;
            }

          case 2:
            this.z8_1 = 3;
            continue $sm;
          case 3:
            this.b2f_1.s1n(this.a2f_1.m2c());
            this.z8_1 = 1;
            continue $sm;
          case 4:
            rethrowCloseCauseIfNeeded(this.a2f_1);
            return this.b2f_1;
          case 5:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 5) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function $toByteArrayCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.k2f_1 = _this__u8e3s4;
  }
  protoOf($toByteArrayCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.z8_1 = 1;
            suspendResult = readBuffer(this.k2f_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var ARGUMENT = suspendResult;
            return readBytes(ARGUMENT);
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
  function $copyToCOROUTINE$(_this__u8e3s4, channel, limit, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.t2f_1 = _this__u8e3s4;
    this.u2f_1 = channel;
    this.v2f_1 = limit;
  }
  protoOf($copyToCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 12;
            this.w2f_1 = this.v2f_1;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            this.a9_1 = 8;
            this.a9_1 = 7;
            this.z8_1 = 2;
            continue $sm;
          case 2:
            if (!(!this.t2f_1.p2c() && this.w2f_1 > 0n)) {
              this.z8_1 = 6;
              continue $sm;
            }

            if (this.t2f_1.m2c().a1m()) {
              this.z8_1 = 3;
              suspendResult = this.t2f_1.t2c(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.z8_1 = 4;
              continue $sm;
            }

          case 3:
            this.z8_1 = 4;
            continue $sm;
          case 4:
            var tmp0 = this.w2f_1;
            var b = get_remaining(this.t2f_1.m2c());
            var count = tmp0 <= b ? tmp0 : b;
            this.t2f_1.m2c().c1n(this.u2f_1.n2c(), count);
            this.w2f_1 = subtract(this.w2f_1, count);
            this.z8_1 = 5;
            suspendResult = this.u2f_1.k2c(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.z8_1 = 2;
            continue $sm;
          case 6:
            this.a9_1 = 12;
            this.z8_1 = 10;
            continue $sm;
          case 7:
            this.a9_1 = 8;
            if (this.c9_1 instanceof Error) {
              var cause = this.c9_1;
              this.t2f_1.v2c(cause);
              close_0(this.u2f_1, cause);
              throw cause;
            } else {
              throw this.c9_1;
            }

          case 8:
            this.a9_1 = 12;
            this.x2f_1 = this.c9_1;
            this.z8_1 = 9;
            suspendResult = this.u2f_1.k2c(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 9:
            throw this.x2f_1;
          case 10:
            this.a9_1 = 12;
            this.z8_1 = 11;
            suspendResult = this.u2f_1.k2c(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 11:
            return subtract(this.v2f_1, this.w2f_1);
          case 12:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 12) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function $discardCOROUTINE$(_this__u8e3s4, max, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.g2g_1 = _this__u8e3s4;
    this.h2g_1 = max;
  }
  protoOf($discardCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 5;
            this.i2g_1 = this.h2g_1;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            if (!(this.i2g_1 > 0n && !this.g2g_1.p2c())) {
              this.z8_1 = 4;
              continue $sm;
            }

            if (get_availableForRead(this.g2g_1) === 0) {
              this.z8_1 = 2;
              suspendResult = this.g2g_1.t2c(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.z8_1 = 3;
              continue $sm;
            }

          case 2:
            this.z8_1 = 3;
            continue $sm;
          case 3:
            var tmp0 = this.i2g_1;
            var b = get_remaining(this.g2g_1.m2c());
            var count = tmp0 <= b ? tmp0 : b;
            discard_0(this.g2g_1.m2c(), count);
            this.i2g_1 = subtract(this.i2g_1, count);
            this.z8_1 = 1;
            continue $sm;
          case 4:
            return subtract(this.h2g_1, this.i2g_1);
          case 5:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 5) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function $copyToCOROUTINE$_0(_this__u8e3s4, channel, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.r2g_1 = _this__u8e3s4;
    this.s2g_1 = channel;
  }
  protoOf($copyToCOROUTINE$_0).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 11;
            this.t2g_1 = 0n;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            this.a9_1 = 7;
            this.a9_1 = 6;
            this.z8_1 = 2;
            continue $sm;
          case 2:
            if (!!this.r2g_1.p2c()) {
              this.z8_1 = 5;
              continue $sm;
            }

            this.t2g_1 = add(this.t2g_1, this.r2g_1.m2c().d1n(this.s2g_1.n2c()));
            this.z8_1 = 3;
            suspendResult = this.s2g_1.k2c(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            this.z8_1 = 4;
            suspendResult = this.r2g_1.t2c(VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            this.z8_1 = 2;
            continue $sm;
          case 5:
            this.a9_1 = 11;
            this.z8_1 = 9;
            continue $sm;
          case 6:
            this.a9_1 = 7;
            if (this.c9_1 instanceof Error) {
              var cause = this.c9_1;
              this.r2g_1.v2c(cause);
              close_0(this.s2g_1, cause);
              throw cause;
            } else {
              throw this.c9_1;
            }

          case 7:
            this.a9_1 = 11;
            this.u2g_1 = this.c9_1;
            this.z8_1 = 8;
            suspendResult = this.s2g_1.k2c(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 8:
            throw this.u2g_1;
          case 9:
            this.a9_1 = 11;
            this.z8_1 = 10;
            suspendResult = this.s2g_1.k2c(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 10:
            return this.t2g_1;
          case 11:
            throw this.c9_1;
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
  function $readAvailableCOROUTINE$(_this__u8e3s4, buffer, offset, length, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.d2h_1 = _this__u8e3s4;
    this.e2h_1 = buffer;
    this.f2h_1 = offset;
    this.g2h_1 = length;
  }
  protoOf($readAvailableCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            if (this.d2h_1.p2c())
              return -1;
            if (this.d2h_1.m2c().a1m()) {
              this.z8_1 = 1;
              suspendResult = this.d2h_1.t2c(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.z8_1 = 2;
              continue $sm;
            }

          case 1:
            this.z8_1 = 2;
            continue $sm;
          case 2:
            if (this.d2h_1.p2c())
              return -1;
            return readAvailable_0(this.d2h_1.m2c(), this.e2h_1, this.f2h_1, this.g2h_1);
          case 3:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 3) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function $skipIfFoundCOROUTINE$(_this__u8e3s4, byteString, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.p2h_1 = _this__u8e3s4;
    this.q2h_1 = byteString;
  }
  protoOf($skipIfFoundCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 4;
            this.z8_1 = 1;
            suspendResult = peek(this.p2h_1, this.q2h_1.d1(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var ARGUMENT = suspendResult;
            if (equals(ARGUMENT, this.q2h_1)) {
              this.z8_1 = 3;
              suspendResult = discard(this.p2h_1, fromInt(this.q2h_1.d1()), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.z8_1 = 2;
              continue $sm;
            }

          case 2:
            return false;
          case 3:
            return true;
          case 4:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 4) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function $readPacketCOROUTINE$(_this__u8e3s4, packet, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.z2h_1 = _this__u8e3s4;
    this.a2i_1 = packet;
  }
  protoOf($readPacketCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 6;
            this.b2i_1 = new Buffer();
            this.z8_1 = 1;
            continue $sm;
          case 1:
            if (!(this.b2i_1.d1() < fromInt(this.a2i_1))) {
              this.z8_1 = 5;
              continue $sm;
            }

            if (this.z2h_1.m2c().a1m()) {
              this.z8_1 = 2;
              suspendResult = this.z2h_1.t2c(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.z8_1 = 3;
              continue $sm;
            }

          case 2:
            this.z8_1 = 3;
            continue $sm;
          case 3:
            if (this.z2h_1.p2c()) {
              this.z8_1 = 5;
              continue $sm;
            } else {
              this.z8_1 = 4;
              continue $sm;
            }

          case 4:
            if (get_remaining(this.z2h_1.m2c()) > subtract(numberToLong(this.a2i_1), this.b2i_1.d1())) {
              this.z2h_1.m2c().c1n(this.b2i_1, subtract(numberToLong(this.a2i_1), this.b2i_1.d1()));
            } else {
              this.z2h_1.m2c().d1n(this.b2i_1);
            }

            this.z8_1 = 1;
            continue $sm;
          case 5:
            if (this.b2i_1.d1() < fromInt(this.a2i_1)) {
              throw EOFException$EOFException_init_$Create$('Not enough data available, required ' + this.a2i_1 + ' bytes but only ' + this.b2i_1.d1().toString() + ' available');
            }

            return this.b2i_1;
          case 6:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 6) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function $peekCOROUTINE$(_this__u8e3s4, count, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.k2i_1 = _this__u8e3s4;
    this.l2i_1 = count;
  }
  protoOf($peekCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            if (this.k2i_1.p2c())
              return null;
            this.z8_1 = 1;
            suspendResult = this.k2i_1.s2c(this.l2i_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            if (!suspendResult) {
              return null;
            } else {
              this.z8_1 = 2;
              continue $sm;
            }

          case 2:
            return readByteString(this.k2i_1.m2c().e1n(), this.l2i_1);
          case 3:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 3) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function $internalReadLineToCOROUTINE$(_this__u8e3s4, out, limit, lenientLineEnding, throwOnIncompleteLine, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.u2i_1 = _this__u8e3s4;
    this.v2i_1 = out;
    this.w2i_1 = limit;
    this.x2i_1 = lenientLineEnding;
    this.y2i_1 = throwOnIncompleteLine;
  }
  protoOf($internalReadLineToCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 27;
            this.c2j_1 = this.u2i_1.m2c();
            if (this.c2j_1.a1m()) {
              this.z8_1 = 1;
              suspendResult = this.u2i_1.t2c(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.z8_1 = 2;
              continue $sm;
            }

          case 1:
            this.z8_1 = 2;
            continue $sm;
          case 2:
            if (this.u2i_1.p2c())
              return -1n;
            this.b2j_1 = {_v: 0n};
            this.z2i_1 = {_v: null};
            this.z8_1 = 3;
            continue $sm;
          case 3:
            this.z8_1 = 4;
            continue $sm;
          case 4:
            this.a9_1 = 24;
            this.z8_1 = 5;
            continue $sm;
          case 5:
            if (!(this.b2j_1._v < this.w2i_1 && !this.u2i_1.p2c())) {
              this.z8_1 = 15;
              continue $sm;
            }

            this.f2j_1 = subtract(this.w2i_1, this.b2j_1._v);
            this.g2j_1 = indexOf(this.c2j_1, 10, VOID, this.f2j_1);
            var crIndex = internalReadLineTo$scanForSoleCr(this.c2j_1, this.x2i_1, this.g2j_1, this.f2j_1);
            if (crIndex >= 0n) {
              internalReadLineTo$appendOrBuffer(this.z2i_1, this.v2i_1, this.c2j_1, this.b2j_1, crIndex);
              discard_0(this.c2j_1, 1n);
              this.a2j_1 = this.b2j_1._v;
              this.a9_1 = 27;
              this.z8_1 = 25;
              continue $sm;
            } else {
              this.z8_1 = 6;
              continue $sm;
            }

          case 6:
            if (this.g2j_1 === 0n) {
              discard_0(this.c2j_1, 1n);
              this.a2j_1 = this.b2j_1._v;
              this.a9_1 = 27;
              this.z8_1 = 25;
              continue $sm;
            } else {
              this.z8_1 = 7;
              continue $sm;
            }

          case 7:
            if (this.g2j_1 > 0n) {
              var tmp_0;
              var tmp_1 = this.c2j_1.z1l();
              var this_0 = this.g2j_1;
              if (tmp_1.v1m(subtract(this_0, fromInt(1))) === 13) {
                tmp_0 = 1n;
              } else {
                tmp_0 = 0n;
              }
              var isCrlf = tmp_0;
              internalReadLineTo$appendOrBuffer(this.z2i_1, this.v2i_1, this.c2j_1, this.b2j_1, subtract(this.g2j_1, isCrlf));
              discard_0(this.c2j_1, add(numberToLong(1), isCrlf));
              this.a2j_1 = this.b2j_1._v;
              this.a9_1 = 27;
              this.z8_1 = 25;
              continue $sm;
            } else {
              this.z8_1 = 8;
              continue $sm;
            }

          case 8:
            var tmp0 = this.f2j_1;
            var b = get_remaining(this.c2j_1);
            var count = tmp0 <= b ? tmp0 : b;
            if (this.c2j_1.z1l().v1m(subtract(count, fromInt(1))) === 13) {
              internalReadLineTo$appendOrBuffer(this.z2i_1, this.v2i_1, this.c2j_1, this.b2j_1, subtract(count, fromInt(1)));
              this.z8_1 = 9;
              suspendResult = internalReadLineTo$discardCrlfOrCr(this.c2j_1, this.u2i_1, this.x2i_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              internalReadLineTo$bufferBytes(this.z2i_1, this.c2j_1, this.b2j_1, count);
              this.z8_1 = 11;
              continue $sm;
            }

          case 9:
            if (suspendResult) {
              this.a2j_1 = this.b2j_1._v;
              this.a9_1 = 27;
              this.z8_1 = 25;
              continue $sm;
            } else {
              internalReadLineTo$bufferBytes(this.z2i_1, this.c2j_1, this.b2j_1, 1n);
              this.z8_1 = 10;
              continue $sm;
            }

          case 10:
            this.z8_1 = 11;
            continue $sm;
          case 11:
            if (this.b2j_1._v < this.w2i_1 && get_remaining(this.c2j_1) === 0n) {
              this.z8_1 = 12;
              suspendResult = this.u2i_1.t2c(VOID, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.e2j_1 = false;
              this.z8_1 = 13;
              continue $sm;
            }

          case 12:
            this.e2j_1 = !suspendResult;
            this.z8_1 = 13;
            continue $sm;
          case 13:
            if (this.e2j_1) {
              this.z8_1 = 15;
              continue $sm;
            } else {
              this.z8_1 = 14;
              continue $sm;
            }

          case 14:
            this.z8_1 = 5;
            continue $sm;
          case 15:
            if (this.b2j_1._v === 0n && this.u2i_1.p2c()) {
              this.a2j_1 = -1n;
              this.a9_1 = 27;
              this.z8_1 = 25;
              continue $sm;
            } else {
              this.z8_1 = 16;
              continue $sm;
            }

          case 16:
            if (!(this.b2j_1._v <= this.w2i_1)) {
              var message = 'Consumed bytes exceed the limit: ' + this.b2j_1._v.toString() + ' > ' + this.w2i_1.toString() + ". It's an implementation bug, please report it.";
              throw IllegalStateException$IllegalStateException_init_$Create$(toString_1(message));
            }

            if (this.b2j_1._v === this.w2i_1) {
              if (this.w2i_1 === 9223372036854775807n)
                throw new TooLongLineException('Max line length exceeded');
              if (get_remaining(this.c2j_1) === 0n) {
                this.z8_1 = 18;
                suspendResult = this.u2i_1.t2c(VOID, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.d2j_1 = false;
                this.z8_1 = 19;
                continue $sm;
              }
            } else {
              this.z8_1 = 17;
              continue $sm;
            }

          case 17:
            if (this.y2i_1) {
              throwEndOfStreamException(this.b2j_1._v);
            }

            this.a2j_1 = this.b2j_1._v;
            this.a9_1 = 27;
            this.z8_1 = 25;
            continue $sm;
          case 18:
            this.d2j_1 = !suspendResult;
            this.z8_1 = 19;
            continue $sm;
          case 19:
            if (this.d2j_1) {
              throwEndOfStreamException(this.b2j_1._v);
            } else {
              this.z8_1 = 20;
              continue $sm;
            }

            break;
          case 20:
            var tmp0_subject = this.c2j_1.z1l().v1m(0n);
            if (tmp0_subject === 10) {
              discard_0(this.c2j_1, 1n);
              this.a2j_1 = this.b2j_1._v;
              this.a9_1 = 27;
              this.z8_1 = 25;
              continue $sm;
            } else {
              if (tmp0_subject === 13) {
                this.z8_1 = 21;
                suspendResult = internalReadLineTo$discardCrlfOrCr(this.c2j_1, this.u2i_1, this.x2i_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                this.z8_1 = 23;
                continue $sm;
              }
            }

          case 21:
            if (suspendResult) {
              this.a2j_1 = this.b2j_1._v;
              this.a9_1 = 27;
              this.z8_1 = 25;
              continue $sm;
            } else {
              this.z8_1 = 22;
              continue $sm;
            }

          case 22:
            this.z8_1 = 23;
            continue $sm;
          case 23:
            throwTooLongLineException(this.w2i_1);
            break;
          case 24:
            this.a9_1 = 27;
            var t = this.c9_1;
            if (!(this.z2i_1._v == null)) {
              this.v2i_1.b1(readString_0(this.z2i_1._v));
            }

            throw t;
          case 25:
            var tmp_2 = this.a2j_1;
            this.a9_1 = 27;
            if (!(this.z2i_1._v == null)) {
              this.v2i_1.b1(readString_0(this.z2i_1._v));
            }

            return tmp_2;
          case 26:
            this.a9_1 = 27;
            if (!(this.z2i_1._v == null)) {
              this.v2i_1.b1(readString_0(this.z2i_1._v));
            }

            return Unit$instance;
          case 27:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 27) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function $internalReadLineTo$discardCrlfOrCrCOROUTINE$(_this__u8e3s4, $this_internalReadLineTo, $lenientLineEnding, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.p2j_1 = _this__u8e3s4;
    this.q2j_1 = $this_internalReadLineTo;
    this.r2j_1 = $lenientLineEnding;
  }
  protoOf($internalReadLineTo$discardCrlfOrCrCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 5;
            if (get_remaining(this.p2j_1) >= 2n) {
              this.t2j_1 = true;
              this.z8_1 = 2;
              continue $sm;
            } else {
              this.z8_1 = 1;
              suspendResult = this.q2j_1.s2c(2, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            this.t2j_1 = suspendResult;
            this.z8_1 = 2;
            continue $sm;
          case 2:
            if (this.t2j_1) {
              this.s2j_1 = this.p2j_1.z1l().v1m(1n) === 10;
              this.z8_1 = 3;
              continue $sm;
            } else {
              this.s2j_1 = false;
              this.z8_1 = 3;
              continue $sm;
            }

          case 3:
            if (this.s2j_1) {
              discard_0(this.p2j_1, 2n);
              return true;
            } else {
              this.z8_1 = 4;
              continue $sm;
            }

          case 4:
            if (this.r2j_1) {
              discard_0(this.p2j_1, 1n);
              return true;
            }

            return false;
          case 5:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 5) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function ByteWriteChannel() {
  }
  function flushIfNeeded(_this__u8e3s4, $completion) {
    return (new $flushIfNeededCOROUTINE$(_this__u8e3s4, $completion)).h9();
  }
  function $flushIfNeededCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.c2k_1 = _this__u8e3s4;
  }
  protoOf($flushIfNeededCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            rethrowCloseCauseIfNeeded_0(this.c2k_1);
            if (this.c2k_1.l2c() || get_size(this.c2k_1.n2c()) >= 1048576) {
              this.z8_1 = 1;
              suspendResult = this.c2k_1.k2c(this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.z8_1 = 2;
              continue $sm;
            }

          case 1:
            this.z8_1 = 2;
            continue $sm;
          case 2:
            return Unit$instance;
          case 3:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 3) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function ByteWriteChannel$flushAndClose$ref(p0) {
    var i = new ByteWriteChannel$flushAndClose$ref_0(p0);
    return constructCallableReference(function ($completion) {
      return i.h2k($completion);
    }, 0, 1, 16, 'flushAndClose', [p0]);
  }
  function get_NO_CALLBACK() {
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    return NO_CALLBACK;
  }
  var NO_CALLBACK;
  function WriterJob(channel, job) {
    this.n2e_1 = channel;
    this.o2e_1 = job;
  }
  protoOf(WriterJob).i1v = function () {
    return this.o2e_1;
  };
  function writer(_this__u8e3s4, coroutineContext, channel, block) {
    coroutineContext = coroutineContext === VOID ? EmptyCoroutineContext$instance : coroutineContext;
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    // Inline function 'kotlin.apply' call
    var this_0 = launch(_this__u8e3s4, coroutineContext, VOID, writer$slambda_0(block, channel, null));
    this_0.n1q(writer$lambda(channel));
    var job = this_0;
    return new WriterJob(channel, job);
  }
  function WriterScope(channel, coroutineContext) {
    this.i2k_1 = channel;
    this.j2k_1 = coroutineContext;
  }
  protoOf(WriterScope).l1p = function () {
    return this.j2k_1;
  };
  function invokeOnCompletion(_this__u8e3s4, block) {
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    return _this__u8e3s4.i1v().n1q(block);
  }
  function writeFully(_this__u8e3s4, value, startIndex, endIndex, $completion) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    endIndex = endIndex === VOID ? value.length : endIndex;
    _this__u8e3s4.n2c().j1n(value, startIndex, endIndex);
    return flushIfNeeded(_this__u8e3s4, $completion);
  }
  function close_0(_this__u8e3s4, cause) {
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    if (cause == null) {
      fireAndForget(ByteWriteChannel$flushAndClose$ref(_this__u8e3s4));
    } else {
      _this__u8e3s4.v2c(cause);
    }
  }
  function writePacket(_this__u8e3s4, source, $completion) {
    return (new $writePacketCOROUTINE$(_this__u8e3s4, source, $completion)).h9();
  }
  function writer_0(_this__u8e3s4, coroutineContext, autoFlush, block) {
    coroutineContext = coroutineContext === VOID ? EmptyCoroutineContext$instance : coroutineContext;
    autoFlush = autoFlush === VOID ? false : autoFlush;
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    return writer(_this__u8e3s4, coroutineContext, new ByteChannel(autoFlush), block);
  }
  function fireAndForget(_this__u8e3s4) {
    _init_properties_ByteWriteChannelOperations_kt__i7slrs();
    startCoroutineCancellable(_this__u8e3s4, get_NO_CALLBACK());
  }
  function writeByte(_this__u8e3s4, value, $completion) {
    _this__u8e3s4.n2c().t1n(value);
    return flushIfNeeded(_this__u8e3s4, $completion);
  }
  function NO_CALLBACK$1() {
    this.u2k_1 = EmptyCoroutineContext$instance;
  }
  protoOf(NO_CALLBACK$1).f9 = function () {
    return this.u2k_1;
  };
  protoOf(NO_CALLBACK$1).g9 = function (result) {
    return Unit$instance;
  };
  protoOf(NO_CALLBACK$1).k9 = function (result) {
    return this.g9(result);
  };
  function writer$slambda($block, $channel, resultContinuation) {
    this.d2l_1 = $block;
    this.e2l_1 = $channel;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(writer$slambda).m2l = function ($this$launch, $completion) {
    return this.n2l($this$launch, $completion).h9();
  };
  protoOf(writer$slambda).v9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.m2l(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(writer$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 14;
            this.i2l_1 = Job(get_job(this.f2l_1.l1p()));
            this.z8_1 = 1;
            continue $sm;
          case 1:
            this.a9_1 = 4;
            this.a9_1 = 3;
            this.z8_1 = 2;
            suspendResult = this.d2l_1(new WriterScope(this.e2l_1, this.f2l_1.l1p().og(this.i2l_1)), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.i2l_1.d1w();
            if (get_job(this.f2l_1.l1p()).h1q()) {
              this.e2l_1.v2c(get_job(this.f2l_1.l1p()).k1q());
            }

            this.a9_1 = 14;
            this.z8_1 = 9;
            continue $sm;
          case 3:
            this.a9_1 = 4;
            if (this.c9_1 instanceof Error) {
              var cause = this.c9_1;
              cancel(this.i2l_1, 'Exception thrown while writing to channel', cause);
              this.e2l_1.v2c(cause);
              this.a9_1 = 14;
              this.z8_1 = 9;
              continue $sm;
            } else {
              throw this.c9_1;
            }

          case 4:
            this.a9_1 = 14;
            this.j2l_1 = this.c9_1;
            this.z8_1 = 5;
            suspendResult = this.i2l_1.r1q(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.f2l_1;
            this.a9_1 = 7;
            this.l2l_1 = Result$Companion$instance;
            this.z8_1 = 6;
            suspendResult = this.e2l_1.u2c(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 6:
            this.l2l_1;
            this.k2l_1 = Result$__init__impl__6qmjmw(Unit$instance);
            this.a9_1 = 14;
            this.z8_1 = 8;
            continue $sm;
          case 7:
            this.a9_1 = 14;
            if (this.c9_1 instanceof Error) {
              var e = this.c9_1;
              this.k2l_1 = Result$__init__impl__6qmjmw(createFailure(e));
              this.z8_1 = 8;
              continue $sm;
            } else {
              throw this.c9_1;
            }

          case 8:
            this.a9_1 = 14;
            throw this.j2l_1;
          case 9:
            this.a9_1 = 14;
            this.z8_1 = 10;
            suspendResult = this.i2l_1.r1q(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 10:
            this.f2l_1;
            this.a9_1 = 12;
            this.h2l_1 = Result$Companion$instance;
            this.z8_1 = 11;
            suspendResult = this.e2l_1.u2c(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 11:
            this.h2l_1;
            this.g2l_1 = Result$__init__impl__6qmjmw(Unit$instance);
            this.a9_1 = 14;
            this.z8_1 = 13;
            continue $sm;
          case 12:
            this.a9_1 = 14;
            if (this.c9_1 instanceof Error) {
              var e_0 = this.c9_1;
              this.g2l_1 = Result$__init__impl__6qmjmw(createFailure(e_0));
              this.z8_1 = 13;
              continue $sm;
            } else {
              throw this.c9_1;
            }

          case 13:
            this.a9_1 = 14;
            return Unit$instance;
          case 14:
            throw this.c9_1;
        }
      } catch ($p) {
        var e_1 = $p;
        if (this.a9_1 === 14) {
          throw e_1;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e_1;
        }
      }
     while (true);
  };
  protoOf(writer$slambda).n2l = function ($this$launch, completion) {
    var i = new writer$slambda(this.d2l_1, this.e2l_1, completion);
    i.f2l_1 = $this$launch;
    return i;
  };
  function writer$slambda_0($block, $channel, resultContinuation) {
    var i = new writer$slambda($block, $channel, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.m2l($this$launch, $completion);
    }, 1);
  }
  function writer$lambda($channel) {
    return function (it) {
      if (!(it == null) && !$channel.o2c()) {
        $channel.v2c(it);
      }
      return Unit$instance;
    };
  }
  function ByteWriteChannel$flushAndClose$ref_0(p0) {
    KFunctionImpl.call(this, 1, 1, 16);
    this.g2k_1 = p0;
  }
  protoOf(ByteWriteChannel$flushAndClose$ref_0).h2k = function ($completion) {
    return this.g2k_1.u2c($completion);
  };
  protoOf(ByteWriteChannel$flushAndClose$ref_0).u9 = function ($completion) {
    return this.h2k($completion);
  };
  function $writePacketCOROUTINE$(_this__u8e3s4, source, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.s2k_1 = _this__u8e3s4;
    this.t2k_1 = source;
  }
  protoOf($writePacketCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 4;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            if (!!this.t2k_1.a1m()) {
              this.z8_1 = 3;
              continue $sm;
            }

            this.s2k_1.n2c().n1n(this.t2k_1, get_remaining(this.t2k_1));
            this.z8_1 = 2;
            suspendResult = flushIfNeeded(this.s2k_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.z8_1 = 1;
            continue $sm;
          case 3:
            return Unit$instance;
          case 4:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 4) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  var properties_initialized_ByteWriteChannelOperations_kt_acrf6u;
  function _init_properties_ByteWriteChannelOperations_kt__i7slrs() {
    var state = properties_initialized_ByteWriteChannelOperations_kt_acrf6u;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ByteWriteChannelOperations_kt_acrf6u = 0;
    try {
      NO_CALLBACK = new NO_CALLBACK$1();
    } catch ($p) {
      var reason = $p;
      properties_initialized_ByteWriteChannelOperations_kt_acrf6u = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_CLOSED() {
    _init_properties_CloseToken_kt__9ucr41();
    return CLOSED;
  }
  var CLOSED;
  var CloseToken$Companion$instance;
  function CloseToken$Companion() {
  }
  function CloseToken$access$_get_origin__2c8fum($this) {
    return $this.q2c_1;
  }
  function CloseToken(origin) {
    this.q2c_1 = origin;
  }
  protoOf(CloseToken).r2c = function () {
    return !(this.q2c_1 == null);
  };
  var properties_initialized_CloseToken_kt_lgg8zn;
  function _init_properties_CloseToken_kt__9ucr41() {
    var state = properties_initialized_CloseToken_kt_lgg8zn;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_CloseToken_kt_lgg8zn = 0;
    try {
      CLOSED = new CloseToken(null);
    } catch ($p) {
      var reason = $p;
      properties_initialized_CloseToken_kt_lgg8zn = 2;
      staticInitializationFailure(reason);
    }
  }
  function CountedByteReadChannel$transferFromDelegate($this) {
    CountedByteReadChannel$updateConsumed($this);
    var appended = $this.p2l_1.s1n($this.o2l_1.m2c());
    $this.q2l_1 = add($this.q2l_1, appended);
  }
  function CountedByteReadChannel$updateConsumed($this) {
    $this.r2l_1 = add($this.r2l_1, subtract($this.q2l_1, $this.p2l_1.d1()));
    $this.q2l_1 = $this.p2l_1.d1();
  }
  function CountedByteReadChannel$$awaitContentCOROUTINE$(_this__u8e3s4, min, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.a2m_1 = _this__u8e3s4;
    this.b2m_1 = min;
  }
  protoOf(CountedByteReadChannel$$awaitContentCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            if (this.a2m_1.m2c().d1() >= fromInt(this.b2m_1)) {
              return true;
            }

            this.z8_1 = 1;
            suspendResult = this.a2m_1.o2l_1.s2c(this.b2m_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            if (suspendResult) {
              CountedByteReadChannel$transferFromDelegate(this.a2m_1);
              return true;
            } else {
              this.z8_1 = 2;
              continue $sm;
            }

          case 2:
            return false;
          case 3:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 3) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function CountedByteReadChannel(delegate) {
    this.o2l_1 = delegate;
    this.p2l_1 = new Buffer();
    this.q2l_1 = 0n;
    this.r2l_1 = 0n;
  }
  protoOf(CountedByteReadChannel).c2m = function () {
    CountedByteReadChannel$updateConsumed(this);
    return this.r2l_1;
  };
  protoOf(CountedByteReadChannel).a2b = function () {
    return this.o2l_1.a2b();
  };
  protoOf(CountedByteReadChannel).p2c = function () {
    return this.p2l_1.a1m() && this.o2l_1.p2c();
  };
  protoOf(CountedByteReadChannel).m2c = function () {
    CountedByteReadChannel$transferFromDelegate(this);
    return this.p2l_1;
  };
  protoOf(CountedByteReadChannel).s2c = function (min, $completion) {
    return (new CountedByteReadChannel$$awaitContentCOROUTINE$(this, min, $completion)).h9();
  };
  protoOf(CountedByteReadChannel).v2c = function (cause) {
    this.o2l_1.v2c(cause);
    this.p2l_1.j4();
  };
  function counted(_this__u8e3s4) {
    return new CountedByteReadChannel(_this__u8e3s4);
  }
  function readText(_this__u8e3s4) {
    return readString_1(_this__u8e3s4);
  }
  function ClosedByteChannelException(cause) {
    cause = cause === VOID ? null : cause;
    IOException$IOException_init_$Init$(cause == null ? null : cause.message, cause, this);
    captureStack(this, ClosedByteChannelException);
  }
  function ClosedReadChannelException(cause) {
    cause = cause === VOID ? null : cause;
    ClosedByteChannelException.call(this, cause);
    captureStack(this, ClosedReadChannelException);
  }
  function ClosedWriteChannelException(cause) {
    cause = cause === VOID ? null : cause;
    ClosedByteChannelException.call(this, cause);
    captureStack(this, ClosedWriteChannelException);
  }
  var LineEnding$static_init_state;
  function LineEnding$static_init() {
    var state = LineEnding$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LineEnding);
    }
    LineEnding$static_init_state = 0;
    try {
      LineEnding$Default$instance = new LineEnding('Default', 0);
      LineEnding$Lenient$instance = new LineEnding('Lenient', 1);
    } catch ($p) {
      var reason = $p;
      LineEnding$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var LineEnding$Default$instance;
  var LineEnding$Lenient$instance;
  function LineEnding$Default$getInstance() {
    LineEnding$static_init();
    return LineEnding$Default$instance;
  }
  function LineEnding$Lenient$getInstance() {
    LineEnding$static_init();
    return LineEnding$Lenient$instance;
  }
  function LineEnding(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var LineEndingMode$Companion$instance;
  function LineEndingMode$Companion$getInstance() {
    LineEndingMode$static_init();
    return LineEndingMode$Companion$instance;
  }
  var LineEndingMode$static_init_state;
  function LineEndingMode$static_init() {
    var state = LineEndingMode$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LineEndingMode);
    }
    LineEndingMode$static_init_state = 0;
    try {
      if (LineEndingMode$Companion$instance == null)
        new LineEndingMode$Companion();
    } catch ($p) {
      var reason = $p;
      LineEndingMode$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function LineEndingMode$__init__impl__4ydwzr(mode) {
    LineEndingMode$static_init();
    return mode;
  }
  function LineEndingMode$_get_mode__axca1a($this) {
    return $this;
  }
  function LineEndingMode$contains_impl_krem48($this, other) {
    return (LineEndingMode$_get_mode__axca1a($this) | LineEndingMode$_get_mode__axca1a(other)) === LineEndingMode$_get_mode__axca1a($this);
  }
  function LineEndingMode$plus_impl_99mmfn($this, other) {
    return LineEndingMode$__init__impl__4ydwzr(LineEndingMode$_get_mode__axca1a($this) | LineEndingMode$_get_mode__axca1a(other));
  }
  function LineEndingMode$toString_impl_rsn63p($this) {
    var tmp;
    if ($this === LineEndingMode$Companion$getInstance().d2m_1) {
      tmp = 'CR';
    } else if ($this === LineEndingMode$Companion$getInstance().e2m_1) {
      tmp = 'LF';
    } else if ($this === LineEndingMode$Companion$getInstance().f2m_1) {
      tmp = 'CRLF';
    } else {
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = LineEndingMode$Companion$getInstance().h2m_1;
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList$ArrayList_init_$Create$();
      var _iterator__ex2g4s = tmp0.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        var it = element.i2m_1;
        if (LineEndingMode$contains_impl_krem48($this, it)) {
          destination.c1(element);
        }
      }
      tmp = toString_1(destination);
    }
    return tmp;
  }
  function LineEndingMode$Companion() {
    LineEndingMode$Companion$instance = this;
    this.d2m_1 = LineEndingMode$__init__impl__4ydwzr(1);
    this.e2m_1 = LineEndingMode$__init__impl__4ydwzr(2);
    this.f2m_1 = LineEndingMode$__init__impl__4ydwzr(4);
    this.g2m_1 = LineEndingMode$__init__impl__4ydwzr(7);
    this.h2m_1 = listOf([new LineEndingMode(this.d2m_1), new LineEndingMode(this.e2m_1), new LineEndingMode(this.f2m_1)]);
  }
  function LineEndingMode$hashCode_impl_lhaz2k($this) {
    return $this;
  }
  function LineEndingMode$equals_impl_h6m2s8($this, other) {
    if (!(other instanceof LineEndingMode))
      return false;
    if (!($this === other.i2m_1))
      return false;
    return true;
  }
  function LineEndingMode(mode) {
    LineEndingMode$Companion$getInstance();
    this.i2m_1 = mode;
  }
  protoOf(LineEndingMode).toString = function () {
    return LineEndingMode$toString_impl_rsn63p(this.i2m_1);
  };
  protoOf(LineEndingMode).hashCode = function () {
    return LineEndingMode$hashCode_impl_lhaz2k(this.i2m_1);
  };
  protoOf(LineEndingMode).equals = function (other) {
    return LineEndingMode$equals_impl_h6m2s8(this.i2m_1, other);
  };
  function SourceByteReadChannel(source) {
    this.j2m_1 = source;
    this.k2m_1 = null;
  }
  protoOf(SourceByteReadChannel).a2b = function () {
    var tmp0_safe_receiver = this.k2m_1;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'io.ktor.utils.io.CloseToken$Companion.wrapCause' call
      var tmp0_subject = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
      var tmp_0;
      if (tmp0_subject == null) {
        tmp_0 = null;
      } else {
        if (isInterface(tmp0_subject, CopyableThrowable)) {
          tmp_0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).m1w();
        } else {
          if (tmp0_subject instanceof CancellationException) {
            tmp_0 = CancellationException$CancellationException_init_$Create$(CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver).message, CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver));
          } else {
            var p0 = CloseToken$access$_get_origin__2c8fum(tmp0_safe_receiver);
            tmp_0 = new ClosedByteChannelException(p0);
          }
        }
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(SourceByteReadChannel).p2c = function () {
    return this.j2m_1.a1m();
  };
  protoOf(SourceByteReadChannel).m2c = function () {
    var tmp0_safe_receiver = this.a2b();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
    return this.j2m_1.z1l();
  };
  protoOf(SourceByteReadChannel).s2c = function (min, $completion) {
    var tmp0_safe_receiver = this.a2b();
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      throw tmp0_safe_receiver;
    }
    return this.j2m_1.c1m(fromInt(min));
  };
  protoOf(SourceByteReadChannel).v2c = function (cause) {
    if (!(this.k2m_1 == null))
      return Unit$instance;
    this.j2m_1.j4();
    var tmp1_elvis_lhs = cause == null ? null : cause.message;
    this.k2m_1 = new CloseToken(IOException$IOException_init_$Create$_0(tmp1_elvis_lhs == null ? 'Channel was cancelled' : tmp1_elvis_lhs, cause));
  };
  function decode(_this__u8e3s4, input, max) {
    max = max === VOID ? 2147483647 : max;
    var tmp0 = fromInt(max);
    // Inline function 'kotlin.comparisons.minOf' call
    var b = input.z1l().d1();
    var tmp$ret$0 = tmp0 <= b ? tmp0 : b;
    // Inline function 'kotlin.text.buildString' call
    var capacity = convertToInt(tmp$ret$0);
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    decode_0(_this__u8e3s4, input, this_0, max);
    return this_0.toString();
  }
  function encode(_this__u8e3s4, input, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? charSequenceLength(input) : toIndex;
    // Inline function 'io.ktor.utils.io.core.buildPacket' call
    var builder = new Buffer();
    encodeToImpl(_this__u8e3s4, builder, input, fromIndex, toIndex);
    return builder;
  }
  function TooLongLineException(message) {
    MalformedInputException.call(this, message);
    captureStack(this, TooLongLineException);
  }
  function encodeToImpl(_this__u8e3s4, destination, input, fromIndex, toIndex) {
    var start = fromIndex;
    if (start >= toIndex)
      return Unit$instance;
    $l$loop: while (true) {
      var rc = encodeImpl(_this__u8e3s4, input, start, toIndex, destination);
      // Inline function 'kotlin.check' call
      if (!(rc >= 0)) {
        throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
      }
      start = start + rc | 0;
      if (start >= toIndex)
        break $l$loop;
    }
  }
  function canRead(_this__u8e3s4) {
    return !_this__u8e3s4.a1m();
  }
  function readBytes(_this__u8e3s4, count) {
    count = count === VOID ? convertToInt(_this__u8e3s4.d1()) : count;
    return readByteArray(_this__u8e3s4, count);
  }
  function BytePacketBuilder() {
    return new Buffer();
  }
  function writeFully_0(_this__u8e3s4, buffer, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? buffer.length - offset | 0 : length;
    _this__u8e3s4.j1n(buffer, offset, offset + length | 0);
  }
  function build(_this__u8e3s4) {
    return _this__u8e3s4.z1l();
  }
  function get_size(_this__u8e3s4) {
    return convertToInt(_this__u8e3s4.z1l().d1());
  }
  var ByteReadPacketEmpty;
  function ByteReadPacket(array, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? array.length : length;
    _init_properties_ByteReadPacket_kt__28475y();
    // Inline function 'kotlin.apply' call
    var this_0 = new Buffer();
    this_0.j1n(array, offset, offset + length | 0);
    return this_0;
  }
  function get_remaining(_this__u8e3s4) {
    _init_properties_ByteReadPacket_kt__28475y();
    return _this__u8e3s4.z1l().d1();
  }
  function takeWhile(_this__u8e3s4, block) {
    _init_properties_ByteReadPacket_kt__28475y();
    while (!_this__u8e3s4.a1m() && block(_this__u8e3s4.z1l())) {
    }
  }
  function discard_0(_this__u8e3s4, count) {
    count = count === VOID ? 9223372036854775807n : count;
    _init_properties_ByteReadPacket_kt__28475y();
    _this__u8e3s4.c1m(count);
    // Inline function 'kotlin.comparisons.minOf' call
    var b = get_remaining(_this__u8e3s4);
    var countToDiscard = count <= b ? count : b;
    _this__u8e3s4.z1l().x1m(countToDiscard);
    return countToDiscard;
  }
  var properties_initialized_ByteReadPacket_kt_hw4st4;
  function _init_properties_ByteReadPacket_kt__28475y() {
    var state = properties_initialized_ByteReadPacket_kt_hw4st4;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ByteReadPacket_kt_hw4st4 = 0;
    try {
      ByteReadPacketEmpty = new Buffer();
    } catch ($p) {
      var reason = $p;
      properties_initialized_ByteReadPacket_kt_hw4st4 = 2;
      staticInitializationFailure(reason);
    }
  }
  function readAvailable_0(_this__u8e3s4, buffer, offset, length) {
    offset = offset === VOID ? 0 : offset;
    length = length === VOID ? buffer.length - offset | 0 : length;
    var result = _this__u8e3s4.y1m(buffer, offset, offset + length | 0);
    return result === -1 ? 0 : result;
  }
  function toByteArray_0(_this__u8e3s4, charset) {
    charset = charset === VOID ? Charsets$getInstance().l2m_1 : charset;
    if (charset.equals(Charsets$getInstance().l2m_1))
      return encodeToByteArray(_this__u8e3s4);
    return encodeToByteArray_0(charset.o2m(), _this__u8e3s4, 0, _this__u8e3s4.length);
  }
  function writeText(_this__u8e3s4, text, fromIndex, toIndex, charset) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? charSequenceLength(text) : toIndex;
    charset = charset === VOID ? Charsets$getInstance().l2m_1 : charset;
    if (charset === Charsets$getInstance().l2m_1) {
      return writeString(_this__u8e3s4, toString_1(text), fromIndex, toIndex);
    }
    encodeToImpl(charset.o2m(), _this__u8e3s4, text, fromIndex, toIndex);
  }
  function get_ByteArrayPool() {
    _init_properties_ByteArrayPool_kt__kfi3uj();
    return ByteArrayPool;
  }
  var ByteArrayPool;
  function ByteArrayPool$1() {
    DefaultPool.call(this, 128);
  }
  protoOf(ByteArrayPool$1).s2m = function () {
    return new Int8Array(4096);
  };
  var properties_initialized_ByteArrayPool_kt_td6pfh;
  function _init_properties_ByteArrayPool_kt__kfi3uj() {
    var state = properties_initialized_ByteArrayPool_kt_td6pfh;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ByteArrayPool_kt_td6pfh = 0;
    try {
      ByteArrayPool = new ByteArrayPool$1();
    } catch ($p) {
      var reason = $p;
      properties_initialized_ByteArrayPool_kt_td6pfh = 2;
      staticInitializationFailure(reason);
    }
  }
  function ObjectPool() {
  }
  function NoPoolImpl() {
  }
  protoOf(NoPoolImpl).a2n = function (instance) {
    return Unit$instance;
  };
  protoOf(NoPoolImpl).w1s = function () {
    return Unit$instance;
  };
  function MalformedInputException(message) {
    IOException$IOException_init_$Init$_0(message, this);
    captureStack(this, MalformedInputException);
  }
  var Charset$Companion$instance;
  function Charset$Companion() {
  }
  protoOf(Charset$Companion).b2n = function (name) {
    switch (name) {
      case 'UTF-8':
      case 'utf-8':
      case 'UTF8':
      case 'utf8':
        return Charsets$getInstance().l2m_1;
    }
    var tmp;
    switch (name) {
      case 'ISO-8859-1':
      case 'iso-8859-1':
        var tmp_0 = true;
        break;
      default:
        // Inline function 'kotlin.let' call

        var it = replace_0(name, Char$__init__impl__fq95zl(95), Char$__init__impl__fq95zl(45));
        var tmp_1;
        if (it === 'iso-8859-1') {
          tmp_1 = true;
        } else {
          // Inline function 'kotlin.text.lowercase' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_1 = it.toLowerCase() === 'iso-8859-1';
        }

        tmp_0 = tmp_1;
        break;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = name === 'latin1' || name === 'Latin1';
    }
    if (tmp) {
      return Charsets$getInstance().m2m_1;
    }
    throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Charset ' + name + ' is not supported');
  };
  function Charset(_name) {
    this.n2m_1 = _name;
  }
  protoOf(Charset).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !(this.constructor == other.constructor))
      return false;
    if (!(other instanceof Charset))
      THROW_CCE();
    return this.n2m_1 === other.n2m_1;
  };
  protoOf(Charset).hashCode = function () {
    return getStringHashCode(this.n2m_1);
  };
  protoOf(Charset).toString = function () {
    return this.n2m_1;
  };
  function get_name(_this__u8e3s4) {
    return _this__u8e3s4.n2m_1;
  }
  var Charsets$instance;
  function Charsets$getInstance() {
    if (Charsets$instance == null)
      new Charsets();
    return Charsets$instance;
  }
  function Charsets() {
    Charsets$instance = this;
    this.l2m_1 = new CharsetImpl('UTF-8');
    this.m2m_1 = new CharsetImpl('ISO-8859-1');
  }
  function CharsetDecoder(_charset) {
    this.d2n_1 = _charset;
  }
  function forName(_this__u8e3s4, name) {
    return Charset$Companion$instance.b2n(name);
  }
  function CharsetEncoder(_charset) {
    this.e2n_1 = _charset;
  }
  function decode_0(_this__u8e3s4, input, dst, max) {
    var decoder = Decoder(get_name(get_charset(_this__u8e3s4)), true);
    input.c1m(fromInt(max));
    var tmp0 = input.z1l().d1();
    // Inline function 'kotlin.comparisons.minOf' call
    var b = fromInt(max);
    var count = tmp0 <= b ? tmp0 : b;
    var array = readByteArray(input, convertToInt(count));
    var tmp;
    try {
      // Inline function 'org.khronos.webgl.toInt8Array' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = decoder.f2n(array);
    } catch ($p) {
      if ($p instanceof Error) {
        var cause = $p;
        var tmp0_elvis_lhs = cause.message;
        throw new MalformedInputException('Failed to decode bytes: ' + (tmp0_elvis_lhs == null ? 'no cause provided' : tmp0_elvis_lhs));
      } else {
        throw $p;
      }
    }
    var result = tmp;
    dst.b1(result);
    return result.length;
  }
  function encodeImpl(_this__u8e3s4, input, fromIndex, toIndex, dst) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!(fromIndex <= toIndex)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_1(message));
    }
    if (get_charset_0(_this__u8e3s4).equals(Charsets$getInstance().m2m_1)) {
      return encodeISO88591(input, fromIndex, toIndex, dst);
    }
    // Inline function 'kotlin.require' call
    if (!(get_charset_0(_this__u8e3s4) === Charsets$getInstance().l2m_1)) {
      var message_0 = 'Only UTF-8 encoding is supported in JS';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString_1(message_0));
    }
    var encoder = new TextEncoder();
    // Inline function 'kotlin.text.substring' call
    var tmp$ret$5 = toString_1(charSequenceSubSequence(input, fromIndex, toIndex));
    var result = encoder.encode(tmp$ret$5);
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    dst.m1n(result);
    return result.length;
  }
  function encodeToByteArray_0(_this__u8e3s4, input, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? charSequenceLength(input) : toIndex;
    return encodeToByteArrayImpl(_this__u8e3s4, input, fromIndex, toIndex);
  }
  function CharsetImpl(name) {
    Charset.call(this, name);
  }
  protoOf(CharsetImpl).o2m = function () {
    return new CharsetEncoderImpl(this);
  };
  protoOf(CharsetImpl).c2n = function () {
    return new CharsetDecoderImpl(this);
  };
  function get_charset(_this__u8e3s4) {
    return _this__u8e3s4.d2n_1;
  }
  function get_charset_0(_this__u8e3s4) {
    return _this__u8e3s4.e2n_1;
  }
  function encodeToByteArrayImpl(_this__u8e3s4, input, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? charSequenceLength(input) : toIndex;
    var start = fromIndex;
    if (start >= toIndex)
      return new Int8Array(0);
    var dst = new Buffer();
    var rc = encodeImpl(_this__u8e3s4, input, start, toIndex, dst);
    start = start + rc | 0;
    if (start === toIndex) {
      return readByteArray_0(dst);
    }
    encodeToImpl(_this__u8e3s4, dst, input, start, toIndex);
    return readByteArray_0(dst);
  }
  function CharsetEncoderImpl(charset) {
    CharsetEncoder.call(this, charset);
    this.i2n_1 = charset;
  }
  protoOf(CharsetEncoderImpl).toString = function () {
    return 'CharsetEncoderImpl(' + 'charset=' + this.i2n_1.toString() + ')';
  };
  protoOf(CharsetEncoderImpl).hashCode = function () {
    return this.i2n_1.hashCode();
  };
  protoOf(CharsetEncoderImpl).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CharsetEncoderImpl))
      return false;
    if (!this.i2n_1.equals(other.i2n_1))
      return false;
    return true;
  };
  function CharsetDecoderImpl(charset) {
    CharsetDecoder.call(this, charset);
    this.k2n_1 = charset;
  }
  protoOf(CharsetDecoderImpl).toString = function () {
    return 'CharsetDecoderImpl(' + 'charset=' + this.k2n_1.toString() + ')';
  };
  protoOf(CharsetDecoderImpl).hashCode = function () {
    return this.k2n_1.hashCode();
  };
  protoOf(CharsetDecoderImpl).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof CharsetDecoderImpl))
      return false;
    if (!this.k2n_1.equals(other.k2n_1))
      return false;
    return true;
  };
  function Decoder(encoding, fatal) {
    fatal = fatal === VOID ? true : fatal;
    var tmp;
    try {
      tmp = toKtor(new TextDecoder(encoding, textDecoderOptions(fatal)));
    } catch ($p) {
      var tmp_0;
      if ($p instanceof Error) {
        var cause = $p;
        tmp_0 = new TextDecoderFallback(encoding, fatal);
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  function toKtor(_this__u8e3s4) {
    return new toKtor$1(_this__u8e3s4);
  }
  function textDecoderOptions(fatal) {
    fatal = fatal === VOID ? false : fatal;
    // Inline function 'kotlin.apply' call
    var this_0 = new Object();
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.with' call
    this_0.fatal = fatal;
    return this_0;
  }
  function toKtor$1($this_toKtor) {
    this.l2n_1 = $this_toKtor;
  }
  protoOf(toKtor$1).f2n = function (buffer) {
    return this.l2n_1.decode(buffer);
  };
  function get_ENCODING_ALIASES() {
    _init_properties_TextDecoderFallback_js_kt__an7r6m();
    return ENCODING_ALIASES;
  }
  var ENCODING_ALIASES;
  function get_REPLACEMENT() {
    _init_properties_TextDecoderFallback_js_kt__an7r6m();
    return REPLACEMENT;
  }
  var REPLACEMENT;
  function TextDecoderFallback(encoding, fatal) {
    this.m2n_1 = fatal;
    // Inline function 'kotlin.text.trim' call
    // Inline function 'kotlin.text.lowercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var requestedEncoding = toString_1(trim(isCharSequence(encoding) ? encoding : THROW_CCE())).toLowerCase();
    // Inline function 'kotlin.check' call
    if (!get_ENCODING_ALIASES().i2(requestedEncoding)) {
      var message = encoding + ' is not supported.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString_1(message));
    }
  }
  protoOf(TextDecoderFallback).f2n = function (buffer) {
    // Inline function 'io.ktor.utils.io.core.buildPacket' call
    var builder = new Buffer();
    var bytes = buffer instanceof Int8Array ? buffer : THROW_CCE();
    var inductionVariable = 0;
    var last = bytes.length;
    if (inductionVariable < last)
      $l$loop: do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'org.khronos.webgl.get' call
        // Inline function 'kotlin.js.asDynamic' call
        var byte = bytes[index];
        var point = toCodePoint(byte);
        if (point < 0) {
          // Inline function 'kotlin.check' call
          if (!!this.m2n_1) {
            var message = 'Invalid character: ' + point;
            throw IllegalStateException$IllegalStateException_init_$Create$(toString_1(message));
          }
          writeFully_0(builder, get_REPLACEMENT());
          continue $l$loop;
        }
        if (point > 255) {
          builder.t1n(toByte(point >> 8));
        }
        builder.t1n(toByte(point & 255));
      }
       while (inductionVariable < last);
    return decodeToString_0(readByteArray_0(builder));
  };
  function toCodePoint(_this__u8e3s4) {
    _init_properties_TextDecoderFallback_js_kt__an7r6m();
    var value = _this__u8e3s4 & 255;
    if (isASCII(value)) {
      return value;
    }
    return get_WIN1252_TABLE()[value - 128 | 0];
  }
  function isASCII(_this__u8e3s4) {
    _init_properties_TextDecoderFallback_js_kt__an7r6m();
    return 0 <= _this__u8e3s4 ? _this__u8e3s4 <= 127 : false;
  }
  var properties_initialized_TextDecoderFallback_js_kt_6rekzk;
  function _init_properties_TextDecoderFallback_js_kt__an7r6m() {
    var state = properties_initialized_TextDecoderFallback_js_kt_6rekzk;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_TextDecoderFallback_js_kt_6rekzk = 0;
    try {
      ENCODING_ALIASES = setOf(['ansi_x3.4-1968', 'ascii', 'cp1252', 'cp819', 'csisolatin1', 'ibm819', 'iso-8859-1', 'iso-ir-100', 'iso8859-1', 'iso88591', 'iso_8859-1', 'iso_8859-1:1987', 'l1', 'latin1', 'us-ascii', 'windows-1252', 'x-cp1252']);
      // Inline function 'kotlin.byteArrayOf' call
      REPLACEMENT = new Int8Array([-17, -65, -67]);
    } catch ($p) {
      var reason = $p;
      properties_initialized_TextDecoderFallback_js_kt_6rekzk = 2;
      staticInitializationFailure(reason);
    }
  }
  function readText_0(_this__u8e3s4, charset, max) {
    charset = charset === VOID ? Charsets$getInstance().l2m_1 : charset;
    max = max === VOID ? 2147483647 : max;
    if (charset.equals(Charsets$getInstance().l2m_1)) {
      if (max === 2147483647)
        return readString_1(_this__u8e3s4);
      _this__u8e3s4.c1m(fromInt(max));
      var tmp0 = _this__u8e3s4.z1l().d1();
      // Inline function 'kotlin.math.min' call
      var b = fromInt(max);
      var count = tmp0 <= b ? tmp0 : b;
      return readString(_this__u8e3s4, count);
    }
    return decode(charset.c2n(), _this__u8e3s4, max);
  }
  function get_DEVELOPMENT_MODE() {
    return false;
  }
  function ioDispatcher() {
    return Dispatchers$getInstance().a20_1;
  }
  function encodeISO88591(input, fromIndex, toIndex, dst) {
    if (fromIndex >= toIndex)
      return 0;
    var inductionVariable = fromIndex;
    if (inductionVariable < toIndex)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.code' call
        var this_0 = charSequenceGet(input, index);
        var character = Char$toInt_impl_972ymf(this_0);
        if (character > 255) {
          failedToMapError(character);
        }
        dst.t1n(toByte(character));
      }
       while (inductionVariable < toIndex);
    return toIndex - fromIndex | 0;
  }
  function failedToMapError(ch) {
    throw new MalformedInputException('The character with unicode point ' + ch + " couldn't be mapped to ISO-8859-1 character");
  }
  function get_WIN1252_TABLE() {
    _init_properties_Win1252Table_kt__tl0v64();
    return WIN1252_TABLE;
  }
  var WIN1252_TABLE;
  var properties_initialized_Win1252Table_kt_pkmjoq;
  function _init_properties_Win1252Table_kt__tl0v64() {
    var state = properties_initialized_Win1252Table_kt_pkmjoq;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Win1252Table_kt_pkmjoq = 0;
    try {
      // Inline function 'kotlin.intArrayOf' call
      WIN1252_TABLE = new Int32Array([8364, -1, 8218, 402, 8222, 8230, 8224, 8225, 710, 8240, 352, 8249, 338, -1, 381, -1, -1, 8216, 8217, 8220, 8221, 8226, 8211, 8212, 732, 8482, 353, 8250, 339, -1, 382, 376, 160, 161, 162, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217, 218, 219, 220, 221, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 253, 254, 255]);
    } catch ($p) {
      var reason = $p;
      properties_initialized_Win1252Table_kt_pkmjoq = 2;
      staticInitializationFailure(reason);
    }
  }
  var properties_initialized_Synchronized_kt_8bwsba;
  function DefaultPool(capacity) {
    this.t2m_1 = capacity;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.t2m_1;
    this.u2m_1 = Array(size);
    this.v2m_1 = 0;
  }
  protoOf(DefaultPool).w2m = function (instance) {
  };
  protoOf(DefaultPool).x2m = function (instance) {
    return instance;
  };
  protoOf(DefaultPool).y2m = function (instance) {
  };
  protoOf(DefaultPool).z2m = function () {
    if (this.v2m_1 === 0)
      return this.s2m();
    this.v2m_1 = this.v2m_1 - 1 | 0;
    var idx = this.v2m_1;
    var instance = ensureNotNull(this.u2m_1[idx]);
    this.u2m_1[idx] = null;
    return this.x2m(instance);
  };
  protoOf(DefaultPool).a2n = function (instance) {
    this.y2m(instance);
    if (this.v2m_1 === this.t2m_1) {
      this.w2m(instance);
    } else {
      var _unary__edvuaz = this.v2m_1;
      this.v2m_1 = _unary__edvuaz + 1 | 0;
      this.u2m_1[_unary__edvuaz] = instance;
    }
  };
  protoOf(DefaultPool).w1s = function () {
    var inductionVariable = 0;
    var last = this.v2m_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var instance = ensureNotNull(this.u2m_1[i]);
        this.u2m_1[i] = null;
        this.w2m(instance);
      }
       while (inductionVariable < last);
    this.v2m_1 = 0;
  };
  //region block: post-declaration
  protoOf(ByteChannel$Slot$Read).l2a = resume;
  protoOf(ByteChannel$Slot$Read).m2a = resume_0;
  protoOf(ByteChannel$Slot$Write).l2a = resume;
  protoOf(ByteChannel$Slot$Write).m2a = resume_0;
  protoOf(ByteChannel).t2c = awaitContent$default;
  protoOf(ByteReadChannel$Companion$Empty$1).t2c = awaitContent$default;
  protoOf(CountedByteReadChannel).t2c = awaitContent$default;
  protoOf(SourceByteReadChannel).t2c = awaitContent$default;
  protoOf(DefaultPool).j4 = close;
  protoOf(NoPoolImpl).j4 = close;
  //endregion
  //region block: init
  ByteChannel$Slot$Empty$instance = new ByteChannel$Slot$Empty();
  ByteChannel$Slot$static_init_state = 1;
  ByteReadChannel$static_init_state = 1;
  properties_initialized_ByteWriteChannelOperations_kt_acrf6u = 1;
  CloseToken$Companion$instance = new CloseToken$Companion();
  properties_initialized_CloseToken_kt_lgg8zn = 1;
  LineEnding$static_init_state = 1;
  LineEndingMode$static_init_state = 1;
  properties_initialized_ByteReadPacket_kt_hw4st4 = 1;
  properties_initialized_ByteArrayPool_kt_td6pfh = 1;
  Charset$Companion$instance = new Charset$Companion();
  properties_initialized_TextDecoderFallback_js_kt_6rekzk = 1;
  properties_initialized_Win1252Table_kt_pkmjoq = 1;
  properties_initialized_Synchronized_kt_8bwsba = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = LineEndingMode$plus_impl_99mmfn;
  _.$_$.b = Charsets$getInstance;
  _.$_$.c = ByteReadChannel$Companion$getInstance;
  _.$_$.d = LineEndingMode$Companion$getInstance;
  _.$_$.e = copyTo;
  _.$_$.f = copyTo_0;
  _.$_$.g = readAvailable;
  _.$_$.h = readBuffer;
  _.$_$.i = readLineStrictTo;
  _.$_$.j = readPacket;
  _.$_$.k = readUntil;
  _.$_$.l = skipIfFound;
  _.$_$.m = toByteArray;
  _.$_$.n = writeFully;
  _.$_$.o = writePacket;
  _.$_$.p = MalformedInputException;
  _.$_$.q = decode;
  _.$_$.r = encode;
  _.$_$.s = forName;
  _.$_$.t = get_name;
  _.$_$.u = BytePacketBuilder;
  _.$_$.v = ByteReadPacket;
  _.$_$.w = build;
  _.$_$.x = canRead;
  _.$_$.y = readText_0;
  _.$_$.z = get_remaining;
  _.$_$.a1 = get_size;
  _.$_$.b1 = takeWhile;
  _.$_$.c1 = toByteArray_0;
  _.$_$.d1 = writeFully_0;
  _.$_$.e1 = writeText;
  _.$_$.f1 = get_ByteArrayPool;
  _.$_$.g1 = DefaultPool;
  _.$_$.h1 = NoPoolImpl;
  _.$_$.i1 = ByteChannel;
  _.$_$.j1 = ByteReadChannel;
  _.$_$.k1 = ByteReadChannel_1;
  _.$_$.l1 = ClosedByteChannelException;
  _.$_$.m1 = WriterScope;
  _.$_$.n1 = attachJob;
  _.$_$.o1 = attachWriterJob;
  _.$_$.p1 = cancel_0;
  _.$_$.q1 = close_0;
  _.$_$.r1 = counted;
  _.$_$.s1 = invokeOnCompletion;
  _.$_$.t1 = ioDispatcher;
  _.$_$.u1 = readText;
  _.$_$.v1 = rethrowCloseCauseIfNeeded;
  _.$_$.w1 = writer_0;
  _.$_$.x1 = writer;
  //endregion
  return _;
}));

//# sourceMappingURL=ktor-ktor-io.js.map
