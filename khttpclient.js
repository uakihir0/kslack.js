(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './ktor-ktor-http.js', './ktor-ktor-client-core.js', './ktor-ktor-utils.js', './kotlinx-serialization-kotlinx-serialization-json.js', './kotlinx-coroutines-core.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./ktor-ktor-http.js'), require('./ktor-ktor-client-core.js'), require('./ktor-ktor-utils.js'), require('./kotlinx-serialization-kotlinx-serialization-json.js'), require('./kotlinx-coroutines-core.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'khttpclient'.");
    }
    if (typeof globalThis['ktor-ktor-http'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'ktor-ktor-http' was not found. Please, check whether 'ktor-ktor-http' is loaded prior to 'khttpclient'.");
    }
    if (typeof globalThis['ktor-ktor-client-core'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'ktor-ktor-client-core' was not found. Please, check whether 'ktor-ktor-client-core' is loaded prior to 'khttpclient'.");
    }
    if (typeof globalThis['ktor-ktor-utils'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'ktor-ktor-utils' was not found. Please, check whether 'ktor-ktor-utils' is loaded prior to 'khttpclient'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-json'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'kotlinx-serialization-kotlinx-serialization-json' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-json' is loaded prior to 'khttpclient'.");
    }
    if (typeof globalThis['kotlinx-coroutines-core'] === 'undefined') {
      throw new Error("Error loading module 'khttpclient'. Its dependency 'kotlinx-coroutines-core' was not found. Please, check whether 'kotlinx-coroutines-core' is loaded prior to 'khttpclient'.");
    }
    globalThis.khttpclient = factory(typeof khttpclient === 'undefined' ? {} : khttpclient, globalThis['kotlin-kotlin-stdlib'], globalThis['ktor-ktor-http'], globalThis['ktor-ktor-client-core'], globalThis['ktor-ktor-utils'], globalThis['kotlinx-serialization-kotlinx-serialization-json'], globalThis['kotlinx-coroutines-core']);
  }
}(function (_, kotlin_kotlin, kotlin_io_ktor_ktor_http, kotlin_io_ktor_ktor_client_core, kotlin_io_ktor_ktor_utils, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json, kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core) {
  'use strict';
  //region block: imports
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.gc;
  var staticInitializationFailure = kotlin_kotlin.$_$.r9;
  var Enum = kotlin_kotlin.$_$.xf;
  var protoOf = kotlin_kotlin.$_$.fc;
  var initMetadataForClass = kotlin_kotlin.$_$.hb;
  var VOID = kotlin_kotlin.$_$.c;
  var initMetadataForCompanion = kotlin_kotlin.$_$.ib;
  var split = kotlin_kotlin.$_$.ke;
  var lastOrNull = kotlin_kotlin.$_$.o7;
  var ContentType$Text$getInstance = kotlin_io_ktor_ktor_http.$_$.f;
  var ContentType$Image$getInstance = kotlin_io_ktor_ktor_http.$_$.d;
  var ContentType$Video$getInstance = kotlin_io_ktor_ktor_http.$_$.g;
  var ContentType$ContentType_init_$Create$ = kotlin_io_ktor_ktor_http.$_$.o;
  var ContentType$Application$getInstance = kotlin_io_ktor_ktor_http.$_$.b;
  var CoroutineImpl = kotlin_kotlin.$_$.o9;
  var HttpClient = kotlin_io_ktor_ktor_client_core.$_$.k;
  var HttpRequestBuilder = kotlin_io_ktor_ktor_client_core.$_$.g;
  var url = kotlin_io_ktor_ktor_client_core.$_$.i;
  var toString = kotlin_kotlin.$_$.jc;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.r4;
  var URLBuilder = kotlin_io_ktor_ktor_http.$_$.i1;
  var takeFrom = kotlin_io_ktor_ktor_http.$_$.d2;
  var headers = kotlin_io_ktor_ktor_client_core.$_$.h;
  var timeout = kotlin_io_ktor_ktor_client_core.$_$.b;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.i3;
  var ensureNotNull = kotlin_kotlin.$_$.zg;
  var ContentType$MultiPart$getInstance = kotlin_io_ktor_ktor_http.$_$.e;
  var contentType = kotlin_io_ktor_ktor_http.$_$.s1;
  var FormBuilder = kotlin_io_ktor_ktor_client_core.$_$.c;
  var Headers$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.h;
  var HeadersBuilder = kotlin_io_ktor_ktor_http.$_$.f1;
  var append = kotlin_io_ktor_ktor_http.$_$.m1;
  var copyToArray = kotlin_kotlin.$_$.t6;
  var formData = kotlin_io_ktor_ktor_client_core.$_$.f;
  var MultiPartFormDataContent = kotlin_io_ktor_ktor_client_core.$_$.e;
  var getKClass = kotlin_kotlin.$_$.zc;
  var arrayOf = kotlin_kotlin.$_$.vg;
  var createKType = kotlin_kotlin.$_$.xc;
  var TypeInfo = kotlin_io_ktor_ktor_utils.$_$.p;
  var OutgoingContent = kotlin_io_ktor_ktor_http.$_$.y;
  var NullBody$instance = kotlin_io_ktor_ktor_http.$_$.a;
  var Parameters$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.m;
  var ParametersBuilder = kotlin_io_ktor_ktor_http.$_$.h1;
  var FormDataContent = kotlin_io_ktor_ktor_client_core.$_$.d;
  var HttpMethod$Companion$getInstance = kotlin_io_ktor_ktor_http.$_$.j;
  var first = kotlin_kotlin.$_$.c7;
  var ByteArrayContent = kotlin_io_ktor_ktor_http.$_$.p;
  var HttpStatement = kotlin_io_ktor_ktor_client_core.$_$.j;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.w8;
  var closeFinally = kotlin_kotlin.$_$.wg;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.jb;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.r3;
  var toMap = kotlin_io_ktor_ktor_utils.$_$.h1;
  var PrimitiveClasses$getInstance = kotlin_kotlin.$_$.s2;
  var isByteArray = kotlin_kotlin.$_$.qb;
  var THROW_CCE = kotlin_kotlin.$_$.hg;
  var Json = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.h;
  var decodeToString = kotlin_kotlin.$_$.md;
  var constructCallableReference = kotlin_kotlin.$_$.ya;
  var lazy = kotlin_kotlin.$_$.fh;
  var KProperty1 = kotlin_kotlin.$_$.ed;
  var getPropertyCallableRef = kotlin_kotlin.$_$.eb;
  var isBlank = kotlin_kotlin.$_$.vd;
  var ProxyBuilder$instance = kotlin_io_ktor_ktor_client_core.$_$.a;
  var Url = kotlin_io_ktor_ktor_http.$_$.l1;
  var startsWith = kotlin_kotlin.$_$.le;
  var initMetadataForLambda = kotlin_kotlin.$_$.mb;
  var RuntimeException$RuntimeException_init_$Create$ = kotlin_kotlin.$_$.c5;
  var RuntimeException$RuntimeException_init_$Create$_0 = kotlin_kotlin.$_$.a5;
  var CoroutineScope = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.i1;
  var isInterface = kotlin_kotlin.$_$.wb;
  var launch = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.s1;
  var cancel = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.n1;
  var CompletableDeferred = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.c1;
  var Job$Key$instance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.j;
  var Dispatchers$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.h;
  var SupervisorJob = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.l1;
  var CoroutineScope_0 = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.h1;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(HttpParameter$Type, 'Type', VOID, Enum);
  initMetadataForCompanion(HttpParameter$Companion);
  initMetadataForClass(HttpParameter, 'HttpParameter');
  initMetadataForCoroutine(HttpRequest$$proceedCOROUTINE$, CoroutineImpl);
  initMetadataForClass(HttpRequest, 'HttpRequest', HttpRequest, VOID, VOID, [0, 1]);
  initMetadataForCoroutine(HttpResponse$Companion$$fromCOROUTINE$, CoroutineImpl);
  initMetadataForCompanion(HttpResponse$Companion, VOID, VOID, [1]);
  initMetadataForClass(HttpResponse, 'HttpResponse');
  initMetadataForLambda(WebsocketRequest$WebsocketRequest$textListener$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(WebsocketRequest$WebsocketRequest$bytesListener$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(WebsocketRequest$WebsocketRequest$start$lambda$slambda, CoroutineImpl, VOID, [1]);
  initMetadataForLambda(WebsocketRequest$WebsocketRequest$start$lambda$slambda_1, CoroutineImpl, VOID, [1]);
  initMetadataForCoroutine(WebsocketRequest$$startCOROUTINE$, CoroutineImpl);
  initMetadataForClass(WebsocketRequest, 'WebsocketRequest', WebsocketRequest, VOID, VOID, [0, 1]);
  //endregion
  var HttpParameter$Type$static_init_state;
  function HttpParameter$Type$static_init() {
    var state = HttpParameter$Type$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpParameter$Type);
    }
    HttpParameter$Type$static_init_state = 0;
    try {
      HttpParameter$Type$QUERY$instance = new HttpParameter$Type('QUERY', 0);
      HttpParameter$Type$PARAM$instance = new HttpParameter$Type('PARAM', 1);
      HttpParameter$Type$FILE$instance = new HttpParameter$Type('FILE', 2);
      HttpParameter$Type$JSON$instance = new HttpParameter$Type('JSON', 3);
    } catch ($p) {
      var reason = $p;
      HttpParameter$Type$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var HttpParameter$Type$QUERY$instance;
  var HttpParameter$Type$PARAM$instance;
  var HttpParameter$Type$FILE$instance;
  var HttpParameter$Type$JSON$instance;
  function HttpParameter$Type$QUERY$getInstance() {
    HttpParameter$Type$static_init();
    return HttpParameter$Type$QUERY$instance;
  }
  function HttpParameter$Type$PARAM$getInstance() {
    HttpParameter$Type$static_init();
    return HttpParameter$Type$PARAM$instance;
  }
  function HttpParameter$Type$FILE$getInstance() {
    HttpParameter$Type$static_init();
    return HttpParameter$Type$FILE$instance;
  }
  function HttpParameter$Type$JSON$getInstance() {
    HttpParameter$Type$static_init();
    return HttpParameter$Type$JSON$instance;
  }
  var HttpParameter$Companion$instance;
  function HttpParameter$Type(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function HttpParameter$Companion() {
  }
  protoOf(HttpParameter$Companion).j4z = function (key, value) {
    return new HttpParameter(HttpParameter$Type$PARAM$getInstance(), key, value);
  };
  function HttpParameter(type, key, value, fileName, fileBody) {
    value = value === VOID ? null : value;
    fileName = fileName === VOID ? null : fileName;
    fileBody = fileBody === VOID ? null : fileBody;
    this.k4z_1 = type;
    this.l4z_1 = key;
    this.m4z_1 = value;
    this.n4z_1 = fileName;
    this.o4z_1 = fileBody;
  }
  protoOf(HttpParameter).p4z = function () {
    var tmp0_safe_receiver = this.n4z_1;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : split(tmp0_safe_receiver, ['.']);
    return tmp1_safe_receiver == null ? null : lastOrNull(tmp1_safe_receiver);
  };
  protoOf(HttpParameter).q4z = function () {
    switch (this.p4z()) {
      case 'txt':
        return ContentType$Text$getInstance().v2x_1;
      case 'html':
        return ContentType$Text$getInstance().y2x_1;
      case 'css':
        return ContentType$Text$getInstance().w2x_1;
      case 'csv':
        return ContentType$Text$getInstance().x2x_1;
      case 'jpg':
      case 'jpeg':
        return ContentType$Image$getInstance().c2x_1;
      case 'png':
        return ContentType$Image$getInstance().e2x_1;
      case 'gif':
        return ContentType$Image$getInstance().z2w_1;
      case 'svg':
        return ContentType$Image$getInstance().f2x_1;
      case 'mpeg':
        return ContentType$Video$getInstance().g2y_1;
      case 'mp4':
        return ContentType$Video$getInstance().h2y_1;
      case 'mov':
        return ContentType$Video$getInstance().j2y_1;
      case 'webm':
        return ContentType$ContentType_init_$Create$('video', 'webm');
      case 'json':
        return ContentType$Application$getInstance().a2w_1;
      case 'xml':
        return ContentType$Application$getInstance().g2w_1;
      case 'zip':
        return ContentType$Application$getInstance().j2w_1;
      case 'pdf':
        return ContentType$Application$getInstance().m2w_1;
    }
    return ContentType$Application$getInstance().d2w_1;
  };
  function HttpRequest$proceed($this, method, $completion) {
    return (new HttpRequest$$proceedCOROUTINE$($this, method, $completion)).h9();
  }
  function HttpRequest$canSendOnly($this, param) {
    if (param.k4z_1.equals(HttpParameter$Type$JSON$getInstance()))
      return true;
    var tmp0_subject = param.q4z();
    return tmp0_subject.equals(ContentType$Application$getInstance().a2w_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().c2x_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().e2x_1) ? true : tmp0_subject.equals(ContentType$Image$getInstance().z2w_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().g2y_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().h2y_1) ? true : tmp0_subject.equals(ContentType$Video$getInstance().j2y_1) ? true : tmp0_subject.equals(ContentType$ContentType_init_$Create$('video', 'webm')) ? true : false;
  }
  function HttpRequest$HttpRequest$proceed$lambda($req) {
    return function ($this$HttpClient) {
      applySystemProxy($this$HttpClient);
      if ($req.u50_1) {
        applySkipSSLValidation($this$HttpClient);
      }
      $this$HttpClient.t3s_1 = $req.t50_1;
      return Unit$instance;
    };
  }
  function HttpRequest$HttpRequest$proceed$lambda_0($req) {
    return function ($this$headers) {
      // Inline function 'kotlin.collections.forEach' call
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s = $req.q50_1.l1().t();
      while (_iterator__ex2g4s.u()) {
        var element = _iterator__ex2g4s.v();
        // Inline function 'kotlin.collections.component1' call
        var k = element.m1();
        // Inline function 'kotlin.collections.component2' call
        var v = element.n1();
        $this$headers.e2q(k, v);
      }
      return Unit$instance;
    };
  }
  function HttpRequest$HttpRequest$proceed$lambda_1($req) {
    return function ($this$timeout) {
      $this$timeout.s4h($req.v50_1);
      $this$timeout.t4h($req.w50_1);
      $this$timeout.u4h($req.x50_1);
      return Unit$instance;
    };
  }
  function HttpRequest$$proceedCOROUTINE$(_this__u8e3s4, method, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.z4z_1 = _this__u8e3s4;
    this.a50_1 = method;
  }
  protoOf(HttpRequest$$proceedCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 9;
            this.g50_1 = this.z4z_1;
            this.h50_1 = HttpClient(HttpRequest$HttpRequest$proceed$lambda(this.g50_1));
            this.z8_1 = 1;
            continue $sm;
          case 1:
            this.d50_1 = this.h50_1;
            this.c50_1 = null;
            this.z8_1 = 2;
            continue $sm;
          case 2:
            this.z8_1 = 3;
            continue $sm;
          case 3:
            this.a9_1 = 8;
            this.a9_1 = 7;
            var client = this.d50_1;
            var tmp0_safe_receiver = this.z4z_1.n50_1;
            if (tmp0_safe_receiver == null)
              null;
            else {
              this.z4z_1.q50_1.z2('Accept', tmp0_safe_receiver);
            }

            var tmp1_safe_receiver = this.z4z_1.o50_1;
            if (tmp1_safe_receiver == null)
              null;
            else {
              var tmp0 = this.z4z_1.q50_1;
              var key = 'User-Agent';
              tmp0.z2(key, tmp1_safe_receiver);
            }

            this.f50_1 = HttpResponse$Companion$getInstance();
            var this_0 = new HttpRequestBuilder();
            this_0.d3s_1 = this.a50_1;
            if (!(this.g50_1.m50_1 == null)) {
              var tmp0_0 = this.g50_1.m50_1;
              var tmp$ret$0 = Unit$instance;
              l$ret$1: do {
                if (tmp0_0 == null) {
                  var message = 'Required value was null.';
                  throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
                } else {
                  tmp$ret$0 = tmp0_0;
                  break l$ret$1;
                }
              }
               while (false);
              var tmp_0 = tmp$ret$0;
              takeFrom(this_0.c3s_1, URLBuilder(tmp_0));
            } else {
              url(this_0, this.g50_1.i50_1, this.g50_1.j50_1, this.g50_1.l50_1, this.g50_1.k50_1);
            }

            headers(this_0, HttpRequest$HttpRequest$proceed$lambda_0(this.g50_1));
            timeout(this_0, HttpRequest$HttpRequest$proceed$lambda_1(this.g50_1));
            if (!this.z4z_1.r50_1 && !this.z4z_1.s50_1 && this.g50_1.p50_1.d1() === 1 && HttpRequest$canSendOnly(this.z4z_1, first(this.g50_1.p50_1))) {
              var param = first(this.g50_1.p50_1);
              var body = new ByteArrayContent(ensureNotNull(param.o4z_1), param.q4z());
              if (body == null) {
                this_0.f3s_1 = NullBody$instance;
                var tmp_1 = getKClass(ByteArrayContent);
                var tmp_2 = null instanceof ByteArrayContent;
                var tmp_3;
                try {
                  tmp_3 = createKType(getKClass(ByteArrayContent), arrayOf([]), false);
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
                this_0.x3x(new TypeInfo(tmp_1, tmp_2, tmp_3));
              } else {
                if (body instanceof OutgoingContent) {
                  this_0.f3s_1 = body;
                  this_0.x3x(null);
                } else {
                  this_0.f3s_1 = body;
                  var tmp_5 = getKClass(ByteArrayContent);
                  var tmp_6 = null instanceof ByteArrayContent;
                  var tmp_7;
                  try {
                    tmp_7 = createKType(getKClass(ByteArrayContent), arrayOf([]), false);
                  } catch ($p_0) {
                    var tmp_8;
                    if ($p_0 instanceof Error) {
                      var _unused_var__etf5q3_0 = $p_0;
                      tmp_8 = null;
                    } else {
                      throw $p_0;
                    }
                    tmp_7 = tmp_8;
                  }
                  this_0.x3x(new TypeInfo(tmp_5, tmp_6, tmp_7));
                }
              }
            } else {
              if (this.a50_1.equals(HttpMethod$Companion$getInstance().b33_1)) {
                var _iterator__ex2g4s = this.g50_1.p50_1.t();
                while (_iterator__ex2g4s.u()) {
                  var element = _iterator__ex2g4s.v();
                  if (element.k4z_1.a1_1 === 0) {
                    this_0.c3s_1.o36_1.e2q(element.l4z_1, ensureNotNull(element.m4z_1));
                  } else {
                    throw IllegalStateException$IllegalStateException_init_$Create$('Request Body is not supported in the GET method.');
                  }
                }
              } else {
                var tmp0_1 = this.g50_1.p50_1;
                var destination = ArrayList$ArrayList_init_$Create$();
                var _iterator__ex2g4s_0 = tmp0_1.t();
                while (_iterator__ex2g4s_0.u()) {
                  var element_0 = _iterator__ex2g4s_0.v();
                  if (element_0.k4z_1.equals(HttpParameter$Type$QUERY$getInstance())) {
                    destination.c1(element_0);
                  }
                }
                var queries = destination;
                var tmp0_2 = this.g50_1.p50_1;
                var destination_0 = ArrayList$ArrayList_init_$Create$();
                var _iterator__ex2g4s_1 = tmp0_2.t();
                while (_iterator__ex2g4s_1.u()) {
                  var element_1 = _iterator__ex2g4s_1.v();
                  if (element_1.k4z_1.equals(HttpParameter$Type$PARAM$getInstance())) {
                    destination_0.c1(element_1);
                  }
                }
                var params = destination_0;
                var tmp0_3 = this.g50_1.p50_1;
                var destination_1 = ArrayList$ArrayList_init_$Create$();
                var _iterator__ex2g4s_2 = tmp0_3.t();
                while (_iterator__ex2g4s_2.u()) {
                  var element_2 = _iterator__ex2g4s_2.v();
                  if (element_2.k4z_1.equals(HttpParameter$Type$FILE$getInstance())) {
                    destination_1.c1(element_2);
                  }
                }
                var files = destination_1;
                if (!queries.r()) {
                  var _iterator__ex2g4s_3 = queries.t();
                  while (_iterator__ex2g4s_3.u()) {
                    var element_3 = _iterator__ex2g4s_3.v();
                    this_0.c3s_1.o36_1.e2q(element_3.l4z_1, ensureNotNull(element_3.m4z_1));
                  }
                }
                var tmp_9;
                if (!params.r()) {
                  tmp_9 = true;
                } else {
                  tmp_9 = !files.r();
                }
                if (tmp_9) {
                  if (this.z4z_1.s50_1) {
                    if (!files.r()) {
                      throw IllegalStateException$IllegalStateException_init_$Create$('ApplicationFormUrlEncoded cannot send files.');
                    }
                    contentType(this_0, ContentType$Application$getInstance().l2w_1);
                    Parameters$Companion$getInstance();
                    var this_1 = ParametersBuilder();
                    var _iterator__ex2g4s_4 = params.t();
                    while (_iterator__ex2g4s_4.u()) {
                      var element_4 = _iterator__ex2g4s_4.v();
                      this_1.e2q(element_4.l4z_1, ensureNotNull(element_4.m4z_1));
                    }
                    var body_0 = new FormDataContent(this_1.s2y());
                    if (body_0 == null) {
                      this_0.f3s_1 = NullBody$instance;
                      var tmp_10 = getKClass(FormDataContent);
                      var tmp_11 = null instanceof FormDataContent;
                      var tmp_12;
                      try {
                        tmp_12 = createKType(getKClass(FormDataContent), arrayOf([]), false);
                      } catch ($p_1) {
                        var tmp_13;
                        if ($p_1 instanceof Error) {
                          var _unused_var__etf5q3_1 = $p_1;
                          tmp_13 = null;
                        } else {
                          throw $p_1;
                        }
                        tmp_12 = tmp_13;
                      }
                      this_0.x3x(new TypeInfo(tmp_10, tmp_11, tmp_12));
                    } else {
                      if (body_0 instanceof OutgoingContent) {
                        this_0.f3s_1 = body_0;
                        this_0.x3x(null);
                      } else {
                        this_0.f3s_1 = body_0;
                        var tmp_14 = getKClass(FormDataContent);
                        var tmp_15 = null instanceof FormDataContent;
                        var tmp_16;
                        try {
                          tmp_16 = createKType(getKClass(FormDataContent), arrayOf([]), false);
                        } catch ($p_2) {
                          var tmp_17;
                          if ($p_2 instanceof Error) {
                            var _unused_var__etf5q3_2 = $p_2;
                            tmp_17 = null;
                          } else {
                            throw $p_2;
                          }
                          tmp_16 = tmp_17;
                        }
                        this_0.x3x(new TypeInfo(tmp_14, tmp_15, tmp_16));
                      }
                    }
                  } else {
                    contentType(this_0, ContentType$MultiPart$getInstance().o2x_1);
                    var this_2 = new FormBuilder();
                    var _iterator__ex2g4s_5 = params.t();
                    while (_iterator__ex2g4s_5.u()) {
                      var element_5 = _iterator__ex2g4s_5.v();
                      this_2.s4q(element_5.l4z_1, ensureNotNull(element_5.m4z_1));
                    }
                    var _iterator__ex2g4s_6 = files.t();
                    while (_iterator__ex2g4s_6.u()) {
                      var element_6 = _iterator__ex2g4s_6.v();
                      var tmp_18 = ensureNotNull(element_6.o4z_1);
                      Headers$Companion$getInstance();
                      var this_3 = new HeadersBuilder();
                      append(this_3, 'Content-Type', element_6.q4z());
                      this_3.e2q('Content-Disposition', 'filename=' + element_6.n4z_1);
                      this_2.t4q(element_6.l4z_1, tmp_18, this_3.s2y());
                    }
                    var this_4 = this_2.u4q();
                    var body_1 = new MultiPartFormDataContent(formData(copyToArray(this_4).slice()));
                    if (body_1 == null) {
                      this_0.f3s_1 = NullBody$instance;
                      var tmp_19 = getKClass(MultiPartFormDataContent);
                      var tmp_20 = null instanceof MultiPartFormDataContent;
                      var tmp_21;
                      try {
                        tmp_21 = createKType(getKClass(MultiPartFormDataContent), arrayOf([]), false);
                      } catch ($p_3) {
                        var tmp_22;
                        if ($p_3 instanceof Error) {
                          var _unused_var__etf5q3_3 = $p_3;
                          tmp_22 = null;
                        } else {
                          throw $p_3;
                        }
                        tmp_21 = tmp_22;
                      }
                      this_0.x3x(new TypeInfo(tmp_19, tmp_20, tmp_21));
                    } else {
                      if (body_1 instanceof OutgoingContent) {
                        this_0.f3s_1 = body_1;
                        this_0.x3x(null);
                      } else {
                        this_0.f3s_1 = body_1;
                        var tmp_23 = getKClass(MultiPartFormDataContent);
                        var tmp_24 = null instanceof MultiPartFormDataContent;
                        var tmp_25;
                        try {
                          tmp_25 = createKType(getKClass(MultiPartFormDataContent), arrayOf([]), false);
                        } catch ($p_4) {
                          var tmp_26;
                          if ($p_4 instanceof Error) {
                            var _unused_var__etf5q3_4 = $p_4;
                            tmp_26 = null;
                          } else {
                            throw $p_4;
                          }
                          tmp_25 = tmp_26;
                        }
                        this_0.x3x(new TypeInfo(tmp_23, tmp_24, tmp_25));
                      }
                    }
                  }
                }
              }
            }

            this.z8_1 = 4;
            suspendResult = (new HttpStatement(this_0, client)).b4t(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 4:
            var ARGUMENT = suspendResult;
            this.z8_1 = 5;
            suspendResult = this.f50_1.z50(ARGUMENT, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 5:
            this.e50_1 = suspendResult;
            this.a9_1 = 9;
            this.z8_1 = 6;
            continue $sm;
          case 6:
            var tmp_27 = this.e50_1;
            this.a9_1 = 9;
            closeFinally(this.d50_1, this.c50_1);
            this.b50_1 = tmp_27;
            this.z8_1 = 11;
            continue $sm;
          case 7:
            this.a9_1 = 8;
            if (this.c9_1 instanceof Error) {
              var e = this.c9_1;
              this.c50_1 = e;
              throw e;
            } else {
              throw this.c9_1;
            }

          case 8:
            this.a9_1 = 9;
            var t = this.c9_1;
            closeFinally(this.d50_1, this.c50_1);
            throw t;
          case 9:
            throw this.c9_1;
          case 10:
            this.a9_1 = 9;
            closeFinally(this.d50_1, this.c50_1);
            if (false) {
              this.z8_1 = 1;
              continue $sm;
            }

            this.z8_1 = 11;
            continue $sm;
          case 11:
            return this.b50_1;
        }
      } catch ($p_5) {
        var e_0 = $p_5;
        if (this.a9_1 === 9) {
          throw e_0;
        } else {
          this.z8_1 = this.a9_1;
          this.c9_1 = e_0;
        }
      }
     while (true);
  };
  function HttpRequest() {
    this.i50_1 = 'https';
    this.j50_1 = null;
    this.k50_1 = null;
    this.l50_1 = null;
    this.m50_1 = null;
    this.n50_1 = null;
    this.o50_1 = 'kHttpClient/1.0';
    // Inline function 'kotlin.collections.mutableListOf' call
    this.p50_1 = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.q50_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
    this.r50_1 = false;
    this.s50_1 = false;
    this.t50_1 = true;
    this.u50_1 = false;
    this.v50_1 = null;
    this.w50_1 = null;
    this.x50_1 = null;
  }
  protoOf(HttpRequest).a51 = function (url) {
    // Inline function 'kotlin.also' call
    this.m50_1 = url;
    return this;
  };
  protoOf(HttpRequest).b51 = function (key, value) {
    // Inline function 'kotlin.also' call
    // Inline function 'kotlin.collections.set' call
    this.q50_1.z2(key, value);
    return this;
  };
  protoOf(HttpRequest).c51 = function (forceMultipartFormData) {
    // Inline function 'kotlin.also' call
    this.r50_1 = forceMultipartFormData;
    return this;
  };
  protoOf(HttpRequest).d51 = function (forceApplicationFormUrlEncoded) {
    // Inline function 'kotlin.also' call
    this.s50_1 = forceApplicationFormUrlEncoded;
    return this;
  };
  protoOf(HttpRequest).e51 = function ($completion) {
    return HttpRequest$proceed(this, HttpMethod$Companion$getInstance().b33_1, $completion);
  };
  protoOf(HttpRequest).f51 = function ($completion) {
    return HttpRequest$proceed(this, HttpMethod$Companion$getInstance().c33_1, $completion);
  };
  var HttpResponse$Companion$instance;
  function HttpResponse$Companion$getInstance() {
    HttpResponse$static_init();
    return HttpResponse$Companion$instance;
  }
  function HttpResponse$Companion$HttpResponse$Companion$mapper$lambda($this$Json) {
    $this$Json.x19_1 = true;
    return Unit$instance;
  }
  function HttpResponse$Companion$$fromCOROUTINE$(_this__u8e3s4, response, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.o51_1 = _this__u8e3s4;
    this.p51_1 = response;
  }
  protoOf(HttpResponse$Companion$$fromCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.r51_1 = this.p51_1.x3t().z35_1;
            this.q51_1 = toMap(this.p51_1.a33());
            var this_0 = this.p51_1;
            this.z8_1 = 1;
            var tmp_0 = this_0.v3t();
            var tmp_1 = PrimitiveClasses$getInstance().kc();
            var tmp_2 = !(null == null) && isByteArray(null);
            var tmp_3;
            try {
              tmp_3 = createKType(PrimitiveClasses$getInstance().kc(), arrayOf([]), false);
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
            var ARGUMENT = isByteArray(tmp_5) ? tmp_5 : THROW_CCE();
            return new HttpResponse(this.r51_1, this.q51_1, ARGUMENT);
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
  var HttpResponse$static_init_state;
  function HttpResponse$static_init() {
    var state = HttpResponse$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(HttpResponse);
    }
    HttpResponse$static_init_state = 0;
    try {
      if (HttpResponse$Companion$instance == null)
        new HttpResponse$Companion();
    } catch ($p) {
      var reason = $p;
      HttpResponse$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function HttpResponse$Companion() {
    HttpResponse$Companion$instance = this;
    this.y50_1 = Json(VOID, HttpResponse$Companion$HttpResponse$Companion$mapper$lambda);
  }
  protoOf(HttpResponse$Companion).z50 = function (response, $completion) {
    return (new HttpResponse$Companion$$fromCOROUTINE$(this, response, $completion)).h9();
  };
  function HttpResponse$HttpResponse$stringBody$delegate$lambda(this$0) {
    return function () {
      return decodeToString(this$0.u51_1);
    };
  }
  function HttpResponse$HttpResponse$_get_stringBody_$ref_abnomf() {
    return constructCallableReference(function (p0) {
      return p0.w51();
    }, 1, 0, 31);
  }
  function HttpResponse(status, headers, body) {
    HttpResponse$Companion$getInstance();
    HttpResponse$static_init();
    this.s51_1 = status;
    this.t51_1 = headers;
    this.u51_1 = body;
    this.v51_1 = lazy(HttpResponse$HttpResponse$stringBody$delegate$lambda(this));
  }
  protoOf(HttpResponse).w51 = function () {
    var tmp0 = this.v51_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('stringBody', 1, tmp, HttpResponse$HttpResponse$_get_stringBody_$ref_abnomf(), null);
    return tmp0.n1();
  };
  function applySystemProxy(_this__u8e3s4) {
    var proxyUrl = proxyUrlFromEnv();
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (!(proxyUrl == null || isBlank(proxyUrl))) {
      _this__u8e3s4.j3t(applySystemProxy$lambda(proxyUrl));
    }
  }
  function applySystemProxy$lambda($proxyUrl) {
    return function ($this$engine) {
      $this$engine.o3y_1 = ProxyBuilder$instance.i4z(Url($proxyUrl));
      return Unit$instance;
    };
  }
  function applySkipSSLValidation(_this__u8e3s4) {
    throw IllegalStateException$IllegalStateException_init_$Create$('Skip SSL Validation is not supported on JS target.');
  }
  function proxyUrlFromEnv() {
    return null;
  }
  function WebsocketRequest$start($this, $completion) {
    return (new WebsocketRequest$$startCOROUTINE$($this, $completion)).h9();
  }
  function WebsocketRequest$buildUrl($this) {
    var tmp0_safe_receiver = $this.k52_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    var s = $this.g52_1 === 'ws' || $this.g52_1 === 'wss' ? $this.g52_1 : 'wss';
    var tmp0 = $this.h52_1;
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlin.checkNotNull' call
      if (tmp0 == null) {
        var message = 'host must be set';
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      } else {
        tmp$ret$2 = tmp0;
        break $l$block;
      }
    }
    var h = tmp$ret$2;
    var tmp1_safe_receiver = $this.j52_1;
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = ':' + tmp1_safe_receiver;
    }
    var tmp2_elvis_lhs = tmp;
    var p = tmp2_elvis_lhs == null ? '' : tmp2_elvis_lhs;
    var tmp3_safe_receiver = $this.i52_1;
    var tmp_0;
    if (tmp3_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_0 = startsWith(tmp3_safe_receiver, '/') ? tmp3_safe_receiver : '/' + tmp3_safe_receiver;
    }
    var tmp4_elvis_lhs = tmp_0;
    var pathPart = tmp4_elvis_lhs == null ? '' : tmp4_elvis_lhs;
    return s + '://' + h + p + pathPart;
  }
  function WebsocketRequest$WebsocketRequest$textListener$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(WebsocketRequest$WebsocketRequest$textListener$slambda).g53 = function (it, $completion) {
    return this.h53(it, $completion).h9();
  };
  protoOf(WebsocketRequest$WebsocketRequest$textListener$slambda).v9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.g53(typeof tmp === 'string' ? tmp : THROW_CCE(), $completion);
  };
  protoOf(WebsocketRequest$WebsocketRequest$textListener$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        if (tmp === 0) {
          this.a9_1 = 1;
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
  protoOf(WebsocketRequest$WebsocketRequest$textListener$slambda).h53 = function (it, completion) {
    var i = new WebsocketRequest$WebsocketRequest$textListener$slambda(completion);
    i.f53_1 = it;
    return i;
  };
  function WebsocketRequest$WebsocketRequest$textListener$slambda_0(resultContinuation) {
    var i = new WebsocketRequest$WebsocketRequest$textListener$slambda(resultContinuation);
    return constructCallableReference(function (it, $completion) {
      return i.g53(it, $completion);
    }, 1);
  }
  function WebsocketRequest$WebsocketRequest$bytesListener$slambda(resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(WebsocketRequest$WebsocketRequest$bytesListener$slambda).r53 = function (it, $completion) {
    return this.s53(it, $completion).h9();
  };
  protoOf(WebsocketRequest$WebsocketRequest$bytesListener$slambda).v9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.r53(isByteArray(tmp) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(WebsocketRequest$WebsocketRequest$bytesListener$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        if (tmp === 0) {
          this.a9_1 = 1;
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
  protoOf(WebsocketRequest$WebsocketRequest$bytesListener$slambda).s53 = function (it, completion) {
    var i = new WebsocketRequest$WebsocketRequest$bytesListener$slambda(completion);
    i.q53_1 = it;
    return i;
  };
  function WebsocketRequest$WebsocketRequest$bytesListener$slambda_0(resultContinuation) {
    var i = new WebsocketRequest$WebsocketRequest$bytesListener$slambda(resultContinuation);
    return constructCallableReference(function (it, $completion) {
      return i.r53(it, $completion);
    }, 1);
  }
  function WebsocketRequest$WebsocketRequest$onOpenListener$lambda(it) {
    return Unit$instance;
  }
  function WebsocketRequest$WebsocketRequest$onCloseListener$lambda(it) {
    return Unit$instance;
  }
  function WebsocketRequest$WebsocketRequest$onErrorListener$lambda(it) {
    return Unit$instance;
  }
  function WebsocketRequest$WebsocketRequest$start$lambda($opened, this$0) {
    return function (it) {
      $opened.b1w(Unit$instance);
      var tmp;
      try {
        this$0.q52_1(this$0);
        tmp = Unit$instance;
      } catch ($p) {
        var tmp_0;
        if ($p instanceof Error) {
          var e = $p;
          this$0.s52_1(RuntimeException$RuntimeException_init_$Create$('onOpenListener failed', e));
          tmp_0 = Unit$instance;
        } else {
          throw $p;
        }
        tmp = tmp_0;
      }
      return tmp;
    };
  }
  function WebsocketRequest$WebsocketRequest$start$lambda_0(this$0, $opened) {
    return function (it) {
      this$0.t52_1 = null;
      if (!$opened.g1q()) {
        $opened.c1w(RuntimeException$RuntimeException_init_$Create$_0('WebSocket closed before open'));
      }
      if (!this$0.v52_1) {
        this$0.v52_1 = true;
        this$0.r52_1(this$0);
      }
      return this$0.u52_1.b1w(Unit$instance);
    };
  }
  function WebsocketRequest$WebsocketRequest$start$lambda_1(this$0, $opened) {
    return function (_unused_var__etf5q3) {
      var ex = RuntimeException$RuntimeException_init_$Create$_0('WebSocket error');
      this$0.s52_1(ex);
      if (!$opened.g1q()) {
        $opened.c1w(ex);
      }
      return Unit$instance;
    };
  }
  function WebsocketRequest$WebsocketRequest$start$lambda$slambda(this$0, $data, resultContinuation) {
    this.b54_1 = this$0;
    this.c54_1 = $data;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(WebsocketRequest$WebsocketRequest$start$lambda$slambda).m2l = function ($this$launch, $completion) {
    return this.n2l($this$launch, $completion).h9();
  };
  protoOf(WebsocketRequest$WebsocketRequest$start$lambda$slambda).v9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.m2l(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(WebsocketRequest$WebsocketRequest$start$lambda$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.z8_1 = 1;
            suspendResult = this.b54_1.o52_1(this.c54_1, this);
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
  protoOf(WebsocketRequest$WebsocketRequest$start$lambda$slambda).n2l = function ($this$launch, completion) {
    var i = new WebsocketRequest$WebsocketRequest$start$lambda$slambda(this.b54_1, this.c54_1, completion);
    i.d54_1 = $this$launch;
    return i;
  };
  function WebsocketRequest$WebsocketRequest$start$lambda$slambda_0(this$0, $data, resultContinuation) {
    var i = new WebsocketRequest$WebsocketRequest$start$lambda$slambda(this$0, $data, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.m2l($this$launch, $completion);
    }, 1);
  }
  function WebsocketRequest$WebsocketRequest$start$lambda$slambda_1(this$0, $bytes, resultContinuation) {
    this.m54_1 = this$0;
    this.n54_1 = $bytes;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(WebsocketRequest$WebsocketRequest$start$lambda$slambda_1).m2l = function ($this$launch, $completion) {
    return this.n2l($this$launch, $completion).h9();
  };
  protoOf(WebsocketRequest$WebsocketRequest$start$lambda$slambda_1).v9 = function (p1, $completion) {
    var tmp = ensureNotNull(p1);
    return this.m2l(isInterface(tmp, CoroutineScope) ? tmp : THROW_CCE(), $completion);
  };
  protoOf(WebsocketRequest$WebsocketRequest$start$lambda$slambda_1).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 2;
            this.z8_1 = 1;
            suspendResult = this.m54_1.p52_1(this.n54_1, this);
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
  protoOf(WebsocketRequest$WebsocketRequest$start$lambda$slambda_1).n2l = function ($this$launch, completion) {
    var i = new WebsocketRequest$WebsocketRequest$start$lambda$slambda_1(this.m54_1, this.n54_1, completion);
    i.o54_1 = $this$launch;
    return i;
  };
  function WebsocketRequest$WebsocketRequest$start$lambda$slambda_2(this$0, $bytes, resultContinuation) {
    var i = new WebsocketRequest$WebsocketRequest$start$lambda$slambda_1(this$0, $bytes, resultContinuation);
    return constructCallableReference(function ($this$launch, $completion) {
      return i.m2l($this$launch, $completion);
    }, 1);
  }
  function WebsocketRequest$WebsocketRequest$start$lambda_2(this$0) {
    return function (event) {
      var data = event.data;
      if (!(data == null) && typeof data === 'string') {
        launch(this$0.w52_1, VOID, VOID, WebsocketRequest$WebsocketRequest$start$lambda$slambda_0(this$0, data, null));
      } else {
        if (data instanceof ArrayBuffer) {
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          var bytes = new Int8Array(data);
          launch(this$0.w52_1, VOID, VOID, WebsocketRequest$WebsocketRequest$start$lambda$slambda_2(this$0, bytes, null));
        }
      }
      return Unit$instance;
    };
  }
  function WebsocketRequest$WebsocketRequest$start$lambda_3(this$0) {
    return function (it) {
      var tmp0_safe_receiver = this$0.t52_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        tmp0_safe_receiver.close();
      }
      cancel(this$0.w52_1);
      return Unit$instance;
    };
  }
  function WebsocketRequest$$startCOROUTINE$(_this__u8e3s4, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.f52_1 = _this__u8e3s4;
  }
  protoOf(WebsocketRequest$$startCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            var wsUrl = WebsocketRequest$buildUrl(this.f52_1);
            var opened = CompletableDeferred();
            this.f52_1.u52_1 = CompletableDeferred();
            this.f52_1.v52_1 = false;
            var socket = new WebSocket(wsUrl);
            socket.binaryType = 'arraybuffer';
            this.f52_1.t52_1 = socket;
            socket.onopen = WebsocketRequest$WebsocketRequest$start$lambda(opened, this.f52_1);
            socket.onclose = WebsocketRequest$WebsocketRequest$start$lambda_0(this.f52_1, opened);
            socket.onerror = WebsocketRequest$WebsocketRequest$start$lambda_1(this.f52_1, opened);
            socket.onmessage = WebsocketRequest$WebsocketRequest$start$lambda_2(this.f52_1);
            var tmp0_safe_receiver = this.f9().m9(Job$Key$instance);
            if (tmp0_safe_receiver == null)
              null;
            else {
              tmp0_safe_receiver.n1q(WebsocketRequest$WebsocketRequest$start$lambda_3(this.f52_1));
            }

            this.z8_1 = 1;
            suspendResult = opened.e1s(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.z8_1 = 2;
            suspendResult = this.f52_1.u52_1.e1s(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return this.f52_1;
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
  function WebsocketRequest() {
    this.g52_1 = 'ws';
    this.h52_1 = null;
    this.i52_1 = null;
    this.j52_1 = null;
    this.k52_1 = null;
    this.l52_1 = null;
    this.m52_1 = 'kHttpClient/1.0';
    // Inline function 'kotlin.collections.mutableMapOf' call
    this.n52_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
    this.o52_1 = WebsocketRequest$WebsocketRequest$textListener$slambda_0(null);
    this.p52_1 = WebsocketRequest$WebsocketRequest$bytesListener$slambda_0(null);
    this.q52_1 = WebsocketRequest$WebsocketRequest$onOpenListener$lambda;
    this.r52_1 = WebsocketRequest$WebsocketRequest$onCloseListener$lambda;
    this.s52_1 = WebsocketRequest$WebsocketRequest$onErrorListener$lambda;
    this.t52_1 = null;
    this.u52_1 = CompletableDeferred();
    this.v52_1 = false;
    this.w52_1 = CoroutineScope_0(Dispatchers$getInstance().a20_1.og(SupervisorJob()));
  }
  protoOf(WebsocketRequest).p54 = function (url) {
    // Inline function 'kotlin.also' call
    this.k52_1 = url;
    return this;
  };
  protoOf(WebsocketRequest).q54 = function ($completion) {
    return WebsocketRequest$start(this, $completion);
  };
  protoOf(WebsocketRequest).j4 = function () {
    if (!this.v52_1) {
      this.v52_1 = true;
      this.r52_1(this);
    }
    var tmp0_safe_receiver = this.t52_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.close();
    }
    this.t52_1 = null;
    this.u52_1.b1w(Unit$instance);
    cancel(this.w52_1);
  };
  protoOf(WebsocketRequest).r54 = function (text, $completion) {
    var tmp0_elvis_lhs = this.t52_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException$IllegalStateException_init_$Create$('WebSocket is not connected');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var socket = tmp;
    socket.send(text);
    return Unit$instance;
  };
  //region block: init
  HttpParameter$Type$static_init_state = 1;
  HttpParameter$Companion$instance = new HttpParameter$Companion();
  HttpResponse$static_init_state = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = HttpParameter$Companion$instance;
  _.$_$.b = WebsocketRequest;
  _.$_$.c = HttpRequest;
  //endregion
  return _;
}));

//# sourceMappingURL=khttpclient.js.map
