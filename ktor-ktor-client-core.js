(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-coroutines-core.js', './ktor-ktor-utils.js', './kotlinx-atomicfu.js', './ktor-ktor-events.js', './ktor-ktor-io.js', './ktor-ktor-http.js', './kotlinx-io-kotlinx-io-core.js', './ktor-ktor-http-cio.js', './ktor-ktor-websockets.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-coroutines-core.js'), require('./ktor-ktor-utils.js'), require('./kotlinx-atomicfu.js'), require('./ktor-ktor-events.js'), require('./ktor-ktor-io.js'), require('./ktor-ktor-http.js'), require('./kotlinx-io-kotlinx-io-core.js'), require('./ktor-ktor-http-cio.js'), require('./ktor-ktor-websockets.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['kotlinx-coroutines-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'kotlinx-coroutines-core' was not found. Please, check whether 'kotlinx-coroutines-core' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-utils'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-utils' was not found. Please, check whether 'ktor-ktor-utils' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['kotlinx-atomicfu'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'kotlinx-atomicfu' was not found. Please, check whether 'kotlinx-atomicfu' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-events'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-events' was not found. Please, check whether 'ktor-ktor-events' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-io'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-io' was not found. Please, check whether 'ktor-ktor-io' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-http'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-http' was not found. Please, check whether 'ktor-ktor-http' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-core'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'kotlinx-io-kotlinx-io-core' was not found. Please, check whether 'kotlinx-io-kotlinx-io-core' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-http-cio'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-http-cio' was not found. Please, check whether 'ktor-ktor-http-cio' is loaded prior to 'ktor-ktor-client-core'.");
    }
    if (typeof globalThis['ktor-ktor-websockets'] === 'undefined') {
      throw new Error("Error loading module 'ktor-ktor-client-core'. Its dependency 'ktor-ktor-websockets' was not found. Please, check whether 'ktor-ktor-websockets' is loaded prior to 'ktor-ktor-client-core'.");
    }
    globalThis['ktor-ktor-client-core'] = factory(typeof globalThis['ktor-ktor-client-core'] === 'undefined' ? {} : globalThis['ktor-ktor-client-core'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-coroutines-core'], globalThis['ktor-ktor-utils'], globalThis['kotlinx-atomicfu'], globalThis['ktor-ktor-events'], globalThis['ktor-ktor-io'], globalThis['ktor-ktor-http'], globalThis['kotlinx-io-kotlinx-io-core'], globalThis['ktor-ktor-http-cio'], globalThis['ktor-ktor-websockets']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core, kotlin_io_ktor_ktor_utils, kotlin_org_jetbrains_kotlinx_atomicfu, kotlin_io_ktor_ktor_events, kotlin_io_ktor_ktor_io, kotlin_io_ktor_ktor_http, kotlin_org_jetbrains_kotlinx_kotlinx_io_core, kotlin_io_ktor_ktor_http_cio, kotlin_io_ktor_ktor_websockets) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var Job$Key$instance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j;
  var ensureNotNull = kotlin_kotlin.$_$.zg;
  var protoOf = kotlin_kotlin.$_$.fc;
  var objectCreate = kotlin_kotlin.$_$.ec;
  var CancellationException = kotlin_kotlin.$_$.v8;
  var CancellationException$CancellationException_init_$Create$ = kotlin_kotlin.$_$.z3;
  var cancel = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.n1;
  var CoroutineImpl = kotlin_kotlin.$_$.o9;
  var THROW_CCE = kotlin_kotlin.$_$.hg;
  var PipelineContext = kotlin_io_ktor_ktor_utils.$_$.m;
  var toString = kotlin_kotlin.$_$.jc;
  var getKClassFromExpression = kotlin_kotlin.$_$.yc;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.r4;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.w8;
  var initMetadataForLambda = kotlin_kotlin.$_$.mb;
  var VOID = kotlin_kotlin.$_$.c;
  var constructCallableReference = kotlin_kotlin.$_$.ya;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.jb;
  var atomic$boolean$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.b;
  var Job = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.k1;
  var AttributesJsFn = kotlin_io_ktor_ktor_utils.$_$.s;
  var Events = kotlin_io_ktor_ktor_events.$_$.b;
  var AttributeKey = kotlin_io_ktor_ktor_utils.$_$.r;
  var AutoCloseable = kotlin_kotlin.$_$.qf;
  var isInterface = kotlin_kotlin.$_$.wb;
  var CoroutineScope = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.i1;
  var initMetadataForClass = kotlin_kotlin.$_$.hb;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.r3;
  var PlatformUtils$getInstance = kotlin_io_ktor_ktor_utils.$_$.a;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.gc;
  var staticInitializationFailure = kotlin_kotlin.$_$.r9;
  var ByteReadChannel = kotlin_io_ktor_ktor_io.$_$.k1;
  var PrimitiveClasses$getInstance = kotlin_kotlin.$_$.s2;
  var arrayOf = kotlin_kotlin.$_$.vg;
  var createKType = kotlin_kotlin.$_$.xc;
  var TypeInfo = kotlin_io_ktor_ktor_utils.$_$.p;
  var initMetadataForCompanion = kotlin_kotlin.$_$.ib;
  var instanceOf = kotlin_io_ktor_ktor_utils.$_$.q;
  var NullBody$instance = kotlin_io_ktor_ktor_http.$_$.a;
  var equals = kotlin_kotlin.$_$.ab;
  var cancel_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.p1;
  var throwUninitializedPropertyAccessException = kotlin_kotlin.$_$.t9;
  var IllegalStateException = kotlin_kotlin.$_$.bg;
  var IllegalStateException$IllegalStateException_init_$Init$ = kotlin_kotlin.$_$.p4;
  var captureStack = kotlin_kotlin.$_$.qa;
  var defineProp = kotlin_kotlin.$_$.za;
  var UnsupportedOperationException = kotlin_kotlin.$_$.tg;
  var UnsupportedOperationException$UnsupportedOperationException_init_$Init$ = kotlin_kotlin.$_$.d5;
  var trimIndent = kotlin_kotlin.$_$.jf;
  var ByteReadChannel_0 = kotlin_io_ktor_ktor_io.$_$.j1;
  var contentLength = kotlin_io_ktor_ktor_http.$_$.q1;
  var fromInt = kotlin_kotlin.$_$.ba;
  var readBuffer = kotlin_io_ktor_ktor_io.$_$.h;
  var readByteArray = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.k;
  var IllegalStateException$IllegalStateException_init_$Init$_0 = kotlin_kotlin.$_$.q4;
  var initMetadataForInterface = kotlin_kotlin.$_$.lb;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.gh;
  var GlobalScope$instance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.i;
  var writer = kotlin_io_ktor_ktor_io.$_$.w1;
  var OutgoingContent$WriteChannelContent = kotlin_io_ktor_ktor_http.$_$.x;
  var OutgoingContent$ReadChannelContent = kotlin_io_ktor_ktor_http.$_$.w;
  var ByteReadChannel$Companion$getInstance = kotlin_io_ktor_ktor_io.$_$.c;
  var OutgoingContent$NoContent = kotlin_io_ktor_ktor_http.$_$.u;
  var OutgoingContent$ProtocolUpgrade = kotlin_io_ktor_ktor_http.$_$.v;
  var OutgoingContent$ByteArrayContent = kotlin_io_ktor_ktor_http.$_$.s;
  var OutgoingContent$ContentWrapper = kotlin_io_ktor_ktor_http.$_$.t;
  var WriterScope = kotlin_io_ktor_ktor_io.$_$.m1;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.n4;
  var OutgoingContent = kotlin_io_ktor_ktor_http.$_$.y;
  var get_job = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.r1;
  var async = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.m1;
  var emptySet = kotlin_kotlin.$_$.y6;
  var HttpHeaders$getInstance = kotlin_io_ktor_ktor_http.$_$.i;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.i3;
  var UnsafeHeaderException = kotlin_io_ktor_ktor_http.$_$.k1;
  var CancellationException$CancellationException_init_$Create$_0 = kotlin_kotlin.$_$.x3;
  var CoroutineName = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.g1;
  var getKClass = kotlin_kotlin.$_$.zc;
  var getStarKTypeProjection = kotlin_kotlin.$_$.ad;
  var ioDispatcher = kotlin_io_ktor_ktor_io.$_$.t1;
  var SilentSupervisor = kotlin_io_ktor_ktor_utils.$_$.u;
  var atomic$int$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.e;
  var lazy = kotlin_kotlin.$_$.fh;
  var KProperty1 = kotlin_kotlin.$_$.ed;
  var getPropertyCallableRef = kotlin_kotlin.$_$.eb;
  var CompletableJob = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.d1;
  var KtMutableMap = kotlin_kotlin.$_$.t5;
  var createInvariantKTypeProjection = kotlin_kotlin.$_$.vc;
  var setOf = kotlin_kotlin.$_$.c8;
  var get = kotlin_kotlin.$_$.k9;
  var fold = kotlin_kotlin.$_$.j9;
  var minusKey = kotlin_kotlin.$_$.l9;
  var plus = kotlin_kotlin.$_$.n9;
  var CoroutineContext$Element = kotlin_kotlin.$_$.m9;
  var equals_0 = kotlin_kotlin.$_$.qd;
  var joinToString = kotlin_kotlin.$_$.j7;
  var listOf = kotlin_kotlin.$_$.r7;
  var CaseInsensitiveSet$CaseInsensitiveSet_init_$Create$ = kotlin_io_ktor_ktor_utils.$_$.e;
  var PipelinePhase = kotlin_io_ktor_ktor_utils.$_$.n;
  var isSuspendFunction = kotlin_kotlin.$_$.zb;
  var initMetadataForObject = kotlin_kotlin.$_$.nb;
  var get_isTraceEnabled = kotlin_io_ktor_ktor_utils.$_$.l;
  var MalformedInputException = kotlin_io_ktor_ktor_io.$_$.p;
  var Unit = kotlin_kotlin.$_$.sg;
  var KtorSimpleLogger = kotlin_io_ktor_ktor_utils.$_$.k;
  var ContentType$Application$getInstance = kotlin_io_ktor_ktor_http.$_$.b;
  var toLong = kotlin_kotlin.$_$.cf;
  var contentType = kotlin_io_ktor_ktor_http.$_$.r1;
  var isByteArray = kotlin_kotlin.$_$.qb;
  var ContentType$Text$getInstance = kotlin_io_ktor_ktor_http.$_$.f;
  var TextContent = kotlin_io_ktor_ktor_http.$_$.d1;
  var copyTo = kotlin_io_ktor_ktor_io.$_$.e;
  var rethrowCloseCauseIfNeeded = kotlin_io_ktor_ktor_io.$_$.v1;
  var ContentType$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.c;
  var ContentType$MultiPart$getInstance = kotlin_io_ktor_ktor_http.$_$.e;
  var CIOMultipartDataBase = kotlin_io_ktor_ktor_http_cio.$_$.a;
  var MultiPartData = kotlin_io_ktor_ktor_http.$_$.q;
  var cancel_1 = kotlin_io_ktor_ktor_io.$_$.p1;
  var HttpStatusCode = kotlin_io_ktor_ktor_http.$_$.g1;
  var ByteChannel = kotlin_io_ktor_ktor_io.$_$.i1;
  var writer_0 = kotlin_io_ktor_ktor_io.$_$.x1;
  var invokeOnCompletion = kotlin_io_ktor_ktor_io.$_$.s1;
  var attachJob = kotlin_io_ktor_ktor_io.$_$.n1;
  var attachWriterJob = kotlin_io_ktor_ktor_io.$_$.o1;
  var toByteArray = kotlin_io_ktor_ktor_io.$_$.m;
  var Source = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.h;
  var readText = kotlin_io_ktor_ktor_io.$_$.u1;
  var toInt = kotlin_kotlin.$_$.af;
  var reversed = kotlin_kotlin.$_$.b8;
  var Attributes = kotlin_io_ktor_ktor_utils.$_$.t;
  var LinkedHashSet$LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.u3;
  var Charsets$getInstance = kotlin_io_ktor_ktor_io.$_$.b;
  var toList = kotlin_kotlin.$_$.j8;
  var sortedWith = kotlin_kotlin.$_$.f8;
  var Collection = kotlin_kotlin.$_$.i5;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.c4;
  var charSequenceLength = kotlin_kotlin.$_$.va;
  var get_name = kotlin_io_ktor_ktor_io.$_$.t;
  var roundToInt = kotlin_kotlin.$_$.lc;
  var firstOrNull = kotlin_kotlin.$_$.b7;
  var FunctionAdapter = kotlin_kotlin.$_$.ma;
  var Comparator = kotlin_kotlin.$_$.uf;
  var hashCode = kotlin_kotlin.$_$.gb;
  var compareValues = kotlin_kotlin.$_$.t8;
  var charset = kotlin_io_ktor_ktor_http.$_$.p1;
  var withCharset = kotlin_io_ktor_ktor_http.$_$.f2;
  var charset_0 = kotlin_io_ktor_ktor_http.$_$.o1;
  var readText_0 = kotlin_io_ktor_ktor_io.$_$.y;
  var HttpStatusCode$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.l;
  var listOf_0 = kotlin_kotlin.$_$.q7;
  var plus_0 = kotlin_kotlin.$_$.x7;
  var ArrayList$ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.h3;
  var checkIndexOverflow = kotlin_kotlin.$_$.b6;
  var get_lastIndex = kotlin_kotlin.$_$.n7;
  var get_authority = kotlin_io_ktor_ktor_http.$_$.n1;
  var takeFrom = kotlin_io_ktor_ktor_http.$_$.e2;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.h;
  var substringBefore = kotlin_kotlin.$_$.qe;
  var isSecure = kotlin_io_ktor_ktor_http.$_$.y1;
  var HttpMethod$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.j;
  var setOf_0 = kotlin_kotlin.$_$.d8;
  var EventDefinition = kotlin_io_ktor_ktor_events.$_$.a;
  var KFunctionImpl = kotlin_kotlin.$_$.uc;
  var initMetadataForFunctionReference = kotlin_kotlin.$_$.kb;
  var SupervisorJob = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.l1;
  var cancel_2 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.q1;
  var Random$Default$getInstance = kotlin_kotlin.$_$.r2;
  var delay = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.l;
  var toLongOrNull = kotlin_kotlin.$_$.bf;
  var multiply = kotlin_kotlin.$_$.ea;
  var toNumber = kotlin_kotlin.$_$.la;
  var numberToLong = kotlin_kotlin.$_$.ga;
  var add = kotlin_kotlin.$_$.w9;
  var Result$Companion$instance = kotlin_kotlin.$_$.y2;
  var Result$__init__impl__6qmjmw = kotlin_kotlin.$_$.p;
  var createFailure = kotlin_kotlin.$_$.yg;
  var Result$exceptionOrNull_impl_zaq091 = kotlin_kotlin.$_$.q;
  var toString_0 = kotlin_kotlin.$_$.jh;
  var trimMargin = kotlin_kotlin.$_$.kf;
  var IOException = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.g;
  var IOException$IOException_init_$Init$ = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.d;
  var CopyableThrowable = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.e1;
  var isWebsocket = kotlin_io_ktor_ktor_http.$_$.z1;
  var launch = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.s1;
  var Duration$Companion$getInstance = kotlin_kotlin.$_$.t2;
  var DurationUnit$MILLISECONDS$getInstance = kotlin_kotlin.$_$.d2;
  var toDuration = kotlin_kotlin.$_$.of;
  var delay_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.m;
  var KProperty0 = kotlin_kotlin.$_$.dd;
  var Exception = kotlin_kotlin.$_$.zf;
  var createKTypeParameter = kotlin_kotlin.$_$.wc;
  var NullBody = kotlin_io_ktor_ktor_http.$_$.r;
  var WebSocketSession = kotlin_io_ktor_ktor_websockets.$_$.o;
  var DefaultWebSocketSession = kotlin_io_ktor_ktor_websockets.$_$.k;
  var generateNonce = kotlin_io_ktor_ktor_utils.$_$.c1;
  var Base64$Default$getInstance = kotlin_kotlin.$_$.j2;
  var HeadersBuilder = kotlin_io_ktor_ktor_http.$_$.f1;
  var emptyList = kotlin_kotlin.$_$.w6;
  var addAll = kotlin_kotlin.$_$.x5;
  var parseWebSocketExtensions = kotlin_io_ktor_ktor_websockets.$_$.q;
  var WebSocketExtensionsConfig = kotlin_io_ktor_ktor_websockets.$_$.m;
  var WebSocketChannelsConfig = kotlin_io_ktor_ktor_websockets.$_$.l;
  var WebSocketChannelsConfig$Companion$getInstance = kotlin_io_ktor_ktor_websockets.$_$.d;
  var DefaultWebSocketSession_0 = kotlin_io_ktor_ktor_websockets.$_$.j;
  var IllegalStateException$IllegalStateException_init_$Init$_1 = kotlin_kotlin.$_$.s4;
  var KtList = kotlin_kotlin.$_$.n5;
  var WebSocketExtension = kotlin_io_ktor_ktor_websockets.$_$.n;
  var URLBuilder = kotlin_io_ktor_ktor_http.$_$.j1;
  var takeFrom_0 = kotlin_io_ktor_ktor_http.$_$.d2;
  var appendAll = kotlin_io_ktor_ktor_utils.$_$.b1;
  var putAll = kotlin_io_ktor_ktor_utils.$_$.e1;
  var set = kotlin_io_ktor_ktor_http.$_$.b2;
  var GMTDate = kotlin_io_ktor_ktor_utils.$_$.h;
  var Pipeline = kotlin_io_ktor_ktor_utils.$_$.o;
  var formUrlEncode = kotlin_io_ktor_ktor_http.$_$.u1;
  var toByteArray_0 = kotlin_io_ktor_ktor_io.$_$.c1;
  var Buffer = kotlin_org_jetbrains_kotlinx_kotlinx_io_core.$_$.f;
  var writeFully = kotlin_io_ktor_ktor_io.$_$.d1;
  var writeFully_0 = kotlin_io_ktor_ktor_io.$_$.n;
  var copyTo_0 = kotlin_io_ktor_ktor_io.$_$.f;
  var closeFinally = kotlin_kotlin.$_$.wg;
  var close = kotlin_io_ktor_ktor_io.$_$.q1;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.c6;
  var BytePacketBuilder = kotlin_io_ktor_ktor_io.$_$.u;
  var writeText = kotlin_io_ktor_ktor_io.$_$.e1;
  var build = kotlin_io_ktor_ktor_io.$_$.w;
  var PartData$BinaryChannelItem = kotlin_io_ktor_ktor_http.$_$.z;
  var PartData$FormItem = kotlin_io_ktor_ktor_http.$_$.c1;
  var PartData$BinaryItem = kotlin_io_ktor_ktor_http.$_$.a1;
  var PartData$FileItem = kotlin_io_ktor_ktor_http.$_$.b1;
  var toString_1 = kotlin_kotlin.$_$.df;
  var take = kotlin_kotlin.$_$.te;
  var writePacket = kotlin_io_ktor_ktor_io.$_$.o;
  var Headers$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.h;
  var get_remaining = kotlin_io_ktor_ktor_io.$_$.z;
  var isNumber = kotlin_kotlin.$_$.xb;
  var getStringHashCode = kotlin_kotlin.$_$.fb;
  var quote = kotlin_io_ktor_ktor_http.$_$.a2;
  var isQuoted = kotlin_io_ktor_ktor_http.$_$.x1;
  var ByteReadPacket = kotlin_io_ktor_ktor_io.$_$.v;
  var decode = kotlin_io_ktor_ktor_io.$_$.q;
  var Result$__get_value__impl__988e58 = kotlin_kotlin.$_$.s;
  var Result$__get_isFailure__impl__57ml9p = kotlin_kotlin.$_$.r;
  var get_ByteArrayPool = kotlin_io_ktor_ktor_io.$_$.f1;
  var readAvailable = kotlin_io_ktor_ktor_io.$_$.g;
  var KtMutableList = kotlin_kotlin.$_$.r5;
  var HttpProtocolVersion$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.k;
  var CoroutineScope_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.h1;
  var flatten = kotlin_kotlin.$_$.d7;
  var copyToArray = kotlin_kotlin.$_$.t6;
  var await_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.k;
  var CancellationException_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.b1;
  var cancel_3 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.o1;
  var headersOf = kotlin_io_ktor_ktor_http.$_$.v1;
  var intercepted = kotlin_kotlin.$_$.z8;
  var CancellableContinuationImpl = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.a1;
  var arrayConcat = kotlin_kotlin.$_$.a;
  var DisposableHandle = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j1;
  var SafeContinuation$SafeContinuation_init_$Create$ = kotlin_kotlin.$_$.a4;
  var Error$Error_init_$Create$ = kotlin_kotlin.$_$.e4;
  var CloseReason$Codes$Companion$getInstance = kotlin_io_ktor_ktor_websockets.$_$.c;
  var CloseReason$Codes$CLOSED_ABNORMALLY$getInstance = kotlin_io_ktor_ktor_websockets.$_$.a;
  var Frame$Text$Text_init_$Create$ = kotlin_io_ktor_ktor_websockets.$_$.h;
  var Frame$Binary$Binary_init_$Create$ = kotlin_io_ktor_ktor_websockets.$_$.f;
  var CloseReason = kotlin_io_ktor_ktor_websockets.$_$.i;
  var Frame$Close$Close_init_$Create$ = kotlin_io_ktor_ktor_websockets.$_$.g;
  var CloseReason$Codes$NORMAL$getInstance = kotlin_io_ktor_ktor_websockets.$_$.b;
  var decodeToString = kotlin_kotlin.$_$.nd;
  var cancelConsumed = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.w;
  var CompletableDeferred = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.c1;
  var Channel$Factory$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.f;
  var from = kotlin_io_ktor_ktor_websockets.$_$.p;
  var send = kotlin_io_ktor_ktor_websockets.$_$.e;
  var toTypedArray = kotlin_kotlin.$_$.r8;
  var get_supportsRequestBody = kotlin_io_ktor_ktor_http.$_$.c2;
  var isEmpty = kotlin_io_ktor_ktor_http.$_$.e1;
  var atomic$ref$1 = kotlin_org_jetbrains_kotlinx_atomicfu.$_$.d;
  var isNaN_0 = kotlin_kotlin.$_$.dh;
  var encodeURLParameter = kotlin_io_ktor_ktor_http.$_$.t1;
  var get_hostWithPort = kotlin_io_ktor_ktor_http.$_$.w1;
  var URLProtocol$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.n;
  //endregion
  //region block: pre-declaration
  initMetadataForLambda(HttpClient$HttpClient$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(HttpClient$HttpClient$slambda_1, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine(HttpClient$$executeCOROUTINE$, CoroutineImpl);
  initMetadataForClass(HttpClient, 'HttpClient', VOID, VOID, [CoroutineScope, AutoCloseable], [1]);
  initMetadataForClass(HttpClientConfig, 'HttpClientConfig', HttpClientConfig);
  initMetadataForClass(HttpClientCall, 'HttpClientCall', VOID, VOID, [CoroutineScope], [0, 1]);
  initMetadataForClass(DelegatedCall, 'DelegatedCall', VOID, HttpClientCall, VOID, [0, 1]);
  initMetadataForClass(HttpResponse, 'HttpResponse', VOID, VOID, [CoroutineScope]);
  initMetadataForClass(DelegatedResponse, 'DelegatedResponse', VOID, HttpResponse);
  function get_coroutineContext() {
    return this.v3t().l1p();
  }
  initMetadataForInterface(HttpRequest_0, 'HttpRequest', VOID, VOID, [CoroutineScope]);
  initMetadataForClass(DelegatedRequest, 'DelegatedRequest', VOID, VOID, [HttpRequest_0]);
  initMetadataForCompanion(HttpClientCall$Companion);
  initMetadataForCoroutine(HttpClientCall$$bodyNullableCOROUTINE$, CoroutineImpl);
  initMetadataForClass(DoubleReceiveException, 'DoubleReceiveException', VOID, IllegalStateException);
  initMetadataForClass(NoTransformationFoundException, 'NoTransformationFoundException', VOID, UnsupportedOperationException);
  initMetadataForClass(SavedHttpResponse, 'SavedHttpResponse', VOID, HttpResponse);
  initMetadataForClass(SavedHttpCall, 'SavedHttpCall', VOID, HttpClientCall, VOID, [0, 1]);
  initMetadataForClass(SavedHttpRequest, 'SavedHttpRequest', VOID, VOID, [HttpRequest_0]);
  initMetadataForCoroutine($saveCOROUTINE$, CoroutineImpl);
  initMetadataForClass(UnsupportedContentTypeException, 'UnsupportedContentTypeException', VOID, IllegalStateException);
  initMetadataForInterface(ProgressListener, 'ProgressListener', VOID, VOID, VOID, [2]);
  initMetadataForLambda(ObservableContent$ObservableContent$getContent$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(ObservableContent, 'ObservableContent', VOID, OutgoingContent$ReadChannelContent);
  initMetadataForLambda(HttpClientEngine$HttpClientEngine$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine(HttpClientEngine$$executeWithinCallContextCOROUTINE$, CoroutineImpl);
  function get_supportedCapabilities() {
    return emptySet();
  }
  function install(client) {
    var tmp = HttpSendPipeline$Phases$getInstance().n3s_1;
    client.z3p_1.q2t(tmp, HttpClientEngine$HttpClientEngine$install$slambda_0(client, this, null));
  }
  initMetadataForInterface(HttpClientEngine, 'HttpClientEngine', VOID, VOID, [CoroutineScope, AutoCloseable], [1]);
  initMetadataForClass(HttpClientEngineBase, 'HttpClientEngineBase', VOID, VOID, [HttpClientEngine], [1]);
  initMetadataForClass(ClientEngineClosedException, 'ClientEngineClosedException', ClientEngineClosedException, IllegalStateException);
  initMetadataForInterface(HttpClientEngineCapability, 'HttpClientEngineCapability');
  initMetadataForClass(HttpClientEngineConfig, 'HttpClientEngineConfig', HttpClientEngineConfig);
  initMetadataForCompanion(KtorCallContextElement$Companion);
  initMetadataForClass(KtorCallContextElement, 'KtorCallContextElement', VOID, VOID, [CoroutineContext$Element]);
  initMetadataForLambda(AfterRenderHook$AfterRenderHook$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(AfterRenderHook, 'AfterRenderHook');
  initMetadataForLambda(AfterReceiveHook$AfterReceiveHook$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(AfterReceiveHook, 'AfterReceiveHook');
  initMetadataForLambda(BodyProgress$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(BodyProgress$lambda$slambda_1, CoroutineImpl, VOID, [1]);
  initMetadataForClass(ResponseException, 'ResponseException', VOID, IllegalStateException);
  initMetadataForClass(RedirectResponseException, 'RedirectResponseException', VOID, ResponseException);
  initMetadataForClass(ClientRequestException, 'ClientRequestException', VOID, ResponseException);
  initMetadataForClass(ServerResponseException, 'ServerResponseException', VOID, ResponseException);
  initMetadataForLambda(addDefaultResponseValidation$lambda$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(defaultTransformers$1$content$1, VOID, VOID, OutgoingContent$ByteArrayContent);
  initMetadataForClass(defaultTransformers$1$content$2, VOID, VOID, OutgoingContent$ReadChannelContent);
  initMetadataForLambda(defaultTransformers$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(defaultTransformers$slambda$defaultTransformers$slambda$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(defaultTransformers$slambda_1, CoroutineImpl, VOID, [2]);
  initMetadataForClass(HttpCallValidatorConfig, 'HttpCallValidatorConfig', HttpCallValidatorConfig);
  initMetadataForClass(ExceptionHandlerWrapper, 'ExceptionHandlerWrapper');
  initMetadataForClass(RequestExceptionHandlerWrapper, 'RequestExceptionHandlerWrapper');
  initMetadataForLambda(RequestError$RequestError$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(RequestError, 'RequestError');
  initMetadataForLambda(ReceiveError$ReceiveError$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(ReceiveError, 'ReceiveError');
  initMetadataForLambda(HttpCallValidator$lambda$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(HttpCallValidator$lambda$slambda_1, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(HttpCallValidator$lambda$slambda_3, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(HttpCallValidator$lambda$slambda_5, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine($invoke$validateResponseCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($invoke$processExceptionCOROUTINE$, CoroutineImpl);
  initMetadataForClass(HttpRequest$1, VOID, VOID, VOID, [HttpRequest_0]);
  initMetadataForClass(HttpPlainTextConfig, 'HttpPlainTextConfig', HttpPlainTextConfig);
  initMetadataForLambda(RenderRequestHook$RenderRequestHook$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(RenderRequestHook, 'RenderRequestHook');
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForLambda(HttpPlainText$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(HttpPlainText$lambda$slambda_1, CoroutineImpl, VOID, [4]);
  initMetadataForClass(HttpRedirectConfig, 'HttpRedirectConfig', HttpRedirectConfig);
  initMetadataForLambda(HttpRedirect$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine($invoke$handleCallCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(PipelineContext$proceed$ref$$invokeCOROUTINE$, CoroutineImpl);
  initMetadataForFunctionReference(SetupRequestContext$install$slambda$PipelineContext$proceed$ref, KFunctionImpl, VOID, [0]);
  initMetadataForLambda(SetupRequestContext$SetupRequestContext$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(SetupRequestContext, 'SetupRequestContext');
  initMetadataForLambda(HttpRequestLifecycle$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForClass(HttpRetryEventData, 'HttpRetryEventData');
  initMetadataForLambda(HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(HttpRequestRetryConfig, 'HttpRequestRetryConfig', HttpRequestRetryConfig);
  initMetadataForClass(HttpRetryShouldRetryContext, 'HttpRetryShouldRetryContext');
  initMetadataForClass(HttpRetryDelayContext, 'HttpRetryDelayContext');
  initMetadataForClass(HttpRetryModifyRequestContext, 'HttpRetryModifyRequestContext');
  initMetadataForLambda(HttpRequestRetry$lambda$slambda, CoroutineImpl, VOID, [3]);
  initMetadataForLambda(HttpRequestRetry$lambda$slambda_1, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine($throwOnInvalidResponseBodyCOROUTINE$, CoroutineImpl);
  initMetadataForLambda(HttpSend$Plugin$HttpSend$Plugin$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine(HttpSend$DefaultSender$$executeCOROUTINE$, CoroutineImpl);
  initMetadataForClass(HttpSend$Config, 'Config', HttpSend$Config);
  initMetadataForObject(HttpSend$Plugin, 'Plugin');
  initMetadataForInterface(Sender, 'Sender', VOID, VOID, VOID, [1]);
  initMetadataForClass(HttpSend$InterceptedSender, 'InterceptedSender', VOID, VOID, [Sender], [1]);
  initMetadataForClass(HttpSend$DefaultSender, 'DefaultSender', VOID, VOID, [Sender], [1]);
  initMetadataForClass(HttpSend, 'HttpSend');
  initMetadataForClass(SendCountExceedException, 'SendCountExceedException', VOID, IllegalStateException);
  initMetadataForCompanion(HttpTimeoutConfig$Companion);
  initMetadataForClass(HttpTimeoutConfig, 'HttpTimeoutConfig', HttpTimeoutConfig$HttpTimeoutConfig_init_$Create$);
  initMetadataForObject(HttpTimeoutCapability, 'HttpTimeoutCapability', VOID, VOID, [HttpClientEngineCapability]);
  initMetadataForClass(HttpRequestTimeoutException, 'HttpRequestTimeoutException', VOID, IOException, [CopyableThrowable]);
  initMetadataForLambda(HttpTimeout$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(applyRequestTimeout$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(SaveBodyPluginConfig, 'SaveBodyPluginConfig', SaveBodyPluginConfig);
  initMetadataForLambda(SaveBody$lambda$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForClass(HookHandler, 'HookHandler');
  initMetadataForClass(ClientPluginBuilder, 'ClientPluginBuilder');
  initMetadataForClass(ClientPluginInstance, 'ClientPluginInstance', VOID, VOID, [AutoCloseable]);
  initMetadataForLambda(SetupRequest$SetupRequest$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(SetupRequest, 'SetupRequest');
  initMetadataForClass(Send$Sender, 'Sender', VOID, VOID, [CoroutineScope], [1]);
  initMetadataForLambda(Send$Send$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(Send, 'Send');
  initMetadataForClass(ClientPluginImpl, 'ClientPluginImpl');
  initMetadataForClass(TransformResponseBodyContext, 'TransformResponseBodyContext');
  initMetadataForClass(OnRequestContext, 'OnRequestContext');
  initMetadataForLambda(RequestHook$RequestHook$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(RequestHook, 'RequestHook');
  initMetadataForLambda(TransformResponseBodyHook$TransformResponseBodyHook$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForObject(TransformResponseBodyHook, 'TransformResponseBodyHook');
  initMetadataForObject(SSECapability, 'SSECapability', VOID, VOID, [HttpClientEngineCapability]);
  initMetadataForClass(SSEClientContent, 'SSEClientContent', VOID, OutgoingContent$ContentWrapper);
  initMetadataForClass(DefaultClientWebSocketSession, 'DefaultClientWebSocketSession', VOID, VOID, [WebSocketSession, DefaultWebSocketSession], [1, 0]);
  initMetadataForClass(DelegatingClientWebSocketSession, 'DelegatingClientWebSocketSession', VOID, VOID, [WebSocketSession], [1, 0]);
  initMetadataForClass(ClientUpgradeContent, 'ClientUpgradeContent', VOID, OutgoingContent$NoContent, VOID, [1]);
  initMetadataForClass(WebSocketContent, 'WebSocketContent', WebSocketContent, ClientUpgradeContent, VOID, [1]);
  initMetadataForLambda(WebSockets$Plugin$WebSockets$Plugin$install$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForLambda(WebSockets$Plugin$WebSockets$Plugin$install$slambda_1, CoroutineImpl, VOID, [2]);
  initMetadataForClass(WebSockets$Config, 'Config', WebSockets$Config);
  initMetadataForObject(WebSockets$Plugin, 'Plugin');
  initMetadataForClass(WebSockets, 'WebSockets');
  initMetadataForObject(WebSocketExtensionsCapability, 'WebSocketExtensionsCapability', VOID, VOID, [HttpClientEngineCapability]);
  initMetadataForObject(WebSocketCapability, 'WebSocketCapability', VOID, VOID, [HttpClientEngineCapability]);
  initMetadataForClass(WebSocketException, 'WebSocketException', VOID, IllegalStateException);
  initMetadataForClass(DefaultHttpRequest, 'DefaultHttpRequest', VOID, VOID, [HttpRequest_0]);
  initMetadataForCompanion(HttpRequestBuilder$Companion);
  initMetadataForClass(HttpRequestBuilder, 'HttpRequestBuilder', HttpRequestBuilder);
  initMetadataForClass(HttpRequestData, 'HttpRequestData');
  initMetadataForClass(HttpResponseData, 'HttpResponseData');
  initMetadataForInterface(ResponseAdapter, 'ResponseAdapter');
  initMetadataForObject(HttpRequestPipeline$Phases, 'Phases');
  initMetadataForClass(HttpRequestPipeline, 'HttpRequestPipeline', HttpRequestPipeline, Pipeline, VOID, [2]);
  initMetadataForObject(HttpSendPipeline$Phases, 'Phases');
  initMetadataForClass(HttpSendPipeline, 'HttpSendPipeline', HttpSendPipeline, Pipeline, VOID, [2]);
  initMetadataForClass(FormDataContent, 'FormDataContent', VOID, OutgoingContent$ByteArrayContent);
  initMetadataForCoroutine(MultiPartFormDataContent$$writeToCOROUTINE$, CoroutineImpl);
  initMetadataForClass(MultiPartFormDataContent, 'MultiPartFormDataContent', VOID, OutgoingContent$WriteChannelContent, VOID, [1]);
  initMetadataForClass(PreparedPart, 'PreparedPart');
  initMetadataForClass(PreparedPart$InputPart, 'InputPart', VOID, PreparedPart);
  initMetadataForClass(PreparedPart$ChannelPart, 'ChannelPart', VOID, PreparedPart);
  initMetadataForClass(FormBuilder, 'FormBuilder');
  initMetadataForClass(FormPart, 'FormPart');
  initMetadataForClass(InputProvider, 'InputProvider');
  initMetadataForClass(ChannelProvider, 'ChannelProvider');
  initMetadataForClass(DefaultHttpResponse, 'DefaultHttpResponse', VOID, HttpResponse);
  initMetadataForCoroutine($bodyAsTextCOROUTINE$, CoroutineImpl);
  initMetadataForObject(HttpResponsePipeline$Phases, 'Phases');
  initMetadataForClass(HttpResponsePipeline, 'HttpResponsePipeline', HttpResponsePipeline, Pipeline, VOID, [2]);
  initMetadataForObject(HttpReceivePipeline$Phases, 'Phases');
  initMetadataForClass(HttpReceivePipeline, 'HttpReceivePipeline', HttpReceivePipeline, Pipeline, VOID, [2]);
  initMetadataForClass(HttpResponseContainer, 'HttpResponseContainer');
  initMetadataForCoroutine(HttpStatement$$fetchResponseCOROUTINE$, CoroutineImpl);
  initMetadataForClass(HttpStatement, 'HttpStatement', VOID, VOID, VOID, [1, 0, 2]);
  initMetadataForLambda(observable$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(HttpResponseReceiveFail, 'HttpResponseReceiveFail');
  initMetadataForObject(EmptyContent, 'EmptyContent', VOID, OutgoingContent$NoContent);
  initMetadataForCompanion(FetchOptions$Companion);
  initMetadataForClass(FetchOptions, 'FetchOptions');
  initMetadataForObject(Js, 'Js');
  initMetadataForClass(JsClientEngineConfig, 'JsClientEngineConfig', JsClientEngineConfig, HttpClientEngineConfig);
  initMetadataForClass(JsClientEngine$createWebSocket$headers_capturingHack$1);
  initMetadataForCoroutine(JsClientEngine$$executeCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(JsClientEngine$$createWebSocketCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine(JsClientEngine$$executeWebSocketRequestCOROUTINE$, CoroutineImpl);
  initMetadataForClass(JsClientEngine, 'JsClientEngine', VOID, HttpClientEngineBase, VOID, [1, 2]);
  initMetadataForClass(sam$kotlinx_coroutines_DisposableHandle$0, 'sam$kotlinx_coroutines_DisposableHandle$0', VOID, VOID, [DisposableHandle, FunctionAdapter]);
  initMetadataForLambda(channelFromStream$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0, 'sam$kotlinx_coroutines_DisposableHandle$0', VOID, VOID, [DisposableHandle, FunctionAdapter]);
  initMetadataForLambda(JsWebSocketSession$JsWebSocketSession$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForClass(JsWebSocketSession, 'JsWebSocketSession', VOID, VOID, [DefaultWebSocketSession], [0, 1]);
  initMetadataForLambda(getBodyBytes$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine($toRawCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($getBodyBytesCOROUTINE$, CoroutineImpl);
  initMetadataForClass(engines$Node, 'Node');
  initMetadataForClass(engines$iterator$1);
  initMetadataForObject(engines, 'engines');
  initMetadataForClass(EngineEntry, 'EngineEntry');
  initMetadataForClass(ProxyConfig, 'ProxyConfig', ProxyConfig$ProxyConfig_init_$Create$);
  initMetadataForObject(ProxyBuilder, 'ProxyBuilder');
  initMetadataForClass(ConnectTimeoutException, 'ConnectTimeoutException', VOID, IOException);
  initMetadataForClass(InterruptedIOException, 'InterruptedIOException', VOID, IOException);
  initMetadataForClass(SocketTimeoutException, 'SocketTimeoutException', VOID, InterruptedIOException);
  //endregion
  function HttpClient$HttpClient_init_$Init$(engine, userConfig, manageEngine, $this) {
    HttpClient.call($this, engine, userConfig);
    $this.t3p_1 = manageEngine;
    if ($this.t3p_1) {
      if (engine instanceof HttpClientEngineBase) {
        engine.h3q_1.atomicfu$incrementAndGet();
      }
      ensureNotNull($this.w3p_1.m9(Job$Key$instance)).n1q(HttpClient$HttpClient$_init_$lambda_3ne4h3(engine));
    }
    return $this;
  }
  function HttpClient$HttpClient_init_$Create$(engine, userConfig, manageEngine) {
    return HttpClient$HttpClient_init_$Init$(engine, userConfig, manageEngine, objectCreate(protoOf(HttpClient)));
  }
  function HttpClient$HttpClient$_init_$lambda_3ne4h3($engine) {
    return function (cause) {
      var tmp;
      if (!($engine instanceof HttpClientEngineBase)) {
        tmp = true;
      } else {
        tmp = $engine.h3q_1.atomicfu$decrementAndGet() <= 0;
      }
      var shouldClose = tmp;
      if (shouldClose) {
        if (cause == null) {
          $engine.j4();
        } else {
          var tmp0_elvis_lhs = cause instanceof CancellationException ? cause : null;
          cancel($engine, tmp0_elvis_lhs == null ? CancellationException$CancellationException_init_$Create$('Client scope is canceled', cause) : tmp0_elvis_lhs);
        }
      }
      return Unit$instance;
    };
  }
  function HttpClient$HttpClient$slambda(this$0, resultContinuation) {
    this.s3q_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpClient$HttpClient$slambda).v3q = function ($this$intercept, call, $completion) {
    return this.w3q($this$intercept, call, $completion).h9();
  };
  protoOf(HttpClient$HttpClient$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3q(tmp_0, tmp_1, $completion);
  };
  protoOf(HttpClient$HttpClient$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            if (!(this.u3q_1 instanceof HttpClientCall)) {
              var message = 'Error: HttpClientCall expected, but found ' + toString(this.u3q_1) + '(' + toString(getKClassFromExpression(this.u3q_1)) + ').';
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            }

            this.z8_1 = 1;
            suspendResult = this.s3q_1.a3q_1.l2t(Unit$instance, this.u3q_1.c3r(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var response = suspendResult;
            this.u3q_1.d3r(response);
            this.z8_1 = 2;
            suspendResult = this.t3q_1.q2s(this.u3q_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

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
  protoOf(HttpClient$HttpClient$slambda).w3q = function ($this$intercept, call, completion) {
    var i = new HttpClient$HttpClient$slambda(this.s3q_1, completion);
    i.t3q_1 = $this$intercept;
    i.u3q_1 = call;
    return i;
  };
  function HttpClient$HttpClient$slambda_0(this$0, resultContinuation) {
    var i = new HttpClient$HttpClient$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$intercept, call, $completion) {
      return i.v3q($this$intercept, call, $completion);
    }, 2);
  }
  function HttpClient$HttpClient$lambda($this$install) {
    defaultTransformers($this$install);
    return Unit$instance;
  }
  function HttpClient$HttpClient$slambda_1(this$0, resultContinuation) {
    this.m3r_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpClient$HttpClient$slambda_1).q3r = function ($this$intercept, it, $completion) {
    return this.r3r($this$intercept, it, $completion).h9();
  };
  protoOf(HttpClient$HttpClient$slambda_1).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.q3r(tmp_0, tmp_1 instanceof HttpResponseContainer ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpClient$HttpClient$slambda_1).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            this.a9_1 = 2;
            this.z8_1 = 1;
            suspendResult = this.n3r_1.r2s(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.p3r_1 = suspendResult;
            this.a9_1 = 3;
            this.z8_1 = 4;
            continue $sm;
          case 2:
            this.a9_1 = 3;
            if (this.c9_1 instanceof Error) {
              var cause = this.c9_1;
              this.m3r_1.d3q_1.z3a(get_HttpResponseReceiveFailed(), new HttpResponseReceiveFail(this.n3r_1.m2t_1.c3r(), cause));
              throw cause;
            } else {
              throw this.c9_1;
            }

          case 3:
            throw this.c9_1;
          case 4:
            this.a9_1 = 3;
            return Unit$instance;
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
  protoOf(HttpClient$HttpClient$slambda_1).r3r = function ($this$intercept, it, completion) {
    var i = new HttpClient$HttpClient$slambda_1(this.m3r_1, completion);
    i.n3r_1 = $this$intercept;
    i.o3r_1 = it;
    return i;
  };
  function HttpClient$HttpClient$slambda_2(this$0, resultContinuation) {
    var i = new HttpClient$HttpClient$slambda_1(this$0, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.q3r($this$intercept, it, $completion);
    }, 2);
  }
  function HttpClient$$executeCOROUTINE$(_this__u8e3s4, builder, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.a3s_1 = _this__u8e3s4;
    this.b3s_1 = builder;
  }
  protoOf(HttpClient$$executeCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.a3s_1.d3q_1.z3a(get_HttpRequestCreated(), this.b3s_1);
            this.z8_1 = 1;
            suspendResult = this.a3s_1.x3p_1.l2t(this.b3s_1, this.b3s_1.f3s_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return suspendResult instanceof HttpClientCall ? suspendResult : THROW_CCE();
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
  function HttpClient(engine, userConfig) {
    userConfig = userConfig === VOID ? new HttpClientConfig() : userConfig;
    this.r3p_1 = engine;
    this.s3p_1 = userConfig;
    this.t3p_1 = false;
    this.u3p_1 = atomic$boolean$1(false);
    this.v3p_1 = Job(this.r3p_1.l1p().m9(Job$Key$instance));
    this.w3p_1 = this.r3p_1.l1p().og(this.v3p_1);
    this.x3p_1 = new HttpRequestPipeline();
    this.y3p_1 = new HttpResponsePipeline();
    this.z3p_1 = new HttpSendPipeline();
    this.a3q_1 = new HttpReceivePipeline();
    this.b3q_1 = AttributesJsFn(true);
    this.c3q_1 = this.r3p_1.i3s();
    this.d3q_1 = new Events();
    this.e3q_1 = new HttpClientConfig();
    this.r3p_1.j3s(this);
    var tmp = HttpSendPipeline$Phases$getInstance().o3s_1;
    this.z3p_1.q2t(tmp, HttpClient$HttpClient$slambda_0(this, null));
    // Inline function 'kotlin.with' call
    var $this$with = this.s3p_1;
    this.e3q_1.x3s(get_HttpRequestLifecycle());
    this.e3q_1.x3s(get_BodyProgress());
    this.e3q_1.x3s(get_SaveBody());
    if ($this$with.u3s_1) {
      this.e3q_1.y3s('DefaultTransformers', HttpClient$HttpClient$lambda);
    }
    this.e3q_1.x3s(HttpSend$Plugin$getInstance());
    this.e3q_1.x3s(get_HttpCallValidator());
    if ($this$with.t3s_1) {
      this.e3q_1.x3s(get_HttpRedirect());
    }
    this.e3q_1.z3s($this$with);
    if ($this$with.u3s_1) {
      this.e3q_1.x3s(get_HttpPlainText());
    }
    addDefaultResponseValidation(this.e3q_1);
    this.e3q_1.j3s(this);
    var tmp_0 = HttpResponsePipeline$Phases$getInstance().a3t_1;
    this.y3p_1.q2t(tmp_0, HttpClient$HttpClient$slambda_2(this, null));
  }
  protoOf(HttpClient).l1p = function () {
    return this.w3p_1;
  };
  protoOf(HttpClient).f3t = function (builder, $completion) {
    return (new HttpClient$$executeCOROUTINE$(this, builder, $completion)).h9();
  };
  protoOf(HttpClient).j4 = function () {
    var success = this.u3p_1.atomicfu$compareAndSet(false, true);
    if (!success)
      return Unit$instance;
    var installedFeatures = this.b3q_1.n2n(get_PLUGIN_INSTALLED_LIST());
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = installedFeatures.u2n().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var plugin = installedFeatures.n2n(element instanceof AttributeKey ? element : THROW_CCE());
      if (isInterface(plugin, AutoCloseable)) {
        plugin.j4();
      }
    }
    this.v3p_1.d1w();
  };
  protoOf(HttpClient).toString = function () {
    return 'HttpClient[' + toString(this.r3p_1) + ']';
  };
  function HttpClient_0(engineFactory, block) {
    var tmp;
    if (block === VOID) {
      tmp = HttpClient$lambda;
    } else {
      tmp = block;
    }
    block = tmp;
    // Inline function 'kotlin.apply' call
    var this_0 = new HttpClientConfig();
    block(this_0);
    var config = this_0;
    var engine = engineFactory.g3t(config.s3s_1);
    return HttpClient$HttpClient_init_$Create$(engine, config, true);
  }
  function HttpClient$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function HttpClientConfig$installPlugin($this, plugin) {
    if ($this.p3s_1.q2(plugin.m1()))
      return Unit$instance;
    var tmp0 = $this.p3s_1;
    var tmp2 = plugin.m1();
    // Inline function 'kotlin.collections.set' call
    var value = HttpClientConfig$HttpClientConfig$installPlugin$lambda(plugin);
    tmp0.z2(tmp2, value);
  }
  function HttpClientConfig$HttpClientConfig$engineConfig$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function HttpClientConfig$HttpClientConfig$engine$lambda($oldConfig, $block) {
    return function (_this__u8e3s4) {
      $oldConfig(_this__u8e3s4);
      $block(_this__u8e3s4);
      return Unit$instance;
    };
  }
  function HttpClientConfig$HttpClientConfig$install$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function HttpClientConfig$HttpClientConfig$install$lambda_0($previousConfigBlock, $configure) {
    return function (_this__u8e3s4) {
      var tmp0_safe_receiver = $previousConfigBlock;
      if (tmp0_safe_receiver == null)
        null;
      else
        tmp0_safe_receiver(_this__u8e3s4);
      $configure(!(_this__u8e3s4 == null) ? _this__u8e3s4 : THROW_CCE());
      return Unit$instance;
    };
  }
  function HttpClientConfig$HttpClientConfig$installPlugin$lambda$lambda() {
    return AttributesJsFn(true);
  }
  function HttpClientConfig$HttpClientConfig$installPlugin$lambda($plugin) {
    return function (scope) {
      var tmp = get_PLUGIN_INSTALLED_LIST();
      var attributes = scope.b3q_1.t2n(tmp, HttpClientConfig$HttpClientConfig$installPlugin$lambda$lambda);
      var config = ensureNotNull(scope.e3q_1.q3s_1.s2($plugin.m1()));
      var pluginData = $plugin.h3t(config);
      $plugin.i3t(pluginData, scope);
      attributes.q2n($plugin.m1(), pluginData);
      return Unit$instance;
    };
  }
  function HttpClientConfig() {
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.p3s_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.q3s_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.r3s_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
    this.s3s_1 = HttpClientConfig$HttpClientConfig$engineConfig$lambda;
    this.t3s_1 = true;
    this.u3s_1 = true;
    this.v3s_1 = false;
    this.w3s_1 = PlatformUtils$getInstance().s2p_1;
  }
  protoOf(HttpClientConfig).j3t = function (block) {
    var oldConfig = this.s3s_1;
    this.s3s_1 = HttpClientConfig$HttpClientConfig$engine$lambda(oldConfig, block);
  };
  protoOf(HttpClientConfig).k3t = function (plugin, configure) {
    var previousConfigBlock = this.q3s_1.s2(plugin.m1());
    var tmp0 = this.q3s_1;
    var tmp2 = plugin.m1();
    // Inline function 'kotlin.collections.set' call
    var value = HttpClientConfig$HttpClientConfig$install$lambda_0(previousConfigBlock, configure);
    tmp0.z2(tmp2, value);
    HttpClientConfig$installPlugin(this, plugin);
  };
  protoOf(HttpClientConfig).x3s = function (plugin, configure, $super) {
    var tmp;
    if (configure === VOID) {
      tmp = HttpClientConfig$HttpClientConfig$install$lambda;
    } else {
      tmp = configure;
    }
    configure = tmp;
    var tmp_0;
    if ($super === VOID) {
      this.k3t(plugin, configure);
      tmp_0 = Unit$instance;
    } else {
      tmp_0 = $super.k3t.call(this, plugin, configure);
    }
    return tmp_0;
  };
  protoOf(HttpClientConfig).y3s = function (key, block) {
    // Inline function 'kotlin.collections.set' call
    this.r3s_1.z2(key, block);
  };
  protoOf(HttpClientConfig).j3s = function (client) {
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = this.p3s_1.u2().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      // Inline function 'kotlin.apply' call
      element(client);
    }
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s_0 = this.r3s_1.u2().t();
    while (_iterator__ex2g4s_0.u()) {
      var element_0 = _iterator__ex2g4s_0.v();
      // Inline function 'kotlin.apply' call
      element_0(client);
    }
  };
  protoOf(HttpClientConfig).z3s = function (other) {
    this.t3s_1 = other.t3s_1;
    this.u3s_1 = other.u3s_1;
    this.v3s_1 = other.v3s_1;
    var tmp0 = this.p3s_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var map = other.p3s_1;
    tmp0.b3(map);
    var tmp0_0 = this.q3s_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var map_0 = other.q3s_1;
    tmp0_0.b3(map_0);
    var tmp0_1 = this.r3s_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var map_1 = other.r3s_1;
    tmp0_1.b3(map_1);
  };
  function replaceResponse(_this__u8e3s4, headers, content) {
    headers = headers === VOID ? _this__u8e3s4.c3r().a33() : headers;
    return new DelegatedCall(_this__u8e3s4.x3q_1, _this__u8e3s4, content, headers);
  }
  function resolveOrigin(_this__u8e3s4) {
    var $this = _this__u8e3s4;
    $l$1: do {
      $l$0: do {
        var tmp;
        if ($this instanceof DelegatedResponse) {
          $this = $this.m3t_1;
          continue $l$0;
        } else {
          tmp = $this;
        }
        return tmp;
      }
       while (false);
    }
     while (true);
  }
  var DelegatedCall$static_init_state;
  function DelegatedCall$static_init() {
    var state = DelegatedCall$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(DelegatedCall);
    }
    DelegatedCall$static_init_state = 0;
    try {
      HttpClientCall$static_init();
    } catch ($p) {
      var reason = $p;
      DelegatedCall$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function DelegatedCall(client, originCall, responseContent, responseHeaders) {
    responseHeaders = responseHeaders === VOID ? originCall.c3r().a33() : responseHeaders;
    DelegatedCall$static_init();
    HttpClientCall.call(this, client);
    this.z3q_1 = new DelegatedRequest(this, originCall.q3t());
    this.a3r_1 = new DelegatedResponse(this, originCall.c3r(), responseContent, responseHeaders);
  }
  function DelegatedResponse(call, origin, content, headers) {
    headers = headers === VOID ? origin.a33() : headers;
    HttpResponse.call(this);
    this.l3t_1 = call;
    this.m3t_1 = origin;
    this.n3t_1 = content;
    this.o3t_1 = headers;
    this.p3t_1 = this.m3t_1.l1p();
  }
  protoOf(DelegatedResponse).v3t = function () {
    return this.l3t_1;
  };
  protoOf(DelegatedResponse).a33 = function () {
    return this.o3t_1;
  };
  protoOf(DelegatedResponse).w3t = function () {
    return this.n3t_1(this.m3t_1);
  };
  protoOf(DelegatedResponse).l1p = function () {
    return this.p3t_1;
  };
  protoOf(DelegatedResponse).x3t = function () {
    return this.m3t_1.x3t();
  };
  protoOf(DelegatedResponse).y3t = function () {
    return this.m3t_1.y3t();
  };
  protoOf(DelegatedResponse).z3t = function () {
    return this.m3t_1.z3t();
  };
  protoOf(DelegatedResponse).a3u = function () {
    return this.m3t_1.a3u();
  };
  function DelegatedRequest(call, origin) {
    this.b3u_1 = origin;
    this.c3u_1 = call;
  }
  protoOf(DelegatedRequest).v3t = function () {
    return this.c3u_1;
  };
  protoOf(DelegatedRequest).l1p = function () {
    return this.b3u_1.l1p();
  };
  protoOf(DelegatedRequest).d3u = function () {
    return this.b3u_1.d3u();
  };
  protoOf(DelegatedRequest).e3u = function () {
    return this.b3u_1.e3u();
  };
  protoOf(DelegatedRequest).r3t = function () {
    return this.b3u_1.r3t();
  };
  protoOf(DelegatedRequest).r1b = function () {
    return this.b3u_1.r1b();
  };
  protoOf(DelegatedRequest).a33 = function () {
    return this.b3u_1.a33();
  };
  var HttpClientCall$Companion$instance;
  function HttpClientCall$Companion$getInstance() {
    HttpClientCall$static_init();
    return HttpClientCall$Companion$instance;
  }
  var HttpClientCall$static_init_state;
  function HttpClientCall$static_init() {
    var state = HttpClientCall$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpClientCall);
    }
    HttpClientCall$static_init_state = 0;
    try {
      if (HttpClientCall$Companion$instance == null)
        new HttpClientCall$Companion();
    } catch ($p) {
      var reason = $p;
      HttpClientCall$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpClientCall$HttpClientCall_init_$Init$(client, requestData, responseData, $this) {
    HttpClientCall$static_init();
    HttpClientCall.call($this, client);
    $this.z3q_1 = new DefaultHttpRequest($this, requestData);
    $this.a3r_1 = new DefaultHttpResponse($this, responseData);
    $this.r3t().s2n(HttpClientCall$Companion$getInstance().f3u_1);
    var tmp = responseData.k3u_1;
    if (!isInterface(tmp, ByteReadChannel)) {
      $this.r3t().q2n(HttpClientCall$Companion$getInstance().f3u_1, responseData.k3u_1);
    }
    return $this;
  }
  function HttpClientCall$HttpClientCall_init_$Create$(client, requestData, responseData) {
    return HttpClientCall$HttpClientCall_init_$Init$(client, requestData, responseData, objectCreate(protoOf(HttpClientCall)));
  }
  function HttpClientCall$Companion() {
    HttpClientCall$Companion$instance = this;
    // Inline function 'io.ktor.util.AttributeKey' call
    var name = 'CustomResponse';
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = PrimitiveClasses$getInstance().vb();
    var tmp_0 = !(null == null);
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(PrimitiveClasses$getInstance().vb(), arrayOf([]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.f3u_1 = new AttributeKey(name, tmp$ret$1);
  }
  function HttpClientCall$$bodyNullableCOROUTINE$(_this__u8e3s4, info, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.v3u_1 = _this__u8e3s4;
    this.w3u_1 = info;
  }
  protoOf(HttpClientCall$$bodyNullableCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 5;
            this.a9_1 = 4;
            if (instanceOf(this.v3u_1.c3r(), this.w3u_1.d2u_1))
              return this.v3u_1.c3r();
            if (!this.v3u_1.s3t() && !get_isSaved(this.v3u_1.c3r()) && !this.v3u_1.y3q_1.atomicfu$compareAndSet(false, true)) {
              throw new DoubleReceiveException(this.v3u_1);
            }

            var tmp0_elvis_lhs = this.v3u_1.r3t().o2n(HttpClientCall$Companion$getInstance().f3u_1);
            if (tmp0_elvis_lhs == null) {
              this.z8_1 = 1;
              suspendResult = this.v3u_1.t3t(this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.x3u_1 = tmp0_elvis_lhs;
              this.z8_1 = 2;
              continue $sm;
            }

          case 1:
            this.x3u_1 = suspendResult;
            this.z8_1 = 2;
            continue $sm;
          case 2:
            var responseData = this.x3u_1;
            var subject = new HttpResponseContainer(this.w3u_1, responseData);
            this.z8_1 = 3;
            suspendResult = this.v3u_1.x3q_1.y3p_1.l2t(this.v3u_1, subject, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            var this_0 = suspendResult.z3u_1;
            var tmp_0;
            if (!equals(this_0, NullBody$instance)) {
              tmp_0 = this_0;
            } else {
              tmp_0 = null;
            }

            var result = tmp_0;
            if (!(result == null) && !instanceOf(result, this.w3u_1.d2u_1)) {
              var from = getKClassFromExpression(result);
              var to = this.w3u_1.d2u_1;
              throw new NoTransformationFoundException(this.v3u_1.c3r(), from, to);
            }

            return result;
          case 4:
            this.a9_1 = 5;
            if (this.c9_1 instanceof Error) {
              var cause = this.c9_1;
              cancel_0(this.v3u_1.c3r(), 'Receive failed', cause);
              throw cause;
            } else {
              throw this.c9_1;
            }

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
  function HttpClientCall(client) {
    HttpClientCall$Companion$getInstance();
    HttpClientCall$static_init();
    this.x3q_1 = client;
    this.y3q_1 = atomic$boolean$1(false);
    this.b3r_1 = false;
  }
  protoOf(HttpClientCall).l1p = function () {
    return this.c3r().l1p();
  };
  protoOf(HttpClientCall).r3t = function () {
    return this.q3t().r3t();
  };
  protoOf(HttpClientCall).q3t = function () {
    var tmp = this.z3q_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('request');
    }
  };
  protoOf(HttpClientCall).c3r = function () {
    var tmp = this.a3r_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('response');
    }
  };
  protoOf(HttpClientCall).s3t = function () {
    return this.b3r_1;
  };
  protoOf(HttpClientCall).t3t = function ($completion) {
    return this.c3r().w3t();
  };
  protoOf(HttpClientCall).u3t = function (info, $completion) {
    return (new HttpClientCall$$bodyNullableCOROUTINE$(this, info, $completion)).h9();
  };
  protoOf(HttpClientCall).toString = function () {
    return 'HttpClientCall[' + this.q3t().e3u().toString() + ', ' + this.c3r().x3t().toString() + ']';
  };
  protoOf(HttpClientCall).d3r = function (response) {
    this.a3r_1 = response;
  };
  function DoubleReceiveException(call) {
    IllegalStateException$IllegalStateException_init_$Init$(this);
    captureStack(this, DoubleReceiveException);
    this.a3v_1 = 'Response already received: ' + call.toString();
    delete this.message;
  }
  protoOf(DoubleReceiveException).e = function () {
    return this.a3v_1;
  };
  function NoTransformationFoundException(response, from, to) {
    UnsupportedOperationException$UnsupportedOperationException_init_$Init$(this);
    captureStack(this, NoTransformationFoundException);
    this.b3v_1 = trimIndent("\n        Expected response body of the type '" + toString(to) + "' but was '" + toString(from) + "'\n        In response from `" + get_request(response).e3u().toString() + '`\n        Response status `' + response.x3t().toString() + '`\n        Response header `ContentType: ' + response.a33().p1b('Content-Type') + '` \n        Request header `Accept: ' + get_request(response).a33().p1b('Accept') + '`\n        \n        You can read how to resolve NoTransformationFoundException at FAQ: \n        https://ktor.io/docs/faq.html#no-transformation-found-exception\n    ');
    delete this.message;
  }
  protoOf(NoTransformationFoundException).e = function () {
    return this.b3v_1;
  };
  function save(_this__u8e3s4, $completion) {
    return (new $saveCOROUTINE$(_this__u8e3s4, $completion)).h9();
  }
  function SavedHttpResponse(call, body, origin) {
    HttpResponse.call(this);
    this.l3v_1 = call;
    this.m3v_1 = body;
    this.n3v_1 = origin.x3t();
    this.o3v_1 = origin.y3t();
    this.p3v_1 = origin.z3t();
    this.q3v_1 = origin.a3u();
    this.r3v_1 = origin.a33();
    this.s3v_1 = origin.l1p();
  }
  protoOf(SavedHttpResponse).v3t = function () {
    return this.l3v_1;
  };
  protoOf(SavedHttpResponse).x3t = function () {
    return this.n3v_1;
  };
  protoOf(SavedHttpResponse).y3t = function () {
    return this.o3v_1;
  };
  protoOf(SavedHttpResponse).z3t = function () {
    return this.p3v_1;
  };
  protoOf(SavedHttpResponse).a3u = function () {
    return this.q3v_1;
  };
  protoOf(SavedHttpResponse).a33 = function () {
    return this.r3v_1;
  };
  protoOf(SavedHttpResponse).l1p = function () {
    return this.s3v_1;
  };
  protoOf(SavedHttpResponse).w3t = function () {
    return ByteReadChannel_0(this.m3v_1);
  };
  var SavedHttpCall$static_init_state;
  function SavedHttpCall$static_init() {
    var state = SavedHttpCall$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(SavedHttpCall);
    }
    SavedHttpCall$static_init_state = 0;
    try {
      HttpClientCall$static_init();
    } catch ($p) {
      var reason = $p;
      SavedHttpCall$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function SavedHttpCall(client, request, response, responseBody) {
    SavedHttpCall$static_init();
    HttpClientCall.call(this, client);
    this.y3v_1 = responseBody;
    this.z3q_1 = new SavedHttpRequest(this, request);
    this.a3r_1 = new SavedHttpResponse(this, this.y3v_1, response);
    checkContentLength(contentLength(response), fromInt(this.y3v_1.length), request.d3u());
    this.z3v_1 = true;
  }
  protoOf(SavedHttpCall).s3t = function () {
    return this.z3v_1;
  };
  function SavedHttpRequest(call, origin) {
    this.a3w_1 = origin;
    this.b3w_1 = call;
  }
  protoOf(SavedHttpRequest).v3t = function () {
    return this.b3w_1;
  };
  protoOf(SavedHttpRequest).l1p = function () {
    return this.a3w_1.l1p();
  };
  protoOf(SavedHttpRequest).d3u = function () {
    return this.a3w_1.d3u();
  };
  protoOf(SavedHttpRequest).e3u = function () {
    return this.a3w_1.e3u();
  };
  protoOf(SavedHttpRequest).r3t = function () {
    return this.a3w_1.r3t();
  };
  protoOf(SavedHttpRequest).r1b = function () {
    return this.a3w_1.r1b();
  };
  protoOf(SavedHttpRequest).a33 = function () {
    return this.a3w_1.a33();
  };
  function $saveCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.k3v_1 = _this__u8e3s4;
  }
  protoOf($saveCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            if (this.k3v_1 instanceof SavedHttpCall)
              return this.k3v_1;
            this.z8_1 = 1;
            suspendResult = readBuffer(this.k3v_1.c3r().w3t(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var ARGUMENT = suspendResult;
            var responseBody = readByteArray(ARGUMENT);
            return new SavedHttpCall(this.k3v_1.x3q_1, this.k3v_1.q3t(), this.k3v_1.c3r(), responseBody);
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
  function UnsupportedContentTypeException(content) {
    IllegalStateException$IllegalStateException_init_$Init$_0('Failed to write body: ' + toString(getKClassFromExpression(content)), this);
    captureStack(this, UnsupportedContentTypeException);
  }
  function ProgressListener() {
  }
  function ObservableContent$getContent($this, delegate) {
    var tmp;
    if (delegate instanceof OutgoingContent$ContentWrapper) {
      tmp = ObservableContent$getContent($this, delegate.s3a());
    } else {
      if (delegate instanceof OutgoingContent$ByteArrayContent) {
        tmp = ByteReadChannel_0(delegate.o38());
      } else {
        if (delegate instanceof OutgoingContent$ProtocolUpgrade) {
          throw new UnsupportedContentTypeException(delegate);
        } else {
          if (delegate instanceof OutgoingContent$NoContent) {
            tmp = ByteReadChannel$Companion$getInstance().r2e_1;
          } else {
            if (delegate instanceof OutgoingContent$ReadChannelContent) {
              tmp = delegate.m3a();
            } else {
              if (delegate instanceof OutgoingContent$WriteChannelContent) {
                tmp = writer(GlobalScope$instance, $this.f3w_1, true, ObservableContent$ObservableContent$getContent$slambda_0(delegate, null)).n2e_1;
              } else {
                noWhenBranchMatchedException();
              }
            }
          }
        }
      }
    }
    return tmp;
  }
  function ObservableContent$ObservableContent$getContent$slambda($delegate, resultContinuation) {
    this.p3w_1 = $delegate;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ObservableContent$ObservableContent$getContent$slambda).o3f = function ($this$writer, $completion) {
    return this.p3f($this$writer, $completion).h9();
  };
  protoOf(ObservableContent$ObservableContent$getContent$slambda).v9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.o3f(tmp instanceof WriterScope ? tmp : THROW_CCE(), $completion);
  };
  protoOf(ObservableContent$ObservableContent$getContent$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.z8_1 = 1;
            suspendResult = this.p3w_1.o3a(this.q3w_1.i2k_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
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
  protoOf(ObservableContent$ObservableContent$getContent$slambda).p3f = function ($this$writer, completion) {
    var i = new ObservableContent$ObservableContent$getContent$slambda(this.p3w_1, completion);
    i.q3w_1 = $this$writer;
    return i;
  };
  function ObservableContent$ObservableContent$getContent$slambda_0($delegate, resultContinuation) {
    var i = new ObservableContent$ObservableContent$getContent$slambda($delegate, resultContinuation);
    return constructCallableReference(function ($this$writer, $completion) {
      return i.o3f($this$writer, $completion);
    }, 1);
  }
  function ObservableContent(delegate, callContext, listener) {
    OutgoingContent$ReadChannelContent.call(this);
    this.e3w_1 = delegate;
    this.f3w_1 = callContext;
    this.g3w_1 = listener;
  }
  protoOf(ObservableContent).m38 = function () {
    return this.e3w_1.m38();
  };
  protoOf(ObservableContent).n38 = function () {
    return this.e3w_1.n38();
  };
  protoOf(ObservableContent).a33 = function () {
    return this.e3w_1.a33();
  };
  protoOf(ObservableContent).m3a = function () {
    return observable(ObservableContent$getContent(this, this.e3w_1), this.f3w_1, this.n38(), this.g3w_1);
  };
  function get_CALL_COROUTINE() {
    _init_properties_HttpClientEngine_kt__h91z5h();
    return CALL_COROUTINE;
  }
  var CALL_COROUTINE;
  function get_CLIENT_CONFIG() {
    _init_properties_HttpClientEngine_kt__h91z5h();
    return CLIENT_CONFIG;
  }
  var CLIENT_CONFIG;
  function HttpClientEngine$install$slambda$HttpClientEngine$install$slambda$lambda($client, $response) {
    return function (it) {
      if (!(it == null)) {
        $client.d3q_1.z3a(get_HttpResponseCancelled(), $response);
      }
      return Unit$instance;
    };
  }
  function HttpClientEngine$_get_closed__camai6($this) {
    var tmp0_safe_receiver = $this.l1p().m9(Job$Key$instance);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.m1p();
    return !(tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs);
  }
  function HttpClientEngine$executeWithinCallContext($this, requestData, $completion) {
    return (new HttpClientEngine$$executeWithinCallContextCOROUTINE$($this, requestData, $completion)).h9();
  }
  function HttpClientEngine$checkExtensions($this, requestData) {
    var _iterator__ex2g4s = requestData.h3x_1.t();
    while (_iterator__ex2g4s.u()) {
      var requestedExtension = _iterator__ex2g4s.v();
      // Inline function 'kotlin.require' call
      if (!$this.i3x().i2(requestedExtension)) {
        var message = "Engine doesn't support " + toString(requestedExtension);
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
    }
  }
  function HttpClientEngine$HttpClientEngine$install$slambda($client, this$0, resultContinuation) {
    this.r3x_1 = $client;
    this.s3x_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpClientEngine$HttpClientEngine$install$slambda).v3q = function ($this$intercept, content, $completion) {
    return this.w3q($this$intercept, content, $completion).h9();
  };
  protoOf(HttpClientEngine$HttpClientEngine$install$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3q(tmp_0, tmp_1, $completion);
  };
  protoOf(HttpClientEngine$HttpClientEngine$install$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            var this_0 = new HttpRequestBuilder();
            this_0.w3x(this.t3x_1.m2t_1);
            var body = this.u3x_1;
            if (body == null) {
              this_0.f3s_1 = NullBody$instance;
              var tmp_0 = PrimitiveClasses$getInstance().vb();
              var tmp_1 = !(null == null);
              var tmp_2;
              try {
                tmp_2 = createKType(PrimitiveClasses$getInstance().vb(), arrayOf([]), false);
              } catch ($p) {
                var tmp_3;
                if ($p instanceof Error) {
                  var _unused_var__etf5q3 = $p;
                  tmp_3 = null;
                } else {
                  throw $p;
                }
                tmp_2 = tmp_3;
              }
              this_0.x3x(new TypeInfo(tmp_0, tmp_1, tmp_2));
            } else {
              if (body instanceof OutgoingContent) {
                this_0.f3s_1 = body;
                this_0.x3x(null);
              } else {
                this_0.f3s_1 = body;
                var tmp_4 = PrimitiveClasses$getInstance().vb();
                var tmp_5 = !(null == null);
                var tmp_6;
                try {
                  tmp_6 = createKType(PrimitiveClasses$getInstance().vb(), arrayOf([]), false);
                } catch ($p_0) {
                  var tmp_7;
                  if ($p_0 instanceof Error) {
                    var _unused_var__etf5q3_0 = $p_0;
                    tmp_7 = null;
                  } else {
                    throw $p_0;
                  }
                  tmp_6 = tmp_7;
                }
                this_0.x3x(new TypeInfo(tmp_4, tmp_5, tmp_6));
              }
            }

            var builder = this_0;
            this.r3x_1.d3q_1.z3a(get_HttpRequestIsReadyForSending(), builder);
            var this_1 = builder.s2y();
            this_1.g3x_1.q2n(get_CLIENT_CONFIG(), this.r3x_1.e3q_1);
            this.v3x_1 = this_1;
            validateHeaders(this.v3x_1);
            HttpClientEngine$checkExtensions(this.s3x_1, this.v3x_1);
            this.z8_1 = 1;
            suspendResult = HttpClientEngine$executeWithinCallContext(this.s3x_1, this.v3x_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var responseData = suspendResult;
            var call = HttpClientCall$HttpClientCall_init_$Create$(this.r3x_1, this.v3x_1, responseData);
            var response = call.c3r();
            this.r3x_1.d3q_1.z3a(get_HttpResponseReceived(), response);
            get_job(response.l1p()).n1q(HttpClientEngine$install$slambda$HttpClientEngine$install$slambda$lambda(this.r3x_1, response));
            this.z8_1 = 2;
            suspendResult = this.t3x_1.q2s(call, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return Unit$instance;
          case 3:
            throw this.c9_1;
        }
      } catch ($p_1) {
        var e = $p_1;
        if (this.a9_1 === 3) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpClientEngine$HttpClientEngine$install$slambda).w3q = function ($this$intercept, content, completion) {
    var i = new HttpClientEngine$HttpClientEngine$install$slambda(this.r3x_1, this.s3x_1, completion);
    i.t3x_1 = $this$intercept;
    i.u3x_1 = content;
    return i;
  };
  function HttpClientEngine$HttpClientEngine$install$slambda_0($client, this$0, resultContinuation) {
    var i = new HttpClientEngine$HttpClientEngine$install$slambda($client, this$0, resultContinuation);
    return constructCallableReference(function ($this$intercept, content, $completion) {
      return i.v3q($this$intercept, content, $completion);
    }, 2);
  }
  function HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda(this$0, $requestData, resultContinuation) {
    this.g3y_1 = this$0;
    this.h3y_1 = $requestData;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda).j3y = function ($this$async, $completion) {
    return this.n2l($this$async, $completion).h9();
  };
  protoOf(HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda).v9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.j3y(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            if (HttpClientEngine$_get_closed__camai6(this.g3y_1)) {
              throw new ClientEngineClosedException();
            }

            this.z8_1 = 1;
            suspendResult = this.g3y_1.k3y(this.h3y_1, this);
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
  protoOf(HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda).n2l = function ($this$async, completion) {
    var i = new HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda(this.g3y_1, this.h3y_1, completion);
    i.i3y_1 = $this$async;
    return i;
  };
  function HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda_0(this$0, $requestData, resultContinuation) {
    var i = new HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda(this$0, $requestData, resultContinuation);
    return constructCallableReference(function ($this$async, $completion) {
      return i.j3y($this$async, $completion);
    }, 1);
  }
  function HttpClientEngine$$executeWithinCallContextCOROUTINE$(_this__u8e3s4, requestData, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.z3w_1 = _this__u8e3s4;
    this.a3x_1 = requestData;
  }
  protoOf(HttpClientEngine$$executeWithinCallContextCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            this.z8_1 = 1;
            suspendResult = createCallContext(this.z3w_1, this.a3x_1.f3x_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var callContext = suspendResult;
            var context = callContext.og(new KtorCallContextElement(callContext));
            this.z8_1 = 2;
            suspendResult = async(this.z3w_1, context, VOID, HttpClientEngine$HttpClientEngine$executeWithinCallContext$slambda_0(this.z3w_1, this.a3x_1, null)).e1s(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return suspendResult;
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
  function HttpClientEngine() {
  }
  function validateHeaders(request) {
    _init_properties_HttpClientEngine_kt__h91z5h();
    var requestHeaders = request.d3x_1;
    var tmp0 = requestHeaders.b2q();
    var tmp2_filter_this = HttpHeaders$getInstance();
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      if (tmp2_filter_this.v32(element)) {
        destination.c1(element);
      }
    }
    var unsafeRequestHeaders = destination;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!unsafeRequestHeaders.r()) {
      throw new UnsafeHeaderException(toString(unsafeRequestHeaders));
    }
  }
  function createCallContext(_this__u8e3s4, parentJob, $completion) {
    var callJob = Job(parentJob);
    var callContext = _this__u8e3s4.l1p().og(callJob).og(get_CALL_COROUTINE());
    $l$block: {
      // Inline function 'io.ktor.client.engine.attachToUserJob' call
      // Inline function 'kotlinx.coroutines.currentCoroutineContext' call
      // Inline function 'kotlin.js.getCoroutineContext' call
      var tmp0_elvis_lhs = $completion.f9().m9(Job$Key$instance);
      var tmp;
      if (tmp0_elvis_lhs == null) {
        break $l$block;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var userJob = tmp;
      var cleanupHandler = userJob.p1q(true, VOID, createCallContext$lambda(callJob));
      callJob.n1q(createCallContext$lambda_0(cleanupHandler));
    }
    return callContext;
  }
  function createCallContext$lambda($callJob) {
    return function (cause) {
      if (cause == null)
        return Unit$instance;
      var tmp1_elvis_lhs = cause instanceof CancellationException ? cause : null;
      var cancellation = tmp1_elvis_lhs == null ? CancellationException$CancellationException_init_$Create$_0(cause.message) : tmp1_elvis_lhs;
      $callJob.u1q(cancellation);
      return Unit$instance;
    };
  }
  function createCallContext$lambda_0($cleanupHandler) {
    return function (it) {
      $cleanupHandler.w1s();
      return Unit$instance;
    };
  }
  var properties_initialized_HttpClientEngine_kt_5uiebb;
  function _init_properties_HttpClientEngine_kt__h91z5h() {
    var state = properties_initialized_HttpClientEngine_kt_5uiebb;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpClientEngine_kt_5uiebb = 0;
    try {
      CALL_COROUTINE = new CoroutineName('call-context');
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'client-config';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(HttpClientConfig);
      var tmp_0 = null instanceof HttpClientConfig;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(HttpClientConfig), arrayOf([getStarKTypeProjection()]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      CLIENT_CONFIG = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HttpClientEngine_kt_5uiebb = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpClientEngineBase$HttpClientEngineBase$dispatcher$delegate$lambda(this$0) {
    return function () {
      var tmp0_elvis_lhs = this$0.i3s().m3y_1;
      return tmp0_elvis_lhs == null ? ioDispatcher() : tmp0_elvis_lhs;
    };
  }
  function HttpClientEngineBase$HttpClientEngineBase$_get_dispatcher_$ref_iuggp9() {
    return constructCallableReference(function (p0) {
      return p0.p3y();
    }, 1, 0, 20);
  }
  function HttpClientEngineBase$HttpClientEngineBase$coroutineContext$delegate$lambda(this$0) {
    return function () {
      return SilentSupervisor().og(this$0.p3y()).og(new CoroutineName(this$0.f3q_1 + '-context'));
    };
  }
  function HttpClientEngineBase$HttpClientEngineBase$_get_coroutineContext_$ref_8q1m77() {
    return constructCallableReference(function (p0) {
      return p0.l1p();
    }, 1, 0, 21);
  }
  function HttpClientEngineBase(engineName) {
    this.f3q_1 = engineName;
    this.g3q_1 = atomic$boolean$1(false);
    this.h3q_1 = atomic$int$1(0);
    this.i3q_1 = lazy(HttpClientEngineBase$HttpClientEngineBase$dispatcher$delegate$lambda(this));
    this.j3q_1 = lazy(HttpClientEngineBase$HttpClientEngineBase$coroutineContext$delegate$lambda(this));
  }
  protoOf(HttpClientEngineBase).p3y = function () {
    var tmp0 = this.i3q_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('dispatcher', 1, tmp, HttpClientEngineBase$HttpClientEngineBase$_get_dispatcher_$ref_iuggp9(), null);
    return tmp0.n1();
  };
  protoOf(HttpClientEngineBase).l1p = function () {
    var tmp0 = this.j3q_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('coroutineContext', 1, tmp, HttpClientEngineBase$HttpClientEngineBase$_get_coroutineContext_$ref_8q1m77(), null);
    return tmp0.n1();
  };
  protoOf(HttpClientEngineBase).j4 = function () {
    if (!this.g3q_1.atomicfu$compareAndSet(false, true))
      return Unit$instance;
    var tmp = this.l1p().m9(Job$Key$instance);
    var tmp0_elvis_lhs = !(tmp == null) && isInterface(tmp, CompletableJob) ? tmp : null;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      return Unit$instance;
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    var requestJob = tmp_0;
    requestJob.d1w();
  };
  function ClientEngineClosedException(cause) {
    cause = cause === VOID ? null : cause;
    IllegalStateException$IllegalStateException_init_$Init$_0('Client already closed', this);
    captureStack(this, ClientEngineClosedException);
    this.q3y_1 = cause;
    delete this.cause;
  }
  protoOf(ClientEngineClosedException).f = function () {
    return this.q3y_1;
  };
  function get_ENGINE_CAPABILITIES_KEY() {
    _init_properties_HttpClientEngineCapability_kt__ifvyst();
    return ENGINE_CAPABILITIES_KEY;
  }
  var ENGINE_CAPABILITIES_KEY;
  var DEFAULT_CAPABILITIES;
  function HttpClientEngineCapability() {
  }
  var properties_initialized_HttpClientEngineCapability_kt_qarzcf;
  function _init_properties_HttpClientEngineCapability_kt__ifvyst() {
    var state = properties_initialized_HttpClientEngineCapability_kt_qarzcf;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpClientEngineCapability_kt_qarzcf = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'EngineCapabilities';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(KtMutableMap);
      var tmp_0 = !(null == null) && isInterface(null, KtMutableMap);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(KtMutableMap), arrayOf([createInvariantKTypeProjection(createKType(getKClass(HttpClientEngineCapability), arrayOf([getStarKTypeProjection()]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().vb(), arrayOf([]), false))]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      ENGINE_CAPABILITIES_KEY = new AttributeKey(name, tmp$ret$1);
      DEFAULT_CAPABILITIES = setOf(HttpTimeoutCapability$instance);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HttpClientEngineCapability_kt_qarzcf = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpClientEngineConfig() {
    this.l3y_1 = 4;
    this.m3y_1 = null;
    this.n3y_1 = false;
    this.o3y_1 = null;
  }
  function get_KTOR_DEFAULT_USER_AGENT() {
    _init_properties_Utils_kt__jo07cx();
    return KTOR_DEFAULT_USER_AGENT;
  }
  var KTOR_DEFAULT_USER_AGENT;
  function get_DATE_HEADERS() {
    _init_properties_Utils_kt__jo07cx();
    return DATE_HEADERS;
  }
  var DATE_HEADERS;
  var KtorCallContextElement$Companion$instance;
  var KtorCallContextElement$static_init_state;
  function KtorCallContextElement$Companion() {
  }
  function KtorCallContextElement(callContext) {
    this.r3y_1 = callContext;
  }
  protoOf(KtorCallContextElement).m1 = function () {
    return KtorCallContextElement$Companion$instance;
  };
  function callContext($completion) {
    // Inline function 'kotlinx.coroutines.currentCoroutineContext' call
    // Inline function 'kotlin.js.getCoroutineContext' call
    var tmp$ret$0 = $completion.f9();
    return ensureNotNull(tmp$ret$0.m9(KtorCallContextElement$Companion$instance)).r3y_1;
  }
  function mergeHeaders(requestHeaders, content, block) {
    _init_properties_Utils_kt__jo07cx();
    buildHeaders(mergeHeaders$lambda(requestHeaders, content)).g2q(mergeHeaders$lambda_0(block));
    var missingAgent = requestHeaders.p1b('User-Agent') == null && content.a33().p1b('User-Agent') == null;
    if (missingAgent && needUserAgent()) {
      block('User-Agent', get_KTOR_DEFAULT_USER_AGENT());
    }
    var tmp0_safe_receiver = content.m38();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.toString();
    var tmp2_elvis_lhs = tmp1_elvis_lhs == null ? content.a33().p1b('Content-Type') : tmp1_elvis_lhs;
    var type = tmp2_elvis_lhs == null ? requestHeaders.p1b('Content-Type') : tmp2_elvis_lhs;
    var tmp3_safe_receiver = content.n38();
    var tmp4_elvis_lhs = tmp3_safe_receiver == null ? null : tmp3_safe_receiver.toString();
    var tmp5_elvis_lhs = tmp4_elvis_lhs == null ? content.a33().p1b('Content-Length') : tmp4_elvis_lhs;
    var length = tmp5_elvis_lhs == null ? requestHeaders.p1b('Content-Length') : tmp5_elvis_lhs;
    if (type == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      block('Content-Type', type);
    }
    if (length == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      block('Content-Length', length);
    }
  }
  function needUserAgent() {
    _init_properties_Utils_kt__jo07cx();
    return !PlatformUtils$getInstance().m2p_1;
  }
  function mergeHeaders$lambda($requestHeaders, $content) {
    return function ($this$buildHeaders) {
      $this$buildHeaders.f2q($requestHeaders);
      $this$buildHeaders.f2q($content.a33());
      return Unit$instance;
    };
  }
  function mergeHeaders$lambda_0($block) {
    return function (key, values) {
      if (equals_0(key, 'Content-Length', true)) {
        return Unit$instance;
      }
      if (equals_0(key, 'Content-Type', true)) {
        return Unit$instance;
      }
      if (get_DATE_HEADERS().s2o(key)) {
        // Inline function 'kotlin.collections.forEach' call
        var _iterator__ex2g4s = values.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          $block(key, element);
        }
      } else {
        var separator = equals_0(key, 'Cookie', true) ? '; ' : ',';
        $block(key, joinToString(values, separator));
      }
      return Unit$instance;
    };
  }
  var properties_initialized_Utils_kt_xvi83j;
  function _init_properties_Utils_kt__jo07cx() {
    var state = properties_initialized_Utils_kt_xvi83j;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Utils_kt_xvi83j = 0;
    try {
      KTOR_DEFAULT_USER_AGENT = 'ktor-client';
      DATE_HEADERS = CaseInsensitiveSet$CaseInsensitiveSet_init_$Create$(listOf(['Date', 'Expires', 'Last-Modified', 'If-Modified-Since', 'If-Unmodified-Since']));
    } catch ($p) {
      var reason = $p;
      properties_initialized_Utils_kt_xvi83j = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_UploadProgressListenerAttributeKey() {
    _init_properties_BodyProgress_kt__s0v569();
    return UploadProgressListenerAttributeKey;
  }
  var UploadProgressListenerAttributeKey;
  function get_DownloadProgressListenerAttributeKey() {
    _init_properties_BodyProgress_kt__s0v569();
    return DownloadProgressListenerAttributeKey;
  }
  var DownloadProgressListenerAttributeKey;
  function get_BodyProgress() {
    _init_properties_BodyProgress_kt__s0v569();
    return BodyProgress;
  }
  var BodyProgress;
  var AfterRenderHook$instance;
  function AfterRenderHook$AfterRenderHook$install$slambda($handler, resultContinuation) {
    this.a3z_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(AfterRenderHook$AfterRenderHook$install$slambda).v3q = function ($this$intercept, content, $completion) {
    return this.w3q($this$intercept, content, $completion).h9();
  };
  protoOf(AfterRenderHook$AfterRenderHook$install$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3q(tmp_0, tmp_1, $completion);
  };
  protoOf(AfterRenderHook$AfterRenderHook$install$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            if (!(this.c3z_1 instanceof OutgoingContent))
              return Unit$instance;
            this.z8_1 = 1;
            suspendResult = this.a3z_1(this.b3z_1.m2t_1, this.c3z_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var tmp0_elvis_lhs = suspendResult;
            var tmp_0;
            if (tmp0_elvis_lhs == null) {
              return Unit$instance;
            } else {
              tmp_0 = tmp0_elvis_lhs;
            }

            var newContent = tmp_0;
            this.z8_1 = 2;
            suspendResult = this.b3z_1.q2s(newContent, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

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
  protoOf(AfterRenderHook$AfterRenderHook$install$slambda).w3q = function ($this$intercept, content, completion) {
    var i = new AfterRenderHook$AfterRenderHook$install$slambda(this.a3z_1, completion);
    i.b3z_1 = $this$intercept;
    i.c3z_1 = content;
    return i;
  };
  function AfterRenderHook$AfterRenderHook$install$slambda_0($handler, resultContinuation) {
    var i = new AfterRenderHook$AfterRenderHook$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, content, $completion) {
      return i.v3q($this$intercept, content, $completion);
    }, 2);
  }
  function AfterRenderHook() {
  }
  protoOf(AfterRenderHook).d3z = function (client, handler) {
    var observableContentPhase = new PipelinePhase('ObservableContent');
    client.x3p_1.n2t(HttpRequestPipeline$Phases$getInstance().h3z_1, observableContentPhase);
    client.x3p_1.q2t(observableContentPhase, AfterRenderHook$AfterRenderHook$install$slambda_0(handler, null));
  };
  protoOf(AfterRenderHook).j3z = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.d3z(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  var AfterReceiveHook$instance;
  function AfterReceiveHook$AfterReceiveHook$install$slambda($handler, resultContinuation) {
    this.s3z_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(AfterReceiveHook$AfterReceiveHook$install$slambda).v3z = function ($this$intercept, response, $completion) {
    return this.w3z($this$intercept, response, $completion).h9();
  };
  protoOf(AfterReceiveHook$AfterReceiveHook$install$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3z(tmp_0, tmp_1 instanceof HttpResponse ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(AfterReceiveHook$AfterReceiveHook$install$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 4;
            this.z8_1 = 1;
            suspendResult = this.s3z_1(this.u3z_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var newResponse = suspendResult;
            if (!(newResponse == null)) {
              this.z8_1 = 2;
              suspendResult = this.t3z_1.q2s(newResponse, this);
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
  protoOf(AfterReceiveHook$AfterReceiveHook$install$slambda).w3z = function ($this$intercept, response, completion) {
    var i = new AfterReceiveHook$AfterReceiveHook$install$slambda(this.s3z_1, completion);
    i.t3z_1 = $this$intercept;
    i.u3z_1 = response;
    return i;
  };
  function AfterReceiveHook$AfterReceiveHook$install$slambda_0($handler, resultContinuation) {
    var i = new AfterReceiveHook$AfterReceiveHook$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, response, $completion) {
      return i.v3z($this$intercept, response, $completion);
    }, 2);
  }
  function AfterReceiveHook() {
  }
  protoOf(AfterReceiveHook).x3z = function (client, handler) {
    var tmp = HttpReceivePipeline$Phases$getInstance().a40_1;
    client.a3q_1.q2t(tmp, AfterReceiveHook$AfterReceiveHook$install$slambda_0(handler, null));
  };
  protoOf(AfterReceiveHook).j3z = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.x3z(client, isSuspendFunction(tmp, 1) ? tmp : THROW_CCE());
  };
  function withObservableDownload(_this__u8e3s4, listener) {
    _init_properties_BodyProgress_kt__s0v569();
    var tmp = _this__u8e3s4.v3t();
    return replaceResponse(tmp, VOID, withObservableDownload$lambda(listener)).c3r();
  }
  function BodyProgress$lambda($this$createClientPlugin) {
    _init_properties_BodyProgress_kt__s0v569();
    $this$createClientPlugin.g40(AfterRenderHook$instance, BodyProgress$lambda$slambda_0(null));
    $this$createClientPlugin.g40(AfterReceiveHook$instance, BodyProgress$lambda$slambda_2(null));
    return Unit$instance;
  }
  function BodyProgress$lambda$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(BodyProgress$lambda$slambda).r40 = function (request, content, $completion) {
    return this.s40(request, content, $completion).h9();
  };
  protoOf(BodyProgress$lambda$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof HttpRequestBuilder ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.r40(tmp_0, tmp_1 instanceof OutgoingContent ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(BodyProgress$lambda$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        if (tmp === 0) {
          this.a9_1 = 1;
          var tmp0_elvis_lhs = this.p40_1.h3s_1.o2n(get_UploadProgressListenerAttributeKey());
          var tmp_0;
          if (tmp0_elvis_lhs == null) {
            return null;
          } else {
            tmp_0 = tmp0_elvis_lhs;
          }
          var listener = tmp_0;
          return new ObservableContent(this.q40_1, this.p40_1.g3s_1, listener);
        } else if (tmp === 1) {
          throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(BodyProgress$lambda$slambda).s40 = function (request, content, completion) {
    var i = new BodyProgress$lambda$slambda(completion);
    i.p40_1 = request;
    i.q40_1 = content;
    return i;
  };
  function BodyProgress$lambda$slambda_0(resultContinuation) {
    var i = new BodyProgress$lambda$slambda(resultContinuation);
    return constructCallableReference(function (request, content, $completion) {
      return i.r40(request, content, $completion);
    }, 2);
  }
  function BodyProgress$lambda$slambda_1(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(BodyProgress$lambda$slambda_1).c41 = function (response, $completion) {
    return this.d41(response, $completion).h9();
  };
  protoOf(BodyProgress$lambda$slambda_1).v9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.c41(tmp instanceof HttpResponse ? tmp : THROW_CCE(), $completion);
  };
  protoOf(BodyProgress$lambda$slambda_1).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        if (tmp === 0) {
          this.a9_1 = 1;
          var tmp0_elvis_lhs = this.b41_1.v3t().q3t().r3t().o2n(get_DownloadProgressListenerAttributeKey());
          var tmp_0;
          if (tmp0_elvis_lhs == null) {
            return null;
          } else {
            tmp_0 = tmp0_elvis_lhs;
          }
          var listener = tmp_0;
          return withObservableDownload(this.b41_1, listener);
        } else if (tmp === 1) {
          throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(BodyProgress$lambda$slambda_1).d41 = function (response, completion) {
    var i = new BodyProgress$lambda$slambda_1(completion);
    i.b41_1 = response;
    return i;
  };
  function BodyProgress$lambda$slambda_2(resultContinuation) {
    var i = new BodyProgress$lambda$slambda_1(resultContinuation);
    return constructCallableReference(function (response, $completion) {
      return i.c41(response, $completion);
    }, 1);
  }
  function withObservableDownload$lambda($listener) {
    return function ($this$replaceResponse) {
      return observable($this$replaceResponse.w3t(), $this$replaceResponse.l1p(), contentLength($this$replaceResponse), $listener);
    };
  }
  var properties_initialized_BodyProgress_kt_pmfrhr;
  function _init_properties_BodyProgress_kt__s0v569() {
    var state = properties_initialized_BodyProgress_kt_pmfrhr;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_BodyProgress_kt_pmfrhr = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'UploadProgressListenerAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(ProgressListener);
      var tmp_0 = !(null == null) && isInterface(null, ProgressListener);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(ProgressListener), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      UploadProgressListenerAttributeKey = new AttributeKey(name, tmp$ret$1);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_0 = 'DownloadProgressListenerAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_3 = getKClass(ProgressListener);
      var tmp_4 = !(null == null) && isInterface(null, ProgressListener);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_5;
      try {
        tmp_5 = createKType(getKClass(ProgressListener), arrayOf([]), false);
      } catch ($p_0) {
        var tmp_6;
        if ($p_0 instanceof Error) {
          var _unused_var__etf5q3_0 = $p_0;
          tmp_6 = null;
        } else {
          throw $p_0;
        }
        tmp_5 = tmp_6;
      }
      var tmp$ret$2_0 = tmp_5;
      var tmp$ret$1_0 = new TypeInfo(tmp_3, tmp_4, tmp$ret$2_0);
      DownloadProgressListenerAttributeKey = new AttributeKey(name_0, tmp$ret$1_0);
      BodyProgress = createClientPlugin('BodyProgress', BodyProgress$lambda);
    } catch ($p_1) {
      var reason = $p_1;
      properties_initialized_BodyProgress_kt_pmfrhr = 2;
      staticInitializationFailure(reason);
    }
  }
  var properties_initialized_DefaultRequest_kt_au5efk;
  function get_ValidateMark() {
    _init_properties_DefaultResponseValidation_kt__wcn8vr();
    return ValidateMark;
  }
  var ValidateMark;
  function get_LOGGER() {
    _init_properties_DefaultResponseValidation_kt__wcn8vr();
    return LOGGER;
  }
  var LOGGER;
  function addDefaultResponseValidation(_this__u8e3s4) {
    _init_properties_DefaultResponseValidation_kt__wcn8vr();
    HttpResponseValidator(_this__u8e3s4, addDefaultResponseValidation$lambda(_this__u8e3s4));
  }
  function ResponseException(response, cachedResponseText) {
    IllegalStateException$IllegalStateException_init_$Init$_0('Bad response: ' + response.toString() + '. Text: "' + cachedResponseText + '"', this);
    captureStack(this, ResponseException);
    this.e41_1 = response;
  }
  function RedirectResponseException(response, cachedResponseText) {
    ResponseException.call(this, response, cachedResponseText);
    captureStack(this, RedirectResponseException);
    this.g41_1 = 'Unhandled redirect: ' + response.v3t().q3t().d3u().l33_1 + ' ' + response.v3t().q3t().e3u().toString() + '. ' + ('Status: ' + response.x3t().toString() + '. Text: "' + cachedResponseText + '"');
    delete this.message;
  }
  protoOf(RedirectResponseException).e = function () {
    return this.g41_1;
  };
  function ClientRequestException(response, cachedResponseText) {
    ResponseException.call(this, response, cachedResponseText);
    captureStack(this, ClientRequestException);
    this.i41_1 = 'Client request(' + response.v3t().q3t().d3u().l33_1 + ' ' + response.v3t().q3t().e3u().toString() + ') ' + ('invalid: ' + response.x3t().toString() + '. Text: "' + cachedResponseText + '"');
    delete this.message;
  }
  protoOf(ClientRequestException).e = function () {
    return this.i41_1;
  };
  function ServerResponseException(response, cachedResponseText) {
    ResponseException.call(this, response, cachedResponseText);
    captureStack(this, ServerResponseException);
    this.k41_1 = 'Server error(' + response.v3t().q3t().d3u().l33_1 + ' ' + response.v3t().q3t().e3u().toString() + ': ' + (response.x3t().toString() + '. Text: "' + cachedResponseText + '"');
    delete this.message;
  }
  protoOf(ServerResponseException).e = function () {
    return this.k41_1;
  };
  function addDefaultResponseValidation$lambda$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(addDefaultResponseValidation$lambda$slambda).x41 = function (response, $completion) {
    return this.d41(response, $completion).h9();
  };
  protoOf(addDefaultResponseValidation$lambda$slambda).v9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.x41(tmp instanceof HttpResponse ? tmp : THROW_CCE(), $completion);
  };
  protoOf(addDefaultResponseValidation$lambda$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 5;
            var expectSuccess = this.t41_1.v3t().r3t().n2n(get_ExpectSuccessAttributeKey());
            if (!expectSuccess) {
              var this_0 = get_LOGGER();
              if (get_isTraceEnabled(this_0)) {
                this_0.l2u('Skipping default response validation for ' + this.t41_1.v3t().q3t().e3u().toString());
              }
              return Unit$instance;
            }

            this.v41_1 = this.t41_1.x3t().z35_1;
            var originCall = this.t41_1.v3t();
            if (this.v41_1 < 300 || originCall.r3t().p2n(get_ValidateMark())) {
              return Unit$instance;
            }

            this.z8_1 = 1;
            suspendResult = save(originCall, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var this_1 = suspendResult;
            this_1.r3t().q2n(get_ValidateMark(), Unit$instance);
            var exceptionCall = this_1;
            this.u41_1 = exceptionCall.c3r();
            this.a9_1 = 3;
            this.z8_1 = 2;
            suspendResult = bodyAsText(this.u41_1, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.w41_1 = suspendResult;
            this.a9_1 = 5;
            this.z8_1 = 4;
            continue $sm;
          case 3:
            this.a9_1 = 5;
            if (this.c9_1 instanceof MalformedInputException) {
              var _unused_var__etf5q3 = this.c9_1;
              this.w41_1 = '<body failed decoding>';
              this.z8_1 = 4;
              continue $sm;
            } else {
              throw this.c9_1;
            }

          case 4:
            this.a9_1 = 5;
            var exceptionResponseText = this.w41_1;
            var tmp0_subject = this.v41_1;
            var exception = (300 <= tmp0_subject ? tmp0_subject <= 399 : false) ? new RedirectResponseException(this.u41_1, exceptionResponseText) : (400 <= tmp0_subject ? tmp0_subject <= 499 : false) ? new ClientRequestException(this.u41_1, exceptionResponseText) : (500 <= tmp0_subject ? tmp0_subject <= 599 : false) ? new ServerResponseException(this.u41_1, exceptionResponseText) : new ResponseException(this.u41_1, exceptionResponseText);
            var this_2 = get_LOGGER();
            if (get_isTraceEnabled(this_2)) {
              this_2.m2u('Default response validation for ' + this.t41_1.v3t().q3t().e3u().toString() + ' failed with exception', exception);
            }

            throw exception;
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
  protoOf(addDefaultResponseValidation$lambda$slambda).d41 = function (response, completion) {
    var i = new addDefaultResponseValidation$lambda$slambda(completion);
    i.t41_1 = response;
    return i;
  };
  function addDefaultResponseValidation$lambda$slambda_0(resultContinuation) {
    var i = new addDefaultResponseValidation$lambda$slambda(resultContinuation);
    return constructCallableReference(function (response, $completion) {
      return i.x41(response, $completion);
    }, 1);
  }
  function addDefaultResponseValidation$lambda($this_addDefaultResponseValidation) {
    return function ($this$HttpResponseValidator) {
      $this$HttpResponseValidator.a42_1 = $this_addDefaultResponseValidation.v3s_1;
      $this$HttpResponseValidator.b42(addDefaultResponseValidation$lambda$slambda_0(null));
      return Unit$instance;
    };
  }
  var properties_initialized_DefaultResponseValidation_kt_akvzqt;
  function _init_properties_DefaultResponseValidation_kt__wcn8vr() {
    var state = properties_initialized_DefaultResponseValidation_kt_akvzqt;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_DefaultResponseValidation_kt_akvzqt = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'ValidateMark';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(Unit);
      var tmp_0 = null instanceof Unit;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(Unit), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      ValidateMark = new AttributeKey(name, tmp$ret$1);
      LOGGER = KtorSimpleLogger('io.ktor.client.plugins.DefaultResponseValidation');
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_DefaultResponseValidation_kt_akvzqt = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_LOGGER_0() {
    _init_properties_DefaultTransform_kt__20knxx();
    return LOGGER_0;
  }
  var LOGGER_0;
  function defaultTransformers(_this__u8e3s4) {
    _init_properties_DefaultTransform_kt__20knxx();
    var tmp = HttpRequestPipeline$Phases$getInstance().h3z_1;
    _this__u8e3s4.x3p_1.q2t(tmp, defaultTransformers$slambda_0(null));
    var clientScope = _this__u8e3s4;
    var tmp_0 = HttpResponsePipeline$Phases$getInstance().b3t_1;
    _this__u8e3s4.y3p_1.q2t(tmp_0, defaultTransformers$slambda_2(clientScope, null));
    platformResponseDefaultTransformers(_this__u8e3s4);
  }
  function defaultTransformers$1$content$1($contentType, $body) {
    this.f42_1 = $body;
    OutgoingContent$ByteArrayContent.call(this);
    this.d42_1 = $contentType == null ? ContentType$Application$getInstance().d2w_1 : $contentType;
    this.e42_1 = fromInt($body.length);
  }
  protoOf(defaultTransformers$1$content$1).m38 = function () {
    return this.d42_1;
  };
  protoOf(defaultTransformers$1$content$1).n38 = function () {
    return this.e42_1;
  };
  protoOf(defaultTransformers$1$content$1).o38 = function () {
    return this.f42_1;
  };
  function defaultTransformers$1$content$2($this_intercept, $contentType, $body) {
    this.j42_1 = $body;
    OutgoingContent$ReadChannelContent.call(this);
    var tmp0_safe_receiver = $this_intercept.m2t_1.e3s_1.p1b('Content-Length');
    this.h42_1 = tmp0_safe_receiver == null ? null : toLong(tmp0_safe_receiver);
    this.i42_1 = $contentType == null ? ContentType$Application$getInstance().d2w_1 : $contentType;
  }
  protoOf(defaultTransformers$1$content$2).n38 = function () {
    return this.h42_1;
  };
  protoOf(defaultTransformers$1$content$2).m38 = function () {
    return this.i42_1;
  };
  protoOf(defaultTransformers$1$content$2).m3a = function () {
    return this.j42_1;
  };
  function defaultTransformers$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(defaultTransformers$slambda).v3q = function ($this$intercept, body, $completion) {
    return this.w3q($this$intercept, body, $completion).h9();
  };
  protoOf(defaultTransformers$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3q(tmp_0, tmp_1, $completion);
  };
  protoOf(defaultTransformers$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            if (this.s42_1.m2t_1.e3s_1.p1b('Accept') == null) {
              this.s42_1.m2t_1.e3s_1.e2q('Accept', '*/*');
            }

            var contentType_0 = contentType(this.s42_1.m2t_1);
            var tmp0_subject = this.t42_1;
            var tmp_0;
            if (typeof tmp0_subject === 'string') {
              tmp_0 = new TextContent(this.t42_1, contentType_0 == null ? ContentType$Text$getInstance().v2x_1 : contentType_0);
            } else {
              if (isByteArray(tmp0_subject)) {
                tmp_0 = new defaultTransformers$1$content$1(contentType_0, this.t42_1);
              } else {
                if (isInterface(tmp0_subject, ByteReadChannel)) {
                  tmp_0 = new defaultTransformers$1$content$2(this.s42_1, contentType_0, this.t42_1);
                } else {
                  if (tmp0_subject instanceof OutgoingContent) {
                    tmp_0 = this.t42_1;
                  } else {
                    tmp_0 = platformRequestDefaultTransform(contentType_0, this.s42_1.m2t_1, this.t42_1);
                  }
                }
              }
            }

            var content = tmp_0;
            if (!((content == null ? null : content.m38()) == null)) {
              this.s42_1.m2t_1.e3s_1.h2q('Content-Type');
              var this_0 = get_LOGGER_0();
              if (get_isTraceEnabled(this_0)) {
                this_0.l2u('Transformed with default transformers request body for ' + this.s42_1.m2t_1.c3s_1.toString() + ' from ' + toString(getKClassFromExpression(this.t42_1)));
              }
              this.z8_1 = 1;
              suspendResult = this.s42_1.q2s(content, this);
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
  protoOf(defaultTransformers$slambda).w3q = function ($this$intercept, body, completion) {
    var i = new defaultTransformers$slambda(completion);
    i.s42_1 = $this$intercept;
    i.t42_1 = body;
    return i;
  };
  function defaultTransformers$slambda_0(resultContinuation) {
    var i = new defaultTransformers$slambda(resultContinuation);
    return constructCallableReference(function ($this$intercept, body, $completion) {
      return i.v3q($this$intercept, body, $completion);
    }, 2);
  }
  function defaultTransformers$slambda$defaultTransformers$slambda$slambda($body, $response, resultContinuation) {
    this.c43_1 = $body;
    this.d43_1 = $response;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(defaultTransformers$slambda$defaultTransformers$slambda$slambda).o3f = function ($this$writer, $completion) {
    return this.p3f($this$writer, $completion).h9();
  };
  protoOf(defaultTransformers$slambda$defaultTransformers$slambda$slambda).v9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.o3f(tmp instanceof WriterScope ? tmp : THROW_CCE(), $completion);
  };
  protoOf(defaultTransformers$slambda$defaultTransformers$slambda$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 4;
            this.a9_1 = 3;
            this.z8_1 = 1;
            suspendResult = copyTo(this.c43_1, this.e43_1.i2k_1, 9223372036854775807n, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            rethrowCloseCauseIfNeeded(this.c43_1);
            this.a9_1 = 4;
            this.z8_1 = 2;
            continue $sm;
          case 2:
            this.a9_1 = 4;
            return Unit$instance;
          case 3:
            this.a9_1 = 4;
            if (this.c9_1 instanceof CancellationException) {
              var cause = this.c9_1;
              cancel(this.d43_1, cause);
              throw cause;
            } else {
              if (this.c9_1 instanceof Error) {
                var cause_0 = this.c9_1;
                cancel_0(this.d43_1, 'Receive failed', cause_0);
                throw cause_0;
              } else {
                throw this.c9_1;
              }
            }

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
  protoOf(defaultTransformers$slambda$defaultTransformers$slambda$slambda).p3f = function ($this$writer, completion) {
    var i = new defaultTransformers$slambda$defaultTransformers$slambda$slambda(this.c43_1, this.d43_1, completion);
    i.e43_1 = $this$writer;
    return i;
  };
  function defaultTransformers$slambda$defaultTransformers$slambda$slambda_0($body, $response, resultContinuation) {
    var i = new defaultTransformers$slambda$defaultTransformers$slambda$slambda($body, $response, resultContinuation);
    return constructCallableReference(function ($this$writer, $completion) {
      return i.o3f($this$writer, $completion);
    }, 1);
  }
  function defaultTransformers$slambda$defaultTransformers$slambda$lambda($responseJobHolder) {
    return function (it) {
      $responseJobHolder.d1w();
      return Unit$instance;
    };
  }
  function defaultTransformers$slambda_1($clientScope, resultContinuation) {
    this.n43_1 = $clientScope;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(defaultTransformers$slambda_1).q3r = function ($this$intercept, _destruct__k2r9zo, $completion) {
    return this.r3r($this$intercept, _destruct__k2r9zo, $completion).h9();
  };
  protoOf(defaultTransformers$slambda_1).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.q3r(tmp_0, tmp_1 instanceof HttpResponseContainer ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(defaultTransformers$slambda_1).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 12;
            this.q43_1 = this.p43_1.vf();
            var body = this.p43_1.wf();
            if (!isInterface(body, ByteReadChannel))
              return Unit$instance;
            var response = this.o43_1.m2t_1.c3r();
            var tmp0_subject = this.q43_1.d2u_1;
            if (tmp0_subject.equals(getKClass(Unit))) {
              cancel_1(body);
              this.z8_1 = 10;
              suspendResult = this.o43_1.q2s(new HttpResponseContainer(this.q43_1, Unit$instance), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              if (tmp0_subject.equals(PrimitiveClasses$getInstance().bc())) {
                this.z8_1 = 8;
                suspendResult = readBuffer(body, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                if (tmp0_subject.equals(getKClass(Source)) || tmp0_subject.equals(getKClass(Source))) {
                  this.z8_1 = 6;
                  suspendResult = readBuffer(body, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  if (tmp0_subject.equals(PrimitiveClasses$getInstance().kc())) {
                    this.z8_1 = 4;
                    suspendResult = toByteArray(body, this);
                    if (suspendResult === get_COROUTINE_SUSPENDED()) {
                      return suspendResult;
                    }
                    continue $sm;
                  } else {
                    if (tmp0_subject.equals(getKClass(ByteReadChannel))) {
                      var responseJobHolder = Job(get_job(response.l1p()));
                      var byteChannel = new ByteChannel();
                      var this_0 = writer_0(this.n43_1, VOID, byteChannel, defaultTransformers$slambda$defaultTransformers$slambda$slambda_0(body, response, null));
                      invokeOnCompletion(this_0, defaultTransformers$slambda$defaultTransformers$slambda$lambda(responseJobHolder));
                      attachJob(byteChannel, get_job(response.l1p()));
                      attachWriterJob(body, this_0);
                      var channel = this_0.n2e_1;
                      this.z8_1 = 3;
                      suspendResult = this.o43_1.q2s(new HttpResponseContainer(this.q43_1, channel), this);
                      if (suspendResult === get_COROUTINE_SUSPENDED()) {
                        return suspendResult;
                      }
                      continue $sm;
                    } else {
                      if (tmp0_subject.equals(getKClass(HttpStatusCode))) {
                        cancel_1(body);
                        this.z8_1 = 2;
                        suspendResult = this.o43_1.q2s(new HttpResponseContainer(this.q43_1, response.x3t()), this);
                        if (suspendResult === get_COROUTINE_SUSPENDED()) {
                          return suspendResult;
                        }
                        continue $sm;
                      } else {
                        if (tmp0_subject.equals(getKClass(MultiPartData))) {
                          var tmp0 = this.o43_1.m2t_1.c3r().a33().p1b('Content-Type');
                          var tmp$ret$0;
                          l$ret$1: do {
                            if (tmp0 == null) {
                              var message = 'No content type provided for multipart';
                              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
                            } else {
                              tmp$ret$0 = tmp0;
                              break l$ret$1;
                            }
                          }
                           while (false);
                          var rawContentType = tmp$ret$0;
                          var contentType = ContentType$Companion$getInstance().en(rawContentType);
                          if (!contentType.p2y(ContentType$MultiPart$getInstance().o2x_1)) {
                            var message_0 = 'Expected multipart/form-data, got ' + contentType.toString();
                            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
                          }
                          var tmp1_safe_receiver = this.o43_1.m2t_1.c3r().a33().p1b('Content-Length');
                          var contentLength_0 = tmp1_safe_receiver == null ? null : toLong(tmp1_safe_receiver);
                          var body_0 = new CIOMultipartDataBase(this.o43_1.l1p(), body, rawContentType, contentLength_0);
                          var parsedResponse = new HttpResponseContainer(this.q43_1, body_0);
                          this.z8_1 = 1;
                          suspendResult = this.o43_1.q2s(parsedResponse, this);
                          if (suspendResult === get_COROUTINE_SUSPENDED()) {
                            return suspendResult;
                          }
                          continue $sm;
                        } else {
                          this.r43_1 = null;
                          this.z8_1 = 11;
                          continue $sm;
                        }
                      }
                    }
                  }
                }
              }
            }

          case 1:
            this.r43_1 = suspendResult;
            this.z8_1 = 11;
            continue $sm;
          case 2:
            this.r43_1 = suspendResult;
            this.z8_1 = 11;
            continue $sm;
          case 3:
            this.r43_1 = suspendResult;
            this.z8_1 = 11;
            continue $sm;
          case 4:
            var bytes = suspendResult;
            checkContentLength(contentLength(this.o43_1.m2t_1.c3r()), fromInt(bytes.length), this.o43_1.m2t_1.q3t().d3u());
            this.z8_1 = 5;
            suspendResult = this.o43_1.q2s(new HttpResponseContainer(this.q43_1, bytes), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.r43_1 = suspendResult;
            this.z8_1 = 11;
            continue $sm;
          case 6:
            var ARGUMENT = suspendResult;
            var ARGUMENT_0 = new HttpResponseContainer(this.q43_1, ARGUMENT);
            this.z8_1 = 7;
            suspendResult = this.o43_1.q2s(ARGUMENT_0, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 7:
            this.r43_1 = suspendResult;
            this.z8_1 = 11;
            continue $sm;
          case 8:
            var ARGUMENT_1 = suspendResult;
            var ARGUMENT_2 = readText(ARGUMENT_1);
            var ARGUMENT_3 = toInt(ARGUMENT_2);
            var ARGUMENT_4 = new HttpResponseContainer(this.q43_1, ARGUMENT_3);
            this.z8_1 = 9;
            suspendResult = this.o43_1.q2s(ARGUMENT_4, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 9:
            this.r43_1 = suspendResult;
            this.z8_1 = 11;
            continue $sm;
          case 10:
            this.r43_1 = suspendResult;
            this.z8_1 = 11;
            continue $sm;
          case 11:
            var result = this.r43_1;
            if (!(result == null)) {
              var this_1 = get_LOGGER_0();
              if (get_isTraceEnabled(this_1)) {
                this_1.l2u('Transformed with default transformers response body for ' + this.o43_1.m2t_1.q3t().e3u().toString() + ' to ' + toString(this.q43_1.d2u_1));
              }
            }

            return Unit$instance;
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
  protoOf(defaultTransformers$slambda_1).r3r = function ($this$intercept, _destruct__k2r9zo, completion) {
    var i = new defaultTransformers$slambda_1(this.n43_1, completion);
    i.o43_1 = $this$intercept;
    i.p43_1 = _destruct__k2r9zo;
    return i;
  };
  function defaultTransformers$slambda_2($clientScope, resultContinuation) {
    var i = new defaultTransformers$slambda_1($clientScope, resultContinuation);
    return constructCallableReference(function ($this$intercept, _destruct__k2r9zo, $completion) {
      return i.q3r($this$intercept, _destruct__k2r9zo, $completion);
    }, 2);
  }
  var properties_initialized_DefaultTransform_kt_ossax9;
  function _init_properties_DefaultTransform_kt__20knxx() {
    var state = properties_initialized_DefaultTransform_kt_ossax9;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_DefaultTransform_kt_ossax9 = 0;
    try {
      LOGGER_0 = KtorSimpleLogger('io.ktor.client.plugins.defaultTransformers');
    } catch ($p) {
      var reason = $p;
      properties_initialized_DefaultTransform_kt_ossax9 = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_LOGGER_1() {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    return LOGGER_1;
  }
  var LOGGER_1;
  function get_HttpCallValidator() {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    return HttpCallValidator;
  }
  var HttpCallValidator;
  function get_ExpectSuccessAttributeKey() {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    return ExpectSuccessAttributeKey;
  }
  var ExpectSuccessAttributeKey;
  function HttpCallValidatorConfig() {
    // Inline function 'kotlin.collections.mutableListOf' call
    this.y41_1 = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.mutableListOf' call
    this.z41_1 = ArrayList$ArrayList_init_$Create$();
    this.a42_1 = true;
  }
  protoOf(HttpCallValidatorConfig).b42 = function (block) {
    // Inline function 'kotlin.collections.plusAssign' call
    this.y41_1.c1(block);
  };
  function HttpResponseValidator(_this__u8e3s4, block) {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    _this__u8e3s4.k3t(get_HttpCallValidator(), block);
  }
  function ExceptionHandlerWrapper() {
  }
  function RequestExceptionHandlerWrapper() {
  }
  var RequestError$instance;
  function RequestError$RequestError$install$slambda($handler, resultContinuation) {
    this.a44_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(RequestError$RequestError$install$slambda).v3q = function ($this$intercept, it, $completion) {
    return this.w3q($this$intercept, it, $completion).h9();
  };
  protoOf(RequestError$RequestError$install$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3q(tmp_0, tmp_1, $completion);
  };
  protoOf(RequestError$RequestError$install$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 5;
            this.a9_1 = 2;
            this.z8_1 = 1;
            suspendResult = this.b44_1.r2s(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.d44_1 = suspendResult;
            this.a9_1 = 5;
            this.z8_1 = 4;
            continue $sm;
          case 2:
            this.a9_1 = 5;
            if (this.c9_1 instanceof Error) {
              var cause = this.c9_1;
              this.z8_1 = 3;
              suspendResult = this.a44_1(HttpRequest(this.b44_1.m2t_1), cause, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              throw this.c9_1;
            }

          case 3:
            var error = suspendResult;
            if (!(error == null))
              throw error;
            this.d44_1 = Unit$instance;
            this.z8_1 = 4;
            continue $sm;
          case 4:
            this.a9_1 = 5;
            return Unit$instance;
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
  protoOf(RequestError$RequestError$install$slambda).w3q = function ($this$intercept, it, completion) {
    var i = new RequestError$RequestError$install$slambda(this.a44_1, completion);
    i.b44_1 = $this$intercept;
    i.c44_1 = it;
    return i;
  };
  function RequestError$RequestError$install$slambda_0($handler, resultContinuation) {
    var i = new RequestError$RequestError$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.v3q($this$intercept, it, $completion);
    }, 2);
  }
  function RequestError() {
  }
  protoOf(RequestError).e44 = function (client, handler) {
    var tmp = HttpRequestPipeline$Phases$getInstance().e3z_1;
    client.x3p_1.q2t(tmp, RequestError$RequestError$install$slambda_0(handler, null));
  };
  protoOf(RequestError).j3z = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.e44(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  var ReceiveError$instance;
  function ReceiveError$ReceiveError$install$slambda($handler, resultContinuation) {
    this.n44_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(ReceiveError$ReceiveError$install$slambda).q3r = function ($this$intercept, it, $completion) {
    return this.r3r($this$intercept, it, $completion).h9();
  };
  protoOf(ReceiveError$ReceiveError$install$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.q3r(tmp_0, tmp_1 instanceof HttpResponseContainer ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(ReceiveError$ReceiveError$install$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 5;
            this.a9_1 = 2;
            this.z8_1 = 1;
            suspendResult = this.o44_1.r2s(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.q44_1 = suspendResult;
            this.a9_1 = 5;
            this.z8_1 = 4;
            continue $sm;
          case 2:
            this.a9_1 = 5;
            if (this.c9_1 instanceof Error) {
              var cause = this.c9_1;
              this.z8_1 = 3;
              suspendResult = this.n44_1(this.o44_1.m2t_1.q3t(), cause, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              throw this.c9_1;
            }

          case 3:
            var error = suspendResult;
            if (!(error == null))
              throw error;
            this.q44_1 = Unit$instance;
            this.z8_1 = 4;
            continue $sm;
          case 4:
            this.a9_1 = 5;
            return Unit$instance;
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
  protoOf(ReceiveError$ReceiveError$install$slambda).r3r = function ($this$intercept, it, completion) {
    var i = new ReceiveError$ReceiveError$install$slambda(this.n44_1, completion);
    i.o44_1 = $this$intercept;
    i.p44_1 = it;
    return i;
  };
  function ReceiveError$ReceiveError$install$slambda_0($handler, resultContinuation) {
    var i = new ReceiveError$ReceiveError$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.q3r($this$intercept, it, $completion);
    }, 2);
  }
  function ReceiveError() {
  }
  protoOf(ReceiveError).e44 = function (client, handler) {
    var BeforeReceive = new PipelinePhase('BeforeReceive');
    client.y3p_1.p2t(HttpResponsePipeline$Phases$getInstance().a3t_1, BeforeReceive);
    client.y3p_1.q2t(BeforeReceive, ReceiveError$ReceiveError$install$slambda_0(handler, null));
  };
  protoOf(ReceiveError).j3z = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.e44(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  function HttpRequest(builder) {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    return new HttpRequest$1(builder);
  }
  function HttpCallValidatorConfig$_init_$ref_m1o2g9() {
    return constructCallableReference(function () {
      return new HttpCallValidatorConfig();
    }, 0, 0, 22, '<init>');
  }
  function HttpCallValidator$lambda($this$createClientPlugin) {
    _init_properties_HttpCallValidator_kt__r6yh2y();
    var responseValidators = reversed($this$createClientPlugin.d40_1.y41_1);
    var callExceptionHandlers = reversed($this$createClientPlugin.d40_1.z41_1);
    var expectSuccess = $this$createClientPlugin.d40_1.a42_1;
    $this$createClientPlugin.g40(SetupRequest$instance, HttpCallValidator$lambda$slambda_0(expectSuccess, null));
    $this$createClientPlugin.g40(Send$instance, HttpCallValidator$lambda$slambda_2(responseValidators, null));
    $this$createClientPlugin.g40(RequestError$instance, HttpCallValidator$lambda$slambda_4(callExceptionHandlers, null));
    $this$createClientPlugin.g40(ReceiveError$instance, HttpCallValidator$lambda$slambda_6(callExceptionHandlers, null));
    return Unit$instance;
  }
  function invoke$validateResponse(responseValidators, response, $completion) {
    return (new $invoke$validateResponseCOROUTINE$(responseValidators, response, $completion)).h9();
  }
  function invoke$processException(callExceptionHandlers, cause, request, $completion) {
    return (new $invoke$processExceptionCOROUTINE$(callExceptionHandlers, cause, request, $completion)).h9();
  }
  function HttpCallValidator$lambda$slambda$HttpCallValidator$lambda$slambda$lambda($expectSuccess) {
    return function () {
      return $expectSuccess;
    };
  }
  function HttpCallValidator$lambda$slambda($expectSuccess, resultContinuation) {
    this.w45_1 = $expectSuccess;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpCallValidator$lambda$slambda).y45 = function (request, $completion) {
    return this.z45(request, $completion).h9();
  };
  protoOf(HttpCallValidator$lambda$slambda).v9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.y45(tmp instanceof HttpRequestBuilder ? tmp : THROW_CCE(), $completion);
  };
  protoOf(HttpCallValidator$lambda$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        if (tmp === 0) {
          this.a9_1 = 1;
          var tmp_0 = get_ExpectSuccessAttributeKey();
          this.x45_1.h3s_1.t2n(tmp_0, HttpCallValidator$lambda$slambda$HttpCallValidator$lambda$slambda$lambda(this.w45_1));
          return Unit$instance;
        } else if (tmp === 1) {
          throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(HttpCallValidator$lambda$slambda).z45 = function (request, completion) {
    var i = new HttpCallValidator$lambda$slambda(this.w45_1, completion);
    i.x45_1 = request;
    return i;
  };
  function HttpCallValidator$lambda$slambda_0($expectSuccess, resultContinuation) {
    var i = new HttpCallValidator$lambda$slambda($expectSuccess, resultContinuation);
    return constructCallableReference(function (request, $completion) {
      return i.y45(request, $completion);
    }, 1);
  }
  function HttpCallValidator$lambda$slambda_1($responseValidators, resultContinuation) {
    this.i46_1 = $responseValidators;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpCallValidator$lambda$slambda_1).m46 = function ($this$on, request, $completion) {
    return this.n46($this$on, request, $completion).h9();
  };
  protoOf(HttpCallValidator$lambda$slambda_1).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof Send$Sender ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.m46(tmp_0, tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpCallValidator$lambda$slambda_1).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            this.z8_1 = 1;
            suspendResult = this.j46_1.q46(this.k46_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.l46_1 = suspendResult;
            this.z8_1 = 2;
            suspendResult = invoke$validateResponse(this.i46_1, this.l46_1.c3r(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return this.l46_1;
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
  protoOf(HttpCallValidator$lambda$slambda_1).n46 = function ($this$on, request, completion) {
    var i = new HttpCallValidator$lambda$slambda_1(this.i46_1, completion);
    i.j46_1 = $this$on;
    i.k46_1 = request;
    return i;
  };
  function HttpCallValidator$lambda$slambda_2($responseValidators, resultContinuation) {
    var i = new HttpCallValidator$lambda$slambda_1($responseValidators, resultContinuation);
    return constructCallableReference(function ($this$on, request, $completion) {
      return i.m46($this$on, request, $completion);
    }, 2);
  }
  function HttpCallValidator$lambda$slambda_3($callExceptionHandlers, resultContinuation) {
    this.z46_1 = $callExceptionHandlers;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpCallValidator$lambda$slambda_3).d47 = function (request, cause, $completion) {
    return this.e47(request, cause, $completion).h9();
  };
  protoOf(HttpCallValidator$lambda$slambda_3).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = isInterface(tmp, HttpRequest_0) ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.d47(tmp_0, tmp_1 instanceof Error ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpCallValidator$lambda$slambda_3).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.c47_1 = unwrapCancellationException(this.b47_1);
            this.z8_1 = 1;
            suspendResult = invoke$processException(this.z46_1, this.c47_1, this.a47_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return this.c47_1;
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
  protoOf(HttpCallValidator$lambda$slambda_3).e47 = function (request, cause, completion) {
    var i = new HttpCallValidator$lambda$slambda_3(this.z46_1, completion);
    i.a47_1 = request;
    i.b47_1 = cause;
    return i;
  };
  function HttpCallValidator$lambda$slambda_4($callExceptionHandlers, resultContinuation) {
    var i = new HttpCallValidator$lambda$slambda_3($callExceptionHandlers, resultContinuation);
    return constructCallableReference(function (request, cause, $completion) {
      return i.d47(request, cause, $completion);
    }, 2);
  }
  function HttpCallValidator$lambda$slambda_5($callExceptionHandlers, resultContinuation) {
    this.n47_1 = $callExceptionHandlers;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpCallValidator$lambda$slambda_5).d47 = function (request, cause, $completion) {
    return this.e47(request, cause, $completion).h9();
  };
  protoOf(HttpCallValidator$lambda$slambda_5).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = isInterface(tmp, HttpRequest_0) ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.d47(tmp_0, tmp_1 instanceof Error ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpCallValidator$lambda$slambda_5).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.q47_1 = unwrapCancellationException(this.p47_1);
            this.z8_1 = 1;
            suspendResult = invoke$processException(this.n47_1, this.q47_1, this.o47_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return this.q47_1;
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
  protoOf(HttpCallValidator$lambda$slambda_5).e47 = function (request, cause, completion) {
    var i = new HttpCallValidator$lambda$slambda_5(this.n47_1, completion);
    i.o47_1 = request;
    i.p47_1 = cause;
    return i;
  };
  function HttpCallValidator$lambda$slambda_6($callExceptionHandlers, resultContinuation) {
    var i = new HttpCallValidator$lambda$slambda_5($callExceptionHandlers, resultContinuation);
    return constructCallableReference(function (request, cause, $completion) {
      return i.d47(request, cause, $completion);
    }, 2);
  }
  function $invoke$validateResponseCOROUTINE$(responseValidators, response, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.z44_1 = responseValidators;
    this.a45_1 = response;
  }
  protoOf($invoke$validateResponseCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 4;
            var this_0 = get_LOGGER_1();
            if (get_isTraceEnabled(this_0)) {
              this_0.l2u('Validating response for request ' + this.a45_1.v3t().q3t().e3u().toString());
            }

            this.b45_1 = this.z44_1.t();
            this.z8_1 = 1;
            continue $sm;
          case 1:
            if (!this.b45_1.u()) {
              this.z8_1 = 3;
              continue $sm;
            }

            var element = this.b45_1.v();
            this.z8_1 = 2;
            suspendResult = element(this.a45_1, this);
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
  function $invoke$processExceptionCOROUTINE$(callExceptionHandlers, cause, request, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.k45_1 = callExceptionHandlers;
    this.l45_1 = cause;
    this.m45_1 = request;
  }
  protoOf($invoke$processExceptionCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 6;
            var tmp0 = get_LOGGER_1();
            var cause = this.l45_1;
            if (get_isTraceEnabled(tmp0)) {
              tmp0.m2u('Processing exception ' + toString(getKClassFromExpression(this.l45_1)) + ' for request ' + this.m45_1.e3u().toString(), cause);
            }

            this.n45_1 = this.k45_1.t();
            this.z8_1 = 1;
            continue $sm;
          case 1:
            if (!this.n45_1.u()) {
              this.z8_1 = 5;
              continue $sm;
            }

            var element = this.n45_1.v();
            if (element instanceof ExceptionHandlerWrapper) {
              this.z8_1 = 3;
              suspendResult = element.s47_1(this.l45_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              if (element instanceof RequestExceptionHandlerWrapper) {
                this.z8_1 = 2;
                suspendResult = element.r47_1(this.l45_1, this.m45_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                noWhenBranchMatchedException();
              }
            }

            break;
          case 2:
            this.z8_1 = 4;
            continue $sm;
          case 3:
            this.z8_1 = 4;
            continue $sm;
          case 4:
            this.z8_1 = 1;
            continue $sm;
          case 5:
            return Unit$instance;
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
  function HttpRequest$1($builder) {
    this.x47_1 = $builder;
    this.t47_1 = $builder.d3s_1;
    this.u47_1 = $builder.c3s_1.s2y();
    this.v47_1 = $builder.h3s_1;
    this.w47_1 = $builder.e3s_1.s2y();
  }
  protoOf(HttpRequest$1).v3t = function () {
    // Inline function 'kotlin.error' call
    var message = 'Call is not initialized';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(HttpRequest$1).d3u = function () {
    return this.t47_1;
  };
  protoOf(HttpRequest$1).e3u = function () {
    return this.u47_1;
  };
  protoOf(HttpRequest$1).r3t = function () {
    return this.v47_1;
  };
  protoOf(HttpRequest$1).a33 = function () {
    return this.w47_1;
  };
  protoOf(HttpRequest$1).r1b = function () {
    var tmp = this.x47_1.f3s_1;
    var tmp0_elvis_lhs = tmp instanceof OutgoingContent ? tmp : null;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = 'Content was not transformed to OutgoingContent yet. Current body is ' + toString(this.x47_1.f3s_1);
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    return tmp_0;
  };
  var properties_initialized_HttpCallValidator_kt_xrx49w;
  function _init_properties_HttpCallValidator_kt__r6yh2y() {
    var state = properties_initialized_HttpCallValidator_kt_xrx49w;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpCallValidator_kt_xrx49w = 0;
    try {
      LOGGER_1 = KtorSimpleLogger('io.ktor.client.plugins.HttpCallValidator');
      var tmp = HttpCallValidatorConfig$_init_$ref_m1o2g9();
      HttpCallValidator = createClientPlugin_0('HttpResponseValidator', tmp, HttpCallValidator$lambda);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'ExpectSuccessAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_0 = PrimitiveClasses$getInstance().yb();
      var tmp_1 = !(null == null) && typeof null === 'boolean';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_2;
      try {
        tmp_2 = createKType(PrimitiveClasses$getInstance().yb(), arrayOf([]), false);
      } catch ($p) {
        var tmp_3;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_3 = null;
        } else {
          throw $p;
        }
        tmp_2 = tmp_3;
      }
      var tmp$ret$2 = tmp_2;
      var tmp$ret$1 = new TypeInfo(tmp_0, tmp_1, tmp$ret$2);
      ExpectSuccessAttributeKey = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HttpCallValidator_kt_xrx49w = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_PLUGIN_INSTALLED_LIST() {
    _init_properties_HttpClientPlugin_kt__cypu1m();
    return PLUGIN_INSTALLED_LIST;
  }
  var PLUGIN_INSTALLED_LIST;
  function plugin(_this__u8e3s4, plugin) {
    _init_properties_HttpClientPlugin_kt__cypu1m();
    var tmp0_elvis_lhs = pluginOrNull(_this__u8e3s4, plugin);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Plugin ' + toString(plugin) + ' is not installed. Consider using `install(' + plugin.m1().toString() + ')` in client config first.');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function pluginOrNull(_this__u8e3s4, plugin) {
    _init_properties_HttpClientPlugin_kt__cypu1m();
    var tmp0_safe_receiver = _this__u8e3s4.b3q_1.o2n(get_PLUGIN_INSTALLED_LIST());
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.o2n(plugin.m1());
  }
  var properties_initialized_HttpClientPlugin_kt_p98320;
  function _init_properties_HttpClientPlugin_kt__cypu1m() {
    var state = properties_initialized_HttpClientPlugin_kt_p98320;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpClientPlugin_kt_p98320 = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'ApplicationPluginRegistry';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(Attributes);
      var tmp_0 = !(null == null) && isInterface(null, Attributes);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(Attributes), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      PLUGIN_INSTALLED_LIST = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HttpClientPlugin_kt_p98320 = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_LOGGER_2() {
    _init_properties_HttpPlainText_kt__iy89z1();
    return LOGGER_2;
  }
  var LOGGER_2;
  function get_HttpPlainText() {
    _init_properties_HttpPlainText_kt__iy89z1();
    return HttpPlainText;
  }
  var HttpPlainText;
  function HttpPlainTextConfig() {
    // Inline function 'kotlin.collections.mutableSetOf' call
    this.y47_1 = LinkedHashSet$LinkedHashSet_init_$Create$();
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.z47_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
    this.a48_1 = null;
    this.b48_1 = Charsets$getInstance().l2m_1;
  }
  var RenderRequestHook$instance;
  function RenderRequestHook$RenderRequestHook$install$slambda($handler, resultContinuation) {
    this.k48_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(RenderRequestHook$RenderRequestHook$install$slambda).v3q = function ($this$intercept, content, $completion) {
    return this.w3q($this$intercept, content, $completion).h9();
  };
  protoOf(RenderRequestHook$RenderRequestHook$install$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3q(tmp_0, tmp_1, $completion);
  };
  protoOf(RenderRequestHook$RenderRequestHook$install$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 4;
            this.z8_1 = 1;
            suspendResult = this.k48_1(this.l48_1.m2t_1, this.m48_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var result = suspendResult;
            if (!(result == null)) {
              this.z8_1 = 2;
              suspendResult = this.l48_1.q2s(result, this);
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
  protoOf(RenderRequestHook$RenderRequestHook$install$slambda).w3q = function ($this$intercept, content, completion) {
    var i = new RenderRequestHook$RenderRequestHook$install$slambda(this.k48_1, completion);
    i.l48_1 = $this$intercept;
    i.m48_1 = content;
    return i;
  };
  function RenderRequestHook$RenderRequestHook$install$slambda_0($handler, resultContinuation) {
    var i = new RenderRequestHook$RenderRequestHook$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, content, $completion) {
      return i.v3q($this$intercept, content, $completion);
    }, 2);
  }
  function RenderRequestHook() {
  }
  protoOf(RenderRequestHook).n48 = function (client, handler) {
    var tmp = HttpRequestPipeline$Phases$getInstance().h3z_1;
    client.x3p_1.q2t(tmp, RenderRequestHook$RenderRequestHook$install$slambda_0(handler, null));
  };
  protoOf(RenderRequestHook).j3z = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.n48(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  function HttpPlainTextConfig$_init_$ref_isjudo() {
    return constructCallableReference(function () {
      return new HttpPlainTextConfig();
    }, 0, 0, 23, '<init>');
  }
  function HttpPlainText$lambda($this$createClientPlugin) {
    _init_properties_HttpPlainText_kt__iy89z1();
    // Inline function 'kotlin.collections.sortedByDescending' call
    var this_0 = toList($this$createClientPlugin.d40_1.z47_1);
    // Inline function 'kotlin.comparisons.compareByDescending' call
    var tmp = HttpPlainText$lambda$lambda;
    var tmp$ret$1 = new sam$kotlin_Comparator$0(tmp);
    var withQuality = sortedWith(this_0, tmp$ret$1);
    var responseCharsetFallback = $this$createClientPlugin.d40_1.b48_1;
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = $this$createClientPlugin.d40_1.y47_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      if (!$this$createClientPlugin.d40_1.z47_1.q2(element)) {
        destination.c1(element);
      }
    }
    // Inline function 'kotlin.collections.sortedBy' call
    // Inline function 'kotlin.comparisons.compareBy' call
    var tmp_0 = HttpPlainText$lambda$lambda_0;
    var tmp$ret$6 = new sam$kotlin_Comparator$0(tmp_0);
    var withoutQuality = sortedWith(destination, tmp$ret$6);
    var tmp_1;
    var tmp0_0 = $this$createClientPlugin.d40_1.y47_1;
    var tmp$ret$7;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp_2;
      if (isInterface(tmp0_0, Collection)) {
        tmp_2 = tmp0_0.r();
      } else {
        tmp_2 = false;
      }
      if (tmp_2) {
        tmp$ret$7 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s_0 = tmp0_0.t();
      while (_iterator__ex2g4s_0.u()) {
        var element_0 = _iterator__ex2g4s_0.v();
        if (!element_0.equals(Charsets$getInstance().l2m_1)) {
          tmp$ret$7 = true;
          break $l$block_0;
        }
      }
      tmp$ret$7 = false;
    }
    if (tmp$ret$7) {
      tmp_1 = true;
    } else {
      var tmp0_1 = $this$createClientPlugin.d40_1.z47_1.t2();
      var tmp$ret$9;
      $l$block_2: {
        // Inline function 'kotlin.collections.any' call
        var tmp_3;
        if (isInterface(tmp0_1, Collection)) {
          tmp_3 = tmp0_1.r();
        } else {
          tmp_3 = false;
        }
        if (tmp_3) {
          tmp$ret$9 = false;
          break $l$block_2;
        }
        var _iterator__ex2g4s_1 = tmp0_1.t();
        while (_iterator__ex2g4s_1.u()) {
          var element_1 = _iterator__ex2g4s_1.v();
          if (!element_1.equals(Charsets$getInstance().l2m_1)) {
            tmp$ret$9 = true;
            break $l$block_2;
          }
        }
        tmp$ret$9 = false;
      }
      tmp_1 = tmp$ret$9;
    }
    var hasRegisteredCharsets = tmp_1;
    var tmp_4;
    if (hasRegisteredCharsets) {
      // Inline function 'kotlin.text.buildString' call
      // Inline function 'kotlin.apply' call
      var this_1 = StringBuilder$StringBuilder_init_$Create$();
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_2 = withoutQuality.t();
      while (_iterator__ex2g4s_2.u()) {
        var element_2 = _iterator__ex2g4s_2.v();
        // Inline function 'kotlin.text.isNotEmpty' call
        if (charSequenceLength(this_1) > 0) {
          this_1.q(',');
        }
        this_1.q(get_name(element_2));
      }
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s_3 = withQuality.t();
      while (_iterator__ex2g4s_3.u()) {
        var element_3 = _iterator__ex2g4s_3.v();
        var charset = element_3.vf();
        var quality = element_3.wf();
        // Inline function 'kotlin.text.isNotEmpty' call
        if (charSequenceLength(this_1) > 0) {
          this_1.q(',');
        }
        // Inline function 'kotlin.check' call
        if (!(0.0 <= quality ? quality <= 1.0 : false)) {
          throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
        }
        // Inline function 'kotlin.math.roundToInt' call
        var this_2 = 100 * quality;
        var truncatedQuality = roundToInt(this_2) / 100.0;
        this_1.q(get_name(charset) + ';q=' + truncatedQuality);
      }
      tmp_4 = this_1.toString();
    } else {
      tmp_4 = null;
    }
    var acceptCharsetHeader = tmp_4;
    var tmp0_elvis_lhs = $this$createClientPlugin.d40_1.a48_1;
    var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? firstOrNull(withoutQuality) : tmp0_elvis_lhs;
    var tmp_5;
    if (tmp1_elvis_lhs == null) {
      var tmp2_safe_receiver = firstOrNull(withQuality);
      tmp_5 = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.tf_1;
    } else {
      tmp_5 = tmp1_elvis_lhs;
    }
    var tmp3_elvis_lhs = tmp_5;
    var requestCharset = tmp3_elvis_lhs == null ? Charsets$getInstance().l2m_1 : tmp3_elvis_lhs;
    $this$createClientPlugin.g40(RenderRequestHook$instance, HttpPlainText$lambda$slambda_0(acceptCharsetHeader, requestCharset, null));
    $this$createClientPlugin.o48(HttpPlainText$lambda$slambda_2(responseCharsetFallback, null));
    return Unit$instance;
  }
  function sam$kotlin_Comparator$0(function_0) {
    this.p48_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0).pd = function (a, b) {
    return this.p48_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
    return this.pd(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).i3 = function () {
    return this.p48_1;
  };
  protoOf(sam$kotlin_Comparator$0).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, Comparator)) {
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
  protoOf(sam$kotlin_Comparator$0).hashCode = function () {
    return hashCode(this.i3());
  };
  function HttpPlainText$lambda$lambda(a, b) {
    _init_properties_HttpPlainText_kt__iy89z1();
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = b.uf_1;
    var tmp$ret$2 = a.uf_1;
    return compareValues(tmp, tmp$ret$2);
  }
  function HttpPlainText$lambda$lambda_0(a, b) {
    _init_properties_HttpPlainText_kt__iy89z1();
    // Inline function 'kotlin.comparisons.compareValuesBy' call
    var tmp = get_name(a);
    var tmp$ret$2 = get_name(b);
    return compareValues(tmp, tmp$ret$2);
  }
  function invoke$wrapContent(requestCharset, request, content, requestContentType) {
    var contentType = requestContentType == null ? ContentType$Text$getInstance().v2x_1 : requestContentType;
    var tmp2_elvis_lhs = requestContentType == null ? null : charset(requestContentType);
    var charset_0 = tmp2_elvis_lhs == null ? requestCharset : tmp2_elvis_lhs;
    // Inline function 'io.ktor.util.logging.trace' call
    var this_0 = get_LOGGER_2();
    if (get_isTraceEnabled(this_0)) {
      var tmp$ret$1 = 'Sending request body to ' + request.c3s_1.toString() + ' as text/plain with charset ' + charset_0.toString();
      this_0.l2u(tmp$ret$1);
    }
    return new TextContent(content, withCharset(contentType, charset_0));
  }
  function invoke$read(responseCharsetFallback, call, body) {
    var tmp0_elvis_lhs = charset_0(call.c3r());
    var actualCharset = tmp0_elvis_lhs == null ? responseCharsetFallback : tmp0_elvis_lhs;
    // Inline function 'io.ktor.util.logging.trace' call
    var this_0 = get_LOGGER_2();
    if (get_isTraceEnabled(this_0)) {
      var tmp$ret$1 = 'Reading response body for ' + call.q3t().e3u().toString() + ' as String with charset ' + actualCharset.toString();
      this_0.l2u(tmp$ret$1);
    }
    return readText_0(body, actualCharset);
  }
  function invoke$addAcceptCharsetHeader(_this__u8e3s4, value) {
    if (value == null || !(_this__u8e3s4.e3s_1.p1b('Accept-Charset') == null))
      return Unit$instance;
    // Inline function 'io.ktor.util.logging.trace' call
    var this_0 = get_LOGGER_2();
    if (get_isTraceEnabled(this_0)) {
      var tmp$ret$1 = 'Adding Accept-Charset=' + value + ' to ' + _this__u8e3s4.c3s_1.toString();
      this_0.l2u(tmp$ret$1);
    }
    _this__u8e3s4.e3s_1.c2q('Accept-Charset', value);
  }
  function HttpPlainText$lambda$slambda($acceptCharsetHeader, $requestCharset, resultContinuation) {
    this.y48_1 = $acceptCharsetHeader;
    this.z48_1 = $requestCharset;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpPlainText$lambda$slambda).c49 = function (request, content, $completion) {
    return this.d49(request, content, $completion).h9();
  };
  protoOf(HttpPlainText$lambda$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof HttpRequestBuilder ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.c49(tmp_0, tmp_1, $completion);
  };
  protoOf(HttpPlainText$lambda$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        if (tmp === 0) {
          this.a9_1 = 1;
          invoke$addAcceptCharsetHeader(this.a49_1, this.y48_1);
          if (!(typeof this.b49_1 === 'string'))
            return null;
          var contentType_0 = contentType(this.a49_1);
          if (!(contentType_0 == null) && !(contentType_0.m2y_1 === ContentType$Text$getInstance().v2x_1.m2y_1)) {
            return null;
          }
          return invoke$wrapContent(this.z48_1, this.a49_1, this.b49_1, contentType_0);
        } else if (tmp === 1) {
          throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(HttpPlainText$lambda$slambda).d49 = function (request, content, completion) {
    var i = new HttpPlainText$lambda$slambda(this.y48_1, this.z48_1, completion);
    i.a49_1 = request;
    i.b49_1 = content;
    return i;
  };
  function HttpPlainText$lambda$slambda_0($acceptCharsetHeader, $requestCharset, resultContinuation) {
    var i = new HttpPlainText$lambda$slambda($acceptCharsetHeader, $requestCharset, resultContinuation);
    return constructCallableReference(function (request, content, $completion) {
      return i.c49(request, content, $completion);
    }, 2);
  }
  function HttpPlainText$lambda$slambda_1($responseCharsetFallback, resultContinuation) {
    this.m49_1 = $responseCharsetFallback;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpPlainText$lambda$slambda_1).r49 = function ($this$transformResponseBody, response, content, requestedType, $completion) {
    return this.s49($this$transformResponseBody, response, content, requestedType, $completion).h9();
  };
  protoOf(HttpPlainText$lambda$slambda_1).t49 = function (p1, p2, p3, p4, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof TransformResponseBodyContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    var tmp_2 = tmp_1 instanceof HttpResponse ? tmp_1 : THROW_CCE();
    var tmp_3 = ensureNotNull(p3);
    var tmp_4 = isInterface(tmp_3, ByteReadChannel) ? tmp_3 : THROW_CCE();
    var tmp_5 = ensureNotNull(p4);
    return this.r49(tmp_0, tmp_2, tmp_4, tmp_5 instanceof TypeInfo ? tmp_5 : THROW_CCE(), $completion);
  };
  protoOf(HttpPlainText$lambda$slambda_1).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            if (!this.q49_1.d2u_1.equals(PrimitiveClasses$getInstance().gc()))
              return null;
            this.z8_1 = 1;
            suspendResult = readBuffer(this.p49_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var bodyBytes = suspendResult;
            return invoke$read(this.m49_1, this.o49_1.v3t(), bodyBytes);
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
  protoOf(HttpPlainText$lambda$slambda_1).s49 = function ($this$transformResponseBody, response, content, requestedType, completion) {
    var i = new HttpPlainText$lambda$slambda_1(this.m49_1, completion);
    i.n49_1 = $this$transformResponseBody;
    i.o49_1 = response;
    i.p49_1 = content;
    i.q49_1 = requestedType;
    return i;
  };
  function HttpPlainText$lambda$slambda_2($responseCharsetFallback, resultContinuation) {
    var i = new HttpPlainText$lambda$slambda_1($responseCharsetFallback, resultContinuation);
    return constructCallableReference(function ($this$transformResponseBody, response, content, requestedType, $completion) {
      return i.r49($this$transformResponseBody, response, content, requestedType, $completion);
    }, 4);
  }
  var properties_initialized_HttpPlainText_kt_2nx4ox;
  function _init_properties_HttpPlainText_kt__iy89z1() {
    var state = properties_initialized_HttpPlainText_kt_2nx4ox;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpPlainText_kt_2nx4ox = 0;
    try {
      LOGGER_2 = KtorSimpleLogger('io.ktor.client.plugins.HttpPlainText');
      var tmp = HttpPlainTextConfig$_init_$ref_isjudo();
      HttpPlainText = createClientPlugin_0('HttpPlainText', tmp, HttpPlainText$lambda);
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpPlainText_kt_2nx4ox = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_ALLOWED_FOR_REDIRECT() {
    _init_properties_HttpRedirect_kt__ure7fo();
    return ALLOWED_FOR_REDIRECT;
  }
  var ALLOWED_FOR_REDIRECT;
  function get_LOGGER_3() {
    _init_properties_HttpRedirect_kt__ure7fo();
    return LOGGER_3;
  }
  var LOGGER_3;
  function get_HttpResponseRedirectEvent() {
    _init_properties_HttpRedirect_kt__ure7fo();
    return HttpResponseRedirectEvent;
  }
  var HttpResponseRedirectEvent;
  function get_HttpRedirect() {
    _init_properties_HttpRedirect_kt__ure7fo();
    return HttpRedirect;
  }
  var HttpRedirect;
  function HttpRedirectConfig() {
    this.u49_1 = true;
    this.v49_1 = false;
  }
  function isRedirect(_this__u8e3s4) {
    _init_properties_HttpRedirect_kt__ure7fo();
    var tmp0_subject = _this__u8e3s4.z35_1;
    return tmp0_subject === HttpStatusCode$Companion$getInstance().h34_1.z35_1 || tmp0_subject === HttpStatusCode$Companion$getInstance().i34_1.z35_1 || (tmp0_subject === HttpStatusCode$Companion$getInstance().n34_1.z35_1 || (tmp0_subject === HttpStatusCode$Companion$getInstance().o34_1.z35_1 || tmp0_subject === HttpStatusCode$Companion$getInstance().j34_1.z35_1)) ? true : false;
  }
  function removeDotSegments(_this__u8e3s4) {
    _init_properties_HttpRedirect_kt__ure7fo();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.none' call
      var tmp;
      if (isInterface(_this__u8e3s4, Collection)) {
        tmp = _this__u8e3s4.r();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = _this__u8e3s4.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        if (element === '.' || element === '..') {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    if (tmp$ret$0)
      return _this__u8e3s4;
    var segments = firstOrNull(_this__u8e3s4) === '' ? _this__u8e3s4 : plus_0(listOf_0(''), _this__u8e3s4);
    var output = ArrayList$ArrayList_init_$Create$_0(segments.d1());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s_0 = segments.t();
    while (_iterator__ex2g4s_0.u()) {
      var item = _iterator__ex2g4s_0.v();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var isLast = checkIndexOverflow(_unary__edvuaz) === get_lastIndex(segments);
      switch (item) {
        case '.':
          if (isLast) {
            output.c1('');
          }

          break;
        case '..':
          if (output.d1() > 1) {
            output.y2(get_lastIndex(output));
          }

          if (isLast) {
            output.c1('');
          }

          break;
        default:
          output.c1(item);
          break;
      }
    }
    return output;
  }
  function HttpRedirectConfig$_init_$ref_rhym9t() {
    return constructCallableReference(function () {
      return new HttpRedirectConfig();
    }, 0, 0, 24, '<init>');
  }
  function HttpRedirect$lambda($this$createClientPlugin) {
    _init_properties_HttpRedirect_kt__ure7fo();
    var checkHttpMethod = $this$createClientPlugin.d40_1.u49_1;
    var allowHttpsDowngrade = $this$createClientPlugin.d40_1.v49_1;
    $this$createClientPlugin.g40(Send$instance, HttpRedirect$lambda$slambda_0(checkHttpMethod, allowHttpsDowngrade, $this$createClientPlugin, null));
    return Unit$instance;
  }
  function invoke$handleCall(_this__u8e3s4, context, origin, allowHttpsDowngrade, client, $completion) {
    return (new $invoke$handleCallCOROUTINE$(_this__u8e3s4, context, origin, allowHttpsDowngrade, client, $completion)).h9();
  }
  function HttpRedirect$lambda$slambda($checkHttpMethod, $allowHttpsDowngrade, $this_createClientPlugin, resultContinuation) {
    this.t4a_1 = $checkHttpMethod;
    this.u4a_1 = $allowHttpsDowngrade;
    this.v4a_1 = $this_createClientPlugin;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpRedirect$lambda$slambda).m46 = function ($this$on, request, $completion) {
    return this.n46($this$on, request, $completion).h9();
  };
  protoOf(HttpRedirect$lambda$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof Send$Sender ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.m46(tmp_0, tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpRedirect$lambda$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            this.z8_1 = 1;
            suspendResult = this.w4a_1.q46(this.x4a_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var origin = suspendResult;
            if (this.t4a_1 && !get_ALLOWED_FOR_REDIRECT().i2(origin.q3t().d3u())) {
              return origin;
            }

            this.z8_1 = 2;
            suspendResult = invoke$handleCall(this.w4a_1, this.x4a_1, origin, this.u4a_1, this.v4a_1.c40_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return suspendResult;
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
  protoOf(HttpRedirect$lambda$slambda).n46 = function ($this$on, request, completion) {
    var i = new HttpRedirect$lambda$slambda(this.t4a_1, this.u4a_1, this.v4a_1, completion);
    i.w4a_1 = $this$on;
    i.x4a_1 = request;
    return i;
  };
  function HttpRedirect$lambda$slambda_0($checkHttpMethod, $allowHttpsDowngrade, $this_createClientPlugin, resultContinuation) {
    var i = new HttpRedirect$lambda$slambda($checkHttpMethod, $allowHttpsDowngrade, $this_createClientPlugin, resultContinuation);
    return constructCallableReference(function ($this$on, request, $completion) {
      return i.m46($this$on, request, $completion);
    }, 2);
  }
  function $invoke$handleCallCOROUTINE$(_this__u8e3s4, context, origin, allowHttpsDowngrade, client, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.e4a_1 = _this__u8e3s4;
    this.f4a_1 = context;
    this.g4a_1 = origin;
    this.h4a_1 = allowHttpsDowngrade;
    this.i4a_1 = client;
  }
  protoOf($invoke$handleCallCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            this.j4a_1 = this.g4a_1;
            this.k4a_1 = this.f4a_1;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            if (!true) {
              this.z8_1 = 4;
              continue $sm;
            }

            var previousProtocol = this.j4a_1.q3t().e3u().e37_1;
            var previousAuthority = get_authority(this.k4a_1.c3s_1);
            if (!isRedirect(this.j4a_1.c3r().x3t()))
              return this.j4a_1;
            var location = this.j4a_1.c3r().a33().p1b('Location');
            if (location == null) {
              get_LOGGER_3().j2u('Location header missing from redirect response ' + this.j4a_1.q3t().e3u().toString() + '; returning response as is');
              return this.j4a_1;
            }

            this.i4a_1.d3q_1.z3a(get_HttpResponseRedirectEvent(), this.j4a_1.c3r());
            var this_0 = get_LOGGER_3();
            if (get_isTraceEnabled(this_0)) {
              this_0.l2u('Received redirect response to ' + location + ' for request ' + this.j4a_1.q3t().e3u().toString());
            }

            var this_1 = new HttpRequestBuilder();
            this_1.w3x(this.k4a_1);
            this_1.c3s_1.o36_1.v2();
            takeFrom(this_1.c3s_1, location);
            var this_2 = substringBefore(substringBefore(location, Char$__init__impl__fq95zl(35)), Char$__init__impl__fq95zl(63));
            if (charSequenceLength(this_2) > 0) {
              this_1.c3s_1.m36_1 = removeDotSegments(this_1.c3s_1.m36_1);
            }

            if (!this.h4a_1 && isSecure(previousProtocol) && !isSecure(this_1.c3s_1.r36())) {
              var this_3 = get_LOGGER_3();
              if (get_isTraceEnabled(this_3)) {
                this_3.l2u('Blocked redirect from ' + this.j4a_1.q3t().e3u().toString() + ' to ' + location + ' due to HTTPS downgrade');
              }
              return this.j4a_1;
            }

            if (!(previousAuthority === get_authority(this_1.c3s_1))) {
              this_1.e3s_1.h2q('Authorization');
              var this_4 = get_LOGGER_3();
              if (get_isTraceEnabled(this_4)) {
                this_4.l2u('Removing Authorization header for cross-authority redirect: ' + (previousAuthority + ' -> ' + this_1.c3s_1.b38()));
              }
            }

            this.k4a_1 = this_1;
            this.z8_1 = 2;
            suspendResult = this.e4a_1.q46(this.k4a_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.j4a_1 = suspendResult;
            this.z8_1 = 1;
            continue $sm;
          case 3:
            throw this.c9_1;
          case 4:
            return Unit$instance;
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
  var properties_initialized_HttpRedirect_kt_klj746;
  function _init_properties_HttpRedirect_kt__ure7fo() {
    var state = properties_initialized_HttpRedirect_kt_klj746;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpRedirect_kt_klj746 = 0;
    try {
      ALLOWED_FOR_REDIRECT = setOf_0([HttpMethod$Companion$getInstance().b33_1, HttpMethod$Companion$getInstance().g33_1]);
      LOGGER_3 = KtorSimpleLogger('io.ktor.client.plugins.HttpRedirect');
      HttpResponseRedirectEvent = new EventDefinition();
      var tmp = HttpRedirectConfig$_init_$ref_rhym9t();
      HttpRedirect = createClientPlugin_0('HttpRedirect', tmp, HttpRedirect$lambda);
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpRedirect_kt_klj746 = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_LOGGER_4() {
    _init_properties_HttpRequestLifecycle_kt__jgkmfx();
    return LOGGER_4;
  }
  var LOGGER_4;
  function get_HttpRequestLifecycle() {
    _init_properties_HttpRequestLifecycle_kt__jgkmfx();
    return HttpRequestLifecycle;
  }
  var HttpRequestLifecycle;
  function PipelineContext$proceed$ref$$invokeCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.g4b_1 = _this__u8e3s4;
  }
  protoOf(PipelineContext$proceed$ref$$invokeCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            var tmp0 = this.g4b_1.k4b_1;
            this.z8_1 = 1;
            suspendResult = tmp0.r2s(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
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
  function SetupRequestContext$install$slambda$PipelineContext$proceed$ref(p0) {
    KFunctionImpl.call(this, 9, 1, 25);
    this.k4b_1 = p0;
  }
  protoOf(SetupRequestContext$install$slambda$PipelineContext$proceed$ref).h2k = function ($completion) {
    return (new PipelineContext$proceed$ref$$invokeCOROUTINE$(this, $completion)).h9();
  };
  protoOf(SetupRequestContext$install$slambda$PipelineContext$proceed$ref).u9 = function ($completion) {
    return this.h2k($completion);
  };
  function SetupRequestContext$install$slambda$PipelineContext$proceed$ref_0(p0) {
    var i = new SetupRequestContext$install$slambda$PipelineContext$proceed$ref(p0);
    return constructCallableReference(function ($completion) {
      return i.h2k($completion);
    }, 0, 9, 25, VOID, [p0]);
  }
  var SetupRequestContext$instance;
  function SetupRequestContext$SetupRequestContext$install$slambda($handler, resultContinuation) {
    this.t4b_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(SetupRequestContext$SetupRequestContext$install$slambda).v3q = function ($this$intercept, it, $completion) {
    return this.w3q($this$intercept, it, $completion).h9();
  };
  protoOf(SetupRequestContext$SetupRequestContext$install$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3q(tmp_0, tmp_1, $completion);
  };
  protoOf(SetupRequestContext$SetupRequestContext$install$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.z8_1 = 1;
            suspendResult = this.t4b_1(this.u4b_1.m2t_1, SetupRequestContext$install$slambda$PipelineContext$proceed$ref_0(this.u4b_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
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
  protoOf(SetupRequestContext$SetupRequestContext$install$slambda).w3q = function ($this$intercept, it, completion) {
    var i = new SetupRequestContext$SetupRequestContext$install$slambda(this.t4b_1, completion);
    i.u4b_1 = $this$intercept;
    i.v4b_1 = it;
    return i;
  };
  function SetupRequestContext$SetupRequestContext$install$slambda_0($handler, resultContinuation) {
    var i = new SetupRequestContext$SetupRequestContext$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.v3q($this$intercept, it, $completion);
    }, 2);
  }
  function SetupRequestContext() {
  }
  protoOf(SetupRequestContext).w4b = function (client, handler) {
    var tmp = HttpRequestPipeline$Phases$getInstance().e3z_1;
    client.x3p_1.q2t(tmp, SetupRequestContext$SetupRequestContext$install$slambda_0(handler, null));
  };
  protoOf(SetupRequestContext).j3z = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.w4b(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  function attachToClientEngineJob(requestJob, clientEngineJob) {
    _init_properties_HttpRequestLifecycle_kt__jgkmfx();
    var handler = clientEngineJob.n1q(attachToClientEngineJob$lambda(requestJob));
    requestJob.n1q(attachToClientEngineJob$lambda_0(handler));
  }
  function HttpRequestLifecycle$lambda($this$createClientPlugin) {
    _init_properties_HttpRequestLifecycle_kt__jgkmfx();
    $this$createClientPlugin.g40(SetupRequestContext$instance, HttpRequestLifecycle$lambda$slambda_0($this$createClientPlugin, null));
    return Unit$instance;
  }
  function HttpRequestLifecycle$lambda$slambda($this_createClientPlugin, resultContinuation) {
    this.f4c_1 = $this_createClientPlugin;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpRequestLifecycle$lambda$slambda).j4c = function (request, proceed, $completion) {
    return this.k4c(request, proceed, $completion).h9();
  };
  protoOf(HttpRequestLifecycle$lambda$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof HttpRequestBuilder ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.j4c(tmp_0, isSuspendFunction(tmp_1, 0) ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpRequestLifecycle$lambda$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 6;
            this.i4c_1 = SupervisorJob(this.g4c_1.g3s_1);
            attachToClientEngineJob(this.i4c_1, ensureNotNull(this.f4c_1.c40_1.w3p_1.m9(Job$Key$instance)));
            this.z8_1 = 1;
            continue $sm;
          case 1:
            this.a9_1 = 4;
            this.a9_1 = 3;
            this.g4c_1.g3s_1 = this.i4c_1;
            this.z8_1 = 2;
            suspendResult = this.h4c_1(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.a9_1 = 6;
            this.z8_1 = 5;
            continue $sm;
          case 3:
            this.a9_1 = 4;
            if (this.c9_1 instanceof Error) {
              var cause = this.c9_1;
              this.i4c_1.c1w(cause);
              throw cause;
            } else {
              throw this.c9_1;
            }

          case 4:
            this.a9_1 = 6;
            var t = this.c9_1;
            this.i4c_1.d1w();
            throw t;
          case 5:
            this.a9_1 = 6;
            this.i4c_1.d1w();
            return Unit$instance;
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
  protoOf(HttpRequestLifecycle$lambda$slambda).k4c = function (request, proceed, completion) {
    var i = new HttpRequestLifecycle$lambda$slambda(this.f4c_1, completion);
    i.g4c_1 = request;
    i.h4c_1 = proceed;
    return i;
  };
  function HttpRequestLifecycle$lambda$slambda_0($this_createClientPlugin, resultContinuation) {
    var i = new HttpRequestLifecycle$lambda$slambda($this_createClientPlugin, resultContinuation);
    return constructCallableReference(function (request, proceed, $completion) {
      return i.j4c(request, proceed, $completion);
    }, 2);
  }
  function attachToClientEngineJob$lambda($requestJob) {
    return function (cause) {
      if (!(cause == null)) {
        // Inline function 'io.ktor.util.logging.trace' call
        var this_0 = get_LOGGER_4();
        if (get_isTraceEnabled(this_0)) {
          var tmp$ret$1 = 'Cancelling request because engine Job failed with error';
          this_0.m2u(tmp$ret$1, cause);
        }
        cancel_2($requestJob, 'Engine failed', cause);
      } else {
        get_LOGGER_4().l2u('Cancelling request because engine Job completed');
        $requestJob.d1w();
      }
      return Unit$instance;
    };
  }
  function attachToClientEngineJob$lambda_0($handler) {
    return function (it) {
      $handler.w1s();
      return Unit$instance;
    };
  }
  var properties_initialized_HttpRequestLifecycle_kt_3hmcrf;
  function _init_properties_HttpRequestLifecycle_kt__jgkmfx() {
    var state = properties_initialized_HttpRequestLifecycle_kt_3hmcrf;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpRequestLifecycle_kt_3hmcrf = 0;
    try {
      LOGGER_4 = KtorSimpleLogger('io.ktor.client.plugins.HttpRequestLifecycle');
      HttpRequestLifecycle = createClientPlugin('RequestLifecycle', HttpRequestLifecycle$lambda);
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpRequestLifecycle_kt_3hmcrf = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_LOGGER_5() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return LOGGER_5;
  }
  var LOGGER_5;
  function get_HttpRequestRetryEvent() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return HttpRequestRetryEvent;
  }
  var HttpRequestRetryEvent;
  var HttpRequestRetry;
  function get_MaxRetriesPerRequestAttributeKey() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return MaxRetriesPerRequestAttributeKey;
  }
  var MaxRetriesPerRequestAttributeKey;
  function get_ShouldRetryPerRequestAttributeKey() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return ShouldRetryPerRequestAttributeKey;
  }
  var ShouldRetryPerRequestAttributeKey;
  function get_ShouldRetryOnExceptionPerRequestAttributeKey() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return ShouldRetryOnExceptionPerRequestAttributeKey;
  }
  var ShouldRetryOnExceptionPerRequestAttributeKey;
  function get_ModifyRequestPerRequestAttributeKey() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return ModifyRequestPerRequestAttributeKey;
  }
  var ModifyRequestPerRequestAttributeKey;
  function get_RetryDelayPerRequestAttributeKey() {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    return RetryDelayPerRequestAttributeKey;
  }
  var RetryDelayPerRequestAttributeKey;
  function HttpRetryEventData(request, retryCount, response, cause) {
    this.l4c_1 = request;
    this.m4c_1 = retryCount;
    this.n4c_1 = response;
    this.o4c_1 = cause;
  }
  function HttpRequestRetryConfig$randomMs($this, randomizationMs) {
    return randomizationMs === 0n ? 0n : Random$Default$getInstance().bi(randomizationMs);
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda).y4c = function (it, $completion) {
    return this.z4c(it, $completion).h9();
  };
  protoOf(HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda).v9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.y4c(typeof tmp === 'bigint' ? tmp : THROW_CCE(), $completion);
  };
  protoOf(HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.z8_1 = 1;
            suspendResult = delay(this.x4c_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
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
  protoOf(HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda).z4c = function (it, completion) {
    var i = new HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda(completion);
    i.x4c_1 = it;
    return i;
  };
  function HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda_0(resultContinuation) {
    var i = new HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda(resultContinuation);
    return constructCallableReference(function (it, $completion) {
      return i.y4c(it, $completion);
    }, 1);
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$modifyRequest$lambda(_this__u8e3s4, it) {
    return Unit$instance;
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$retryOnException$lambda($retryOnTimeout) {
    return function ($this$retryOnExceptionIf, _unused_var__etf5q3, cause) {
      var tmp;
      if (isTimeoutException(cause)) {
        tmp = $retryOnTimeout;
      } else {
        if (cause instanceof CancellationException) {
          tmp = false;
        } else {
          tmp = true;
        }
      }
      return tmp;
    };
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$retryOnServerErrors$lambda($this$retryIf, _unused_var__etf5q3, response) {
    // Inline function 'kotlin.let' call
    var it = response.x3t().z35_1;
    return 500 <= it ? it <= 599 : false;
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$delayMillis$lambda($respectRetryAfterHeader, $block) {
    return function (_this__u8e3s4, it) {
      var tmp;
      if ($respectRetryAfterHeader) {
        var tmp0_safe_receiver = _this__u8e3s4.b4d_1;
        var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.a33();
        var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.p1b('Retry-After');
        var tmp3_safe_receiver = tmp2_safe_receiver == null ? null : toLongOrNull(tmp2_safe_receiver);
        var tmp_0;
        if (tmp3_safe_receiver == null) {
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.Long.times' call
          tmp_0 = multiply(tmp3_safe_receiver, fromInt(1000));
        }
        var retryAfter = tmp_0;
        var tmp0 = $block(_this__u8e3s4, it);
        // Inline function 'kotlin.comparisons.maxOf' call
        var b = retryAfter == null ? 0n : retryAfter;
        tmp = tmp0 >= b ? tmp0 : b;
      } else {
        tmp = $block(_this__u8e3s4, it);
      }
      return tmp;
    };
  }
  function HttpRequestRetryConfig$HttpRequestRetryConfig$exponentialDelay$lambda($base, $baseDelayMs, $maxDelayMs, this$0, $randomizationMs) {
    return function ($this$delayMillis, retry) {
      var tmp0 = $base;
      // Inline function 'kotlin.math.pow' call
      var n = retry - 1 | 0;
      var tmp$ret$0 = Math.pow(tmp0, n);
      var tmp0_0 = numberToLong(tmp$ret$0 * toNumber($baseDelayMs));
      // Inline function 'kotlin.comparisons.minOf' call
      var b = $maxDelayMs;
      var delay = tmp0_0 <= b ? tmp0_0 : b;
      return add(delay, HttpRequestRetryConfig$randomMs(this$0, $randomizationMs));
    };
  }
  function HttpRequestRetryConfig() {
    this.g4d_1 = HttpRequestRetryConfig$HttpRequestRetryConfig$delay$slambda_0(null);
    this.h4d_1 = HttpRequestRetryConfig$HttpRequestRetryConfig$modifyRequest$lambda;
    this.i4d_1 = 0;
    this.j4d(3);
    this.k4d();
  }
  protoOf(HttpRequestRetryConfig).l4d = function () {
    var tmp = this.d4d_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('shouldRetry');
    }
  };
  protoOf(HttpRequestRetryConfig).m4d = function () {
    var tmp = this.e4d_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('shouldRetryOnException');
    }
  };
  protoOf(HttpRequestRetryConfig).n4d = function () {
    var tmp = this.f4d_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('delayMillis');
    }
  };
  protoOf(HttpRequestRetryConfig).o4d = function (maxRetries, block) {
    if (!(maxRetries === -1))
      this.i4d_1 = maxRetries;
    this.d4d_1 = block;
  };
  protoOf(HttpRequestRetryConfig).p4d = function (maxRetries, block) {
    if (!(maxRetries === -1))
      this.i4d_1 = maxRetries;
    this.e4d_1 = block;
  };
  protoOf(HttpRequestRetryConfig).q4d = function (maxRetries, retryOnTimeout) {
    this.p4d(maxRetries, HttpRequestRetryConfig$HttpRequestRetryConfig$retryOnException$lambda(retryOnTimeout));
  };
  protoOf(HttpRequestRetryConfig).r4d = function (maxRetries, retryOnTimeout, $super) {
    maxRetries = maxRetries === VOID ? -1 : maxRetries;
    retryOnTimeout = retryOnTimeout === VOID ? false : retryOnTimeout;
    var tmp;
    if ($super === VOID) {
      this.q4d(maxRetries, retryOnTimeout);
      tmp = Unit$instance;
    } else {
      tmp = $super.q4d.call(this, maxRetries, retryOnTimeout);
    }
    return tmp;
  };
  protoOf(HttpRequestRetryConfig).s4d = function (maxRetries) {
    this.o4d(maxRetries, HttpRequestRetryConfig$HttpRequestRetryConfig$retryOnServerErrors$lambda);
  };
  protoOf(HttpRequestRetryConfig).j4d = function (maxRetries) {
    this.s4d(maxRetries);
    this.r4d(maxRetries);
  };
  protoOf(HttpRequestRetryConfig).t4d = function (respectRetryAfterHeader, block) {
    this.f4d_1 = HttpRequestRetryConfig$HttpRequestRetryConfig$delayMillis$lambda(respectRetryAfterHeader, block);
  };
  protoOf(HttpRequestRetryConfig).u4d = function (base, baseDelayMs, maxDelayMs, randomizationMs, respectRetryAfterHeader) {
    // Inline function 'kotlin.check' call
    if (!(base > 0)) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
    }
    // Inline function 'kotlin.check' call
    if (!(baseDelayMs > 0n)) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
    }
    // Inline function 'kotlin.check' call
    if (!(maxDelayMs > 0n)) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
    }
    // Inline function 'kotlin.check' call
    if (!(randomizationMs >= 0n)) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
    }
    this.t4d(respectRetryAfterHeader, HttpRequestRetryConfig$HttpRequestRetryConfig$exponentialDelay$lambda(base, baseDelayMs, maxDelayMs, this, randomizationMs));
  };
  protoOf(HttpRequestRetryConfig).k4d = function (base, baseDelayMs, maxDelayMs, randomizationMs, respectRetryAfterHeader, $super) {
    base = base === VOID ? 2.0 : base;
    baseDelayMs = baseDelayMs === VOID ? 1000n : baseDelayMs;
    maxDelayMs = maxDelayMs === VOID ? 60000n : maxDelayMs;
    randomizationMs = randomizationMs === VOID ? 1000n : randomizationMs;
    respectRetryAfterHeader = respectRetryAfterHeader === VOID ? true : respectRetryAfterHeader;
    var tmp;
    if ($super === VOID) {
      this.u4d(base, baseDelayMs, maxDelayMs, randomizationMs, respectRetryAfterHeader);
      tmp = Unit$instance;
    } else {
      tmp = $super.u4d.call(this, base, baseDelayMs, maxDelayMs, randomizationMs, respectRetryAfterHeader);
    }
    return tmp;
  };
  function HttpRetryShouldRetryContext(retryCount) {
    this.v4d_1 = retryCount;
  }
  function HttpRetryDelayContext(request, response, cause) {
    this.a4d_1 = request;
    this.b4d_1 = response;
    this.c4d_1 = cause;
  }
  function HttpRetryModifyRequestContext(request, response, cause, retryCount) {
    this.w4d_1 = request;
    this.x4d_1 = response;
    this.y4d_1 = cause;
    this.z4d_1 = retryCount;
  }
  function throwOnInvalidResponseBody(_this__u8e3s4, $completion) {
    return (new $throwOnInvalidResponseBodyCOROUTINE$(_this__u8e3s4, $completion)).h9();
  }
  function isTimeoutException(_this__u8e3s4) {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    var exception = unwrapCancellationException(_this__u8e3s4);
    var tmp;
    var tmp_0;
    if (exception instanceof HttpRequestTimeoutException) {
      tmp_0 = true;
    } else {
      tmp_0 = exception instanceof ConnectTimeoutException;
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = exception instanceof SocketTimeoutException;
    }
    return tmp;
  }
  function HttpRequestRetryConfig$_init_$ref_mqbboi() {
    return constructCallableReference(function () {
      return new HttpRequestRetryConfig();
    }, 0, 0, 26, '<init>');
  }
  function HttpRequestRetry$lambda($this$createClientPlugin) {
    _init_properties_HttpRequestRetry_kt__h4xjtt();
    var shouldRetry = $this$createClientPlugin.d40_1.l4d();
    var shouldRetryOnException = $this$createClientPlugin.d40_1.m4d();
    var delayMillis = $this$createClientPlugin.d40_1.n4d();
    var delay = $this$createClientPlugin.d40_1.g4d_1;
    var maxRetries = $this$createClientPlugin.d40_1.i4d_1;
    var modifyRequest = $this$createClientPlugin.d40_1.h4d_1;
    $this$createClientPlugin.m4e(HttpRequestRetry$lambda$slambda_0(maxRetries, null));
    $this$createClientPlugin.g40(Send$instance, HttpRequestRetry$lambda$slambda_2(shouldRetry, shouldRetryOnException, maxRetries, delayMillis, modifyRequest, $this$createClientPlugin, delay, null));
    return Unit$instance;
  }
  function HttpRequestRetry$lambda$prepareRequest$lambda($subRequest) {
    return function (cause) {
      var tmp = $subRequest.g3s_1;
      var subRequestJob = isInterface(tmp, CompletableJob) ? tmp : THROW_CCE();
      if (cause == null) {
        subRequestJob.d1w();
      } else {
        subRequestJob.c1w(cause);
      }
      return Unit$instance;
    };
  }
  function invoke$shouldRetry(retryCount, maxRetries, shouldRetry, call) {
    return retryCount < maxRetries && shouldRetry(new HttpRetryShouldRetryContext(retryCount + 1 | 0), call.q3t(), call.c3r());
  }
  function invoke$shouldRetryOnException(retryCount, maxRetries, shouldRetry, subRequest, cause) {
    return retryCount < maxRetries && shouldRetry(new HttpRetryShouldRetryContext(retryCount + 1 | 0), subRequest, cause);
  }
  function invoke$prepareRequest(request) {
    var subRequest = (new HttpRequestBuilder()).n4e(request);
    request.g3s_1.n1q(HttpRequestRetry$lambda$prepareRequest$lambda(subRequest));
    return subRequest;
  }
  function HttpRequestRetry$lambda$slambda($maxRetries, resultContinuation) {
    this.w4e_1 = $maxRetries;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpRequestRetry$lambda$slambda).a4f = function ($this$onRequest, request, _unused_var__etf5q3, $completion) {
    return this.b4f($this$onRequest, request, _unused_var__etf5q3, $completion).h9();
  };
  protoOf(HttpRequestRetry$lambda$slambda).c4f = function (p1, p2, p3, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof OnRequestContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    var tmp_2 = tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE();
    var tmp_3 = ensureNotNull(p3);
    return this.a4f(tmp_0, tmp_2, tmp_3, $completion);
  };
  protoOf(HttpRequestRetry$lambda$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        if (tmp === 0) {
          this.a9_1 = 1;
          var tmp0_elvis_lhs = this.y4e_1.h3s_1.o2n(get_MaxRetriesPerRequestAttributeKey());
          var maxRetriesValue = tmp0_elvis_lhs == null ? this.w4e_1 : tmp0_elvis_lhs;
          this.y4e_1.h3s_1.q2n(get_MaxRetriesPerRequestAttributeKey(), maxRetriesValue);
          return Unit$instance;
        } else if (tmp === 1) {
          throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(HttpRequestRetry$lambda$slambda).b4f = function ($this$onRequest, request, _unused_var__etf5q3, completion) {
    var i = new HttpRequestRetry$lambda$slambda(this.w4e_1, completion);
    i.x4e_1 = $this$onRequest;
    i.y4e_1 = request;
    i.z4e_1 = _unused_var__etf5q3;
    return i;
  };
  function HttpRequestRetry$lambda$slambda_0($maxRetries, resultContinuation) {
    var i = new HttpRequestRetry$lambda$slambda($maxRetries, resultContinuation);
    return constructCallableReference(function ($this$onRequest, request, _unused_var__etf5q3, $completion) {
      return i.a4f($this$onRequest, request, _unused_var__etf5q3, $completion);
    }, 3);
  }
  function HttpRequestRetry$lambda$slambda_1($shouldRetry, $shouldRetryOnException, $maxRetries, $delayMillis, $modifyRequest, $this_createClientPlugin, $delay, resultContinuation) {
    this.l4f_1 = $shouldRetry;
    this.m4f_1 = $shouldRetryOnException;
    this.n4f_1 = $maxRetries;
    this.o4f_1 = $delayMillis;
    this.p4f_1 = $modifyRequest;
    this.q4f_1 = $this_createClientPlugin;
    this.r4f_1 = $delay;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpRequestRetry$lambda$slambda_1).m46 = function ($this$on, request, $completion) {
    return this.n46($this$on, request, $completion).h9();
  };
  protoOf(HttpRequestRetry$lambda$slambda_1).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof Send$Sender ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.m46(tmp_0, tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpRequestRetry$lambda$slambda_1).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 8;
            this.v4f_1 = 0;
            var tmp0_elvis_lhs = this.t4f_1.h3s_1.o2n(get_ShouldRetryPerRequestAttributeKey());
            this.c4g_1 = tmp0_elvis_lhs == null ? this.l4f_1 : tmp0_elvis_lhs;
            var tmp1_elvis_lhs = this.t4f_1.h3s_1.o2n(get_ShouldRetryOnExceptionPerRequestAttributeKey());
            this.a4g_1 = tmp1_elvis_lhs == null ? this.m4f_1 : tmp1_elvis_lhs;
            var tmp2_elvis_lhs = this.t4f_1.h3s_1.o2n(get_MaxRetriesPerRequestAttributeKey());
            this.b4g_1 = tmp2_elvis_lhs == null ? this.n4f_1 : tmp2_elvis_lhs;
            var tmp3_elvis_lhs = this.t4f_1.h3s_1.o2n(get_RetryDelayPerRequestAttributeKey());
            this.w4f_1 = tmp3_elvis_lhs == null ? this.o4f_1 : tmp3_elvis_lhs;
            var tmp4_elvis_lhs = this.t4f_1.h3s_1.o2n(get_ModifyRequestPerRequestAttributeKey());
            this.d4g_1 = tmp4_elvis_lhs == null ? this.p4f_1 : tmp4_elvis_lhs;
            this.x4f_1 = null;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            if (!true) {
              this.z8_1 = 9;
              continue $sm;
            }

            this.z4f_1 = invoke$prepareRequest(this.t4f_1);
            this.a9_1 = 5;
            if (!(this.x4f_1 == null)) {
              var modifyRequestContext = new HttpRetryModifyRequestContext(this.t4f_1, this.x4f_1.n4c_1, this.x4f_1.o4c_1, this.x4f_1.m4c_1);
              this.d4g_1(modifyRequestContext, this.z4f_1);
            }

            this.z8_1 = 2;
            suspendResult = this.s4f_1.q46(this.z4f_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.u4f_1 = suspendResult;
            if (!invoke$shouldRetry(this.v4f_1, this.b4g_1, this.c4g_1, this.u4f_1)) {
              this.z8_1 = 4;
              suspendResult = throwOnInvalidResponseBody(this.u4f_1.c3r(), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.z8_1 = 3;
              continue $sm;
            }

          case 3:
            this.v4f_1 = this.v4f_1 + 1 | 0;
            this.y4f_1 = new HttpRetryEventData(this.z4f_1, this.v4f_1, this.u4f_1.c3r(), null);
            this.a9_1 = 8;
            this.z8_1 = 6;
            continue $sm;
          case 4:
            this.a9_1 = 8;
            this.z8_1 = 9;
            continue $sm;
          case 5:
            this.a9_1 = 8;
            if (this.c9_1 instanceof Error) {
              var cause = this.c9_1;
              if (!invoke$shouldRetryOnException(this.v4f_1, this.b4g_1, this.a4g_1, this.z4f_1, cause)) {
                throw cause;
              }
              this.v4f_1 = this.v4f_1 + 1 | 0;
              this.y4f_1 = new HttpRetryEventData(this.z4f_1, this.v4f_1, null, cause);
              this.z8_1 = 6;
              continue $sm;
            } else {
              throw this.c9_1;
            }

          case 6:
            this.a9_1 = 8;
            var retryData = this.y4f_1;
            this.x4f_1 = retryData;
            this.q4f_1.c40_1.d3q_1.z3a(get_HttpRequestRetryEvent(), this.x4f_1);
            var delayContext = new HttpRetryDelayContext(this.x4f_1.l4c_1, this.x4f_1.n4c_1, this.x4f_1.o4c_1);
            this.z8_1 = 7;
            suspendResult = this.r4f_1(this.w4f_1(delayContext, this.v4f_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 7:
            var this_0 = get_LOGGER_5();
            if (get_isTraceEnabled(this_0)) {
              this_0.l2u('Retrying request ' + this.t4f_1.c3s_1.toString() + ' attempt: ' + this.v4f_1);
            }

            this.z8_1 = 1;
            continue $sm;
          case 8:
            throw this.c9_1;
          case 9:
            return this.u4f_1;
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
  protoOf(HttpRequestRetry$lambda$slambda_1).n46 = function ($this$on, request, completion) {
    var i = new HttpRequestRetry$lambda$slambda_1(this.l4f_1, this.m4f_1, this.n4f_1, this.o4f_1, this.p4f_1, this.q4f_1, this.r4f_1, completion);
    i.s4f_1 = $this$on;
    i.t4f_1 = request;
    return i;
  };
  function HttpRequestRetry$lambda$slambda_2($shouldRetry, $shouldRetryOnException, $maxRetries, $delayMillis, $modifyRequest, $this_createClientPlugin, $delay, resultContinuation) {
    var i = new HttpRequestRetry$lambda$slambda_1($shouldRetry, $shouldRetryOnException, $maxRetries, $delayMillis, $modifyRequest, $this_createClientPlugin, $delay, resultContinuation);
    return constructCallableReference(function ($this$on, request, $completion) {
      return i.m46($this$on, request, $completion);
    }, 2);
  }
  function $throwOnInvalidResponseBodyCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.i4e_1 = _this__u8e3s4;
  }
  protoOf($throwOnInvalidResponseBodyCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 6;
            if (get_isSaved(this.i4e_1)) {
              this.j4e_1 = this.i4e_1.w3t();
              this.z8_1 = 1;
              continue $sm;
            } else {
              this.k4e_1 = false;
              this.z8_1 = 4;
              continue $sm;
            }

          case 1:
            this.a9_1 = 5;
            this.z8_1 = 2;
            suspendResult = this.j4e_1.t2c(VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.l4e_1 = suspendResult;
            this.a9_1 = 6;
            this.z8_1 = 3;
            continue $sm;
          case 3:
            var tmp_0 = this.l4e_1;
            this.a9_1 = 6;
            var this_0 = this.j4e_1;
            var tmp_1;
            try {
              cancel_1(this_0);
              tmp_1 = Result$__init__impl__6qmjmw(Unit$instance);
            } catch ($p) {
              var tmp_2;
              if ($p instanceof Error) {
                var e = $p;
                tmp_2 = Result$__init__impl__6qmjmw(createFailure(e));
              } else {
                throw $p;
              }
              tmp_1 = tmp_2;
            }

            var this_1 = tmp_1;
            var tmp0_safe_receiver = Result$exceptionOrNull_impl_zaq091(this_1);
            if (tmp0_safe_receiver == null)
              null;
            else {
              get_LOGGER_5().k2u('Failed to close response body channel', tmp0_safe_receiver);
            }

            this.k4e_1 = tmp_0;
            this.z8_1 = 4;
            continue $sm;
          case 4:
            return this.k4e_1;
          case 5:
            this.a9_1 = 6;
            var t = this.c9_1;
            var this_2 = this.j4e_1;
            var tmp_3;
            try {
              cancel_1(this_2);
              tmp_3 = Result$__init__impl__6qmjmw(Unit$instance);
            } catch ($p_0) {
              var tmp_4;
              if ($p_0 instanceof Error) {
                var e_0 = $p_0;
                tmp_4 = Result$__init__impl__6qmjmw(createFailure(e_0));
              } else {
                throw $p_0;
              }
              tmp_3 = tmp_4;
            }

            var this_3 = tmp_3;
            var tmp0_safe_receiver_0 = Result$exceptionOrNull_impl_zaq091(this_3);
            if (tmp0_safe_receiver_0 == null)
              null;
            else {
              get_LOGGER_5().k2u('Failed to close response body channel', tmp0_safe_receiver_0);
            }

            throw t;
          case 6:
            throw this.c9_1;
        }
      } catch ($p_1) {
        var e_1 = $p_1;
        if (this.a9_1 === 6) {
          throw e_1;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e_1;
        }
      }
     while (true);
  };
  var properties_initialized_HttpRequestRetry_kt_jcpv6l;
  function _init_properties_HttpRequestRetry_kt__h4xjtt() {
    var state = properties_initialized_HttpRequestRetry_kt_jcpv6l;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpRequestRetry_kt_jcpv6l = 0;
    try {
      LOGGER_5 = KtorSimpleLogger('io.ktor.client.plugins.HttpRequestRetry');
      HttpRequestRetryEvent = new EventDefinition();
      var tmp = HttpRequestRetryConfig$_init_$ref_mqbboi();
      HttpRequestRetry = createClientPlugin_0('RetryFeature', tmp, HttpRequestRetry$lambda);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'MaxRetriesPerRequestAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_0 = PrimitiveClasses$getInstance().bc();
      var tmp_1 = !(null == null) && typeof null === 'number';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_2;
      try {
        tmp_2 = createKType(PrimitiveClasses$getInstance().bc(), arrayOf([]), false);
      } catch ($p) {
        var tmp_3;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_3 = null;
        } else {
          throw $p;
        }
        tmp_2 = tmp_3;
      }
      var tmp$ret$2 = tmp_2;
      var tmp$ret$1 = new TypeInfo(tmp_0, tmp_1, tmp$ret$2);
      MaxRetriesPerRequestAttributeKey = new AttributeKey(name, tmp$ret$1);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_0 = 'ShouldRetryPerRequestAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_4 = PrimitiveClasses$getInstance().functionClass(3);
      var tmp_5 = !(null == null) && typeof null === 'function';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_6;
      try {
        tmp_6 = createKType(PrimitiveClasses$getInstance().functionClass(3), arrayOf([createInvariantKTypeProjection(createKType(getKClass(HttpRetryShouldRetryContext), arrayOf([]), false)), createInvariantKTypeProjection(createKType(getKClass(HttpRequest_0), arrayOf([]), false)), createInvariantKTypeProjection(createKType(getKClass(HttpResponse), arrayOf([]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().yb(), arrayOf([]), false))]), false);
      } catch ($p_0) {
        var tmp_7;
        if ($p_0 instanceof Error) {
          var _unused_var__etf5q3_0 = $p_0;
          tmp_7 = null;
        } else {
          throw $p_0;
        }
        tmp_6 = tmp_7;
      }
      var tmp$ret$2_0 = tmp_6;
      var tmp$ret$1_0 = new TypeInfo(tmp_4, tmp_5, tmp$ret$2_0);
      ShouldRetryPerRequestAttributeKey = new AttributeKey(name_0, tmp$ret$1_0);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_1 = 'ShouldRetryOnExceptionPerRequestAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_8 = PrimitiveClasses$getInstance().functionClass(3);
      var tmp_9 = !(null == null) && typeof null === 'function';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_10;
      try {
        tmp_10 = createKType(PrimitiveClasses$getInstance().functionClass(3), arrayOf([createInvariantKTypeProjection(createKType(getKClass(HttpRetryShouldRetryContext), arrayOf([]), false)), createInvariantKTypeProjection(createKType(getKClass(HttpRequestBuilder), arrayOf([]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().hc(), arrayOf([]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().yb(), arrayOf([]), false))]), false);
      } catch ($p_1) {
        var tmp_11;
        if ($p_1 instanceof Error) {
          var _unused_var__etf5q3_1 = $p_1;
          tmp_11 = null;
        } else {
          throw $p_1;
        }
        tmp_10 = tmp_11;
      }
      var tmp$ret$2_1 = tmp_10;
      var tmp$ret$1_1 = new TypeInfo(tmp_8, tmp_9, tmp$ret$2_1);
      ShouldRetryOnExceptionPerRequestAttributeKey = new AttributeKey(name_1, tmp$ret$1_1);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_2 = 'ModifyRequestPerRequestAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_12 = PrimitiveClasses$getInstance().functionClass(2);
      var tmp_13 = !(null == null) && typeof null === 'function';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_14;
      try {
        tmp_14 = createKType(PrimitiveClasses$getInstance().functionClass(2), arrayOf([createInvariantKTypeProjection(createKType(getKClass(HttpRetryModifyRequestContext), arrayOf([]), false)), createInvariantKTypeProjection(createKType(getKClass(HttpRequestBuilder), arrayOf([]), false)), createInvariantKTypeProjection(createKType(getKClass(Unit), arrayOf([]), false))]), false);
      } catch ($p_2) {
        var tmp_15;
        if ($p_2 instanceof Error) {
          var _unused_var__etf5q3_2 = $p_2;
          tmp_15 = null;
        } else {
          throw $p_2;
        }
        tmp_14 = tmp_15;
      }
      var tmp$ret$2_2 = tmp_14;
      var tmp$ret$1_2 = new TypeInfo(tmp_12, tmp_13, tmp$ret$2_2);
      ModifyRequestPerRequestAttributeKey = new AttributeKey(name_2, tmp$ret$1_2);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_3 = 'RetryDelayPerRequestAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_16 = PrimitiveClasses$getInstance().functionClass(2);
      var tmp_17 = !(null == null) && typeof null === 'function';
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_18;
      try {
        tmp_18 = createKType(PrimitiveClasses$getInstance().functionClass(2), arrayOf([createInvariantKTypeProjection(createKType(getKClass(HttpRetryDelayContext), arrayOf([]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().bc(), arrayOf([]), false)), createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().cc(), arrayOf([]), false))]), false);
      } catch ($p_3) {
        var tmp_19;
        if ($p_3 instanceof Error) {
          var _unused_var__etf5q3_3 = $p_3;
          tmp_19 = null;
        } else {
          throw $p_3;
        }
        tmp_18 = tmp_19;
      }
      var tmp$ret$2_3 = tmp_18;
      var tmp$ret$1_3 = new TypeInfo(tmp_16, tmp_17, tmp$ret$2_3);
      RetryDelayPerRequestAttributeKey = new AttributeKey(name_3, tmp$ret$1_3);
    } catch ($p_4) {
      var reason = $p_4;
      properties_initialized_HttpRequestRetry_kt_jcpv6l = 2;
      staticInitializationFailure(reason);
    }
  }
  var HttpSend$Plugin$instance;
  function HttpSend$Plugin$getInstance() {
    HttpSend$static_init();
    return HttpSend$Plugin$instance;
  }
  function HttpSend$Plugin$HttpSend$Plugin$install$slambda($plugin, $scope, resultContinuation) {
    this.m4g_1 = $plugin;
    this.n4g_1 = $scope;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpSend$Plugin$HttpSend$Plugin$install$slambda).v3q = function ($this$intercept, content, $completion) {
    return this.w3q($this$intercept, content, $completion).h9();
  };
  protoOf(HttpSend$Plugin$HttpSend$Plugin$install$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3q(tmp_0, tmp_1, $completion);
  };
  protoOf(HttpSend$Plugin$HttpSend$Plugin$install$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            if (!(this.p4g_1 instanceof OutgoingContent)) {
              var message = trimMargin('\n|Fail to prepare request body for sending. \n|The body type is: ' + toString(getKClassFromExpression(this.p4g_1)) + ', with Content-Type: ' + toString_0(contentType(this.o4g_1.m2t_1)) + '.\n|\n|If you expect serialized body, please check that you have installed the corresponding plugin(like `ContentNegotiation`) and set `Content-Type` header.');
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            }

            var tmp0 = this.o4g_1.m2t_1;
            var body = this.p4g_1;
            if (body == null) {
              tmp0.f3s_1 = NullBody$instance;
              var tmp_0 = getKClass(OutgoingContent);
              var tmp_1 = null instanceof OutgoingContent;
              var tmp_2;
              try {
                tmp_2 = createKType(getKClass(OutgoingContent), arrayOf([]), false);
              } catch ($p) {
                var tmp_3;
                if ($p instanceof Error) {
                  var _unused_var__etf5q3 = $p;
                  tmp_3 = null;
                } else {
                  throw $p;
                }
                tmp_2 = tmp_3;
              }
              tmp0.x3x(new TypeInfo(tmp_0, tmp_1, tmp_2));
            } else {
              if (body instanceof OutgoingContent) {
                tmp0.f3s_1 = body;
                tmp0.x3x(null);
              } else {
                tmp0.f3s_1 = body;
                var tmp_4 = getKClass(OutgoingContent);
                var tmp_5 = null instanceof OutgoingContent;
                var tmp_6;
                try {
                  tmp_6 = createKType(getKClass(OutgoingContent), arrayOf([]), false);
                } catch ($p_0) {
                  var tmp_7;
                  if ($p_0 instanceof Error) {
                    var _unused_var__etf5q3_0 = $p_0;
                    tmp_7 = null;
                  } else {
                    throw $p_0;
                  }
                  tmp_6 = tmp_7;
                }
                tmp0.x3x(new TypeInfo(tmp_4, tmp_5, tmp_6));
              }
            }

            var maxRetries = this.o4g_1.m2t_1.h3s_1.o2n(get_MaxRetriesPerRequestAttributeKey());
            var tmp_8;
            if (!(maxRetries == null) && maxRetries >= this.m4g_1.q4g_1) {
              var tmp_9;
              if (maxRetries < 2147483647) {
                tmp_9 = maxRetries + 1 | 0;
              } else {
                tmp_9 = maxRetries;
              }
              tmp_8 = tmp_9;
            } else {
              tmp_8 = this.m4g_1.q4g_1;
            }

            var maxSendCount = tmp_8;
            var realSender = new HttpSend$DefaultSender(maxSendCount, this.n4g_1);
            var interceptedSender = realSender;
            var _iterator__ex2g4s = reversed(this.m4g_1.r4g_1).t();
            while (_iterator__ex2g4s.u()) {
              var interceptor = _iterator__ex2g4s.v();
              interceptedSender = new HttpSend$InterceptedSender(interceptor, interceptedSender);
            }

            this.z8_1 = 1;
            suspendResult = interceptedSender.s4g(this.o4g_1.m2t_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var call = suspendResult;
            this.z8_1 = 2;
            suspendResult = this.o4g_1.q2s(call, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return Unit$instance;
          case 3:
            throw this.c9_1;
        }
      } catch ($p_1) {
        var e = $p_1;
        if (this.a9_1 === 3) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  protoOf(HttpSend$Plugin$HttpSend$Plugin$install$slambda).w3q = function ($this$intercept, content, completion) {
    var i = new HttpSend$Plugin$HttpSend$Plugin$install$slambda(this.m4g_1, this.n4g_1, completion);
    i.o4g_1 = $this$intercept;
    i.p4g_1 = content;
    return i;
  };
  function HttpSend$Plugin$HttpSend$Plugin$install$slambda_0($plugin, $scope, resultContinuation) {
    var i = new HttpSend$Plugin$HttpSend$Plugin$install$slambda($plugin, $scope, resultContinuation);
    return constructCallableReference(function ($this$intercept, content, $completion) {
      return i.v3q($this$intercept, content, $completion);
    }, 2);
  }
  function HttpSend$DefaultSender$$executeCOROUTINE$(_this__u8e3s4, requestBuilder, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.b4h_1 = _this__u8e3s4;
    this.c4h_1 = requestBuilder;
  }
  protoOf(HttpSend$DefaultSender$$executeCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            var tmp0_safe_receiver = this.b4h_1.g4h_1;
            if (tmp0_safe_receiver == null)
              null;
            else {
              cancel(tmp0_safe_receiver);
            }

            if (this.b4h_1.f4h_1 >= this.b4h_1.d4h_1) {
              throw new SendCountExceedException('Max send count ' + this.b4h_1.d4h_1 + ' exceeded. Consider increasing the property ' + 'maxSendCount if more is required.');
            }

            var _unary__edvuaz = this.b4h_1.f4h_1;
            this.b4h_1.f4h_1 = _unary__edvuaz + 1 | 0;
            this.z8_1 = 1;
            suspendResult = this.b4h_1.e4h_1.z3p_1.l2t(this.c4h_1, this.c4h_1.f3s_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var sendResult = suspendResult;
            var tmp1_elvis_lhs = sendResult instanceof HttpClientCall ? sendResult : null;
            var tmp_0;
            if (tmp1_elvis_lhs == null) {
              var message = 'Failed to execute send pipeline. Expected [HttpClientCall], but received ' + toString(sendResult);
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
            } else {
              tmp_0 = tmp1_elvis_lhs;
            }

            var call = tmp_0;
            this.b4h_1.g4h_1 = call;
            return call;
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
  var HttpSend$static_init_state;
  function HttpSend$static_init() {
    var state = HttpSend$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpSend);
    }
    HttpSend$static_init_state = 0;
    try {
      if (HttpSend$Plugin$instance == null)
        new HttpSend$Plugin();
    } catch ($p) {
      var reason = $p;
      HttpSend$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpSend$Config() {
    this.h4h_1 = 20;
  }
  function HttpSend$Plugin() {
    HttpSend$Plugin$instance = this;
    // Inline function 'io.ktor.util.AttributeKey' call
    var name = 'HttpSend';
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = getKClass(HttpSend);
    var tmp_0 = null instanceof HttpSend;
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(getKClass(HttpSend), arrayOf([]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.i4h_1 = new AttributeKey(name, tmp$ret$1);
  }
  protoOf(HttpSend$Plugin).m1 = function () {
    return this.i4h_1;
  };
  protoOf(HttpSend$Plugin).j4h = function (block) {
    // Inline function 'kotlin.apply' call
    var this_0 = new HttpSend$Config();
    block(this_0);
    var config = this_0;
    return new HttpSend(config.h4h_1);
  };
  protoOf(HttpSend$Plugin).h3t = function (block) {
    return this.j4h(block);
  };
  protoOf(HttpSend$Plugin).k4h = function (plugin, scope) {
    var tmp = HttpRequestPipeline$Phases$getInstance().i3z_1;
    scope.x3p_1.q2t(tmp, HttpSend$Plugin$HttpSend$Plugin$install$slambda_0(plugin, scope, null));
  };
  protoOf(HttpSend$Plugin).i3t = function (plugin, scope) {
    return this.k4h(plugin instanceof HttpSend ? plugin : THROW_CCE(), scope);
  };
  function HttpSend$InterceptedSender(interceptor, nextSender) {
    this.l4h_1 = interceptor;
    this.m4h_1 = nextSender;
  }
  protoOf(HttpSend$InterceptedSender).s4g = function (requestBuilder, $completion) {
    return this.l4h_1(this.m4h_1, requestBuilder, $completion);
  };
  function HttpSend$DefaultSender(maxSendCount, client) {
    this.d4h_1 = maxSendCount;
    this.e4h_1 = client;
    this.f4h_1 = 0;
    this.g4h_1 = null;
  }
  protoOf(HttpSend$DefaultSender).s4g = function (requestBuilder, $completion) {
    return (new HttpSend$DefaultSender$$executeCOROUTINE$(this, requestBuilder, $completion)).h9();
  };
  function HttpSend(maxSendCount) {
    HttpSend$Plugin$getInstance();
    maxSendCount = maxSendCount === VOID ? 20 : maxSendCount;
    HttpSend$static_init();
    this.q4g_1 = maxSendCount;
    // Inline function 'kotlin.collections.mutableListOf' call
    this.r4g_1 = ArrayList$ArrayList_init_$Create$();
  }
  protoOf(HttpSend).n4h = function (block) {
    // Inline function 'kotlin.collections.plusAssign' call
    this.r4g_1.c1(block);
  };
  function Sender() {
  }
  function SendCountExceedException(message) {
    IllegalStateException$IllegalStateException_init_$Init$_0(message, this);
    captureStack(this, SendCountExceedException);
  }
  function get_LOGGER_6() {
    _init_properties_HttpTimeout_kt__pucqrr();
    return LOGGER_6;
  }
  var LOGGER_6;
  var HttpTimeout;
  function timeout(_this__u8e3s4, block) {
    _init_properties_HttpTimeout_kt__pucqrr();
    // Inline function 'kotlin.apply' call
    var this_0 = HttpTimeoutConfig$HttpTimeoutConfig_init_$Create$();
    block(this_0);
    return _this__u8e3s4.o4h(HttpTimeoutCapability$instance, this_0);
  }
  var HttpTimeoutConfig$Companion$instance;
  function HttpTimeoutConfig$Companion$getInstance() {
    HttpTimeoutConfig$static_init();
    return HttpTimeoutConfig$Companion$instance;
  }
  var HttpTimeoutConfig$static_init_state;
  function HttpTimeoutConfig$static_init() {
    var state = HttpTimeoutConfig$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpTimeoutConfig);
    }
    HttpTimeoutConfig$static_init_state = 0;
    try {
      if (HttpTimeoutConfig$Companion$instance == null)
        new HttpTimeoutConfig$Companion();
    } catch ($p) {
      var reason = $p;
      HttpTimeoutConfig$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpTimeoutConfig$HttpTimeoutConfig_init_$Init$(requestTimeoutMillis, connectTimeoutMillis, socketTimeoutMillis, $this) {
    requestTimeoutMillis = requestTimeoutMillis === VOID ? null : requestTimeoutMillis;
    connectTimeoutMillis = connectTimeoutMillis === VOID ? null : connectTimeoutMillis;
    socketTimeoutMillis = socketTimeoutMillis === VOID ? null : socketTimeoutMillis;
    HttpTimeoutConfig$static_init();
    HttpTimeoutConfig.call($this);
    $this.s4h(requestTimeoutMillis);
    $this.t4h(connectTimeoutMillis);
    $this.u4h(socketTimeoutMillis);
    return $this;
  }
  function HttpTimeoutConfig$HttpTimeoutConfig_init_$Create$(requestTimeoutMillis, connectTimeoutMillis, socketTimeoutMillis) {
    return HttpTimeoutConfig$HttpTimeoutConfig_init_$Init$(requestTimeoutMillis, connectTimeoutMillis, socketTimeoutMillis, objectCreate(protoOf(HttpTimeoutConfig)));
  }
  function HttpTimeoutConfig$checkTimeoutValue($this, value) {
    // Inline function 'kotlin.require' call
    if (!(value == null || value > 0n)) {
      var message = 'Only positive timeout values are allowed, for infinite timeout use HttpTimeoutConfig.INFINITE_TIMEOUT_MS';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return value;
  }
  function HttpTimeoutConfig$Companion() {
    HttpTimeoutConfig$Companion$instance = this;
    this.v4h_1 = 9223372036854775807n;
    // Inline function 'io.ktor.util.AttributeKey' call
    var name = 'TimeoutConfiguration';
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = getKClass(HttpTimeoutConfig);
    var tmp_0 = null instanceof HttpTimeoutConfig;
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(getKClass(HttpTimeoutConfig), arrayOf([]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.w4h_1 = new AttributeKey(name, tmp$ret$1);
  }
  protoOf(HttpTimeoutConfig).s4h = function (value) {
    this.p4h_1 = HttpTimeoutConfig$checkTimeoutValue(this, value);
  };
  protoOf(HttpTimeoutConfig).x4h = function () {
    return this.p4h_1;
  };
  protoOf(HttpTimeoutConfig).t4h = function (value) {
    this.q4h_1 = HttpTimeoutConfig$checkTimeoutValue(this, value);
  };
  protoOf(HttpTimeoutConfig).y4h = function () {
    return this.q4h_1;
  };
  protoOf(HttpTimeoutConfig).u4h = function (value) {
    this.r4h_1 = HttpTimeoutConfig$checkTimeoutValue(this, value);
  };
  protoOf(HttpTimeoutConfig).z4h = function () {
    return this.r4h_1;
  };
  protoOf(HttpTimeoutConfig).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof HttpTimeoutConfig))
      THROW_CCE();
    if (!(this.p4h_1 == other.p4h_1))
      return false;
    if (!(this.q4h_1 == other.q4h_1))
      return false;
    if (!(this.r4h_1 == other.r4h_1))
      return false;
    return true;
  };
  protoOf(HttpTimeoutConfig).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.p4h_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
    var result = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    var tmp = imul(31, result);
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = this.q4h_1;
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
    result = tmp + (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0) | 0;
    var tmp_0 = imul(31, result);
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_1 = this.r4h_1;
    var tmp1_elvis_lhs_1 = tmp0_safe_receiver_1 == null ? null : hashCode(tmp0_safe_receiver_1);
    result = tmp_0 + (tmp1_elvis_lhs_1 == null ? 0 : tmp1_elvis_lhs_1) | 0;
    return result;
  };
  function HttpTimeoutConfig() {
    HttpTimeoutConfig$Companion$getInstance();
    HttpTimeoutConfig$static_init();
    this.p4h_1 = 0n;
    this.q4h_1 = 0n;
    this.r4h_1 = 0n;
  }
  var HttpTimeoutCapability$instance;
  function HttpTimeoutCapability() {
  }
  protoOf(HttpTimeoutCapability).toString = function () {
    return 'HttpTimeoutCapability';
  };
  protoOf(HttpTimeoutCapability).hashCode = function () {
    return 2058496954;
  };
  protoOf(HttpTimeoutCapability).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HttpTimeoutCapability))
      return false;
    return true;
  };
  function HttpRequestTimeoutException$HttpRequestTimeoutException_init_$Init$(request, $this) {
    var tmp = request.c3s_1.b38();
    var tmp0_safe_receiver = request.a4i(HttpTimeoutCapability$instance);
    HttpRequestTimeoutException.call($this, tmp, tmp0_safe_receiver == null ? null : tmp0_safe_receiver.x4h());
    return $this;
  }
  function HttpRequestTimeoutException$HttpRequestTimeoutException_init_$Create$(request) {
    var tmp = HttpRequestTimeoutException$HttpRequestTimeoutException_init_$Init$(request, objectCreate(protoOf(HttpRequestTimeoutException)));
    captureStack(tmp, HttpRequestTimeoutException$HttpRequestTimeoutException_init_$Create$);
    return tmp;
  }
  function HttpRequestTimeoutException(url, timeoutMillis, cause) {
    cause = cause === VOID ? null : cause;
    IOException$IOException_init_$Init$('Request timeout has expired [url=' + url + ', request_timeout=' + toString(timeoutMillis == null ? 'unknown' : timeoutMillis) + ' ms]', cause, this);
    captureStack(this, HttpRequestTimeoutException);
    this.b4i_1 = url;
    this.c4i_1 = timeoutMillis;
  }
  protoOf(HttpRequestTimeoutException).m1w = function () {
    return new HttpRequestTimeoutException(this.b4i_1, this.c4i_1, this.cause);
  };
  function get_supportsRequestTimeout(_this__u8e3s4) {
    _init_properties_HttpTimeout_kt__pucqrr();
    var tmp;
    var tmp_0;
    if (!isWebsocket(_this__u8e3s4.c3s_1.r36())) {
      tmp_0 = !(_this__u8e3s4.f3s_1 instanceof ClientUpgradeContent);
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = !(_this__u8e3s4.f3s_1 instanceof SSEClientContent);
    } else {
      tmp = false;
    }
    return tmp;
  }
  function applyRequestTimeout(_this__u8e3s4, request, requestTimeout) {
    _init_properties_HttpTimeout_kt__pucqrr();
    if (requestTimeout == null || requestTimeout === 9223372036854775807n)
      return Unit$instance;
    var executionContext = request.g3s_1;
    var tmp = new CoroutineName('request-timeout');
    var killer = launch(_this__u8e3s4, tmp, VOID, applyRequestTimeout$slambda_0(requestTimeout, request, executionContext, null));
    request.g3s_1.n1q(applyRequestTimeout$lambda(killer));
  }
  function HttpTimeoutConfig$_init_$ref_dl1k0m() {
    return constructCallableReference(function () {
      return HttpTimeoutConfig$HttpTimeoutConfig_init_$Create$();
    }, 0, 0, 27);
  }
  function HttpTimeout$lambda($this$createClientPlugin) {
    _init_properties_HttpTimeout_kt__pucqrr();
    var requestTimeoutMillis = $this$createClientPlugin.d40_1.x4h();
    var connectTimeoutMillis = $this$createClientPlugin.d40_1.y4h();
    var socketTimeoutMillis = $this$createClientPlugin.d40_1.z4h();
    $this$createClientPlugin.g40(Send$instance, HttpTimeout$lambda$slambda_0(connectTimeoutMillis, socketTimeoutMillis, requestTimeoutMillis, null));
    return Unit$instance;
  }
  function invoke$hasNotNullTimeouts(requestTimeoutMillis, connectTimeoutMillis, socketTimeoutMillis, supportsRequestTimeout) {
    return supportsRequestTimeout && !(requestTimeoutMillis == null) || !(connectTimeoutMillis == null) || !(socketTimeoutMillis == null);
  }
  function HttpTimeout$lambda$slambda($connectTimeoutMillis, $socketTimeoutMillis, $requestTimeoutMillis, resultContinuation) {
    this.l4i_1 = $connectTimeoutMillis;
    this.m4i_1 = $socketTimeoutMillis;
    this.n4i_1 = $requestTimeoutMillis;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HttpTimeout$lambda$slambda).m46 = function ($this$on, request, $completion) {
    return this.n46($this$on, request, $completion).h9();
  };
  protoOf(HttpTimeout$lambda$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof Send$Sender ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.m46(tmp_0, tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(HttpTimeout$lambda$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            var supportsRequestTimeout = get_supportsRequestTimeout(this.p4i_1);
            var configuration = this.p4i_1.a4i(HttpTimeoutCapability$instance);
            if (configuration == null && invoke$hasNotNullTimeouts(this.n4i_1, this.l4i_1, this.m4i_1, supportsRequestTimeout)) {
              configuration = HttpTimeoutConfig$HttpTimeoutConfig_init_$Create$();
              this.p4i_1.o4h(HttpTimeoutCapability$instance, configuration);
            }

            var tmp0_safe_receiver = configuration;
            if (tmp0_safe_receiver == null)
              null;
            else {
              var tmp0_elvis_lhs = tmp0_safe_receiver.y4h();
              tmp0_safe_receiver.t4h(tmp0_elvis_lhs == null ? this.l4i_1 : tmp0_elvis_lhs);
              var tmp1_elvis_lhs = tmp0_safe_receiver.z4h();
              tmp0_safe_receiver.u4h(tmp1_elvis_lhs == null ? this.m4i_1 : tmp1_elvis_lhs);
              if (supportsRequestTimeout) {
                var tmp2_elvis_lhs = tmp0_safe_receiver.x4h();
                tmp0_safe_receiver.s4h(tmp2_elvis_lhs == null ? this.n4i_1 : tmp2_elvis_lhs);
                applyRequestTimeout(this.o4i_1, this.p4i_1, tmp0_safe_receiver.x4h());
              }
            }

            this.z8_1 = 1;
            suspendResult = this.o4i_1.q46(this.p4i_1, this);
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
  protoOf(HttpTimeout$lambda$slambda).n46 = function ($this$on, request, completion) {
    var i = new HttpTimeout$lambda$slambda(this.l4i_1, this.m4i_1, this.n4i_1, completion);
    i.o4i_1 = $this$on;
    i.p4i_1 = request;
    return i;
  };
  function HttpTimeout$lambda$slambda_0($connectTimeoutMillis, $socketTimeoutMillis, $requestTimeoutMillis, resultContinuation) {
    var i = new HttpTimeout$lambda$slambda($connectTimeoutMillis, $socketTimeoutMillis, $requestTimeoutMillis, resultContinuation);
    return constructCallableReference(function ($this$on, request, $completion) {
      return i.m46($this$on, request, $completion);
    }, 2);
  }
  function applyRequestTimeout$slambda($requestTimeout, $request, $executionContext, resultContinuation) {
    this.y4i_1 = $requestTimeout;
    this.z4i_1 = $request;
    this.a4j_1 = $executionContext;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(applyRequestTimeout$slambda).m2l = function ($this$launch, $completion) {
    return this.n2l($this$launch, $completion).h9();
  };
  protoOf(applyRequestTimeout$slambda).v9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.m2l(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(applyRequestTimeout$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.z8_1 = 1;
            Duration$Companion$getInstance();
            var this_0 = this.y4i_1;
            suspendResult = delay_0(toDuration(this_0, DurationUnit$MILLISECONDS$getInstance()), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var cause = HttpRequestTimeoutException$HttpRequestTimeoutException_init_$Create$(this.z4i_1);
            var this_1 = get_LOGGER_6();
            if (get_isTraceEnabled(this_1)) {
              this_1.l2u('Request timeout: ' + this.z4i_1.c3s_1.toString());
            }

            cancel_2(this.a4j_1, ensureNotNull(cause.message), cause);
            return Unit$instance;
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
  protoOf(applyRequestTimeout$slambda).n2l = function ($this$launch, completion) {
    var i = new applyRequestTimeout$slambda(this.y4i_1, this.z4i_1, this.a4j_1, completion);
    i.b4j_1 = $this$launch;
    return i;
  };
  function applyRequestTimeout$slambda_0($requestTimeout, $request, $executionContext, resultContinuation) {
    var i = new applyRequestTimeout$slambda($requestTimeout, $request, $executionContext, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.m2l($this$launch, $completion);
    }, 1);
  }
  function applyRequestTimeout$lambda($killer) {
    return function (it) {
      $killer.v1q();
      return Unit$instance;
    };
  }
  var properties_initialized_HttpTimeout_kt_9oyjbd;
  function _init_properties_HttpTimeout_kt__pucqrr() {
    var state = properties_initialized_HttpTimeout_kt_9oyjbd;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpTimeout_kt_9oyjbd = 0;
    try {
      LOGGER_6 = KtorSimpleLogger('io.ktor.client.plugins.HttpTimeout');
      var tmp = HttpTimeoutConfig$_init_$ref_dl1k0m();
      HttpTimeout = createClientPlugin_0('HttpTimeout', tmp, HttpTimeout$lambda);
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpTimeout_kt_9oyjbd = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_SKIP_SAVE_BODY() {
    _init_properties_SaveBody_kt__lbc3fj();
    return SKIP_SAVE_BODY;
  }
  var SKIP_SAVE_BODY;
  function get_RESPONSE_BODY_SAVED() {
    _init_properties_SaveBody_kt__lbc3fj();
    return RESPONSE_BODY_SAVED;
  }
  var RESPONSE_BODY_SAVED;
  function get_LOGGER_7() {
    _init_properties_SaveBody_kt__lbc3fj();
    var tmp0 = LOGGER$delegate;
    var tmp = KProperty0;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('LOGGER', 0, tmp, _get_LOGGER_$ref_77hhxy(), null);
    return tmp0.n1();
  }
  var LOGGER$delegate;
  function get_SaveBody() {
    _init_properties_SaveBody_kt__lbc3fj();
    return SaveBody;
  }
  var SaveBody;
  var SaveBodyPlugin;
  function get_isSaved(_this__u8e3s4) {
    _init_properties_SaveBody_kt__lbc3fj();
    return _this__u8e3s4.v3t().r3t().p2n(get_RESPONSE_BODY_SAVED());
  }
  function tryCancelBody(_this__u8e3s4, e) {
    e = e === VOID ? null : e;
    _init_properties_SaveBody_kt__lbc3fj();
    var byteChannel = _this__u8e3s4.w3t();
    if (!byteChannel.p2c()) {
      try {
        byteChannel.v2c(e);
      } catch ($p) {
        if ($p instanceof CancellationException) {
          var cause = $p;
          throw cause;
        } else {
          if ($p instanceof Exception) {
            var cause_0 = $p;
            get_LOGGER_7().k2u('Failed to cancel response body', cause_0);
          } else {
            throw $p;
          }
        }
      }
    }
  }
  function SaveBodyPluginConfig() {
    this.c4j_1 = false;
  }
  function LOGGER$delegate$lambda() {
    _init_properties_SaveBody_kt__lbc3fj();
    return KtorSimpleLogger('io.ktor.client.plugins.SaveBody');
  }
  function _get_LOGGER_$ref_77hhxy() {
    return constructCallableReference(function () {
      return get_LOGGER_7();
    }, 0, 0, 28);
  }
  function SaveBody$lambda($this$createClientPlugin) {
    _init_properties_SaveBody_kt__lbc3fj();
    var tmp = HttpReceivePipeline$Phases$getInstance().y3z_1;
    $this$createClientPlugin.c40_1.a3q_1.q2t(tmp, SaveBody$lambda$slambda_0(null));
    return Unit$instance;
  }
  function SaveBody$lambda$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(SaveBody$lambda$slambda).v3z = function ($this$intercept, response, $completion) {
    return this.w3z($this$intercept, response, $completion).h9();
  };
  protoOf(SaveBody$lambda$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3z(tmp_0, tmp_1 instanceof HttpResponse ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(SaveBody$lambda$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 7;
            this.q4j_1 = this.m4j_1.v3t();
            this.n4j_1 = this.q4j_1.r3t();
            if (this.n4j_1.p2n(get_SKIP_SAVE_BODY())) {
              var this_0 = get_LOGGER_7();
              if (get_isTraceEnabled(this_0)) {
                this_0.l2u('Skipping body saving for ' + this.q4j_1.q3t().e3u().toString());
              }
              return Unit$instance;
            }

            this.o4j_1 = null;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            this.a9_1 = 4;
            this.a9_1 = 3;
            var this_1 = get_LOGGER_7();
            if (get_isTraceEnabled(this_1)) {
              this_1.l2u('Saving body for ' + this.q4j_1.q3t().e3u().toString());
            }

            this.z8_1 = 2;
            suspendResult = save(this.q4j_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.p4j_1 = suspendResult.c3r();
            this.a9_1 = 7;
            this.z8_1 = 5;
            continue $sm;
          case 3:
            this.a9_1 = 4;
            if (this.c9_1 instanceof Error) {
              var e = this.c9_1;
              this.o4j_1 = e;
              throw e;
            } else {
              throw this.c9_1;
            }

          case 4:
            this.a9_1 = 7;
            var t = this.c9_1;
            tryCancelBody(this.m4j_1, this.o4j_1);
            throw t;
          case 5:
            var tmp_0 = this.p4j_1;
            this.a9_1 = 7;
            tryCancelBody(this.m4j_1, this.o4j_1);
            var savedResponse = tmp_0;
            this.n4j_1.q2n(get_RESPONSE_BODY_SAVED(), Unit$instance);
            this.z8_1 = 6;
            suspendResult = this.l4j_1.q2s(savedResponse, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 6:
            return Unit$instance;
          case 7:
            throw this.c9_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.a9_1 === 7) {
          throw e_0;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e_0;
        }
      }
     while (true);
  };
  protoOf(SaveBody$lambda$slambda).w3z = function ($this$intercept, response, completion) {
    var i = new SaveBody$lambda$slambda(completion);
    i.l4j_1 = $this$intercept;
    i.m4j_1 = response;
    return i;
  };
  function SaveBody$lambda$slambda_0(resultContinuation) {
    var i = new SaveBody$lambda$slambda(resultContinuation);
    return constructCallableReference(function ($this$intercept, response, $completion) {
      return i.v3z($this$intercept, response, $completion);
    }, 2);
  }
  function SaveBodyPluginConfig$_init_$ref_lwjaof() {
    return constructCallableReference(function () {
      return new SaveBodyPluginConfig();
    }, 0, 0, 29, '<init>');
  }
  function SaveBodyPlugin$lambda($this$createClientPlugin) {
    _init_properties_SaveBody_kt__lbc3fj();
    if ($this$createClientPlugin.d40_1.c4j_1) {
      get_LOGGER_7().j2u('It is no longer possible to disable body saving for all requests. Use client.prepareRequest(...).execute { ... } syntax to prevent saving the body in memory.\n\nThis API is deprecated and will be removed in Ktor 4.0.0\nIf you were relying on this functionality, share your use case by commenting on this issue: https://youtrack.jetbrains.com/issue/KTOR-8367/');
    } else {
      get_LOGGER_7().j2u('The SaveBodyPlugin plugin is deprecated and can be safely removed. Request bodies are now saved in memory by default for all non-streaming responses.');
    }
    return Unit$instance;
  }
  var properties_initialized_SaveBody_kt_hzvee7;
  function _init_properties_SaveBody_kt__lbc3fj() {
    var state = properties_initialized_SaveBody_kt_hzvee7;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_SaveBody_kt_hzvee7 = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'SkipSaveBody';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(Unit);
      var tmp_0 = null instanceof Unit;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(Unit), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      SKIP_SAVE_BODY = new AttributeKey(name, tmp$ret$1);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_0 = 'ResponseBodySaved';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_3 = getKClass(Unit);
      var tmp_4 = null instanceof Unit;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_5;
      try {
        tmp_5 = createKType(getKClass(Unit), arrayOf([]), false);
      } catch ($p_0) {
        var tmp_6;
        if ($p_0 instanceof Error) {
          var _unused_var__etf5q3_0 = $p_0;
          tmp_6 = null;
        } else {
          throw $p_0;
        }
        tmp_5 = tmp_6;
      }
      var tmp$ret$2_0 = tmp_5;
      var tmp$ret$1_0 = new TypeInfo(tmp_3, tmp_4, tmp$ret$2_0);
      RESPONSE_BODY_SAVED = new AttributeKey(name_0, tmp$ret$1_0);
      LOGGER$delegate = lazy(LOGGER$delegate$lambda);
      SaveBody = createClientPlugin('SaveBody', SaveBody$lambda);
      var tmp_7 = SaveBodyPluginConfig$_init_$ref_lwjaof();
      SaveBodyPlugin = createClientPlugin_0('DoubleReceivePlugin', tmp_7, SaveBodyPlugin$lambda);
    } catch ($p_1) {
      var reason = $p_1;
      properties_initialized_SaveBody_kt_hzvee7 = 2;
      staticInitializationFailure(reason);
    }
  }
  var properties_initialized_UserAgent_kt_pu3g16;
  function HookHandler(hook, handler) {
    this.r4j_1 = hook;
    this.s4j_1 = handler;
  }
  protoOf(HookHandler).j3s = function (client) {
    this.r4j_1.j3z(client, this.s4j_1);
  };
  function ClientPluginBuilder$ClientPluginBuilder$onClose$lambda() {
    return Unit$instance;
  }
  function ClientPluginBuilder(key, client, pluginConfig) {
    this.b40_1 = key;
    this.c40_1 = client;
    this.d40_1 = pluginConfig;
    // Inline function 'kotlin.collections.mutableListOf' call
    this.e40_1 = ArrayList$ArrayList_init_$Create$();
    this.f40_1 = ClientPluginBuilder$ClientPluginBuilder$onClose$lambda;
  }
  protoOf(ClientPluginBuilder).m4e = function (block) {
    this.g40(RequestHook$instance, block);
  };
  protoOf(ClientPluginBuilder).o48 = function (block) {
    this.g40(TransformResponseBodyHook$instance, block);
  };
  protoOf(ClientPluginBuilder).g40 = function (hook, handler) {
    this.e40_1.c1(new HookHandler(hook, handler));
  };
  function ClientPluginInstance$ClientPluginInstance$onClose$lambda() {
    return Unit$instance;
  }
  function ClientPluginInstance(key, config, body) {
    this.t4j_1 = key;
    this.u4j_1 = config;
    this.v4j_1 = body;
    this.w4j_1 = ClientPluginInstance$ClientPluginInstance$onClose$lambda;
  }
  protoOf(ClientPluginInstance).j3s = function (scope) {
    var tmp0 = new ClientPluginBuilder(this.t4j_1, scope, this.u4j_1);
    // Inline function 'kotlin.apply' call
    this.v4j_1(tmp0);
    var pluginBuilder = tmp0;
    this.w4j_1 = pluginBuilder.f40_1;
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = pluginBuilder.e40_1.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      element.j3s(scope);
    }
  };
  protoOf(ClientPluginInstance).j4 = function () {
    this.w4j_1();
  };
  var SetupRequest$instance;
  function SetupRequest$SetupRequest$install$slambda($handler, resultContinuation) {
    this.f4k_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(SetupRequest$SetupRequest$install$slambda).v3q = function ($this$intercept, it, $completion) {
    return this.w3q($this$intercept, it, $completion).h9();
  };
  protoOf(SetupRequest$SetupRequest$install$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3q(tmp_0, tmp_1, $completion);
  };
  protoOf(SetupRequest$SetupRequest$install$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.z8_1 = 1;
            suspendResult = this.f4k_1(this.g4k_1.m2t_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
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
  protoOf(SetupRequest$SetupRequest$install$slambda).w3q = function ($this$intercept, it, completion) {
    var i = new SetupRequest$SetupRequest$install$slambda(this.f4k_1, completion);
    i.g4k_1 = $this$intercept;
    i.h4k_1 = it;
    return i;
  };
  function SetupRequest$SetupRequest$install$slambda_0($handler, resultContinuation) {
    var i = new SetupRequest$SetupRequest$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.v3q($this$intercept, it, $completion);
    }, 2);
  }
  function SetupRequest() {
  }
  protoOf(SetupRequest).i4k = function (client, handler) {
    var tmp = HttpRequestPipeline$Phases$getInstance().e3z_1;
    client.x3p_1.q2t(tmp, SetupRequest$SetupRequest$install$slambda_0(handler, null));
  };
  protoOf(SetupRequest).j3z = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.i4k(client, isSuspendFunction(tmp, 1) ? tmp : THROW_CCE());
  };
  var Send$instance;
  function Send$Sender(httpSendSender, coroutineContext) {
    this.o46_1 = httpSendSender;
    this.p46_1 = coroutineContext;
  }
  protoOf(Send$Sender).l1p = function () {
    return this.p46_1;
  };
  protoOf(Send$Sender).q46 = function (requestBuilder, $completion) {
    return this.o46_1.s4g(requestBuilder, $completion);
  };
  function Send$Send$install$slambda($handler, $client, resultContinuation) {
    this.r4k_1 = $handler;
    this.s4k_1 = $client;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(Send$Send$install$slambda).v4k = function ($this$intercept, request, $completion) {
    return this.w4k($this$intercept, request, $completion).h9();
  };
  protoOf(Send$Send$install$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = isInterface(tmp, Sender) ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v4k(tmp_0, tmp_1 instanceof HttpRequestBuilder ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(Send$Send$install$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.z8_1 = 1;
            suspendResult = this.r4k_1(new Send$Sender(this.t4k_1, this.s4k_1.w3p_1), this.u4k_1, this);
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
  protoOf(Send$Send$install$slambda).w4k = function ($this$intercept, request, completion) {
    var i = new Send$Send$install$slambda(this.r4k_1, this.s4k_1, completion);
    i.t4k_1 = $this$intercept;
    i.u4k_1 = request;
    return i;
  };
  function Send$Send$install$slambda_0($handler, $client, resultContinuation) {
    var i = new Send$Send$install$slambda($handler, $client, resultContinuation);
    return constructCallableReference(function ($this$intercept, request, $completion) {
      return i.v4k($this$intercept, request, $completion);
    }, 2);
  }
  function Send() {
  }
  protoOf(Send).x4k = function (client, handler) {
    plugin(client, HttpSend$Plugin$getInstance()).n4h(Send$Send$install$slambda_0(handler, client, null));
  };
  protoOf(Send).j3z = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.x4k(client, isSuspendFunction(tmp, 2) ? tmp : THROW_CCE());
  };
  function createClientPlugin(name, body) {
    return createClientPlugin_0(name, createClientPlugin$lambda, body);
  }
  function createClientPlugin_0(name, createConfiguration, body) {
    return new ClientPluginImpl(name, createConfiguration, body);
  }
  function ClientPluginImpl(name, createConfiguration, body) {
    this.y4k_1 = createConfiguration;
    this.z4k_1 = body;
    // Inline function 'io.ktor.util.AttributeKey' call
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = getKClass(ClientPluginInstance);
    var tmp_0 = null instanceof ClientPluginInstance;
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(getKClass(ClientPluginInstance), arrayOf([createInvariantKTypeProjection(createKType(createKTypeParameter('PluginConfigT', arrayOf([createKType(PrimitiveClasses$getInstance().vb(), arrayOf([]), false)]), 'invariant', false, 'io.ktor.client.plugins.api.ClientPluginImpl'), arrayOf([]), false))]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.a4l_1 = new AttributeKey(name, tmp$ret$1);
  }
  protoOf(ClientPluginImpl).m1 = function () {
    return this.a4l_1;
  };
  protoOf(ClientPluginImpl).b4l = function (block) {
    // Inline function 'kotlin.apply' call
    var this_0 = this.y4k_1();
    block(this_0);
    var config = this_0;
    return new ClientPluginInstance(this.a4l_1, config, this.z4k_1);
  };
  protoOf(ClientPluginImpl).h3t = function (block) {
    return this.b4l(block);
  };
  protoOf(ClientPluginImpl).c4l = function (plugin, scope) {
    plugin.j3s(scope);
  };
  protoOf(ClientPluginImpl).i3t = function (plugin, scope) {
    return this.c4l(plugin instanceof ClientPluginInstance ? plugin : THROW_CCE(), scope);
  };
  function createClientPlugin$lambda() {
    return Unit$instance;
  }
  function TransformResponseBodyContext() {
  }
  function OnRequestContext() {
  }
  var RequestHook$instance;
  function RequestHook$RequestHook$install$slambda($handler, resultContinuation) {
    this.l4l_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(RequestHook$RequestHook$install$slambda).v3q = function ($this$intercept, it, $completion) {
    return this.w3q($this$intercept, it, $completion).h9();
  };
  protoOf(RequestHook$RequestHook$install$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3q(tmp_0, tmp_1, $completion);
  };
  protoOf(RequestHook$RequestHook$install$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.z8_1 = 1;
            suspendResult = this.l4l_1(new OnRequestContext(), this.m4l_1.m2t_1, this.m4l_1.p2s(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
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
  protoOf(RequestHook$RequestHook$install$slambda).w3q = function ($this$intercept, it, completion) {
    var i = new RequestHook$RequestHook$install$slambda(this.l4l_1, completion);
    i.m4l_1 = $this$intercept;
    i.n4l_1 = it;
    return i;
  };
  function RequestHook$RequestHook$install$slambda_0($handler, resultContinuation) {
    var i = new RequestHook$RequestHook$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.v3q($this$intercept, it, $completion);
    }, 2);
  }
  function RequestHook() {
  }
  protoOf(RequestHook).o4l = function (client, handler) {
    var tmp = HttpRequestPipeline$Phases$getInstance().f3z_1;
    client.x3p_1.q2t(tmp, RequestHook$RequestHook$install$slambda_0(handler, null));
  };
  protoOf(RequestHook).j3z = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.o4l(client, isSuspendFunction(tmp, 3) ? tmp : THROW_CCE());
  };
  var TransformResponseBodyHook$instance;
  function TransformResponseBodyHook$TransformResponseBodyHook$install$slambda($handler, resultContinuation) {
    this.x4l_1 = $handler;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(TransformResponseBodyHook$TransformResponseBodyHook$install$slambda).q3r = function ($this$intercept, it, $completion) {
    return this.r3r($this$intercept, it, $completion).h9();
  };
  protoOf(TransformResponseBodyHook$TransformResponseBodyHook$install$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.q3r(tmp_0, tmp_1 instanceof HttpResponseContainer ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(TransformResponseBodyHook$TransformResponseBodyHook$install$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            var _destruct__k2r9zo = this.y4l_1.p2s();
            this.a4m_1 = _destruct__k2r9zo.vf();
            var content = _destruct__k2r9zo.wf();
            if (!isInterface(content, ByteReadChannel))
              return Unit$instance;
            this.z8_1 = 1;
            suspendResult = this.x4l_1(new TransformResponseBodyContext(), this.y4l_1.m2t_1.c3r(), content, this.a4m_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var tmp0_elvis_lhs = suspendResult;
            var tmp_0;
            if (tmp0_elvis_lhs == null) {
              return Unit$instance;
            } else {
              tmp_0 = tmp0_elvis_lhs;
            }

            var newContent = tmp_0;
            var tmp_1;
            if (!(newContent instanceof NullBody)) {
              tmp_1 = !this.a4m_1.d2u_1.db(newContent);
            } else {
              tmp_1 = false;
            }

            if (tmp_1) {
              throw IllegalStateException$IllegalStateException_init_$Create$('transformResponseBody returned ' + toString(newContent) + ' but expected value of type ' + this.a4m_1.toString());
            }

            this.z8_1 = 2;
            suspendResult = this.y4l_1.q2s(new HttpResponseContainer(this.a4m_1, newContent), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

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
  protoOf(TransformResponseBodyHook$TransformResponseBodyHook$install$slambda).r3r = function ($this$intercept, it, completion) {
    var i = new TransformResponseBodyHook$TransformResponseBodyHook$install$slambda(this.x4l_1, completion);
    i.y4l_1 = $this$intercept;
    i.z4l_1 = it;
    return i;
  };
  function TransformResponseBodyHook$TransformResponseBodyHook$install$slambda_0($handler, resultContinuation) {
    var i = new TransformResponseBodyHook$TransformResponseBodyHook$install$slambda($handler, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.q3r($this$intercept, it, $completion);
    }, 2);
  }
  function TransformResponseBodyHook() {
  }
  protoOf(TransformResponseBodyHook).b4m = function (client, handler) {
    var tmp = HttpResponsePipeline$Phases$getInstance().c3t_1;
    client.y3p_1.q2t(tmp, TransformResponseBodyHook$TransformResponseBodyHook$install$slambda_0(handler, null));
  };
  protoOf(TransformResponseBodyHook).j3z = function (client, handler) {
    var tmp = ensureNotNull(handler);
    return this.b4m(client, isSuspendFunction(tmp, 4) ? tmp : THROW_CCE());
  };
  var properties_initialized_HttpCache_kt_wph2h6;
  var properties_initialized_HttpCacheStorage_kt_bvj7s3;
  var properties_initialized_HttpCookies_kt_8twc09;
  var properties_initialized_ResponseObserver_kt_f8skbd;
  var SSECapability$instance;
  function SSECapability() {
  }
  protoOf(SSECapability).toString = function () {
    return 'SSECapability';
  };
  protoOf(SSECapability).hashCode = function () {
    return -177755299;
  };
  protoOf(SSECapability).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SSECapability))
      return false;
    return true;
  };
  var properties_initialized_SSE_kt_scp42z;
  var properties_initialized_SSEBufferPolicy_kt_up6r5l;
  function SSEClientContent() {
  }
  var properties_initialized_builders_kt_nukecm;
  function DefaultClientWebSocketSession(call, delegate) {
    this.c4m_1 = delegate;
    this.d4m_1 = call;
  }
  protoOf(DefaultClientWebSocketSession).y3h = function (frame, $completion) {
    return this.c4m_1.y3h(frame, $completion);
  };
  protoOf(DefaultClientWebSocketSession).k2c = function ($completion) {
    return this.c4m_1.k2c($completion);
  };
  protoOf(DefaultClientWebSocketSession).u3h = function (_set____db54di) {
    this.c4m_1.u3h(_set____db54di);
  };
  protoOf(DefaultClientWebSocketSession).v3h = function () {
    return this.c4m_1.v3h();
  };
  protoOf(DefaultClientWebSocketSession).w3h = function () {
    return this.c4m_1.w3h();
  };
  protoOf(DefaultClientWebSocketSession).x3h = function () {
    return this.c4m_1.x3h();
  };
  protoOf(DefaultClientWebSocketSession).l1p = function () {
    return this.c4m_1.l1p();
  };
  protoOf(DefaultClientWebSocketSession).t3h = function (negotiatedExtensions) {
    this.c4m_1.t3h(negotiatedExtensions);
  };
  function DelegatingClientWebSocketSession(call, session) {
    this.e4m_1 = session;
    this.f4m_1 = call;
  }
  protoOf(DelegatingClientWebSocketSession).y3h = function (frame, $completion) {
    return this.e4m_1.y3h(frame, $completion);
  };
  protoOf(DelegatingClientWebSocketSession).k2c = function ($completion) {
    return this.e4m_1.k2c($completion);
  };
  protoOf(DelegatingClientWebSocketSession).u3h = function (_set____db54di) {
    this.e4m_1.u3h(_set____db54di);
  };
  protoOf(DelegatingClientWebSocketSession).v3h = function () {
    return this.e4m_1.v3h();
  };
  protoOf(DelegatingClientWebSocketSession).w3h = function () {
    return this.e4m_1.w3h();
  };
  protoOf(DelegatingClientWebSocketSession).x3h = function () {
    return this.e4m_1.x3h();
  };
  protoOf(DelegatingClientWebSocketSession).l1p = function () {
    return this.e4m_1.l1p();
  };
  function WebSocketContent() {
    ClientUpgradeContent.call(this);
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$();
    var nonce = generateNonce(16);
    this_0.q(Base64$Default$getInstance().th(nonce));
    this.i4m_1 = this_0.toString();
    // Inline function 'kotlin.apply' call
    var this_1 = new HeadersBuilder();
    this_1.e2q('Upgrade', 'websocket');
    this_1.e2q('Connection', 'Upgrade');
    this_1.e2q('Sec-WebSocket-Key', this.i4m_1);
    this_1.e2q('Sec-WebSocket-Version', '13');
    this.j4m_1 = this_1.s2y();
  }
  protoOf(WebSocketContent).a33 = function () {
    return this.j4m_1;
  };
  protoOf(WebSocketContent).toString = function () {
    return 'WebSocketContent';
  };
  function get_REQUEST_EXTENSIONS_KEY() {
    _init_properties_WebSockets_kt__jaqpbo();
    return REQUEST_EXTENSIONS_KEY;
  }
  var REQUEST_EXTENSIONS_KEY;
  function get_WEBSOCKETS_KEY() {
    _init_properties_WebSockets_kt__jaqpbo();
    return WEBSOCKETS_KEY;
  }
  var WEBSOCKETS_KEY;
  function get_LOGGER_8() {
    _init_properties_WebSockets_kt__jaqpbo();
    return LOGGER_7;
  }
  var LOGGER_7;
  var WebSockets$Plugin$instance;
  function WebSockets$Plugin$getInstance() {
    WebSockets$static_init();
    return WebSockets$Plugin$instance;
  }
  function WebSockets$Plugin$WebSockets$Plugin$install$slambda($extensionsSupported, $plugin, resultContinuation) {
    this.s4m_1 = $extensionsSupported;
    this.t4m_1 = $plugin;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda).v3q = function ($this$intercept, it, $completion) {
    return this.w3q($this$intercept, it, $completion).h9();
  };
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.v3q(tmp_0, tmp_1, $completion);
  };
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            if (!isWebsocket(this.u4m_1.m2t_1.c3s_1.r36())) {
              var this_0 = get_LOGGER_8();
              if (get_isTraceEnabled(this_0)) {
                this_0.l2u('Skipping WebSocket plugin for non-websocket request: ' + this.u4m_1.m2t_1.c3s_1.toString());
              }
              return Unit$instance;
            }

            var this_1 = get_LOGGER_8();
            if (get_isTraceEnabled(this_1)) {
              this_1.l2u('Sending WebSocket request ' + this.u4m_1.m2t_1.c3s_1.toString());
            }

            this.u4m_1.m2t_1.o4h(WebSocketCapability$instance, Unit$instance);
            if (this.s4m_1) {
              WebSockets$installExtensions(this.t4m_1, this.u4m_1.m2t_1);
            }

            this.u4m_1.m2t_1.h3s_1.r2n(get_WEBSOCKETS_KEY(), this.t4m_1);
            this.z8_1 = 1;
            suspendResult = this.u4m_1.q2s(new WebSocketContent(), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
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
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda).w3q = function ($this$intercept, it, completion) {
    var i = new WebSockets$Plugin$WebSockets$Plugin$install$slambda(this.s4m_1, this.t4m_1, completion);
    i.u4m_1 = $this$intercept;
    i.v4m_1 = it;
    return i;
  };
  function WebSockets$Plugin$WebSockets$Plugin$install$slambda_0($extensionsSupported, $plugin, resultContinuation) {
    var i = new WebSockets$Plugin$WebSockets$Plugin$install$slambda($extensionsSupported, $plugin, resultContinuation);
    return constructCallableReference(function ($this$intercept, it, $completion) {
      return i.v3q($this$intercept, it, $completion);
    }, 2);
  }
  function WebSockets$Plugin$WebSockets$Plugin$install$slambda_1($plugin, $extensionsSupported, resultContinuation) {
    this.e4n_1 = $plugin;
    this.f4n_1 = $extensionsSupported;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda_1).q3r = function ($this$intercept, _destruct__k2r9zo, $completion) {
    return this.r3r($this$intercept, _destruct__k2r9zo, $completion).h9();
  };
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda_1).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof PipelineContext ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.q3r(tmp_0, tmp_1 instanceof HttpResponseContainer ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda_1).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            var info = this.h4n_1.vf();
            var session = this.h4n_1.wf();
            var response = this.g4n_1.m2t_1.c3r();
            var status = response.x3t();
            var requestContent = get_request(response).r1b();
            if (!(requestContent instanceof WebSocketContent)) {
              var this_0 = get_LOGGER_8();
              if (get_isTraceEnabled(this_0)) {
                this_0.l2u('Skipping non-websocket response from ' + this.g4n_1.m2t_1.q3t().e3u().toString() + ': ' + toString(requestContent));
              }
              return Unit$instance;
            }

            if (!status.equals(HttpStatusCode$Companion$getInstance().w33_1)) {
              throw WebSocketException$WebSocketException_init_$Create$('Handshake exception, expected status code ' + HttpStatusCode$Companion$getInstance().w33_1.z35_1 + ' but was ' + status.z35_1);
            }

            if (!isInterface(session, WebSocketSession)) {
              throw WebSocketException$WebSocketException_init_$Create$('Handshake exception, expected `WebSocketSession` content but was ' + toString(getKClassFromExpression(session)));
            }

            var this_1 = get_LOGGER_8();
            if (get_isTraceEnabled(this_1)) {
              this_1.l2u('Receive websocket session from ' + this.g4n_1.m2t_1.q3t().e3u().toString() + ': ' + toString(session));
            }

            if (!(this.e4n_1.j4n_1 === 2147483647n)) {
              session.u3h(this.e4n_1.j4n_1);
            }

            var tmp_0;
            if (info.d2u_1.equals(getKClass(DefaultClientWebSocketSession))) {
              var defaultSession = this.e4n_1.n4n(session);
              var clientSession = new DefaultClientWebSocketSession(this.g4n_1.m2t_1, defaultSession);
              var tmp_1;
              if (this.f4n_1) {
                tmp_1 = WebSockets$completeNegotiation(this.e4n_1, this.g4n_1.m2t_1);
              } else {
                tmp_1 = emptyList();
              }
              var negotiated = tmp_1;
              clientSession.t3h(negotiated);
              tmp_0 = clientSession;
            } else {
              tmp_0 = new DelegatingClientWebSocketSession(this.g4n_1.m2t_1, session);
            }

            var clientSession_0 = tmp_0;
            this.z8_1 = 1;
            suspendResult = this.g4n_1.q2s(new HttpResponseContainer(info, clientSession_0), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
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
  protoOf(WebSockets$Plugin$WebSockets$Plugin$install$slambda_1).r3r = function ($this$intercept, _destruct__k2r9zo, completion) {
    var i = new WebSockets$Plugin$WebSockets$Plugin$install$slambda_1(this.e4n_1, this.f4n_1, completion);
    i.g4n_1 = $this$intercept;
    i.h4n_1 = _destruct__k2r9zo;
    return i;
  };
  function WebSockets$Plugin$WebSockets$Plugin$install$slambda_2($plugin, $extensionsSupported, resultContinuation) {
    var i = new WebSockets$Plugin$WebSockets$Plugin$install$slambda_1($plugin, $extensionsSupported, resultContinuation);
    return constructCallableReference(function ($this$intercept, _destruct__k2r9zo, $completion) {
      return i.q3r($this$intercept, _destruct__k2r9zo, $completion);
    }, 2);
  }
  var WebSockets$static_init_state;
  function WebSockets$static_init() {
    var state = WebSockets$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(WebSockets);
    }
    WebSockets$static_init_state = 0;
    try {
      if (WebSockets$Plugin$instance == null)
        new WebSockets$Plugin();
    } catch ($p) {
      var reason = $p;
      WebSockets$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function WebSockets$installExtensions($this, context) {
    var installed = $this.k4n_1.s2y();
    context.h3s_1.q2n(get_REQUEST_EXTENSIONS_KEY(), installed);
    // Inline function 'kotlin.collections.flatMap' call
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = installed.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var list = element.b3p();
      addAll(destination, list);
    }
    var protocols = destination;
    WebSockets$addNegotiatedProtocols($this, context, protocols);
  }
  function WebSockets$completeNegotiation($this, call) {
    var tmp0_safe_receiver = call.c3r().a33().p1b('Sec-WebSocket-Extensions');
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = parseWebSocketExtensions(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp;
    var serverExtensions = tmp1_elvis_lhs == null ? emptyList() : tmp1_elvis_lhs;
    var clientExtensions = call.r3t().n2n(get_REQUEST_EXTENSIONS_KEY());
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var _iterator__ex2g4s = clientExtensions.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      if (element.c3p(serverExtensions)) {
        destination.c1(element);
      }
    }
    return destination;
  }
  function WebSockets$addNegotiatedProtocols($this, context, protocols) {
    if (protocols.r())
      return Unit$instance;
    var headerValue = joinToString(protocols, ',');
    header(context, 'Sec-WebSocket-Extensions', headerValue);
  }
  function WebSockets$Config() {
    this.o4n_1 = new WebSocketExtensionsConfig();
    this.p4n_1 = new WebSocketChannelsConfig();
    this.q4n_1 = 0n;
    this.r4n_1 = 2147483647n;
    this.s4n_1 = null;
  }
  function WebSockets$Plugin() {
    WebSockets$Plugin$instance = this;
    // Inline function 'io.ktor.util.AttributeKey' call
    var name = 'Websocket';
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = getKClass(WebSockets);
    var tmp_0 = null instanceof WebSockets;
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(getKClass(WebSockets), arrayOf([]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.t4n_1 = new AttributeKey(name, tmp$ret$1);
  }
  protoOf(WebSockets$Plugin).m1 = function () {
    return this.t4n_1;
  };
  protoOf(WebSockets$Plugin).u4n = function (block) {
    // Inline function 'kotlin.apply' call
    var this_0 = new WebSockets$Config();
    block(this_0);
    var config = this_0;
    return new WebSockets(config.q4n_1, config.r4n_1, config.o4n_1, config.s4n_1, config.p4n_1);
  };
  protoOf(WebSockets$Plugin).h3t = function (block) {
    return this.u4n(block);
  };
  protoOf(WebSockets$Plugin).v4n = function (plugin, scope) {
    var extensionsSupported = scope.r3p_1.i3x().i2(WebSocketExtensionsCapability$instance);
    var tmp = HttpRequestPipeline$Phases$getInstance().h3z_1;
    scope.x3p_1.q2t(tmp, WebSockets$Plugin$WebSockets$Plugin$install$slambda_0(extensionsSupported, plugin, null));
    var tmp_0 = HttpResponsePipeline$Phases$getInstance().c3t_1;
    scope.y3p_1.q2t(tmp_0, WebSockets$Plugin$WebSockets$Plugin$install$slambda_2(plugin, extensionsSupported, null));
  };
  protoOf(WebSockets$Plugin).i3t = function (plugin, scope) {
    return this.v4n(plugin instanceof WebSockets ? plugin : THROW_CCE(), scope);
  };
  function WebSockets(pingIntervalMillis, maxFrameSize, extensionsConfig, contentConverter, channelsConfig) {
    WebSockets$Plugin$getInstance();
    contentConverter = contentConverter === VOID ? null : contentConverter;
    channelsConfig = channelsConfig === VOID ? WebSocketChannelsConfig$Companion$getInstance().z3h_1 : channelsConfig;
    WebSockets$static_init();
    this.i4n_1 = pingIntervalMillis;
    this.j4n_1 = maxFrameSize;
    this.k4n_1 = extensionsConfig;
    this.l4n_1 = contentConverter;
    this.m4n_1 = channelsConfig;
  }
  protoOf(WebSockets).n4n = function (session) {
    if (isInterface(session, DefaultWebSocketSession))
      return session;
    // Inline function 'kotlin.Long.times' call
    var this_0 = this.i4n_1;
    var timeoutMillis = multiply(this_0, fromInt(2));
    // Inline function 'kotlin.also' call
    var this_1 = DefaultWebSocketSession_0(session, this.i4n_1, timeoutMillis, this.m4n_1);
    this_1.u3h(this.j4n_1);
    return this_1;
  };
  var WebSocketExtensionsCapability$instance;
  function WebSocketExtensionsCapability() {
  }
  protoOf(WebSocketExtensionsCapability).toString = function () {
    return 'WebSocketExtensionsCapability';
  };
  protoOf(WebSocketExtensionsCapability).hashCode = function () {
    return 806573237;
  };
  protoOf(WebSocketExtensionsCapability).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof WebSocketExtensionsCapability))
      return false;
    return true;
  };
  var WebSocketCapability$instance;
  function WebSocketCapability() {
  }
  protoOf(WebSocketCapability).toString = function () {
    return 'WebSocketCapability';
  };
  protoOf(WebSocketCapability).hashCode = function () {
    return -1146563391;
  };
  protoOf(WebSocketCapability).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof WebSocketCapability))
      return false;
    return true;
  };
  function WebSocketException$WebSocketException_init_$Init$(message, $this) {
    WebSocketException.call($this, message, null);
    return $this;
  }
  function WebSocketException$WebSocketException_init_$Create$(message) {
    var tmp = WebSocketException$WebSocketException_init_$Init$(message, objectCreate(protoOf(WebSocketException)));
    captureStack(tmp, WebSocketException$WebSocketException_init_$Create$);
    return tmp;
  }
  function WebSocketException(message, cause) {
    IllegalStateException$IllegalStateException_init_$Init$_1(message, cause, this);
    captureStack(this, WebSocketException);
  }
  var properties_initialized_WebSockets_kt_2t2hw2;
  function _init_properties_WebSockets_kt__jaqpbo() {
    var state = properties_initialized_WebSockets_kt_2t2hw2;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_WebSockets_kt_2t2hw2 = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'Websocket extensions';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(KtList);
      var tmp_0 = !(null == null) && isInterface(null, KtList);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(KtList), arrayOf([createInvariantKTypeProjection(createKType(getKClass(WebSocketExtension), arrayOf([getStarKTypeProjection()]), false))]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      REQUEST_EXTENSIONS_KEY = new AttributeKey(name, tmp$ret$1);
      // Inline function 'io.ktor.util.AttributeKey' call
      var name_0 = 'Websocket plugin config';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp_3 = getKClass(WebSockets);
      var tmp_4 = null instanceof WebSockets;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_5;
      try {
        tmp_5 = createKType(getKClass(WebSockets), arrayOf([]), false);
      } catch ($p_0) {
        var tmp_6;
        if ($p_0 instanceof Error) {
          var _unused_var__etf5q3_0 = $p_0;
          tmp_6 = null;
        } else {
          throw $p_0;
        }
        tmp_5 = tmp_6;
      }
      var tmp$ret$2_0 = tmp_5;
      var tmp$ret$1_0 = new TypeInfo(tmp_3, tmp_4, tmp$ret$2_0);
      WEBSOCKETS_KEY = new AttributeKey(name_0, tmp$ret$1_0);
      LOGGER_7 = KtorSimpleLogger('io.ktor.client.plugins.websocket.WebSockets');
    } catch ($p_1) {
      var reason = $p_1;
      properties_initialized_WebSockets_kt_2t2hw2 = 2;
      staticInitializationFailure(reason);
    }
  }
  function ClientUpgradeContent$ClientUpgradeContent$content$delegate$lambda() {
    return new ByteChannel();
  }
  function ClientUpgradeContent() {
    OutgoingContent$NoContent.call(this);
    this.x4n_1 = lazy(ClientUpgradeContent$ClientUpgradeContent$content$delegate$lambda);
  }
  function DefaultHttpRequest(call, data) {
    this.y4n_1 = call;
    this.z4n_1 = data.c3x_1;
    this.a4o_1 = data.b3x_1;
    this.b4o_1 = data.e3x_1;
    this.c4o_1 = data.d3x_1;
    this.d4o_1 = data.g3x_1;
  }
  protoOf(DefaultHttpRequest).v3t = function () {
    return this.y4n_1;
  };
  protoOf(DefaultHttpRequest).l1p = function () {
    return this.v3t().l1p();
  };
  protoOf(DefaultHttpRequest).d3u = function () {
    return this.z4n_1;
  };
  protoOf(DefaultHttpRequest).e3u = function () {
    return this.a4o_1;
  };
  protoOf(DefaultHttpRequest).r1b = function () {
    return this.b4o_1;
  };
  protoOf(DefaultHttpRequest).a33 = function () {
    return this.c4o_1;
  };
  protoOf(DefaultHttpRequest).r3t = function () {
    return this.d4o_1;
  };
  function get_ResponseAdapterAttributeKey() {
    _init_properties_HttpRequest_kt__813lx1();
    return ResponseAdapterAttributeKey;
  }
  var ResponseAdapterAttributeKey;
  var HttpRequestBuilder$Companion$instance;
  function HttpRequestBuilder$Companion() {
  }
  function HttpRequestBuilder$HttpRequestBuilder$setCapability$lambda() {
    // Inline function 'kotlin.collections.mutableMapOf' call
    return LinkedHashMap$LinkedHashMap_init_$Create$();
  }
  function HttpRequestBuilder() {
    this.c3s_1 = new URLBuilder();
    this.d3s_1 = HttpMethod$Companion$getInstance().b33_1;
    this.e3s_1 = new HeadersBuilder();
    this.f3s_1 = EmptyContent$getInstance();
    this.g3s_1 = SupervisorJob();
    this.h3s_1 = AttributesJsFn(true);
  }
  protoOf(HttpRequestBuilder).a33 = function () {
    return this.e3s_1;
  };
  protoOf(HttpRequestBuilder).x3x = function (value) {
    if (!(value == null)) {
      this.h3s_1.q2n(get_BodyTypeAttributeKey(), value);
    } else {
      this.h3s_1.s2n(get_BodyTypeAttributeKey());
    }
  };
  protoOf(HttpRequestBuilder).e4o = function () {
    return this.h3s_1.o2n(get_BodyTypeAttributeKey());
  };
  protoOf(HttpRequestBuilder).s2y = function () {
    var tmp = this.c3s_1.s2y();
    var tmp_0 = this.d3s_1;
    var tmp_1 = this.e3s_1.s2y();
    var tmp_2 = this.f3s_1;
    var tmp0_elvis_lhs = tmp_2 instanceof OutgoingContent ? tmp_2 : null;
    var tmp_3;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.error' call
      var message = 'No request transformation found: ' + toString(this.f3s_1);
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp_3 = tmp0_elvis_lhs;
    }
    return new HttpRequestData(tmp, tmp_0, tmp_1, tmp_3, this.g3s_1, this.h3s_1);
  };
  protoOf(HttpRequestBuilder).w3x = function (builder) {
    this.g3s_1 = builder.g3s_1;
    return this.n4e(builder);
  };
  protoOf(HttpRequestBuilder).n4e = function (builder) {
    this.d3s_1 = builder.d3s_1;
    this.f3s_1 = builder.f3s_1;
    this.x3x(builder.e4o());
    takeFrom_0(this.c3s_1, builder.c3s_1);
    this.c3s_1.m36_1 = this.c3s_1.m36_1;
    appendAll(this.e3s_1, builder.e3s_1);
    putAll(this.h3s_1, builder.h3s_1);
    return this;
  };
  protoOf(HttpRequestBuilder).o4h = function (key, capability) {
    var tmp = get_ENGINE_CAPABILITIES_KEY();
    var capabilities = this.h3s_1.t2n(tmp, HttpRequestBuilder$HttpRequestBuilder$setCapability$lambda);
    // Inline function 'kotlin.collections.set' call
    capabilities.z2(key, capability);
  };
  protoOf(HttpRequestBuilder).a4i = function (key) {
    var tmp0_safe_receiver = this.h3s_1.o2n(get_ENGINE_CAPABILITIES_KEY());
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.s2(key);
  };
  function url(_this__u8e3s4, scheme, host, port, path, block) {
    scheme = scheme === VOID ? null : scheme;
    host = host === VOID ? null : host;
    port = port === VOID ? null : port;
    path = path === VOID ? null : path;
    var tmp;
    if (block === VOID) {
      tmp = url$lambda;
    } else {
      tmp = block;
    }
    block = tmp;
    _init_properties_HttpRequest_kt__813lx1();
    set(_this__u8e3s4.c3s_1, scheme, host, port, path, block);
  }
  function headers(_this__u8e3s4, block) {
    _init_properties_HttpRequest_kt__813lx1();
    // Inline function 'kotlin.apply' call
    var this_0 = _this__u8e3s4.a33();
    block(this_0);
    return this_0;
  }
  function HttpRequest_0() {
  }
  function HttpRequestData(url, method, headers, body, executionContext, attributes) {
    this.b3x_1 = url;
    this.c3x_1 = method;
    this.d3x_1 = headers;
    this.e3x_1 = body;
    this.f3x_1 = executionContext;
    this.g3x_1 = attributes;
    var tmp0_safe_receiver = this.g3x_1.o2n(get_ENGINE_CAPABILITIES_KEY());
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.t2();
    this.h3x_1 = tmp1_elvis_lhs == null ? emptySet() : tmp1_elvis_lhs;
  }
  protoOf(HttpRequestData).toString = function () {
    return 'HttpRequestData(url=' + this.b3x_1.toString() + ', method=' + this.c3x_1.toString() + ')';
  };
  function HttpResponseData(statusCode, requestTime, headers, version, body, callContext) {
    this.g3u_1 = statusCode;
    this.h3u_1 = requestTime;
    this.i3u_1 = headers;
    this.j3u_1 = version;
    this.k3u_1 = body;
    this.l3u_1 = callContext;
    this.m3u_1 = GMTDate();
  }
  protoOf(HttpResponseData).toString = function () {
    return 'HttpResponseData=(statusCode=' + this.g3u_1.toString() + ')';
  };
  function ResponseAdapter() {
  }
  function isUpgradeRequest(_this__u8e3s4) {
    _init_properties_HttpRequest_kt__813lx1();
    return _this__u8e3s4.e3x_1 instanceof ClientUpgradeContent;
  }
  function url$lambda(_this__u8e3s4) {
    _init_properties_HttpRequest_kt__813lx1();
    return Unit$instance;
  }
  var properties_initialized_HttpRequest_kt_zh09pz;
  function _init_properties_HttpRequest_kt__813lx1() {
    var state = properties_initialized_HttpRequest_kt_zh09pz;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpRequest_kt_zh09pz = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'ResponseAdapterAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(ResponseAdapter);
      var tmp_0 = !(null == null) && isInterface(null, ResponseAdapter);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(ResponseAdapter), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      ResponseAdapterAttributeKey = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HttpRequest_kt_zh09pz = 2;
      staticInitializationFailure(reason);
    }
  }
  var HttpRequestPipeline$Phases$instance;
  function HttpRequestPipeline$Phases$getInstance() {
    HttpRequestPipeline$static_init();
    return HttpRequestPipeline$Phases$instance;
  }
  var HttpRequestPipeline$static_init_state;
  function HttpRequestPipeline$static_init() {
    var state = HttpRequestPipeline$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpRequestPipeline);
    }
    HttpRequestPipeline$static_init_state = 0;
    try {
      if (HttpRequestPipeline$Phases$instance == null)
        new HttpRequestPipeline$Phases();
    } catch ($p) {
      var reason = $p;
      HttpRequestPipeline$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpRequestPipeline$Phases() {
    HttpRequestPipeline$Phases$instance = this;
    this.e3z_1 = new PipelinePhase('Before');
    this.f3z_1 = new PipelinePhase('State');
    this.g3z_1 = new PipelinePhase('Transform');
    this.h3z_1 = new PipelinePhase('Render');
    this.i3z_1 = new PipelinePhase('Send');
  }
  function HttpRequestPipeline(developmentMode) {
    HttpRequestPipeline$Phases$getInstance();
    developmentMode = developmentMode === VOID ? true : developmentMode;
    HttpRequestPipeline$static_init();
    Pipeline.call(this, [HttpRequestPipeline$Phases$getInstance().e3z_1, HttpRequestPipeline$Phases$getInstance().f3z_1, HttpRequestPipeline$Phases$getInstance().g3z_1, HttpRequestPipeline$Phases$getInstance().h3z_1, HttpRequestPipeline$Phases$getInstance().i3z_1]);
    this.n4o_1 = developmentMode;
  }
  protoOf(HttpRequestPipeline).k2t = function () {
    return this.n4o_1;
  };
  var HttpSendPipeline$Phases$instance;
  function HttpSendPipeline$Phases$getInstance() {
    HttpSendPipeline$static_init();
    return HttpSendPipeline$Phases$instance;
  }
  var HttpSendPipeline$static_init_state;
  function HttpSendPipeline$static_init() {
    var state = HttpSendPipeline$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpSendPipeline);
    }
    HttpSendPipeline$static_init_state = 0;
    try {
      if (HttpSendPipeline$Phases$instance == null)
        new HttpSendPipeline$Phases();
    } catch ($p) {
      var reason = $p;
      HttpSendPipeline$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpSendPipeline$Phases() {
    HttpSendPipeline$Phases$instance = this;
    this.k3s_1 = new PipelinePhase('Before');
    this.l3s_1 = new PipelinePhase('State');
    this.m3s_1 = new PipelinePhase('Monitoring');
    this.n3s_1 = new PipelinePhase('Engine');
    this.o3s_1 = new PipelinePhase('Receive');
  }
  function HttpSendPipeline(developmentMode) {
    HttpSendPipeline$Phases$getInstance();
    developmentMode = developmentMode === VOID ? true : developmentMode;
    HttpSendPipeline$static_init();
    Pipeline.call(this, [HttpSendPipeline$Phases$getInstance().k3s_1, HttpSendPipeline$Phases$getInstance().l3s_1, HttpSendPipeline$Phases$getInstance().m3s_1, HttpSendPipeline$Phases$getInstance().n3s_1, HttpSendPipeline$Phases$getInstance().o3s_1]);
    this.v4o_1 = developmentMode;
  }
  protoOf(HttpSendPipeline).k2t = function () {
    return this.v4o_1;
  };
  function get_BodyTypeAttributeKey() {
    _init_properties_RequestBody_kt__bo3lwf();
    return BodyTypeAttributeKey;
  }
  var BodyTypeAttributeKey;
  var properties_initialized_RequestBody_kt_agyv1b;
  function _init_properties_RequestBody_kt__bo3lwf() {
    var state = properties_initialized_RequestBody_kt_agyv1b;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_RequestBody_kt_agyv1b = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'BodyTypeAttributeKey';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(TypeInfo);
      var tmp_0 = null instanceof TypeInfo;
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(TypeInfo), arrayOf([]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      BodyTypeAttributeKey = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_RequestBody_kt_agyv1b = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_RN_BYTES() {
    _init_properties_FormDataContent_kt__7tvkbr();
    return RN_BYTES;
  }
  var RN_BYTES;
  function FormDataContent(formData) {
    OutgoingContent$ByteArrayContent.call(this);
    this.x4o_1 = formData;
    this.y4o_1 = toByteArray_0(formUrlEncode(this.x4o_1));
    this.z4o_1 = fromInt(this.y4o_1.length);
    this.a4p_1 = withCharset(ContentType$Application$getInstance().l2w_1, Charsets$getInstance().l2m_1);
  }
  protoOf(FormDataContent).n38 = function () {
    return this.z4o_1;
  };
  protoOf(FormDataContent).m38 = function () {
    return this.a4p_1;
  };
  protoOf(FormDataContent).o38 = function () {
    return this.y4o_1;
  };
  function MultiPartFormDataContent$MultiPartFormDataContent$rawParts$lambda($bytes) {
    return function () {
      // Inline function 'io.ktor.utils.io.core.buildPacket' call
      var builder = new Buffer();
      writeFully(builder, $bytes);
      return builder;
    };
  }
  function MultiPartFormDataContent$$writeToCOROUTINE$(_this__u8e3s4, channel, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.j4p_1 = _this__u8e3s4;
    this.k4p_1 = channel;
  }
  protoOf(MultiPartFormDataContent$$writeToCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 25;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            this.a9_1 = 21;
            this.a9_1 = 20;
            this.r4p_1 = this.j4p_1.a4q_1.t();
            this.z8_1 = 2;
            continue $sm;
          case 2:
            if (!this.r4p_1.u()) {
              this.z8_1 = 18;
              continue $sm;
            }

            this.q4p_1 = this.r4p_1.v();
            this.z8_1 = 3;
            suspendResult = writeFully_0(this.k4p_1, this.j4p_1.w4p_1, VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            this.z8_1 = 4;
            suspendResult = writeFully_0(this.k4p_1, this.q4p_1.c4q_1, VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            this.z8_1 = 5;
            suspendResult = writeFully_0(this.k4p_1, get_RN_BYTES(), VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            var tmp0_subject = this.q4p_1;
            if (tmp0_subject instanceof PreparedPart$InputPart) {
              this.p4p_1 = this.q4p_1.j4q_1();
              this.z8_1 = 7;
              continue $sm;
            } else {
              if (tmp0_subject instanceof PreparedPart$ChannelPart) {
                this.z8_1 = 6;
                suspendResult = copyTo_0(this.q4p_1.g4q_1(), this.k4p_1, this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                noWhenBranchMatchedException();
              }
            }

            break;
          case 6:
            this.m4p_1 = suspendResult;
            this.z8_1 = 16;
            continue $sm;
          case 7:
            this.o4p_1 = this.p4p_1;
            this.n4p_1 = null;
            this.z8_1 = 8;
            continue $sm;
          case 8:
            this.z8_1 = 9;
            continue $sm;
          case 9:
            this.a9_1 = 13;
            this.a9_1 = 12;
            var input = this.o4p_1;
            this.z8_1 = 10;
            suspendResult = copyTo_1(input, this.k4p_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 10:
            this.z8_1 = 11;
            continue $sm;
          case 11:
            this.a9_1 = 20;
            closeFinally(this.o4p_1, this.n4p_1);
            this.z8_1 = 15;
            continue $sm;
          case 12:
            this.a9_1 = 13;
            if (this.c9_1 instanceof Error) {
              var e = this.c9_1;
              this.n4p_1 = e;
              throw e;
            } else {
              throw this.c9_1;
            }

          case 13:
            this.a9_1 = 20;
            var t = this.c9_1;
            closeFinally(this.o4p_1, this.n4p_1);
            throw t;
          case 14:
            this.a9_1 = 20;
            closeFinally(this.o4p_1, this.n4p_1);
            if (false) {
              this.z8_1 = 7;
              continue $sm;
            }

            this.z8_1 = 15;
            continue $sm;
          case 15:
            this.m4p_1 = Unit$instance;
            this.z8_1 = 16;
            continue $sm;
          case 16:
            this.z8_1 = 17;
            suspendResult = writeFully_0(this.k4p_1, get_RN_BYTES(), VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 17:
            this.z8_1 = 2;
            continue $sm;
          case 18:
            this.z8_1 = 19;
            suspendResult = writeFully_0(this.k4p_1, this.j4p_1.x4p_1, VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 19:
            this.a9_1 = 25;
            this.z8_1 = 23;
            continue $sm;
          case 20:
            this.a9_1 = 21;
            if (this.c9_1 instanceof Error) {
              var cause = this.c9_1;
              close(this.k4p_1, cause);
              this.a9_1 = 25;
              this.z8_1 = 23;
              continue $sm;
            } else {
              throw this.c9_1;
            }

          case 21:
            this.a9_1 = 25;
            this.l4p_1 = this.c9_1;
            this.z8_1 = 22;
            suspendResult = this.k4p_1.u2c(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 22:
            throw this.l4p_1;
          case 23:
            this.a9_1 = 25;
            this.z8_1 = 24;
            suspendResult = this.k4p_1.u2c(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 24:
            return Unit$instance;
          case 25:
            throw this.c9_1;
        }
      } catch ($p) {
        var e_0 = $p;
        if (this.a9_1 === 25) {
          throw e_0;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e_0;
        }
      }
     while (true);
  };
  function MultiPartFormDataContent(parts, boundary, contentType) {
    boundary = boundary === VOID ? generateBoundary() : boundary;
    contentType = contentType === VOID ? ContentType$MultiPart$getInstance().o2x_1.o2y('boundary', boundary) : contentType;
    OutgoingContent$WriteChannelContent.call(this);
    this.t4p_1 = parts;
    this.u4p_1 = boundary;
    this.v4p_1 = contentType;
    this.w4p_1 = toByteArray_0('--' + this.u4p_1 + '\r\n');
    this.x4p_1 = toByteArray_0('--' + this.u4p_1 + '--\r\n');
    this.y4p_1 = this.x4p_1.length;
    this.z4p_1 = imul(get_RN_BYTES().length, 2) + this.w4p_1.length | 0;
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.t4p_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var headersBuilder = BytePacketBuilder();
      var _iterator__ex2g4s_0 = item.h3a_1.u2p().t();
      while (_iterator__ex2g4s_0.u()) {
        var _destruct__k2r9zo = _iterator__ex2g4s_0.v();
        // Inline function 'kotlin.collections.component1' call
        var key = _destruct__k2r9zo.m1();
        // Inline function 'kotlin.collections.component2' call
        var values = _destruct__k2r9zo.n1();
        writeText(headersBuilder, key + ': ' + joinToString(values, '; '));
        writeFully(headersBuilder, get_RN_BYTES());
      }
      var tmp0_safe_receiver = item.h3a_1.p1b('Content-Length');
      var bodySize = tmp0_safe_receiver == null ? null : toLong(tmp0_safe_receiver);
      var tmp;
      if (item instanceof PartData$FileItem) {
        var headers = readByteArray(build(headersBuilder));
        var tmp_0;
        if (bodySize == null) {
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.Long.plus' call
          var other = this.z4p_1;
          tmp_0 = add(bodySize, fromInt(other));
        }
        var tmp3_safe_receiver = tmp_0;
        var tmp_1;
        if (tmp3_safe_receiver == null) {
          tmp_1 = null;
        } else {
          // Inline function 'kotlin.Long.plus' call
          var other_0 = headers.length;
          tmp_1 = add(tmp3_safe_receiver, fromInt(other_0));
        }
        var size = tmp_1;
        tmp = new PreparedPart$ChannelPart(headers, item.p4q_1, size);
      } else {
        if (item instanceof PartData$BinaryItem) {
          var headers_0 = readByteArray(build(headersBuilder));
          var tmp_2;
          if (bodySize == null) {
            tmp_2 = null;
          } else {
            // Inline function 'kotlin.Long.plus' call
            var other_1 = this.z4p_1;
            tmp_2 = add(bodySize, fromInt(other_1));
          }
          var tmp5_safe_receiver = tmp_2;
          var tmp_3;
          if (tmp5_safe_receiver == null) {
            tmp_3 = null;
          } else {
            // Inline function 'kotlin.Long.plus' call
            var other_2 = headers_0.length;
            tmp_3 = add(tmp5_safe_receiver, fromInt(other_2));
          }
          var size_0 = tmp_3;
          tmp = new PreparedPart$InputPart(headers_0, item.z39_1, size_0);
        } else {
          if (item instanceof PartData$FormItem) {
            // Inline function 'io.ktor.utils.io.core.buildPacket' call
            var builder = new Buffer();
            writeText(builder, item.t39_1);
            var bytes = readByteArray(builder);
            var provider = MultiPartFormDataContent$MultiPartFormDataContent$rawParts$lambda(bytes);
            if (bodySize == null) {
              writeText(headersBuilder, 'Content-Length' + ': ' + bytes.length);
              writeFully(headersBuilder, get_RN_BYTES());
            }
            var headers_1 = readByteArray(build(headersBuilder));
            var size_1 = (bytes.length + this.z4p_1 | 0) + headers_1.length | 0;
            tmp = new PreparedPart$InputPart(headers_1, provider, fromInt(size_1));
          } else {
            if (item instanceof PartData$BinaryChannelItem) {
              var headers_2 = readByteArray(build(headersBuilder));
              var tmp_4;
              if (bodySize == null) {
                tmp_4 = null;
              } else {
                // Inline function 'kotlin.Long.plus' call
                var other_3 = this.z4p_1;
                tmp_4 = add(bodySize, fromInt(other_3));
              }
              var tmp7_safe_receiver = tmp_4;
              var tmp_5;
              if (tmp7_safe_receiver == null) {
                tmp_5 = null;
              } else {
                // Inline function 'kotlin.Long.plus' call
                var other_4 = headers_2.length;
                tmp_5 = add(tmp7_safe_receiver, fromInt(other_4));
              }
              var size_2 = tmp_5;
              tmp = new PreparedPart$ChannelPart(headers_2, item.f3a_1, size_2);
            } else {
              noWhenBranchMatchedException();
            }
          }
        }
      }
      var tmp$ret$2 = tmp;
      destination.c1(tmp$ret$2);
    }
    this.a4q_1 = destination;
    this.b4q_1 = null;
    var rawLength = 0n;
    var _iterator__ex2g4s_1 = this.a4q_1.t();
    $l$loop: while (_iterator__ex2g4s_1.u()) {
      var part = _iterator__ex2g4s_1.v();
      var size_3 = part.d4q_1;
      if (size_3 == null) {
        rawLength = null;
        break $l$loop;
      }
      var tmp0_safe_receiver_0 = rawLength;
      rawLength = tmp0_safe_receiver_0 == null ? null : add(tmp0_safe_receiver_0, size_3);
    }
    if (!(rawLength == null)) {
      var tmp0 = rawLength;
      // Inline function 'kotlin.Long.plus' call
      var other_5 = this.y4p_1;
      rawLength = add(tmp0, fromInt(other_5));
    }
    this.b4q_1 = rawLength;
  }
  protoOf(MultiPartFormDataContent).m38 = function () {
    return this.v4p_1;
  };
  protoOf(MultiPartFormDataContent).n38 = function () {
    return this.b4q_1;
  };
  protoOf(MultiPartFormDataContent).o3a = function (channel, $completion) {
    return (new MultiPartFormDataContent$$writeToCOROUTINE$(this, channel, $completion)).h9();
  };
  function generateBoundary() {
    _init_properties_FormDataContent_kt__7tvkbr();
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$();
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 32)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this_0.q(toString_1(Random$Default$getInstance().zf(), 16));
      }
       while (inductionVariable < 32);
    var tmp$ret$0 = this_0.toString();
    return take(tmp$ret$0, 70);
  }
  function PreparedPart$InputPart(headers, provider, size) {
    PreparedPart.call(this, headers, size);
    this.j4q_1 = provider;
  }
  function PreparedPart$ChannelPart(headers, provider, size) {
    PreparedPart.call(this, headers, size);
    this.g4q_1 = provider;
  }
  function PreparedPart(headers, size) {
    this.c4q_1 = headers;
    this.d4q_1 = size;
  }
  function copyTo_1(_this__u8e3s4, channel, $completion) {
    return writePacket(channel, _this__u8e3s4, $completion);
  }
  var properties_initialized_FormDataContent_kt_w3e0rf;
  function _init_properties_FormDataContent_kt__7tvkbr() {
    var state = properties_initialized_FormDataContent_kt_w3e0rf;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_FormDataContent_kt_w3e0rf = 0;
    try {
      RN_BYTES = toByteArray_0('\r\n');
    } catch ($p) {
      var reason = $p;
      properties_initialized_FormDataContent_kt_w3e0rf = 2;
      staticInitializationFailure(reason);
    }
  }
  function FormBuilder() {
    // Inline function 'kotlin.collections.mutableListOf' call
    this.q4q_1 = ArrayList$ArrayList_init_$Create$();
  }
  protoOf(FormBuilder).r4q = function (key, value, headers) {
    var tmp0 = this.q4q_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = new FormPart(key, value, headers);
    tmp0.c1(element);
  };
  protoOf(FormBuilder).s4q = function (key, value, headers, $super) {
    headers = headers === VOID ? Headers$Companion$getInstance().u32_1 : headers;
    var tmp;
    if ($super === VOID) {
      this.r4q(key, value, headers);
      tmp = Unit$instance;
    } else {
      tmp = $super.r4q.call(this, key, value, headers);
    }
    return tmp;
  };
  protoOf(FormBuilder).t4q = function (key, value, headers) {
    var tmp0 = this.q4q_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = new FormPart(key, value, headers);
    tmp0.c1(element);
  };
  protoOf(FormBuilder).u4q = function () {
    return this.q4q_1;
  };
  function formData(values) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var result = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var inductionVariable = 0;
    var last = values.length;
    while (inductionVariable < last) {
      var element = values[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var key = element.vf();
      var value = element.wf();
      var headers = element.y4q();
      // Inline function 'kotlin.apply' call
      var this_0 = new HeadersBuilder();
      this_0.e2q('Content-Disposition', 'form-data; name=' + quoteForMultipart(key));
      this_0.f2q(headers);
      var partHeaders = this_0;
      var tmp;
      if (typeof value === 'string') {
        tmp = new PartData$FormItem(value, formData$lambda, partHeaders.s2y());
      } else {
        if (isNumber(value)) {
          var tmp_0 = toString(value);
          tmp = new PartData$FormItem(tmp_0, formData$lambda_0, partHeaders.s2y());
        } else {
          if (typeof value === 'boolean') {
            var tmp_1 = value.toString();
            tmp = new PartData$FormItem(tmp_1, formData$lambda_1, partHeaders.s2y());
          } else {
            if (isByteArray(value)) {
              partHeaders.e2q('Content-Length', value.length.toString());
              var tmp_2 = formData$lambda_2(value);
              tmp = new PartData$BinaryItem(tmp_2, formData$lambda_3, partHeaders.s2y());
            } else {
              if (isInterface(value, Source)) {
                if (value instanceof Buffer) {
                  partHeaders.e2q('Content-Length', get_remaining(value).toString());
                }
                var tmp_3 = formData$lambda_4(value);
                tmp = new PartData$BinaryItem(tmp_3, formData$lambda_5(value), partHeaders.s2y());
              } else {
                if (value instanceof InputProvider) {
                  var size = value.b4r_1;
                  if (!(size == null)) {
                    partHeaders.e2q('Content-Length', size.toString());
                  }
                  tmp = new PartData$BinaryItem(value.c4r_1, formData$lambda_6, partHeaders.s2y());
                } else {
                  if (value instanceof ChannelProvider) {
                    var size_0 = value.z4q_1;
                    if (!(size_0 == null)) {
                      partHeaders.e2q('Content-Length', size_0.toString());
                    }
                    tmp = new PartData$BinaryChannelItem(value.a4r_1, partHeaders.s2y());
                  } else {
                    // Inline function 'kotlin.error' call
                    var message = 'Unknown form content type: ' + toString(value);
                    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
                  }
                }
              }
            }
          }
        }
      }
      var part = tmp;
      // Inline function 'kotlin.collections.plusAssign' call
      result.c1(part);
    }
    return result;
  }
  function FormPart(key, value, headers) {
    headers = headers === VOID ? Headers$Companion$getInstance().u32_1 : headers;
    this.v4q_1 = key;
    this.w4q_1 = value;
    this.x4q_1 = headers;
  }
  protoOf(FormPart).vf = function () {
    return this.v4q_1;
  };
  protoOf(FormPart).wf = function () {
    return this.w4q_1;
  };
  protoOf(FormPart).y4q = function () {
    return this.x4q_1;
  };
  protoOf(FormPart).toString = function () {
    return 'FormPart(' + 'key=' + this.v4q_1 + ', ' + 'value=' + toString(this.w4q_1) + ', ' + 'headers=' + toString(this.x4q_1) + ')';
  };
  protoOf(FormPart).hashCode = function () {
    var result = getStringHashCode(this.v4q_1);
    result = imul(result, 31) + hashCode(this.w4q_1) | 0;
    result = imul(result, 31) + hashCode(this.x4q_1) | 0;
    return result;
  };
  protoOf(FormPart).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof FormPart))
      return false;
    if (!(this.v4q_1 === other.v4q_1))
      return false;
    if (!equals(this.w4q_1, other.w4q_1))
      return false;
    if (!equals(this.x4q_1, other.x4q_1))
      return false;
    return true;
  };
  function InputProvider() {
  }
  function ChannelProvider() {
  }
  function quoteForMultipart(_this__u8e3s4) {
    return isQuoted(_this__u8e3s4) ? _this__u8e3s4 : quote(_this__u8e3s4);
  }
  function formData$lambda() {
    return Unit$instance;
  }
  function formData$lambda_0() {
    return Unit$instance;
  }
  function formData$lambda_1() {
    return Unit$instance;
  }
  function formData$lambda_2($value) {
    return function () {
      return ByteReadPacket($value);
    };
  }
  function formData$lambda_3() {
    return Unit$instance;
  }
  function formData$lambda_4($value) {
    return function () {
      return $value.e1n();
    };
  }
  function formData$lambda_5($value) {
    return function () {
      $value.j4();
      return Unit$instance;
    };
  }
  function formData$lambda_6() {
    return Unit$instance;
  }
  function header(_this__u8e3s4, key, value) {
    var tmp;
    if (value == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      _this__u8e3s4.a33().e2q(key, toString(value));
      tmp = Unit$instance;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? Unit$instance : tmp1_elvis_lhs;
  }
  function DefaultHttpResponse(call, responseData) {
    HttpResponse.call(this);
    this.d4r_1 = call;
    this.e4r_1 = responseData.l3u_1;
    this.f4r_1 = responseData.g3u_1;
    this.g4r_1 = responseData.j3u_1;
    this.h4r_1 = responseData.h3u_1;
    this.i4r_1 = responseData.m3u_1;
    var tmp = responseData.k3u_1;
    var tmp0_elvis_lhs = isInterface(tmp, ByteReadChannel) ? tmp : null;
    this.j4r_1 = tmp0_elvis_lhs == null ? ByteReadChannel$Companion$getInstance().r2e_1 : tmp0_elvis_lhs;
    this.k4r_1 = responseData.i3u_1;
  }
  protoOf(DefaultHttpResponse).v3t = function () {
    return this.d4r_1;
  };
  protoOf(DefaultHttpResponse).l1p = function () {
    return this.e4r_1;
  };
  protoOf(DefaultHttpResponse).x3t = function () {
    return this.f4r_1;
  };
  protoOf(DefaultHttpResponse).y3t = function () {
    return this.g4r_1;
  };
  protoOf(DefaultHttpResponse).z3t = function () {
    return this.h4r_1;
  };
  protoOf(DefaultHttpResponse).a3u = function () {
    return this.i4r_1;
  };
  protoOf(DefaultHttpResponse).w3t = function () {
    return this.j4r_1;
  };
  protoOf(DefaultHttpResponse).a33 = function () {
    return this.k4r_1;
  };
  function HttpResponse() {
  }
  protoOf(HttpResponse).toString = function () {
    return 'HttpResponse[' + get_request(this).e3u().toString() + ', ' + this.x3t().toString() + ']';
  };
  function get_request(_this__u8e3s4) {
    return _this__u8e3s4.v3t().q3t();
  }
  function bodyAsText(_this__u8e3s4, fallbackCharset, $completion) {
    fallbackCharset = fallbackCharset === VOID ? Charsets$getInstance().l2m_1 : fallbackCharset;
    return (new $bodyAsTextCOROUTINE$(_this__u8e3s4, fallbackCharset, $completion)).h9();
  }
  function $bodyAsTextCOROUTINE$(_this__u8e3s4, fallbackCharset, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.t4r_1 = _this__u8e3s4;
    this.u4r_1 = fallbackCharset;
  }
  protoOf($bodyAsTextCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            var tmp0_elvis_lhs = charset_0(this.t4r_1);
            var originCharset = tmp0_elvis_lhs == null ? this.u4r_1 : tmp0_elvis_lhs;
            this.v4r_1 = originCharset.c2n();
            var this_0 = this.t4r_1;
            this.z8_1 = 1;
            var tmp_0 = this_0.v3t();
            var tmp_1 = getKClass(Source);
            var tmp_2 = !(null == null) && isInterface(null, Source);
            var tmp_3;
            try {
              tmp_3 = createKType(getKClass(Source), arrayOf([]), false);
            } catch ($p) {
              var tmp_4;
              if ($p instanceof Error) {
                var _unused_var__etf5q3 = $p;
                tmp_4 = null;
              } else {
                throw $p;
              }
              tmp_3 = tmp_4;
            }

            suspendResult = tmp_0.u3t(new TypeInfo(tmp_1, tmp_2, tmp_3), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var tmp_5 = ensureNotNull(suspendResult);
            var input = isInterface(tmp_5, Source) ? tmp_5 : THROW_CCE();
            return decode(this.v4r_1, input);
          case 2:
            throw this.c9_1;
        }
      } catch ($p_0) {
        var e = $p_0;
        if (this.a9_1 === 2) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  var HttpResponsePipeline$Phases$instance;
  function HttpResponsePipeline$Phases$getInstance() {
    HttpResponsePipeline$static_init();
    return HttpResponsePipeline$Phases$instance;
  }
  var HttpResponsePipeline$static_init_state;
  function HttpResponsePipeline$static_init() {
    var state = HttpResponsePipeline$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpResponsePipeline);
    }
    HttpResponsePipeline$static_init_state = 0;
    try {
      if (HttpResponsePipeline$Phases$instance == null)
        new HttpResponsePipeline$Phases();
    } catch ($p) {
      var reason = $p;
      HttpResponsePipeline$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpResponsePipeline$Phases() {
    HttpResponsePipeline$Phases$instance = this;
    this.a3t_1 = new PipelinePhase('Receive');
    this.b3t_1 = new PipelinePhase('Parse');
    this.c3t_1 = new PipelinePhase('Transform');
    this.d3t_1 = new PipelinePhase('State');
    this.e3t_1 = new PipelinePhase('After');
  }
  function HttpResponsePipeline(developmentMode) {
    HttpResponsePipeline$Phases$getInstance();
    developmentMode = developmentMode === VOID ? true : developmentMode;
    HttpResponsePipeline$static_init();
    Pipeline.call(this, [HttpResponsePipeline$Phases$getInstance().a3t_1, HttpResponsePipeline$Phases$getInstance().b3t_1, HttpResponsePipeline$Phases$getInstance().c3t_1, HttpResponsePipeline$Phases$getInstance().d3t_1, HttpResponsePipeline$Phases$getInstance().e3t_1]);
    this.d4s_1 = developmentMode;
  }
  protoOf(HttpResponsePipeline).k2t = function () {
    return this.d4s_1;
  };
  var HttpReceivePipeline$Phases$instance;
  function HttpReceivePipeline$Phases$getInstance() {
    HttpReceivePipeline$static_init();
    return HttpReceivePipeline$Phases$instance;
  }
  var HttpReceivePipeline$static_init_state;
  function HttpReceivePipeline$static_init() {
    var state = HttpReceivePipeline$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpReceivePipeline);
    }
    HttpReceivePipeline$static_init_state = 0;
    try {
      if (HttpReceivePipeline$Phases$instance == null)
        new HttpReceivePipeline$Phases();
    } catch ($p) {
      var reason = $p;
      HttpReceivePipeline$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpReceivePipeline$Phases() {
    HttpReceivePipeline$Phases$instance = this;
    this.y3z_1 = new PipelinePhase('Before');
    this.z3z_1 = new PipelinePhase('State');
    this.a40_1 = new PipelinePhase('After');
  }
  function HttpReceivePipeline(developmentMode) {
    HttpReceivePipeline$Phases$getInstance();
    developmentMode = developmentMode === VOID ? true : developmentMode;
    HttpReceivePipeline$static_init();
    Pipeline.call(this, [HttpReceivePipeline$Phases$getInstance().y3z_1, HttpReceivePipeline$Phases$getInstance().z3z_1, HttpReceivePipeline$Phases$getInstance().a40_1]);
    this.l4s_1 = developmentMode;
  }
  protoOf(HttpReceivePipeline).k2t = function () {
    return this.l4s_1;
  };
  function HttpResponseContainer(expectedType, response) {
    this.y3u_1 = expectedType;
    this.z3u_1 = response;
  }
  protoOf(HttpResponseContainer).vf = function () {
    return this.y3u_1;
  };
  protoOf(HttpResponseContainer).wf = function () {
    return this.z3u_1;
  };
  protoOf(HttpResponseContainer).toString = function () {
    return 'HttpResponseContainer(' + 'expectedType=' + this.y3u_1.toString() + ', ' + 'response=' + toString(this.z3u_1) + ')';
  };
  protoOf(HttpResponseContainer).hashCode = function () {
    var result = this.y3u_1.hashCode();
    result = imul(result, 31) + hashCode(this.z3u_1) | 0;
    return result;
  };
  protoOf(HttpResponseContainer).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HttpResponseContainer))
      return false;
    if (!this.y3u_1.equals(other.y3u_1))
      return false;
    if (!equals(this.z3u_1, other.z3u_1))
      return false;
    return true;
  };
  function HttpStatement$$fetchResponseCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.u4s_1 = _this__u8e3s4;
  }
  protoOf(HttpStatement$$fetchResponseCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 7;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            this.a9_1 = 6;
            var builder = (new HttpRequestBuilder()).w3x(this.u4s_1.y4s_1);
            this.z8_1 = 2;
            suspendResult = this.u4s_1.z4s_1.f3t(builder, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.x4s_1 = suspendResult;
            this.z8_1 = 3;
            suspendResult = save(this.x4s_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            this.w4s_1 = suspendResult.c3r();
            this.z8_1 = 4;
            suspendResult = this.u4s_1.a4t(this.x4s_1.c3r(), null, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            return this.w4s_1;
          case 5:
            return this.v4s_1;
          case 6:
            this.a9_1 = 7;
            if (this.c9_1 instanceof CancellationException) {
              var cause = this.c9_1;
              throw unwrapCancellationException(cause);
            } else {
              throw this.c9_1;
            }

          case 7:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 7) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  function HttpStatement(builder, client) {
    this.y4s_1 = builder;
    this.z4s_1 = client;
  }
  protoOf(HttpStatement).b4t = function ($completion) {
    return this.c4t($completion);
  };
  protoOf(HttpStatement).c4t = function ($completion) {
    return (new HttpStatement$$fetchResponseCOROUTINE$(this, $completion)).h9();
  };
  protoOf(HttpStatement).a4t = function (_this__u8e3s4, cause, $completion) {
    var tmp = get_job(_this__u8e3s4.l1p());
    var job = isInterface(tmp, CompletableJob) ? tmp : THROW_CCE();
    // Inline function 'kotlin.runCatching' call
    var tmp_0;
    try {
      // Inline function 'kotlin.Result$Companion.success' call
      var value = engineContentForCleanup(_this__u8e3s4);
      tmp_0 = Result$__init__impl__6qmjmw(value);
    } catch ($p) {
      var tmp_1;
      if ($p instanceof Error) {
        var e = $p;
        // Inline function 'kotlin.Result$Companion.failure' call
        tmp_1 = Result$__init__impl__6qmjmw(createFailure(e));
      } else {
        throw $p;
      }
      tmp_0 = tmp_1;
    }
    // Inline function 'kotlin.Result.getOrNull' call
    var this_0 = tmp_0;
    var content = Result$__get_isFailure__impl__57ml9p(this_0) ? null : Result$__get_value__impl__988e58(this_0);
    if (cause == null) {
      var contentIsClosedForRead = (content == null ? null : content.p2c()) === true;
      var contentCloseCause = content == null ? null : content.a2b();
      if (contentIsClosedForRead && contentCloseCause == null) {
        job.d1w();
      } else {
        // Inline function 'io.ktor.client.statement.toCancellationException' call
        var message = 'Response body was abandoned';
        var tmp0_elvis_lhs = contentCloseCause instanceof CancellationException ? contentCloseCause : null;
        var tmp$ret$5 = tmp0_elvis_lhs == null ? CancellationException$CancellationException_init_$Create$(message, contentCloseCause) : tmp0_elvis_lhs;
        job.u1q(tmp$ret$5);
      }
    } else {
      // Inline function 'io.ktor.client.statement.toCancellationException' call
      var message_0 = 'Exception occurred during request execution';
      var tmp0_elvis_lhs_0 = cause instanceof CancellationException ? cause : null;
      var tmp$ret$6 = tmp0_elvis_lhs_0 == null ? CancellationException$CancellationException_init_$Create$(message_0, cause) : tmp0_elvis_lhs_0;
      job.u1q(tmp$ret$6);
    }
    // Inline function 'kotlin.runCatching' call
    try {
      var tmp_2;
      if (content == null) {
        tmp_2 = null;
      } else {
        cancel_1(content);
        tmp_2 = Unit$instance;
      }
      // Inline function 'kotlin.Result$Companion.success' call
      var value_0 = tmp_2;
      Result$__init__impl__6qmjmw(value_0);
    } catch ($p_0) {
      if ($p_0 instanceof Error) {
        var e_0 = $p_0;
        // Inline function 'kotlin.Result$Companion.failure' call
        Result$__init__impl__6qmjmw(createFailure(e_0));
      } else {
        throw $p_0;
      }
    }
    return job.r1q($completion);
  };
  protoOf(HttpStatement).toString = function () {
    return 'HttpStatement[' + this.y4s_1.c3s_1.toString() + ']';
  };
  function engineContentForCleanup(_this__u8e3s4) {
    if (get_isSaved(_this__u8e3s4))
      return ByteReadChannel$Companion$getInstance().r2e_1;
    var origin = resolveOrigin(_this__u8e3s4);
    var tmp;
    if (origin instanceof DefaultHttpResponse) {
      tmp = origin.j4r_1;
    } else {
      if (origin instanceof SavedHttpResponse) {
        tmp = ByteReadChannel$Companion$getInstance().r2e_1;
      } else {
        tmp = null;
      }
    }
    return tmp;
  }
  function observable(_this__u8e3s4, context, contentLength, listener) {
    return writer(GlobalScope$instance, context, true, observable$slambda_0(_this__u8e3s4, listener, contentLength, null)).n2e_1;
  }
  function observable$slambda($this_observable, $listener, $contentLength, resultContinuation) {
    this.l4t_1 = $this_observable;
    this.m4t_1 = $listener;
    this.n4t_1 = $contentLength;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(observable$slambda).o3f = function ($this$writer, $completion) {
    return this.p3f($this$writer, $completion).h9();
  };
  protoOf(observable$slambda).v9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.o3f(tmp instanceof WriterScope ? tmp : THROW_CCE(), $completion);
  };
  protoOf(observable$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 16;
            this.u4t_1 = get_ByteArrayPool();
            this.z8_1 = 1;
            continue $sm;
          case 1:
            this.q4t_1 = this.u4t_1;
            this.p4t_1 = this.q4t_1.z2m();
            this.z8_1 = 2;
            continue $sm;
          case 2:
            this.z8_1 = 3;
            continue $sm;
          case 3:
            this.a9_1 = 15;
            this.t4t_1 = this.p4t_1;
            this.r4t_1 = 0n;
            this.z8_1 = 4;
            continue $sm;
          case 4:
            if (!!this.l4t_1.p2c()) {
              this.z8_1 = 9;
              continue $sm;
            }

            this.z8_1 = 5;
            suspendResult = readAvailable(this.l4t_1, this.t4t_1, VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.s4t_1 = suspendResult;
            if (this.s4t_1 <= 0) {
              this.z8_1 = 4;
              continue $sm;
            } else {
              this.z8_1 = 6;
              continue $sm;
            }

          case 6:
            this.z8_1 = 7;
            suspendResult = writeFully_0(this.o4t_1.i2k_1, this.t4t_1, 0, this.s4t_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 7:
            var tmp0 = this.r4t_1;
            var other = this.s4t_1;
            this.r4t_1 = add(tmp0, fromInt(other));
            this.z8_1 = 8;
            suspendResult = this.m4t_1.c3w(this.r4t_1, this.n4t_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 8:
            this.z8_1 = 4;
            continue $sm;
          case 9:
            var closedCause = this.l4t_1.a2b();
            close(this.o4t_1.i2k_1, closedCause);
            if (closedCause == null && this.r4t_1 === 0n) {
              this.z8_1 = 10;
              suspendResult = this.m4t_1.c3w(this.r4t_1, this.n4t_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.z8_1 = 11;
              continue $sm;
            }

          case 10:
            this.z8_1 = 11;
            continue $sm;
          case 11:
            this.a9_1 = 16;
            this.z8_1 = 12;
            continue $sm;
          case 12:
            this.a9_1 = 16;
            this.q4t_1.a2n(this.p4t_1);
            this.z8_1 = 14;
            continue $sm;
          case 13:
            this.a9_1 = 16;
            this.q4t_1.a2n(this.p4t_1);
            if (false) {
              this.z8_1 = 1;
              continue $sm;
            }

            this.z8_1 = 14;
            continue $sm;
          case 14:
            return Unit$instance;
          case 15:
            this.a9_1 = 16;
            var t = this.c9_1;
            this.q4t_1.a2n(this.p4t_1);
            throw t;
          case 16:
            throw this.c9_1;
        }
      } catch ($p) {
        var e = $p;
        if (this.a9_1 === 16) {
          throw e;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e;
        }
      }
     while (true);
  };
  protoOf(observable$slambda).p3f = function ($this$writer, completion) {
    var i = new observable$slambda(this.l4t_1, this.m4t_1, this.n4t_1, completion);
    i.o4t_1 = $this$writer;
    return i;
  };
  function observable$slambda_0($this_observable, $listener, $contentLength, resultContinuation) {
    var i = new observable$slambda($this_observable, $listener, $contentLength, resultContinuation);
    return constructCallableReference(function ($this$writer, $completion) {
      return i.o3f($this$writer, $completion);
    }, 1);
  }
  function get_HttpRequestCreated() {
    _init_properties_ClientEvents_kt__xuvbz8();
    return HttpRequestCreated;
  }
  var HttpRequestCreated;
  function get_HttpRequestIsReadyForSending() {
    _init_properties_ClientEvents_kt__xuvbz8();
    return HttpRequestIsReadyForSending;
  }
  var HttpRequestIsReadyForSending;
  function get_HttpResponseReceived() {
    _init_properties_ClientEvents_kt__xuvbz8();
    return HttpResponseReceived;
  }
  var HttpResponseReceived;
  function get_HttpResponseReceiveFailed() {
    _init_properties_ClientEvents_kt__xuvbz8();
    return HttpResponseReceiveFailed;
  }
  var HttpResponseReceiveFailed;
  function get_HttpResponseCancelled() {
    _init_properties_ClientEvents_kt__xuvbz8();
    return HttpResponseCancelled;
  }
  var HttpResponseCancelled;
  function HttpResponseReceiveFail(response, cause) {
    this.v4t_1 = response;
    this.w4t_1 = cause;
  }
  var properties_initialized_ClientEvents_kt_rdee4m;
  function _init_properties_ClientEvents_kt__xuvbz8() {
    var state = properties_initialized_ClientEvents_kt_rdee4m;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_ClientEvents_kt_rdee4m = 0;
    try {
      HttpRequestCreated = new EventDefinition();
      HttpRequestIsReadyForSending = new EventDefinition();
      HttpResponseReceived = new EventDefinition();
      HttpResponseReceiveFailed = new EventDefinition();
      HttpResponseCancelled = new EventDefinition();
    } catch ($p) {
      var reason = $p;
      properties_initialized_ClientEvents_kt_rdee4m = 2;
      staticInitializationFailure(reason);
    }
  }
  var EmptyContent$instance;
  function EmptyContent$getInstance() {
    if (EmptyContent$instance == null)
      new EmptyContent();
    return EmptyContent$instance;
  }
  function EmptyContent() {
    EmptyContent$instance = this;
    OutgoingContent$NoContent.call(this);
    this.y4t_1 = 0n;
  }
  protoOf(EmptyContent).n38 = function () {
    return this.y4t_1;
  };
  protoOf(EmptyContent).toString = function () {
    return 'EmptyContent';
  };
  protoOf(EmptyContent).hashCode = function () {
    return 1450860306;
  };
  protoOf(EmptyContent).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof EmptyContent))
      return false;
    return true;
  };
  function get_DecompressionListAttribute() {
    _init_properties_HeadersUtils_kt__fb6dxx();
    return DecompressionListAttribute;
  }
  var DecompressionListAttribute;
  function dropCompressionHeaders(_this__u8e3s4, method, attributes, alwaysRemove) {
    alwaysRemove = alwaysRemove === VOID ? false : alwaysRemove;
    _init_properties_HeadersUtils_kt__fb6dxx();
    if (method.equals(HttpMethod$Companion$getInstance().g33_1) || method.equals(HttpMethod$Companion$getInstance().h33_1))
      return Unit$instance;
    var header = _this__u8e3s4.p1b('Content-Encoding');
    if (header == null) {
      if (!alwaysRemove)
        return Unit$instance;
    } else {
      var tmp = get_DecompressionListAttribute();
      attributes.t2n(tmp, dropCompressionHeaders$lambda).c1(header);
    }
    _this__u8e3s4.h2q('Content-Encoding');
    _this__u8e3s4.h2q('Content-Length');
  }
  function dropCompressionHeaders$lambda() {
    _init_properties_HeadersUtils_kt__fb6dxx();
    // Inline function 'kotlin.collections.mutableListOf' call
    return ArrayList$ArrayList_init_$Create$();
  }
  var properties_initialized_HeadersUtils_kt_8c3zal;
  function _init_properties_HeadersUtils_kt__fb6dxx() {
    var state = properties_initialized_HeadersUtils_kt_8c3zal;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HeadersUtils_kt_8c3zal = 0;
    try {
      // Inline function 'io.ktor.util.AttributeKey' call
      var name = 'DecompressionListAttribute';
      // Inline function 'io.ktor.util.reflect.typeInfo' call
      var tmp = getKClass(KtMutableList);
      var tmp_0 = !(null == null) && isInterface(null, KtMutableList);
      // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
      var tmp_1;
      try {
        tmp_1 = createKType(getKClass(KtMutableList), arrayOf([createInvariantKTypeProjection(createKType(PrimitiveClasses$getInstance().gc(), arrayOf([]), false))]), false);
      } catch ($p) {
        var tmp_2;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_2 = null;
        } else {
          throw $p;
        }
        tmp_1 = tmp_2;
      }
      var tmp$ret$2 = tmp_1;
      var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
      DecompressionListAttribute = new AttributeKey(name, tmp$ret$1);
    } catch ($p_0) {
      var reason = $p_0;
      properties_initialized_HeadersUtils_kt_8c3zal = 2;
      staticInitializationFailure(reason);
    }
  }
  function buildHeaders(block) {
    var tmp;
    if (block === VOID) {
      tmp = buildHeaders$lambda;
    } else {
      tmp = block;
    }
    block = tmp;
    // Inline function 'kotlin.apply' call
    var this_0 = new HeadersBuilder();
    block(this_0);
    return this_0.s2y();
  }
  function buildHeaders$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  var FetchOptions$Companion$instance;
  function FetchOptions$Companion$getInstance() {
    FetchOptions$static_init();
    return FetchOptions$Companion$instance;
  }
  var FetchOptions$static_init_state;
  function FetchOptions$static_init() {
    var state = FetchOptions$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(FetchOptions);
    }
    FetchOptions$static_init_state = 0;
    try {
      if (FetchOptions$Companion$instance == null)
        new FetchOptions$Companion();
    } catch ($p) {
      var reason = $p;
      FetchOptions$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function FetchOptions$Companion() {
    FetchOptions$Companion$instance = this;
    // Inline function 'io.ktor.util.AttributeKey' call
    var name = 'FetchOptions';
    // Inline function 'io.ktor.util.reflect.typeInfo' call
    var tmp = getKClass(FetchOptions);
    var tmp_0 = null instanceof FetchOptions;
    // Inline function 'io.ktor.util.reflect.typeOfOrNull' call
    var tmp_1;
    try {
      tmp_1 = createKType(getKClass(FetchOptions), arrayOf([]), false);
    } catch ($p) {
      var tmp_2;
      if ($p instanceof Error) {
        var _unused_var__etf5q3 = $p;
        tmp_2 = null;
      } else {
        throw $p;
      }
      tmp_1 = tmp_2;
    }
    var tmp$ret$2 = tmp_1;
    var tmp$ret$1 = new TypeInfo(tmp, tmp_0, tmp$ret$2);
    this.z4t_1 = new AttributeKey(name, tmp$ret$1);
  }
  function FetchOptions(requestInit) {
    FetchOptions$Companion$getInstance();
    FetchOptions$static_init();
    this.a4u_1 = requestInit;
  }
  function get_initHook() {
    return initHook;
  }
  var initHook;
  var Js$instance;
  function Js() {
  }
  protoOf(Js).b4u = function (block) {
    // Inline function 'kotlin.apply' call
    var this_0 = new JsClientEngineConfig();
    block(this_0);
    return new JsClientEngine(this_0);
  };
  protoOf(Js).g3t = function (block) {
    return this.b4u(block);
  };
  protoOf(Js).toString = function () {
    return 'Js';
  };
  protoOf(Js).hashCode = function () {
    return -527824213;
  };
  protoOf(Js).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Js))
      return false;
    return true;
  };
  function JsClientEngineConfig$JsClientEngineConfig$requestInit$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function JsClientEngineConfig() {
    HttpClientEngineConfig.call(this);
    this.g4u_1 = JsClientEngineConfig$JsClientEngineConfig$requestInit$lambda;
    this.h4u_1 = JsClientEngineConfig$fetch$ref();
    this.i4u_1 = Object.create(null);
  }
  function initHook$init$() {
    engines$getInstance().k4u(Js$instance);
    return Unit$instance;
  }
  function JsClientEngine$createWebSocket($this, urlString_capturingHack, headers, $completion) {
    return (new JsClientEngine$$createWebSocketCOROUTINE$($this, urlString_capturingHack, headers, $completion)).h9();
  }
  function JsClientEngine$executeWebSocketRequest($this, request, callContext, $completion) {
    return (new JsClientEngine$$executeWebSocketRequestCOROUTINE$($this, request, callContext, $completion)).h9();
  }
  function JsClientEngine$JsClientEngine$execute$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function JsClientEngine$createWebSocket$headers_capturingHack$1() {
  }
  function JsClientEngine$JsClientEngine$createWebSocket$lambda($headers_capturingHack) {
    return function (name, values) {
      $headers_capturingHack[name] = joinToString(values, ',');
      return Unit$instance;
    };
  }
  function JsClientEngine$$executeCOROUTINE$(_this__u8e3s4, data, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.x4v_1 = _this__u8e3s4;
    this.y4v_1 = data;
  }
  protoOf(JsClientEngine$$executeCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 6;
            this.z8_1 = 1;
            suspendResult = callContext(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.z4v_1 = suspendResult;
            this.b4w_1 = this.y4v_1.g3x_1.n2n(get_CLIENT_CONFIG());
            if (isUpgradeRequest(this.y4v_1)) {
              this.z8_1 = 5;
              suspendResult = JsClientEngine$executeWebSocketRequest(this.x4v_1, this.y4v_1, this.z4v_1, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              this.z8_1 = 2;
              continue $sm;
            }

          case 2:
            this.a4w_1 = GMTDate();
            this.z8_1 = 3;
            suspendResult = ktor_toRaw(this.y4v_1, this.b4w_1, this.z4v_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 3:
            var rawRequest = suspendResult;
            var tmp0_safe_receiver = this.y4v_1.g3x_1.o2n(FetchOptions$Companion$getInstance().z4t_1);
            var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.a4u_1;
            var tmp_0;
            if (tmp1_elvis_lhs == null) {
              tmp_0 = JsClientEngine$JsClientEngine$execute$lambda;
            } else {
              tmp_0 = tmp1_elvis_lhs;
            }

            var fetchOptions = tmp_0;
            this.z8_1 = 4;
            suspendResult = commonFetch(this.y4v_1.b3x_1.toString(), rawRequest, fetchOptions, this.x4v_1.h4w_1, get_job(this.z4v_1), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            var rawResponse = suspendResult;
            var status = new HttpStatusCode(rawResponse.status, rawResponse.statusText);
            var headers = mapToKtor(rawResponse.headers, this.y4v_1.c3x_1, this.y4v_1.g3x_1);
            var version = HttpProtocolVersion$Companion$getInstance().o33_1;
            var body = readBody(CoroutineScope_0(this.z4v_1), rawResponse);
            var tmp2_safe_receiver = this.y4v_1.g3x_1.o2n(get_ResponseAdapterAttributeKey());
            var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.f4o(this.y4v_1, status, headers, body, this.y4v_1.e3x_1, this.z4v_1);
            var responseBody = tmp3_elvis_lhs == null ? body : tmp3_elvis_lhs;
            return new HttpResponseData(status, this.a4w_1, headers, version, responseBody, this.z4v_1);
          case 5:
            return suspendResult;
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
  function JsClientEngine$$createWebSocketCOROUTINE$(_this__u8e3s4, urlString_capturingHack, headers, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.t4u_1 = _this__u8e3s4;
    this.u4u_1 = urlString_capturingHack;
    this.v4u_1 = headers;
  }
  protoOf(JsClientEngine$$createWebSocketCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            var tmp0 = this.v4u_1.b2q();
            var destination = ArrayList$ArrayList_init_$Create$();
            var _iterator__ex2g4s = tmp0.t();
            while (_iterator__ex2g4s.u()) {
              var element = _iterator__ex2g4s.v();
              if (equals_0(element, 'Sec-WebSocket-Protocol', true)) {
                destination.c1(element);
              }
            }

            var protocolHeaderNames = destination;
            var destination_0 = ArrayList$ArrayList_init_$Create$();
            var _iterator__ex2g4s_0 = protocolHeaderNames.t();
            while (_iterator__ex2g4s_0.u()) {
              var element_0 = _iterator__ex2g4s_0.v();
              var tmp0_safe_receiver = this.v4u_1.a2q(element_0);
              if (tmp0_safe_receiver == null)
                null;
              else {
                destination_0.c1(tmp0_safe_receiver);
              }
            }

            var this_0 = flatten(destination_0);
            this.x4u_1 = copyToArray(this_0);
            if (PlatformUtils$getInstance().m2p_1) {
              this.w4u_1 = new WebSocket(this.u4u_1, this.x4u_1);
              this.z8_1 = 2;
              continue $sm;
            } else {
              var ws_import = import('ws');
              this.z8_1 = 1;
              suspendResult = await_0(ws_import, this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            }

          case 1:
            var ws_capturingHack = suspendResult.default;
            var headers_capturingHack = new JsClientEngine$createWebSocket$headers_capturingHack$1();
            this.v4u_1.g2q(JsClientEngine$JsClientEngine$createWebSocket$lambda(headers_capturingHack));
            this.w4u_1 = new ws_capturingHack(this.u4u_1, this.x4u_1, {headers: headers_capturingHack});
            this.z8_1 = 2;
            continue $sm;
          case 2:
            return this.w4u_1;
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
  function JsClientEngine$$executeWebSocketRequestCOROUTINE$(_this__u8e3s4, request, callContext, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.g4v_1 = _this__u8e3s4;
    this.h4v_1 = request;
    this.i4v_1 = callContext;
  }
  protoOf(JsClientEngine$$executeWebSocketRequestCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 5;
            this.k4v_1 = GMTDate();
            this.n4v_1 = this.h4v_1.b3x_1.toString();
            this.o4v_1 = this.h4v_1.g3x_1.n2n(get_WEBSOCKETS_KEY());
            this.z8_1 = 1;
            suspendResult = JsClientEngine$createWebSocket(this.g4v_1, this.n4v_1, this.h4v_1.d3x_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.l4v_1 = suspendResult;
            this.j4v_1 = new JsWebSocketSession(this.i4v_1, this.l4v_1, this.o4v_1.m4n_1);
            this.a9_1 = 3;
            this.z8_1 = 2;
            suspendResult = awaitConnection(this.l4v_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            this.m4v_1 = suspendResult;
            this.a9_1 = 5;
            this.z8_1 = 4;
            continue $sm;
          case 3:
            this.a9_1 = 5;
            if (this.c9_1 instanceof Error) {
              var cause = this.c9_1;
              cancel_3(this.i4v_1, CancellationException_0('Failed to connect to ' + this.n4v_1, cause));
              throw cause;
            } else {
              throw this.c9_1;
            }

          case 4:
            this.a9_1 = 5;
            var this_0 = this.l4v_1.protocol;
            var tmp_0;
            if (charSequenceLength(this_0) > 0) {
              tmp_0 = this_0;
            } else {
              tmp_0 = null;
            }

            var protocol = tmp_0;
            var headers = !(protocol == null) ? headersOf('Sec-WebSocket-Protocol', protocol) : Headers$Companion$getInstance().u32_1;
            return new HttpResponseData(HttpStatusCode$Companion$getInstance().w33_1, this.k4v_1, headers, HttpProtocolVersion$Companion$getInstance().o33_1, this.j4v_1, this.i4v_1);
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
  function JsClientEngine(config) {
    HttpClientEngineBase.call(this, 'ktor-js');
    this.h4w_1 = config;
    this.i4w_1 = setOf_0([HttpTimeoutCapability$instance, WebSocketCapability$instance, SSECapability$instance]);
    // Inline function 'kotlin.check' call
    if (!(this.h4w_1.o3y_1 == null)) {
      var message = 'Proxy unsupported in Js engine.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
  }
  protoOf(JsClientEngine).i3s = function () {
    return this.h4w_1;
  };
  protoOf(JsClientEngine).i3x = function () {
    return this.i4w_1;
  };
  protoOf(JsClientEngine).k3y = function (data, $completion) {
    return (new JsClientEngine$$executeCOROUTINE$(this, data, $completion)).h9();
  };
  function mapToKtor(_this__u8e3s4, method, attributes) {
    return buildHeaders(mapToKtor$lambda(_this__u8e3s4, method, attributes));
  }
  function awaitConnection(_this__u8e3s4, $completion) {
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.z1t();
    $l$block: {
      if (cancellable.h1q()) {
        break $l$block;
      }
      // Inline function 'io.ktor.client.utils.addEventListener' call
      var events = ['error'];
      var events_0 = listOf(arrayConcat([['open'], events]));
      var callback = {_v: null};
      var tmp = awaitConnection$lambda(events_0, _this__u8e3s4, callback);
      var disposable = new sam$kotlinx_coroutines_DisposableHandle$0(tmp);
      callback._v = awaitConnection$lambda_0(true, disposable, cancellable, _this__u8e3s4);
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s = events_0.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        var tmp_0;
        if (callback._v == null) {
          throwUninitializedPropertyAccessException('callback');
        } else {
          tmp_0 = callback._v;
        }
        _this__u8e3s4.addEventListener(element, tmp_0);
      }
      var disposable_0 = disposable;
      cancellable.l1s(awaitConnection$lambda_1(disposable_0, _this__u8e3s4));
    }
    return cancellable.h1u();
  }
  function sam$kotlinx_coroutines_DisposableHandle$0(function_0) {
    this.j4w_1 = function_0;
  }
  protoOf(sam$kotlinx_coroutines_DisposableHandle$0).w1s = function () {
    return this.j4w_1();
  };
  protoOf(sam$kotlinx_coroutines_DisposableHandle$0).i3 = function () {
    return this.j4w_1;
  };
  protoOf(sam$kotlinx_coroutines_DisposableHandle$0).equals = function (other) {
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
  protoOf(sam$kotlinx_coroutines_DisposableHandle$0).hashCode = function () {
    return hashCode(this.i3());
  };
  function mapToKtor$lambda$lambda($this_buildHeaders) {
    return function (value, key) {
      $this_buildHeaders.e2q(key, value);
      return Unit$instance;
    };
  }
  function mapToKtor$lambda($this_mapToKtor, $method, $attributes) {
    return function ($this$buildHeaders) {
      // Inline function 'kotlin.js.asDynamic' call
      $this_mapToKtor.forEach(mapToKtor$lambda$lambda($this$buildHeaders));
      dropCompressionHeaders($this$buildHeaders, $method, $attributes, PlatformUtils$getInstance().m2p_1);
      return Unit$instance;
    };
  }
  function awaitConnection$lambda($events, $this, $callback) {
    return function () {
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s = $events.t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        var tmp;
        if ($callback._v == null) {
          throwUninitializedPropertyAccessException('callback');
        } else {
          tmp = $callback._v;
        }
        $this.removeEventListener(element, tmp);
      }
      return Unit$instance;
    };
  }
  function awaitConnection$lambda_0($once, $disposable, $continuation, $this_awaitConnection) {
    return function (event) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      if ($once) {
        $disposable.w1s();
      }
      var tmp0_subject = event.type;
      if (tmp0_subject === 'open') {
        var tmp0 = $continuation;
        // Inline function 'kotlin.coroutines.resume' call
        // Inline function 'kotlin.Result$Companion.success' call
        var value = $this_awaitConnection;
        var tmp$ret$5 = Result$__init__impl__6qmjmw(value);
        tmp0.k9(tmp$ret$5);
      } else if (tmp0_subject === 'error') {
        var tmp0_0 = $continuation;
        // Inline function 'kotlin.coroutines.resumeWithException' call
        // Inline function 'kotlin.Result$Companion.failure' call
        var exception = WebSocketException$WebSocketException_init_$Create$(asString(event));
        var tmp$ret$7 = Result$__init__impl__6qmjmw(createFailure(exception));
        tmp0_0.k9(tmp$ret$7);
      }
      return Unit$instance;
    };
  }
  function awaitConnection$lambda_1($disposable, $this_awaitConnection) {
    return function (cause) {
      $disposable.w1s();
      if (!(cause == null)) {
        $this_awaitConnection.close();
      }
      return Unit$instance;
    };
  }
  function asByteArray(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    return new Int8Array(_this__u8e3s4.buffer, _this__u8e3s4.byteOffset, _this__u8e3s4.length);
  }
  function readBodyBrowser(_this__u8e3s4, response) {
    var tmp0_elvis_lhs = response.body;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return ByteReadChannel$Companion$getInstance().r2e_1;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var stream = tmp;
    return channelFromStream(_this__u8e3s4, stream);
  }
  function channelFromStream(_this__u8e3s4, stream) {
    return writer(_this__u8e3s4, VOID, VOID, channelFromStream$slambda_0(stream, null)).n2e_1;
  }
  function readChunk(_this__u8e3s4, $completion) {
    var safe = SafeContinuation$SafeContinuation_init_$Create$(intercepted($completion));
    _this__u8e3s4.read().then(readChunk$lambda(safe)).catch(readChunk$lambda_0(safe));
    return safe.r9();
  }
  function channelFromStream$slambda$channelFromStream$slambda$lambda(it) {
    return Unit$instance;
  }
  function channelFromStream$slambda($stream, resultContinuation) {
    this.s4w_1 = $stream;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(channelFromStream$slambda).o3f = function ($this$writer, $completion) {
    return this.p3f($this$writer, $completion).h9();
  };
  protoOf(channelFromStream$slambda).v9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.o3f(tmp instanceof WriterScope ? tmp : THROW_CCE(), $completion);
  };
  protoOf(channelFromStream$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 9;
            this.v4w_1 = this.s4w_1.getReader();
            this.a9_1 = 7;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            if (!true) {
              this.z8_1 = 6;
              continue $sm;
            }

            this.z8_1 = 2;
            suspendResult = readChunk(this.v4w_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            var tmp0_elvis_lhs = suspendResult;
            if (tmp0_elvis_lhs == null) {
              this.z8_1 = 6;
              continue $sm;
            } else {
              this.w4w_1 = tmp0_elvis_lhs;
              this.z8_1 = 3;
              continue $sm;
            }

          case 3:
            var chunk = this.w4w_1;
            this.z8_1 = 4;
            suspendResult = writeFully_0(this.t4w_1.i2k_1, asByteArray(chunk), VOID, VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            this.z8_1 = 5;
            suspendResult = this.t4w_1.i2k_1.k2c(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.z8_1 = 1;
            continue $sm;
          case 6:
            this.a9_1 = 9;
            this.z8_1 = 10;
            continue $sm;
          case 7:
            this.a9_1 = 9;
            if (this.c9_1 instanceof Error) {
              this.u4w_1 = this.c9_1;
              this.z8_1 = 8;
              var tmp_0 = this.v4w_1.cancel(this.u4w_1);
              suspendResult = await_0(tmp_0.catch(channelFromStream$slambda$channelFromStream$slambda$lambda), this);
              if (suspendResult === get_COROUTINE_SUSPENDED()) {
                return suspendResult;
              }
              continue $sm;
            } else {
              throw this.c9_1;
            }

          case 8:
            throw this.u4w_1;
          case 9:
            throw this.c9_1;
          case 10:
            this.a9_1 = 9;
            return Unit$instance;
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
  protoOf(channelFromStream$slambda).p3f = function ($this$writer, completion) {
    var i = new channelFromStream$slambda(this.s4w_1, completion);
    i.t4w_1 = $this$writer;
    return i;
  };
  function channelFromStream$slambda_0($stream, resultContinuation) {
    var i = new channelFromStream$slambda($stream, resultContinuation);
    return constructCallableReference(function ($this$writer, $completion) {
      return i.o3f($this$writer, $completion);
    }, 1);
  }
  function readChunk$lambda($continuation) {
    return function (it) {
      var chunk = it.value;
      var result = it.done ? null : chunk;
      // Inline function 'kotlin.coroutines.resume' call
      var this_0 = $continuation;
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(result);
      this_0.k9(tmp$ret$1);
      return Unit$instance;
    };
  }
  function readChunk$lambda_0($continuation) {
    return function (cause) {
      // Inline function 'kotlin.coroutines.resumeWithException' call
      var this_0 = $continuation;
      // Inline function 'kotlin.Result$Companion.failure' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(createFailure(cause));
      this_0.k9(tmp$ret$1);
      return Unit$instance;
    };
  }
  function commonFetch(input, init, requestConfig, config, callJob, $completion) {
    var cancellable = new CancellableContinuationImpl(intercepted($completion), 1);
    cancellable.z1t();
    var controller = AbortController_0();
    init.signal = controller.signal;
    config.g4u_1(init);
    requestConfig(init);
    callJob.p1q(true, VOID, commonFetch$lambda(controller));
    var tmp;
    if (PlatformUtils$getInstance().m2p_1) {
      tmp = config.h4u_1(input, init);
    } else {
      var options = Object.assign(Object.create(null), init, config.i4u_1);
      tmp = config.h4u_1(input, options);
    }
    var promise = tmp;
    var tmp_0 = commonFetch$lambda_0(cancellable);
    promise.then(tmp_0, commonFetch$lambda_1(cancellable));
    return cancellable.h1u();
  }
  function readBody(_this__u8e3s4, response) {
    return readBodyBrowser(_this__u8e3s4, response);
  }
  function AbortController_0() {
    return new AbortController();
  }
  function commonFetch$lambda($controller) {
    return function (it) {
      $controller.abort();
      return Unit$instance;
    };
  }
  function commonFetch$lambda_0($continuation) {
    return function (it) {
      // Inline function 'kotlin.coroutines.resume' call
      var this_0 = $continuation;
      // Inline function 'kotlin.Result$Companion.success' call
      var tmp$ret$1 = Result$__init__impl__6qmjmw(it);
      this_0.k9(tmp$ret$1);
      return Unit$instance;
    };
  }
  function commonFetch$lambda_1($continuation) {
    return function (it) {
      var tmp0 = $continuation;
      // Inline function 'kotlin.coroutines.resumeWithException' call
      // Inline function 'kotlin.Result$Companion.failure' call
      var exception = Error$Error_init_$Create$('Fail to fetch', it);
      var tmp$ret$1 = Result$__init__impl__6qmjmw(createFailure(exception));
      tmp0.k9(tmp$ret$1);
      return Unit$instance;
    };
  }
  function JsClientEngineConfig$fetch$ref() {
    return constructCallableReference(function (p0, p1) {
      return fetch(p0, p1);
    }, 2, 0, 30, 'fetch');
  }
  function JsWebSocketSession$isReservedStatusCode($this, $receiver) {
    // Inline function 'kotlin.let' call
    var resolved = CloseReason$Codes$Companion$getInstance().e3h($receiver);
    return resolved == null || equals(resolved, CloseReason$Codes$CLOSED_ABNORMALLY$getInstance());
  }
  function JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0(function_0) {
    this.x4w_1 = function_0;
  }
  protoOf(JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0).w1s = function () {
    return this.x4w_1();
  };
  protoOf(JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0).i3 = function () {
    return this.x4w_1;
  };
  protoOf(JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0).equals = function (other) {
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
  protoOf(JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0).hashCode = function () {
    return hashCode(this.i3());
  };
  function JsWebSocketSession$JsWebSocketSession$lambda(this$0) {
    return function (event) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var data = event.data;
      var tmp;
      if (data instanceof ArrayBuffer) {
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp$ret$3 = new Int8Array(data);
        tmp = Frame$Binary$Binary_init_$Create$(true, tmp$ret$3);
      } else {
        if (!(data == null) && typeof data === 'string') {
          tmp = Frame$Text$Text_init_$Create$(data);
        } else {
          var error = IllegalStateException$IllegalStateException_init_$Create$('Unknown frame type: ' + event.type);
          this$0.a4x_1.c1w(error);
          throw error;
        }
      }
      var frame = tmp;
      this$0.b4x_1.k26(frame);
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_0($this, $event, $callback) {
    return function () {
      $this.removeEventListener($event, $callback);
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_1(this$0) {
    return function (event) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var cause = WebSocketException$WebSocketException_init_$Create$(asString(event));
      this$0.a4x_1.c1w(cause);
      this$0.b4x_1.o26(cause);
      this$0.c4x_1.s26();
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_2($this, $event, $callback) {
    return function () {
      $this.removeEventListener($event, $callback);
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_3(this$0) {
    return function (event) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var reason = new CloseReason(event.code, event.reason);
      this$0.a4x_1.b1w(reason);
      this$0.b4x_1.k26(Frame$Close$Close_init_$Create$(reason));
      this$0.b4x_1.q26();
      this$0.c4x_1.s26();
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_4($this, $event, $callback) {
    return function () {
      $this.removeEventListener($event, $callback);
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda$lambda($cause, this$0) {
    return function (event) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      if ($cause == null) {
        this$0.z4w_1.close();
      } else {
        this$0.z4w_1.close(CloseReason$Codes$NORMAL$getInstance().b3h_1, 'Client failed');
      }
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda$lambda_0($this, $event, $callback) {
    return function () {
      $this.removeEventListener($event, $callback);
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$lambda_5(this$0, $onMessage, $onError) {
    return function (cause) {
      var tmp0 = this$0;
      $l$block: {
        // Inline function 'io.ktor.client.plugins.websocket.JsWebSocketSession.runWhenOpen' call
        if (tmp0.z4w_1.readyState === WebSocket.OPEN) {
          if (cause == null) {
            this$0.z4w_1.close();
          } else {
            this$0.z4w_1.close(CloseReason$Codes$NORMAL$getInstance().b3h_1, 'Client failed');
          }
          break $l$block;
        }
        // Inline function 'io.ktor.client.utils.addEventListener' call
        var this_0 = tmp0.z4w_1;
        var callback = JsWebSocketSession$JsWebSocketSession$lambda$lambda(cause, this$0);
        // Inline function 'org.w3c.dom.AddEventListenerOptions' call
        var o = {};
        o['passive'] = false;
        o['once'] = true;
        o['capture'] = false;
        var options = ensureNotNull(o);
        this_0.addEventListener('open', callback, options);
        var tmp = JsWebSocketSession$JsWebSocketSession$lambda$lambda_0(this_0, 'open', callback);
        new JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0(tmp);
      }
      $onMessage.w1s();
      $onError.w1s();
      return Unit$instance;
    };
  }
  function JsWebSocketSession$JsWebSocketSession$slambda(this$0, resultContinuation) {
    this.o4x_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(JsWebSocketSession$JsWebSocketSession$slambda).m2l = function ($this$launch, $completion) {
    return this.n2l($this$launch, $completion).h9();
  };
  protoOf(JsWebSocketSession$JsWebSocketSession$slambda).v9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.m2l(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(JsWebSocketSession$JsWebSocketSession$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 10;
            this.t4x_1 = this.o4x_1.c4x_1;
            this.z8_1 = 1;
            continue $sm;
          case 1:
            this.r4x_1 = this.t4x_1;
            this.q4x_1 = null;
            this.z8_1 = 2;
            continue $sm;
          case 2:
            this.z8_1 = 3;
            continue $sm;
          case 3:
            this.a9_1 = 9;
            this.a9_1 = 8;
            this.s4x_1 = this.r4x_1.t();
            this.z8_1 = 4;
            continue $sm;
          case 4:
            this.z8_1 = 5;
            suspendResult = this.s4x_1.m24(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            if (!suspendResult) {
              this.z8_1 = 6;
              continue $sm;
            }

            var e = this.s4x_1.v();
            switch (e.n3h_1.a1_1) {
              case 0:
                var text = e.o3h_1;
                this.o4x_1.z4w_1.send(decodeToString(text, 0, 0 + text.length | 0));
                break;
              case 1:
                var tmp_0 = e.o3h_1;
                var source = tmp_0 instanceof Int8Array ? tmp_0 : THROW_CCE();
                var frameData = source.buffer.slice(source.byteOffset, source.byteOffset + source.byteLength | 0);
                this.o4x_1.z4w_1.send(frameData);
                break;
              case 2:
                var builder = new Buffer();
                writeFully(builder, e.o3h_1);
                var data = builder;
                var code = data.n1m();
                var reason = readText(data);
                this.o4x_1.a4x_1.b1w(new CloseReason(code, reason));
                if (JsWebSocketSession$isReservedStatusCode(this.o4x_1, code)) {
                  this.o4x_1.z4w_1.close();
                } else {
                  this.o4x_1.z4w_1.close(code, reason);
                }

                break;
              case 3:
              case 4:
                break;
              default:
                noWhenBranchMatchedException();
                break;
            }

            this.z8_1 = 4;
            continue $sm;
          case 6:
            this.a9_1 = 10;
            this.z8_1 = 7;
            continue $sm;
          case 7:
            this.a9_1 = 10;
            cancelConsumed(this.r4x_1, this.q4x_1);
            this.z8_1 = 12;
            continue $sm;
          case 8:
            this.a9_1 = 9;
            if (this.c9_1 instanceof Error) {
              var e_0 = this.c9_1;
              this.q4x_1 = e_0;
              throw e_0;
            } else {
              throw this.c9_1;
            }

          case 9:
            this.a9_1 = 10;
            var t = this.c9_1;
            cancelConsumed(this.r4x_1, this.q4x_1);
            throw t;
          case 10:
            throw this.c9_1;
          case 11:
            this.a9_1 = 10;
            cancelConsumed(this.r4x_1, this.q4x_1);
            if (false) {
              this.z8_1 = 1;
              continue $sm;
            }

            this.z8_1 = 12;
            continue $sm;
          case 12:
            return Unit$instance;
        }
      } catch ($p) {
        var e_1 = $p;
        if (this.a9_1 === 10) {
          throw e_1;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e_1;
        }
      }
     while (true);
  };
  protoOf(JsWebSocketSession$JsWebSocketSession$slambda).n2l = function ($this$launch, completion) {
    var i = new JsWebSocketSession$JsWebSocketSession$slambda(this.o4x_1, completion);
    i.p4x_1 = $this$launch;
    return i;
  };
  function JsWebSocketSession$JsWebSocketSession$slambda_0(this$0, resultContinuation) {
    var i = new JsWebSocketSession$JsWebSocketSession$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.m2l($this$launch, $completion);
    }, 1);
  }
  function JsWebSocketSession(coroutineContext, websocket, channelsConfig) {
    this.y4w_1 = coroutineContext;
    this.z4w_1 = websocket;
    this.a4x_1 = CompletableDeferred();
    this.b4x_1 = from(Channel$Factory$getInstance(), channelsConfig.a3i_1);
    this.c4x_1 = from(Channel$Factory$getInstance(), channelsConfig.b3i_1);
    this.d4x_1 = this.b4x_1;
    this.e4x_1 = this.c4x_1;
    this.f4x_1 = this.a4x_1;
    // Inline function 'io.ktor.client.utils.addEventListener' call
    var this_0 = this.z4w_1;
    var callback = JsWebSocketSession$JsWebSocketSession$lambda(this);
    // Inline function 'org.w3c.dom.AddEventListenerOptions' call
    var o = {};
    o['passive'] = false;
    o['once'] = false;
    o['capture'] = false;
    var options = ensureNotNull(o);
    this_0.addEventListener('message', callback, options);
    var tmp = JsWebSocketSession$JsWebSocketSession$lambda_0(this_0, 'message', callback);
    var onMessage = new JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0(tmp);
    // Inline function 'io.ktor.client.utils.addEventListener' call
    var this_1 = this.z4w_1;
    var callback_0 = JsWebSocketSession$JsWebSocketSession$lambda_1(this);
    // Inline function 'org.w3c.dom.AddEventListenerOptions' call
    var o_0 = {};
    o_0['passive'] = false;
    o_0['once'] = false;
    o_0['capture'] = false;
    var options_0 = ensureNotNull(o_0);
    this_1.addEventListener('error', callback_0, options_0);
    var tmp_0 = JsWebSocketSession$JsWebSocketSession$lambda_2(this_1, 'error', callback_0);
    var onError = new JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0(tmp_0);
    // Inline function 'io.ktor.client.utils.addEventListener' call
    var this_2 = this.z4w_1;
    var callback_1 = JsWebSocketSession$JsWebSocketSession$lambda_3(this);
    // Inline function 'org.w3c.dom.AddEventListenerOptions' call
    var o_1 = {};
    o_1['passive'] = false;
    o_1['once'] = true;
    o_1['capture'] = false;
    var options_1 = ensureNotNull(o_1);
    this_2.addEventListener('close', callback_1, options_1);
    var tmp_1 = JsWebSocketSession$JsWebSocketSession$lambda_4(this_2, 'close', callback_1);
    new JsWebSocketSession$sam$kotlinx_coroutines_DisposableHandle$0(tmp_1);
    var tmp0_safe_receiver = this.y4w_1.m9(Job$Key$instance);
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.n1q(JsWebSocketSession$JsWebSocketSession$lambda_5(this, onMessage, onError));
    }
    // Inline function 'org.w3c.dom.ARRAYBUFFER' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$9 = 'arraybuffer';
    this.z4w_1.binaryType = tmp$ret$9;
    launch(this, VOID, VOID, JsWebSocketSession$JsWebSocketSession$slambda_0(this, null));
    // Inline function 'kotlin.require' call
    if (!!channelsConfig.a3i_1.v3o()) {
      var message = 'Suspendable channels are not supported in JS.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
  }
  protoOf(JsWebSocketSession).l1p = function () {
    return this.y4w_1;
  };
  protoOf(JsWebSocketSession).w3h = function () {
    return this.d4x_1;
  };
  protoOf(JsWebSocketSession).x3h = function () {
    return this.e4x_1;
  };
  protoOf(JsWebSocketSession).u3h = function (_) {
    throw WebSocketException$WebSocketException_init_$Create$('Max frame size switch is not supported in Js engine.');
  };
  protoOf(JsWebSocketSession).v3h = function () {
    return 9223372036854775807n;
  };
  protoOf(JsWebSocketSession).t3h = function (negotiatedExtensions) {
    // Inline function 'kotlin.require' call
    if (!negotiatedExtensions.r()) {
      var message = 'Extensions are not supported.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
  };
  protoOf(JsWebSocketSession).k2c = function ($completion) {
    return Unit$instance;
  };
  function ktor_toRaw(_this__u8e3s4, clientConfig, callContext, $completion) {
    return (new $toRawCOROUTINE$(_this__u8e3s4, clientConfig, callContext, $completion)).h9();
  }
  function asString(_this__u8e3s4) {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = ['message', 'target', 'type', 'isTrusted'];
    return JSON.stringify(_this__u8e3s4, tmp$ret$0);
  }
  function getBodyBytes(content, callContext, $completion) {
    return (new $getBodyBytesCOROUTINE$(content, callContext, $completion)).h9();
  }
  function buildObject(block) {
    // Inline function 'kotlin.apply' call
    var this_0 = {};
    block(this_0);
    return this_0;
  }
  function toRaw$lambda($skipContentLengthHeader, $jsHeaders) {
    return function (key, value) {
      if ($skipContentLengthHeader && key === 'Content-Length') {
        return Unit$instance;
      }
      $jsHeaders[key] = value;
      return Unit$instance;
    };
  }
  function toRaw$lambda_0($this_toRaw, $jsHeaders, $clientConfig, $bodyBytes) {
    return function ($this$buildObject) {
      $this$buildObject.method = $this_toRaw.c3x_1.l33_1;
      $this$buildObject.headers = $jsHeaders;
      var tmp;
      if ($clientConfig.t3s_1) {
        // Inline function 'org.w3c.fetch.FOLLOW' call
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        tmp = 'follow';
      } else {
        // Inline function 'org.w3c.fetch.MANUAL' call
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        tmp = 'manual';
      }
      $this$buildObject.redirect = tmp;
      var tmp0_safe_receiver = $bodyBytes;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        $this$buildObject.body = new Uint8Array(toTypedArray(tmp0_safe_receiver));
      }
      return Unit$instance;
    };
  }
  function getBodyBytes$slambda($content, resultContinuation) {
    this.z4y_1 = $content;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(getBodyBytes$slambda).o3f = function ($this$writer, $completion) {
    return this.p3f($this$writer, $completion).h9();
  };
  protoOf(getBodyBytes$slambda).v9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.o3f(tmp instanceof WriterScope ? tmp : THROW_CCE(), $completion);
  };
  protoOf(getBodyBytes$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.z8_1 = 1;
            suspendResult = this.z4y_1.o3a(this.a4z_1.i2k_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            return Unit$instance;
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
  protoOf(getBodyBytes$slambda).p3f = function ($this$writer, completion) {
    var i = new getBodyBytes$slambda(this.z4y_1, completion);
    i.a4z_1 = $this$writer;
    return i;
  };
  function getBodyBytes$slambda_0($content, resultContinuation) {
    var i = new getBodyBytes$slambda($content, resultContinuation);
    return constructCallableReference(function ($this$writer, $completion) {
      return i.o3f($this$writer, $completion);
    }, 1);
  }
  function $toRawCOROUTINE$(_this__u8e3s4, clientConfig, callContext, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.c4y_1 = _this__u8e3s4;
    this.d4y_1 = clientConfig;
    this.e4y_1 = callContext;
  }
  protoOf($toRawCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.f4y_1 = {};
            var this_0 = this.c4y_1;
            var skipContentLengthHeader = !get_supportsRequestBody(this_0.c3x_1) && isEmpty(this_0.e3x_1);
            mergeHeaders(this_0.d3x_1, this_0.e3x_1, toRaw$lambda(skipContentLengthHeader, this.f4y_1));
            this.z8_1 = 1;
            suspendResult = getBodyBytes(this.c4y_1.e3x_1, this.e4y_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var bodyBytes = suspendResult;
            return buildObject(toRaw$lambda_0(this.c4y_1, this.f4y_1, this.d4y_1, bodyBytes));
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
  function $getBodyBytesCOROUTINE$(content, callContext, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.o4y_1 = content;
    this.p4y_1 = callContext;
  }
  protoOf($getBodyBytesCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 4;
            var tmp0_subject = this.o4y_1;
            if (tmp0_subject instanceof OutgoingContent$ByteArrayContent) {
              this.q4y_1 = this.o4y_1.o38();
              this.z8_1 = 5;
              continue $sm;
            } else {
              if (tmp0_subject instanceof OutgoingContent$ReadChannelContent) {
                this.z8_1 = 3;
                suspendResult = readBuffer(this.o4y_1.m3a(), this);
                if (suspendResult === get_COROUTINE_SUSPENDED()) {
                  return suspendResult;
                }
                continue $sm;
              } else {
                if (tmp0_subject instanceof OutgoingContent$WriteChannelContent) {
                  this.z8_1 = 2;
                  suspendResult = readBuffer(writer(GlobalScope$instance, this.p4y_1, VOID, getBodyBytes$slambda_0(this.o4y_1, null)).n2e_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  if (tmp0_subject instanceof OutgoingContent$ContentWrapper) {
                    this.z8_1 = 1;
                    suspendResult = getBodyBytes(this.o4y_1.s3a(), this.p4y_1, this);
                    if (suspendResult === get_COROUTINE_SUSPENDED()) {
                      return suspendResult;
                    }
                    continue $sm;
                  } else {
                    if (tmp0_subject instanceof OutgoingContent$NoContent) {
                      this.q4y_1 = null;
                      this.z8_1 = 5;
                      continue $sm;
                    } else {
                      if (tmp0_subject instanceof OutgoingContent$ProtocolUpgrade) {
                        throw new UnsupportedContentTypeException(this.o4y_1);
                      } else {
                        noWhenBranchMatchedException();
                      }
                    }
                  }
                }
              }
            }

            break;
          case 1:
            this.q4y_1 = suspendResult;
            this.z8_1 = 5;
            continue $sm;
          case 2:
            var ARGUMENT = suspendResult;
            this.q4y_1 = readByteArray(ARGUMENT);
            this.z8_1 = 5;
            continue $sm;
          case 3:
            var ARGUMENT_0 = suspendResult;
            this.q4y_1 = readByteArray(ARGUMENT_0);
            this.z8_1 = 5;
            continue $sm;
          case 4:
            throw this.c9_1;
          case 5:
            return this.q4y_1;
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
  var engines$instance;
  function engines$getInstance() {
    if (engines$instance == null)
      new engines();
    return engines$instance;
  }
  function engines$Node(entry, next) {
    this.b4z_1 = entry;
    this.c4z_1 = next;
  }
  function engines$iterator$1() {
    this.d4z_1 = engines$getInstance().j4u_1.kotlinx$atomicfu$value;
  }
  protoOf(engines$iterator$1).v = function () {
    var result = ensureNotNull(this.d4z_1);
    this.d4z_1 = result.c4z_1;
    return result.b4z_1.e4z_1;
  };
  protoOf(engines$iterator$1).u = function () {
    return !(null == this.d4z_1);
  };
  function engines() {
    engines$instance = this;
    this.j4u_1 = atomic$ref$1(null);
  }
  protoOf(engines).k4u = function (item) {
    this.g4z(item, 1.0);
  };
  protoOf(engines).g4z = function (item, priority) {
    $l$loop: while (true) {
      var current = this.j4u_1.kotlinx$atomicfu$value;
      var new_0 = new engines$Node(new EngineEntry(item, priority), current);
      if (this.j4u_1.atomicfu$compareAndSet(current, new_0))
        break $l$loop;
    }
  };
  protoOf(engines).t = function () {
    return new engines$iterator$1();
  };
  function EngineEntry(factory, priority) {
    priority = priority === VOID ? 1.0 : priority;
    this.e4z_1 = factory;
    this.f4z_1 = priority;
    // Inline function 'kotlin.require' call
    if (!!isNaN_0(this.f4z_1)) {
      var message = 'Priority cannot be NaN';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
  }
  function ProxyConfig$ProxyConfig_init_$Init$($this) {
    // Inline function 'kotlin.error' call
    var message = 'ProxyConfig should accept a url';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  }
  function ProxyConfig$ProxyConfig_init_$Create$() {
    return ProxyConfig$ProxyConfig_init_$Init$(objectCreate(protoOf(ProxyConfig)));
  }
  function ProxyConfig(url) {
    this.h4z_1 = url;
  }
  protoOf(ProxyConfig).toString = function () {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$();
    // Inline function 'kotlin.apply' call
    var this_1 = this.h4z_1;
    this_0.q(this_1.e37_1.p36_1);
    this_0.q('://');
    if (!(this_1.w36_1 == null)) {
      this_0.q(encodeURLParameter(ensureNotNull(this_1.w36_1)));
      if (!(this_1.x36_1 == null)) {
        this_0.s(Char$__init__impl__fq95zl(58));
        this_0.q(encodeURLParameter(ensureNotNull(this_1.x36_1)));
      }
      this_0.s(Char$__init__impl__fq95zl(64));
    }
    this_0.q(get_hostWithPort(this_1));
    return this_0.toString();
  };
  var ProxyBuilder$instance;
  function ProxyBuilder() {
  }
  protoOf(ProxyBuilder).i4z = function (url) {
    // Inline function 'kotlin.require' call
    // Inline function 'kotlin.require' call
    if (!equals_0(url.e37_1.p36_1, URLProtocol$Companion$getInstance().p37_1.p36_1, true)) {
      var message = 'Failed requirement.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return new ProxyConfig(url);
  };
  function ConnectTimeoutException() {
  }
  function SocketTimeoutException() {
  }
  function InterruptedIOException() {
  }
  function platformRequestDefaultTransform(contentType, context, body) {
    return null;
  }
  function platformResponseDefaultTransformers(_this__u8e3s4) {
  }
  var useEngineDispatcher;
  function unwrapCancellationException(_this__u8e3s4) {
    var exception = _this__u8e3s4;
    while (!!(exception instanceof CancellationException)) {
      if (equals(exception, exception.cause)) {
        return _this__u8e3s4;
      }
      exception = exception.cause;
    }
    var tmp0_elvis_lhs = exception;
    return tmp0_elvis_lhs == null ? _this__u8e3s4 : tmp0_elvis_lhs;
  }
  function get_FACTORY() {
    _init_properties_HttpClient_web_kt__pyfqvb();
    return FACTORY;
  }
  var FACTORY;
  function HttpClient_1(block) {
    var tmp;
    if (block === VOID) {
      tmp = HttpClient$lambda_0;
    } else {
      tmp = block;
    }
    block = tmp;
    _init_properties_HttpClient_web_kt__pyfqvb();
    return HttpClient_0(get_FACTORY(), block);
  }
  function HttpClient$lambda_0(_this__u8e3s4) {
    _init_properties_HttpClient_web_kt__pyfqvb();
    return Unit$instance;
  }
  var properties_initialized_HttpClient_web_kt_zbb0cl;
  function _init_properties_HttpClient_web_kt__pyfqvb() {
    var state = properties_initialized_HttpClient_web_kt_zbb0cl;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_HttpClient_web_kt_zbb0cl = 0;
    try {
      var tmp0 = engines$getInstance();
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (!equals(element, Js$instance)) {
            tmp$ret$0 = element;
            break $l$block;
          }
        }
        tmp$ret$0 = null;
      }
      var tmp0_elvis_lhs = tmp$ret$0;
      FACTORY = tmp0_elvis_lhs == null ? Js$instance : tmp0_elvis_lhs;
    } catch ($p) {
      var reason = $p;
      properties_initialized_HttpClient_web_kt_zbb0cl = 2;
      staticInitializationFailure(reason);
    }
  }
  function checkContentLength(contentLength, bodySize, method) {
  }
  //region block: post-declaration
  defineProp(protoOf(DoubleReceiveException), 'message', function () {
    return this.e();
  });
  defineProp(protoOf(NoTransformationFoundException), 'message', function () {
    return this.e();
  });
  protoOf(HttpClientEngineBase).i3x = get_supportedCapabilities;
  protoOf(HttpClientEngineBase).j3s = install;
  defineProp(protoOf(ClientEngineClosedException), 'cause', function () {
    return this.f();
  });
  protoOf(KtorCallContextElement).m9 = get;
  protoOf(KtorCallContextElement).ng = fold;
  protoOf(KtorCallContextElement).mg = minusKey;
  protoOf(KtorCallContextElement).og = plus;
  defineProp(protoOf(RedirectResponseException), 'message', function () {
    return this.e();
  });
  defineProp(protoOf(ClientRequestException), 'message', function () {
    return this.e();
  });
  defineProp(protoOf(ServerResponseException), 'message', function () {
    return this.e();
  });
  protoOf(HttpRequest$1).l1p = get_coroutineContext;
  protoOf(JsWebSocketSession).y3h = send;
  //endregion
  //region block: init
  DelegatedCall$static_init_state = 1;
  HttpClientCall$static_init_state = 1;
  SavedHttpCall$static_init_state = 1;
  properties_initialized_HttpClientEngine_kt_5uiebb = 1;
  properties_initialized_HttpClientEngineCapability_kt_qarzcf = 1;
  KtorCallContextElement$Companion$instance = new KtorCallContextElement$Companion();
  KtorCallContextElement$static_init_state = 1;
  properties_initialized_Utils_kt_xvi83j = 1;
  AfterRenderHook$instance = new AfterRenderHook();
  AfterReceiveHook$instance = new AfterReceiveHook();
  properties_initialized_BodyProgress_kt_pmfrhr = 1;
  properties_initialized_DefaultRequest_kt_au5efk = 1;
  properties_initialized_DefaultResponseValidation_kt_akvzqt = 1;
  properties_initialized_DefaultTransform_kt_ossax9 = 1;
  RequestError$instance = new RequestError();
  ReceiveError$instance = new ReceiveError();
  properties_initialized_HttpCallValidator_kt_xrx49w = 1;
  properties_initialized_HttpClientPlugin_kt_p98320 = 1;
  RenderRequestHook$instance = new RenderRequestHook();
  properties_initialized_HttpPlainText_kt_2nx4ox = 1;
  properties_initialized_HttpRedirect_kt_klj746 = 1;
  SetupRequestContext$instance = new SetupRequestContext();
  properties_initialized_HttpRequestLifecycle_kt_3hmcrf = 1;
  properties_initialized_HttpRequestRetry_kt_jcpv6l = 1;
  HttpSend$static_init_state = 1;
  HttpTimeoutConfig$static_init_state = 1;
  HttpTimeoutCapability$instance = new HttpTimeoutCapability();
  properties_initialized_HttpTimeout_kt_9oyjbd = 1;
  properties_initialized_SaveBody_kt_hzvee7 = 1;
  properties_initialized_UserAgent_kt_pu3g16 = 1;
  SetupRequest$instance = new SetupRequest();
  Send$instance = new Send();
  RequestHook$instance = new RequestHook();
  TransformResponseBodyHook$instance = new TransformResponseBodyHook();
  properties_initialized_HttpCache_kt_wph2h6 = 1;
  properties_initialized_HttpCacheStorage_kt_bvj7s3 = 1;
  properties_initialized_HttpCookies_kt_8twc09 = 1;
  properties_initialized_ResponseObserver_kt_f8skbd = 1;
  SSECapability$instance = new SSECapability();
  properties_initialized_SSE_kt_scp42z = 1;
  properties_initialized_SSEBufferPolicy_kt_up6r5l = 1;
  properties_initialized_builders_kt_nukecm = 1;
  WebSockets$static_init_state = 1;
  WebSocketExtensionsCapability$instance = new WebSocketExtensionsCapability();
  WebSocketCapability$instance = new WebSocketCapability();
  properties_initialized_WebSockets_kt_2t2hw2 = 1;
  HttpRequestBuilder$Companion$instance = new HttpRequestBuilder$Companion();
  properties_initialized_HttpRequest_kt_zh09pz = 1;
  HttpRequestPipeline$static_init_state = 1;
  HttpSendPipeline$static_init_state = 1;
  properties_initialized_RequestBody_kt_agyv1b = 1;
  properties_initialized_FormDataContent_kt_w3e0rf = 1;
  HttpResponsePipeline$static_init_state = 1;
  HttpReceivePipeline$static_init_state = 1;
  properties_initialized_ClientEvents_kt_rdee4m = 1;
  properties_initialized_HeadersUtils_kt_8c3zal = 1;
  FetchOptions$static_init_state = 1;
  Js$instance = new Js();
  ProxyBuilder$instance = new ProxyBuilder();
  useEngineDispatcher = true;
  properties_initialized_HttpClient_web_kt_zbb0cl = 1;
  //endregion
  //region block: eager init
  initHook = initHook$init$();
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    var io = _.io || (_.io = {});
    var ktor = io.ktor || (io.ktor = {});
    var client = ktor.client || (ktor.client = {});
    var engine = client.engine || (client.engine = {});
    var js = engine.js || (engine.js = {});
    defineProp(js, 'initHook', get_initHook, VOID, true);
  }
  $jsExportAll$(_);
  _.$jsExportAll$ = $jsExportAll$;
  _.$_$ = _.$_$ || {};
  _.$_$.a = ProxyBuilder$instance;
  _.$_$.b = timeout;
  _.$_$.c = FormBuilder;
  _.$_$.d = FormDataContent;
  _.$_$.e = MultiPartFormDataContent;
  _.$_$.f = formData;
  _.$_$.g = HttpRequestBuilder;
  _.$_$.h = headers;
  _.$_$.i = url;
  _.$_$.j = HttpStatement;
  _.$_$.k = HttpClient_1;
  //endregion
  return _;
}));

//# sourceMappingURL=ktor-ktor-client-core.js.map
