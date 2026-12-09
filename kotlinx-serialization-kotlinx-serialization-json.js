(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-serialization-kotlinx-serialization-core.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-serialization-kotlinx-serialization-core.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-json'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-json'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-json'. Its dependency 'kotlinx-serialization-kotlinx-serialization-core' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-core' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-json'.");
    }
    globalThis['kotlinx-serialization-kotlinx-serialization-json'] = factory(typeof globalThis['kotlinx-serialization-kotlinx-serialization-json'] === 'undefined' ? {} : globalThis['kotlinx-serialization-kotlinx-serialization-json'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-serialization-kotlinx-serialization-core']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.gc;
  var staticInitializationFailure = kotlin_kotlin.$_$.r9;
  var EmptySerializersModule = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i2;
  var protoOf = kotlin_kotlin.$_$.fc;
  var initMetadataForObject = kotlin_kotlin.$_$.nb;
  var VOID = kotlin_kotlin.$_$.c;
  var initMetadataForClass = kotlin_kotlin.$_$.hb;
  var toString = kotlin_kotlin.$_$.jc;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.n4;
  var charSequenceLength = kotlin_kotlin.$_$.va;
  var charSequenceGet = kotlin_kotlin.$_$.ua;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.h;
  var equals = kotlin_kotlin.$_$.ab;
  var toString_0 = kotlin_kotlin.$_$.jh;
  var Enum = kotlin_kotlin.$_$.xf;
  var Decoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q1;
  var CompositeDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o1;
  var initMetadataForInterface = kotlin_kotlin.$_$.lb;
  var initMetadataForCompanion = kotlin_kotlin.$_$.ib;
  var hashCode = kotlin_kotlin.$_$.gb;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.b4;
  var ensureNotNull = kotlin_kotlin.$_$.zg;
  var THROW_CCE = kotlin_kotlin.$_$.hg;
  var KtMap = kotlin_kotlin.$_$.q5;
  var numberRangeToNumber = kotlin_kotlin.$_$.cc;
  var ClosedRange = kotlin_kotlin.$_$.nc;
  var isInterface = kotlin_kotlin.$_$.wb;
  var contains = kotlin_kotlin.$_$.rc;
  var convertToInt = kotlin_kotlin.$_$.y9;
  var NumberFormatException$NumberFormatException_init_$Create$ = kotlin_kotlin.$_$.y4;
  var toDoubleOrNull = kotlin_kotlin.$_$.we;
  var toDouble = kotlin_kotlin.$_$.xe;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.r4;
  var KtList = kotlin_kotlin.$_$.n5;
  var getKClassFromExpression = kotlin_kotlin.$_$.yc;
  var SerializerFactory = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b2;
  var getBooleanHashCode = kotlin_kotlin.$_$.db;
  var getStringHashCode = kotlin_kotlin.$_$.fb;
  var StringCompanionObject$instance = kotlin_kotlin.$_$.q2;
  var serializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.w;
  var InlinePrimitiveDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.w1;
  var SerializableWith = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.p2;
  var PolymorphicKind$SEALED$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a;
  var buildSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k1;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.gh;
  var KSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n2;
  var MapSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.u;
  var SerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h1;
  var PrimitiveKind$STRING$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b;
  var ListSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.t;
  var SerialKind$ENUM$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d;
  var PrimitiveSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.d1;
  var toLongOrNull = kotlin_kotlin.$_$.bf;
  var toULongOrNull = kotlin_kotlin.$_$.gf;
  var ULong = kotlin_kotlin.$_$.pg;
  var ULong$Companion$getInstance = kotlin_kotlin.$_$.b3;
  var serializer_0 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.a1;
  var ULong$__get_data__impl__cmi1vp = kotlin_kotlin.$_$.m1;
  var toBooleanStrictOrNull = kotlin_kotlin.$_$.ue;
  var KProperty1 = kotlin_kotlin.$_$.ed;
  var getPropertyCallableRef = kotlin_kotlin.$_$.eb;
  var constructCallableReference = kotlin_kotlin.$_$.ya;
  var lazy = kotlin_kotlin.$_$.fh;
  var get_isNullable = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g1;
  var get_isInline = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f1;
  var get_annotations = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e1;
  var Encoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r1;
  var CompositeEncoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.p1;
  var captureStack = kotlin_kotlin.$_$.qa;
  var SerializationException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q2;
  var SerializationException$SerializationException_init_$Init$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.q;
  var defineProp = kotlin_kotlin.$_$.za;
  var isLetter = kotlin_kotlin.$_$.xd;
  var Char = kotlin_kotlin.$_$.sf;
  var last = kotlin_kotlin.$_$.ee;
  var toString_1 = kotlin_kotlin.$_$.o;
  var charCodeAt = kotlin_kotlin.$_$.ta;
  var isUpperCase = kotlin_kotlin.$_$.ae;
  var fromInt = kotlin_kotlin.$_$.ba;
  var UInt$__init__impl__unqkj9 = kotlin_kotlin.$_$.c1;
  var UInt$toString_impl_7thbfb = kotlin_kotlin.$_$.e1;
  var ULong$__init__impl__fjierw = kotlin_kotlin.$_$.l1;
  var ULong$toString_impl_7aquc2 = kotlin_kotlin.$_$.n1;
  var UByte$__init__impl__jlrdug = kotlin_kotlin.$_$.t;
  var UByte$toString_impl_38hv9i = kotlin_kotlin.$_$.v;
  var UShort$__init__impl__7pn4oy = kotlin_kotlin.$_$.u1;
  var UShort$toString_impl_f4m4f0 = kotlin_kotlin.$_$.w1;
  var ElementMarker = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.t1;
  var charSequenceSubSequence = kotlin_kotlin.$_$.wa;
  var coerceAtLeast = kotlin_kotlin.$_$.oc;
  var coerceAtMost = kotlin_kotlin.$_$.pc;
  var StringBuilder$StringBuilder_init_$Create$_0 = kotlin_kotlin.$_$.c4;
  var isBlank = kotlin_kotlin.$_$.vd;
  var Collection = kotlin_kotlin.$_$.i5;
  var SerializationException$SerializationException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r;
  var toSet = kotlin_kotlin.$_$.q8;
  var jsonCachedSerialNames = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e2;
  var StructureKind$CLASS$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.e;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.r3;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.i3;
  var singleOrNull = kotlin_kotlin.$_$.e8;
  var emptyMap = kotlin_kotlin.$_$.x6;
  var LinkedHashSet$LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.u3;
  var getValue = kotlin_kotlin.$_$.f7;
  var copyOf = kotlin_kotlin.$_$.r6;
  var arrayCopy = kotlin_kotlin.$_$.y5;
  var StructureKind$LIST$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f;
  var SerialKind$CONTEXTUAL$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c;
  var PolymorphicKind = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.b1;
  var PrimitiveKind = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c1;
  var StructureKind$MAP$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.g;
  var SerialKind$ENUM = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.i1;
  var contextual = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.k2;
  var SerializersModuleCollector = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.l2;
  var DeepRecursiveFunction = kotlin_kotlin.$_$.vf;
  var invoke = kotlin_kotlin.$_$.ah;
  var CoroutineImpl = kotlin_kotlin.$_$.o9;
  var DeepRecursiveScope = kotlin_kotlin.$_$.wf;
  var Unit = kotlin_kotlin.$_$.sg;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.w8;
  var initMetadataForLambda = kotlin_kotlin.$_$.mb;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.jb;
  var enumEntries = kotlin_kotlin.$_$.q9;
  var getContextualDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.l1;
  var AbstractDecoder$static_init = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n;
  var AbstractDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m1;
  var AbstractPolymorphicSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.s1;
  var DeserializationStrategy = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m2;
  var getKClass = kotlin_kotlin.$_$.zc;
  var findPolymorphicSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.s2;
  var substringBefore = kotlin_kotlin.$_$.qe;
  var removeSuffix = kotlin_kotlin.$_$.fe;
  var substringAfter = kotlin_kotlin.$_$.pe;
  var contains_0 = kotlin_kotlin.$_$.kd;
  var plus = kotlin_kotlin.$_$.hh;
  var missingFieldExceptionWithNewMessage = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.f2;
  var MissingFieldException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o2;
  var convertToByte = kotlin_kotlin.$_$.x9;
  var convertToShort = kotlin_kotlin.$_$.z9;
  var IllegalArgumentException = kotlin_kotlin.$_$.ag;
  var isFinite = kotlin_kotlin.$_$.ch;
  var isFinite_0 = kotlin_kotlin.$_$.bh;
  var toUInt = kotlin_kotlin.$_$.ff;
  var UInt$__get_data__impl__yvdep0 = kotlin_kotlin.$_$.d1;
  var toULong = kotlin_kotlin.$_$.hf;
  var toUByte = kotlin_kotlin.$_$.ef;
  var UByte$__get_data__impl__8eji49 = kotlin_kotlin.$_$.u;
  var toUShort = kotlin_kotlin.$_$.if;
  var UShort$__get_data__impl__lsr6bz = kotlin_kotlin.$_$.v1;
  var objectCreate = kotlin_kotlin.$_$.ec;
  var AbstractEncoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n1;
  var StructureKind$OBJECT$getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.h;
  var findPolymorphicSerializer_0 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.t2;
  var SerializationStrategy = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r2;
  var UInt$Companion$getInstance = kotlin_kotlin.$_$.a3;
  var serializer_1 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.y;
  var UByte$Companion$getInstance = kotlin_kotlin.$_$.z2;
  var serializer_2 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.z;
  var UShort$Companion$getInstance = kotlin_kotlin.$_$.c3;
  var serializer_3 = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.x;
  var setOf = kotlin_kotlin.$_$.d8;
  var Char$toInt_impl_972ymf = kotlin_kotlin.$_$.n;
  var equals_0 = kotlin_kotlin.$_$.qd;
  var numberToChar = kotlin_kotlin.$_$.dc;
  var toByte = kotlin_kotlin.$_$.hc;
  var NamedValueDecoder$static_init = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.o;
  var startsWith = kotlin_kotlin.$_$.le;
  var NamedValueDecoder = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.y1;
  var single = kotlin_kotlin.$_$.ie;
  var toInt = kotlin_kotlin.$_$.af;
  var toList = kotlin_kotlin.$_$.k8;
  var toNumber = kotlin_kotlin.$_$.la;
  var last_0 = kotlin_kotlin.$_$.p7;
  var removeLast = kotlin_kotlin.$_$.a8;
  var lastIndexOf = kotlin_kotlin.$_$.de;
  var Char$minus_impl_uffpsb = kotlin_kotlin.$_$.j;
  var multiply = kotlin_kotlin.$_$.ea;
  var add = kotlin_kotlin.$_$.w9;
  var subtract = kotlin_kotlin.$_$.ka;
  var numberToLong = kotlin_kotlin.$_$.ga;
  var negate = kotlin_kotlin.$_$.fa;
  var charArray = kotlin_kotlin.$_$.sa;
  var indexOf = kotlin_kotlin.$_$.td;
  var indexOf_0 = kotlin_kotlin.$_$.ud;
  var substring = kotlin_kotlin.$_$.se;
  var HashMap$HashMap_init_$Create$ = kotlin_kotlin.$_$.k3;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(Json, 'Json');
  initMetadataForObject(Json$Default, 'Default', VOID, Json);
  initMetadataForClass(JsonBuilder, 'JsonBuilder');
  initMetadataForClass(JsonImpl, 'JsonImpl', VOID, Json);
  initMetadataForClass(JsonClassDiscriminator, 'JsonClassDiscriminator');
  initMetadataForClass(JsonIgnoreUnknownKeys, 'JsonIgnoreUnknownKeys');
  initMetadataForClass(JsonNames, 'JsonNames');
  initMetadataForClass(JsonConfiguration, 'JsonConfiguration');
  initMetadataForClass(ClassDiscriminatorMode, 'ClassDiscriminatorMode', VOID, Enum);
  initMetadataForInterface(JsonDecoder, 'JsonDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  initMetadataForCompanion(JsonElement$Companion);
  initMetadataForClass(JsonElement, 'JsonElement', VOID, VOID, VOID, VOID, VOID, {0: JsonElementSerializer$getInstance});
  initMetadataForCompanion(JsonObject$Companion);
  initMetadataForClass(JsonObject, 'JsonObject', VOID, JsonElement, [KtMap], VOID, VOID, {0: JsonObjectSerializer$getInstance});
  initMetadataForCompanion(JsonPrimitive$Companion);
  initMetadataForClass(JsonPrimitive, 'JsonPrimitive', VOID, JsonElement, VOID, VOID, VOID, {0: JsonPrimitiveSerializer$getInstance});
  initMetadataForCompanion(JsonArray$Companion);
  initMetadataForClass(JsonArray, 'JsonArray', VOID, JsonElement, [KtList], VOID, VOID, {0: JsonArraySerializer$getInstance});
  initMetadataForObject(JsonNull, 'JsonNull', VOID, JsonPrimitive, [SerializerFactory], VOID, VOID, {0: JsonNullSerializer$getInstance});
  initMetadataForClass(JsonLiteral, 'JsonLiteral', VOID, JsonPrimitive);
  initMetadataForObject(JsonElementSerializer, 'JsonElementSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonObjectSerializer$JsonObjectDescriptor, 'JsonObjectDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(JsonObjectSerializer, 'JsonObjectSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonPrimitiveSerializer, 'JsonPrimitiveSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonArraySerializer$JsonArrayDescriptor, 'JsonArrayDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(JsonArraySerializer, 'JsonArraySerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonNullSerializer, 'JsonNullSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(JsonLiteralSerializer, 'JsonLiteralSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(defer$1, VOID, VOID, VOID, [SerialDescriptor]);
  initMetadataForInterface(JsonEncoder, 'JsonEncoder', VOID, VOID, [Encoder, CompositeEncoder]);
  initMetadataForClass(JsonException, 'JsonException', VOID, SerializationException);
  initMetadataForClass(JsonDecodingException, 'JsonDecodingException', VOID, JsonException);
  initMetadataForClass(JsonEncodingException, 'JsonEncodingException', VOID, JsonException);
  initMetadataForInterface(JsonNamingStrategy, 'JsonNamingStrategy');
  initMetadataForClass(JsonNamingStrategy$Builtins$SnakeCase$1, VOID, VOID, VOID, [JsonNamingStrategy]);
  initMetadataForClass(JsonNamingStrategy$Builtins$KebabCase$1, VOID, VOID, VOID, [JsonNamingStrategy]);
  initMetadataForObject(JsonNamingStrategy$Builtins, 'Builtins');
  initMetadataForClass(Composer, 'Composer');
  initMetadataForClass(ComposerForUnsignedNumbers, 'ComposerForUnsignedNumbers', VOID, Composer);
  initMetadataForClass(ComposerForUnquotedLiterals, 'ComposerForUnquotedLiterals', VOID, Composer);
  initMetadataForClass(ComposerWithPrettyPrint, 'ComposerWithPrettyPrint', VOID, Composer);
  initMetadataForClass(JsonElementMarker, 'JsonElementMarker');
  initMetadataForObject(JsonPath$Tombstone, 'Tombstone');
  initMetadataForObject(JsonPath$RedactedKey, 'RedactedKey');
  initMetadataForClass(JsonPath, 'JsonPath');
  initMetadataForClass(JsonSerializersModuleValidator, 'JsonSerializersModuleValidator', VOID, VOID, [SerializersModuleCollector]);
  initMetadataForLambda(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda, CoroutineImpl, VOID, [2]);
  initMetadataForCoroutine(JsonTreeReader$$readObjectCOROUTINE$, CoroutineImpl);
  initMetadataForClass(JsonTreeReader, 'JsonTreeReader', VOID, VOID, VOID, [1]);
  initMetadataForClass(LexerMode, 'LexerMode', VOID, Enum);
  initMetadataForClass(DescriptorSchemaCache$Key, 'Key', DescriptorSchemaCache$Key);
  initMetadataForClass(DescriptorSchemaCache, 'DescriptorSchemaCache', DescriptorSchemaCache);
  initMetadataForClass(StreamingJsonDecoder$DiscriminatorHolder, 'DiscriminatorHolder');
  initMetadataForClass(StreamingJsonDecoder, 'StreamingJsonDecoder', VOID, AbstractDecoder, [JsonDecoder]);
  initMetadataForClass(JsonDecoderForUnsignedTypes, 'JsonDecoderForUnsignedTypes', VOID, AbstractDecoder);
  initMetadataForClass(StreamingJsonEncoder, 'StreamingJsonEncoder', VOID, AbstractEncoder, [JsonEncoder]);
  initMetadataForClass(AbstractJsonTreeDecoder, 'AbstractJsonTreeDecoder', VOID, NamedValueDecoder, [JsonDecoder]);
  initMetadataForClass(JsonTreeDecoder, 'JsonTreeDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonTreeListDecoder, 'JsonTreeListDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonPrimitiveDecoder, 'JsonPrimitiveDecoder', VOID, AbstractJsonTreeDecoder);
  initMetadataForClass(JsonTreeMapDecoder, 'JsonTreeMapDecoder', VOID, JsonTreeDecoder);
  initMetadataForClass(AbstractJsonLexer, 'AbstractJsonLexer');
  initMetadataForObject(CharMappings, 'CharMappings');
  initMetadataForClass(StringJsonLexer, 'StringJsonLexer', VOID, AbstractJsonLexer);
  initMetadataForClass(StringJsonLexerWithComments, 'StringJsonLexerWithComments', VOID, StringJsonLexer);
  initMetadataForClass(StringJsonWriter, 'StringJsonWriter', StringJsonWriter);
  //endregion
  var Json$Default$instance;
  function Json$Default$getInstance() {
    Json$static_init();
    return Json$Default$instance;
  }
  var Json$static_init_state;
  function Json$static_init() {
    var state = Json$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Json);
    }
    Json$static_init_state = 0;
    try {
      if (Json$Default$instance == null)
        new Json$Default();
    } catch ($p) {
      var reason = $p;
      Json$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Json$Default() {
    Json$Default$instance = this;
    Json.call(this, new JsonConfiguration(), EmptySerializersModule());
  }
  function Json(configuration, serializersModule) {
    Json$Default$getInstance();
    Json$static_init();
    this.z18_1 = configuration;
    this.a19_1 = serializersModule;
    this.b19_1 = new DescriptorSchemaCache();
  }
  protoOf(Json).ks = function () {
    return this.a19_1;
  };
  protoOf(Json).c19 = function (serializer, value) {
    var result = new StringJsonWriter();
    try {
      encodeByWriter(this, result, serializer, value);
      return result.toString();
    }finally {
      result.g19();
    }
  };
  protoOf(Json).d19 = function (deserializer, string) {
    var lexer = StringJsonLexer_0(this, string);
    var input = new StreamingJsonDecoder(this, LexerMode$OBJ$getInstance(), lexer, deserializer.to(), null);
    var result = input.ur(deserializer);
    lexer.u19();
    return result;
  };
  protoOf(Json).e19 = function (string) {
    return this.d19(JsonElementSerializer$getInstance(), string);
  };
  function Json_0(from, builderAction) {
    from = from === VOID ? Json$Default$getInstance() : from;
    var builder = new JsonBuilder(from);
    builderAction(builder);
    var conf = builder.p1a();
    return new JsonImpl(conf, builder.m1a_1);
  }
  function JsonBuilder(json) {
    this.v19_1 = json.z18_1.q1a_1;
    this.w19_1 = json.z18_1.v1a_1;
    this.x19_1 = json.z18_1.r1a_1;
    this.y19_1 = json.z18_1.s1a_1;
    this.z19_1 = json.z18_1.u1a_1;
    this.a1a_1 = json.z18_1.w1a_1;
    this.b1a_1 = json.z18_1.x1a_1;
    this.c1a_1 = json.z18_1.z1a_1;
    this.d1a_1 = json.z18_1.g1b_1;
    this.e1a_1 = json.z18_1.b1b_1;
    this.f1a_1 = json.z18_1.c1b_1;
    this.g1a_1 = json.z18_1.d1b_1;
    this.h1a_1 = json.z18_1.e1b_1;
    this.i1a_1 = json.z18_1.f1b_1;
    this.j1a_1 = json.z18_1.a1b_1;
    this.k1a_1 = json.z18_1.t1a_1;
    this.l1a_1 = json.z18_1.y1a_1;
    this.m1a_1 = json.ks();
    this.n1a_1 = json.z18_1.h1b_1;
    this.o1a_1 = json.z18_1.i1b_1;
  }
  protoOf(JsonBuilder).p1a = function () {
    if (this.l1a_1) {
      // Inline function 'kotlin.require' call
      if (!(this.c1a_1 === 'type')) {
        var message = 'Class discriminator should not be specified when array polymorphism is specified';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
      // Inline function 'kotlin.require' call
      if (!this.d1a_1.equals(ClassDiscriminatorMode$POLYMORPHIC$getInstance())) {
        var message_0 = 'useArrayPolymorphism option can only be used if classDiscriminatorMode in a default POLYMORPHIC state.';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
      }
    }
    if (!this.z19_1) {
      // Inline function 'kotlin.require' call
      if (!(this.a1a_1 === '    ')) {
        var message_1 = 'Indent should not be specified when default printing mode is used';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_1));
      }
    } else if (!(this.a1a_1 === '    ')) {
      var tmp0 = this.a1a_1;
      var tmp$ret$6;
      $l$block: {
        // Inline function 'kotlin.text.all' call
        var inductionVariable = 0;
        while (inductionVariable < charSequenceLength(tmp0)) {
          var element = charSequenceGet(tmp0, inductionVariable);
          inductionVariable = inductionVariable + 1 | 0;
          if (!(element === Char$__init__impl__fq95zl(32) || element === Char$__init__impl__fq95zl(9) || element === Char$__init__impl__fq95zl(13) || element === Char$__init__impl__fq95zl(10))) {
            tmp$ret$6 = false;
            break $l$block;
          }
        }
        tmp$ret$6 = true;
      }
      var allWhitespaces = tmp$ret$6;
      // Inline function 'kotlin.require' call
      if (!allWhitespaces) {
        var message_2 = 'Only whitespace, tab, newline and carriage return are allowed as pretty print symbols. Had ' + this.a1a_1;
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_2));
      }
    }
    return new JsonConfiguration(this.v19_1, this.x19_1, this.y19_1, this.k1a_1, this.z19_1, this.w19_1, this.a1a_1, this.b1a_1, this.l1a_1, this.c1a_1, this.j1a_1, this.e1a_1, this.f1a_1, this.g1a_1, this.h1a_1, this.i1a_1, this.d1a_1, this.n1a_1, this.o1a_1);
  };
  var JsonImpl$static_init_state;
  function JsonImpl$static_init() {
    var state = JsonImpl$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonImpl);
    }
    JsonImpl$static_init_state = 0;
    try {
      Json$static_init();
    } catch ($p) {
      var reason = $p;
      JsonImpl$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonImpl$validateConfiguration($this) {
    if (equals($this.ks(), EmptySerializersModule()))
      return Unit$instance;
    var collector = new JsonSerializersModuleValidator($this.z18_1);
    $this.ks().v17(collector);
  }
  function JsonImpl(configuration, module_0) {
    JsonImpl$static_init();
    Json.call(this, configuration, module_0);
    JsonImpl$validateConfiguration(this);
  }
  function JsonClassDiscriminator() {
  }
  function JsonIgnoreUnknownKeys() {
  }
  function JsonNames() {
  }
  function JsonConfiguration(encodeDefaults, ignoreUnknownKeys, isLenient, allowStructuredMapKeys, prettyPrint, explicitNulls, prettyPrintIndent, coerceInputValues, useArrayPolymorphism, classDiscriminator, allowSpecialFloatingPointValues, useAlternativeNames, namingStrategy, decodeEnumsCaseInsensitive, allowTrailingComma, allowComments, classDiscriminatorMode, exceptionsWithDebugInfo, maxNestingDepth) {
    encodeDefaults = encodeDefaults === VOID ? false : encodeDefaults;
    ignoreUnknownKeys = ignoreUnknownKeys === VOID ? false : ignoreUnknownKeys;
    isLenient = isLenient === VOID ? false : isLenient;
    allowStructuredMapKeys = allowStructuredMapKeys === VOID ? false : allowStructuredMapKeys;
    prettyPrint = prettyPrint === VOID ? false : prettyPrint;
    explicitNulls = explicitNulls === VOID ? true : explicitNulls;
    prettyPrintIndent = prettyPrintIndent === VOID ? '    ' : prettyPrintIndent;
    coerceInputValues = coerceInputValues === VOID ? false : coerceInputValues;
    useArrayPolymorphism = useArrayPolymorphism === VOID ? false : useArrayPolymorphism;
    classDiscriminator = classDiscriminator === VOID ? 'type' : classDiscriminator;
    allowSpecialFloatingPointValues = allowSpecialFloatingPointValues === VOID ? false : allowSpecialFloatingPointValues;
    useAlternativeNames = useAlternativeNames === VOID ? true : useAlternativeNames;
    namingStrategy = namingStrategy === VOID ? null : namingStrategy;
    decodeEnumsCaseInsensitive = decodeEnumsCaseInsensitive === VOID ? false : decodeEnumsCaseInsensitive;
    allowTrailingComma = allowTrailingComma === VOID ? false : allowTrailingComma;
    allowComments = allowComments === VOID ? false : allowComments;
    classDiscriminatorMode = classDiscriminatorMode === VOID ? ClassDiscriminatorMode$POLYMORPHIC$getInstance() : classDiscriminatorMode;
    exceptionsWithDebugInfo = exceptionsWithDebugInfo === VOID ? true : exceptionsWithDebugInfo;
    maxNestingDepth = maxNestingDepth === VOID ? 400 : maxNestingDepth;
    this.q1a_1 = encodeDefaults;
    this.r1a_1 = ignoreUnknownKeys;
    this.s1a_1 = isLenient;
    this.t1a_1 = allowStructuredMapKeys;
    this.u1a_1 = prettyPrint;
    this.v1a_1 = explicitNulls;
    this.w1a_1 = prettyPrintIndent;
    this.x1a_1 = coerceInputValues;
    this.y1a_1 = useArrayPolymorphism;
    this.z1a_1 = classDiscriminator;
    this.a1b_1 = allowSpecialFloatingPointValues;
    this.b1b_1 = useAlternativeNames;
    this.c1b_1 = namingStrategy;
    this.d1b_1 = decodeEnumsCaseInsensitive;
    this.e1b_1 = allowTrailingComma;
    this.f1b_1 = allowComments;
    this.g1b_1 = classDiscriminatorMode;
    this.h1b_1 = exceptionsWithDebugInfo;
    this.i1b_1 = maxNestingDepth;
  }
  protoOf(JsonConfiguration).toString = function () {
    return 'JsonConfiguration(encodeDefaults=' + this.q1a_1 + ', ignoreUnknownKeys=' + this.r1a_1 + ', isLenient=' + this.s1a_1 + ', ' + ('allowStructuredMapKeys=' + this.t1a_1 + ', prettyPrint=' + this.u1a_1 + ', explicitNulls=' + this.v1a_1 + ', ') + ("prettyPrintIndent='" + this.w1a_1 + "', coerceInputValues=" + this.x1a_1 + ', useArrayPolymorphism=' + this.y1a_1 + ', ') + ("classDiscriminator='" + this.z1a_1 + "', allowSpecialFloatingPointValues=" + this.a1b_1 + ', ') + ('useAlternativeNames=' + this.b1b_1 + ', namingStrategy=' + toString_0(this.c1b_1) + ', decodeEnumsCaseInsensitive=' + this.d1b_1 + ', ') + ('allowTrailingComma=' + this.e1b_1 + ', allowComments=' + this.f1b_1 + ', classDiscriminatorMode=' + this.g1b_1.toString() + ', ') + ('exceptionsWithDebugInfo=' + this.h1b_1 + ', maxNestingDepth=' + this.i1b_1 + ')');
  };
  var ClassDiscriminatorMode$static_init_state;
  function ClassDiscriminatorMode$static_init() {
    var state = ClassDiscriminatorMode$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ClassDiscriminatorMode);
    }
    ClassDiscriminatorMode$static_init_state = 0;
    try {
      ClassDiscriminatorMode$NONE$instance = new ClassDiscriminatorMode('NONE', 0);
      ClassDiscriminatorMode$ALL_JSON_OBJECTS$instance = new ClassDiscriminatorMode('ALL_JSON_OBJECTS', 1);
      ClassDiscriminatorMode$POLYMORPHIC$instance = new ClassDiscriminatorMode('POLYMORPHIC', 2);
    } catch ($p) {
      var reason = $p;
      ClassDiscriminatorMode$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var ClassDiscriminatorMode$NONE$instance;
  var ClassDiscriminatorMode$ALL_JSON_OBJECTS$instance;
  var ClassDiscriminatorMode$POLYMORPHIC$instance;
  function ClassDiscriminatorMode$NONE$getInstance() {
    ClassDiscriminatorMode$static_init();
    return ClassDiscriminatorMode$NONE$instance;
  }
  function ClassDiscriminatorMode$ALL_JSON_OBJECTS$getInstance() {
    ClassDiscriminatorMode$static_init();
    return ClassDiscriminatorMode$ALL_JSON_OBJECTS$instance;
  }
  function ClassDiscriminatorMode$POLYMORPHIC$getInstance() {
    ClassDiscriminatorMode$static_init();
    return ClassDiscriminatorMode$POLYMORPHIC$instance;
  }
  function ClassDiscriminatorMode(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function JsonDecoder() {
  }
  function get_jsonUnquotedLiteralDescriptor() {
    _init_properties_JsonElement_kt__7cbdc2();
    return jsonUnquotedLiteralDescriptor;
  }
  var jsonUnquotedLiteralDescriptor;
  var JsonElement$Companion$instance;
  function JsonElement$Companion() {
  }
  function JsonElement() {
  }
  var JsonObject$Companion$instance;
  function JsonObject$Companion() {
  }
  function JsonObject(content) {
    JsonElement.call(this);
    this.m1b_1 = content;
  }
  protoOf(JsonObject).equals = function (other) {
    return equals(this.m1b_1, other);
  };
  protoOf(JsonObject).hashCode = function () {
    return hashCode(this.m1b_1);
  };
  protoOf(JsonObject).toString = function () {
    // Inline function 'kotlin.text.buildString' call
    var capacity = imul(this.m1b_1.d1(), 6);
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    this.l1b(this_0);
    return this_0.toString();
  };
  protoOf(JsonObject).l1b = function (builder) {
    builder.s(Char$__init__impl__fq95zl(123));
    var first = true;
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = this.m1b_1.l1().t();
    while (_iterator__ex2g4s.u()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.v();
      // Inline function 'kotlin.collections.component1' call
      var key = _destruct__k2r9zo.m1();
      // Inline function 'kotlin.collections.component2' call
      var value = _destruct__k2r9zo.n1();
      if (!first) {
        builder.s(Char$__init__impl__fq95zl(44));
      }
      first = false;
      printQuoted(builder, key);
      builder.s(Char$__init__impl__fq95zl(58));
      value.l1b(builder);
    }
    builder.s(Char$__init__impl__fq95zl(125));
  };
  protoOf(JsonObject).r = function () {
    return this.m1b_1.r();
  };
  protoOf(JsonObject).n1b = function (key) {
    return this.m1b_1.q2(key);
  };
  protoOf(JsonObject).q2 = function (key) {
    if (!(!(key == null) && typeof key === 'string'))
      return false;
    var tmp = ensureNotNull(key);
    return this.n1b(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(JsonObject).o1b = function (value) {
    return this.m1b_1.r2(value);
  };
  protoOf(JsonObject).r2 = function (value) {
    if (!(value instanceof JsonElement))
      return false;
    var tmp = ensureNotNull(value);
    return this.o1b(tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonObject).p1b = function (key) {
    return this.m1b_1.s2(key);
  };
  protoOf(JsonObject).s2 = function (key) {
    if (!(!(key == null) && typeof key === 'string'))
      return null;
    var tmp = ensureNotNull(key);
    return this.p1b(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(JsonObject).asJsReadonlyMapView = function () {
    return this.m1b_1.asJsReadonlyMapView();
  };
  protoOf(JsonObject).d1 = function () {
    return this.m1b_1.d1();
  };
  protoOf(JsonObject).t2 = function () {
    return this.m1b_1.t2();
  };
  protoOf(JsonObject).u2 = function () {
    return this.m1b_1.u2();
  };
  protoOf(JsonObject).l1 = function () {
    return this.m1b_1.l1();
  };
  function get_jsonObject(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof JsonObject ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      error(_this__u8e3s4, 'JsonObject');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  var JsonPrimitive$Companion$instance;
  function JsonPrimitive$Companion() {
  }
  function JsonPrimitive() {
    JsonElement.call(this);
  }
  protoOf(JsonPrimitive).toString = function () {
    return this.r1b();
  };
  protoOf(JsonPrimitive).l1b = function (builder) {
    builder.q(this.r1b());
  };
  function get_jsonPrimitive(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp0_elvis_lhs = _this__u8e3s4 instanceof JsonPrimitive ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      error(_this__u8e3s4, 'JsonPrimitive');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function get_intOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.exceptionToNull' call
    var tmp;
    try {
      tmp = parseLongImpl(_this__u8e3s4);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        tmp_0 = null;
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    var tmp0_elvis_lhs = tmp;
    var tmp_1;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp_1 = tmp0_elvis_lhs;
    }
    var result = tmp_1;
    // Inline function 'kotlin.ranges.contains' call
    var this_0 = numberRangeToNumber(-2147483648, 2147483647);
    if (!contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result))
      return null;
    return convertToInt(result);
  }
  function get_int(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.exceptionToNumberFormatException' call
    var tmp;
    try {
      tmp = parseLongImpl(_this__u8e3s4);
    } catch ($p) {
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        throw NumberFormatException$NumberFormatException_init_$Create$(e.e());
      } else {
        throw $p;
      }
    }
    var result = tmp;
    // Inline function 'kotlin.ranges.contains' call
    var this_0 = numberRangeToNumber(-2147483648, 2147483647);
    if (!contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result))
      throw NumberFormatException$NumberFormatException_init_$Create$(_this__u8e3s4.r1b() + ' is not an Int');
    return convertToInt(result);
  }
  function get_longOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.exceptionToNull' call
    var tmp;
    try {
      tmp = parseLongImpl(_this__u8e3s4);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        tmp_0 = null;
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  function get_long(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlinx.serialization.json.exceptionToNumberFormatException' call
    var tmp;
    try {
      tmp = parseLongImpl(_this__u8e3s4);
    } catch ($p) {
      if ($p instanceof JsonDecodingException) {
        var e = $p;
        throw NumberFormatException$NumberFormatException_init_$Create$(e.e());
      } else {
        throw $p;
      }
    }
    return tmp;
  }
  function get_floatOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlin.text.toFloatOrNull' call
    var this_0 = _this__u8e3s4.r1b();
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return toDoubleOrNull(this_0);
  }
  function get_float(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    // Inline function 'kotlin.text.toFloat' call
    var this_0 = _this__u8e3s4.r1b();
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return toDouble(this_0);
  }
  function get_doubleOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toDoubleOrNull(_this__u8e3s4.r1b());
  }
  function get_double(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toDouble(_this__u8e3s4.r1b());
  }
  function get_booleanOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return toBooleanStrictOrNull_0(_this__u8e3s4.r1b());
  }
  function get_boolean(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp0_elvis_lhs = toBooleanStrictOrNull_0(_this__u8e3s4.r1b());
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException$IllegalStateException_init_$Create$(_this__u8e3s4.toString() + ' does not represent a Boolean');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  var JsonArray$Companion$instance;
  function JsonArray$Companion() {
  }
  function JsonArray(content) {
    JsonElement.call(this);
    this.t1b_1 = content;
  }
  protoOf(JsonArray).equals = function (other) {
    return equals(this.t1b_1, other);
  };
  protoOf(JsonArray).hashCode = function () {
    return hashCode(this.t1b_1);
  };
  protoOf(JsonArray).toString = function () {
    // Inline function 'kotlin.text.buildString' call
    var capacity = imul(this.t1b_1.d1() + 1 | 0, 2);
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    this.l1b(this_0);
    return this_0.toString();
  };
  protoOf(JsonArray).l1b = function (builder) {
    builder.s(Char$__init__impl__fq95zl(91));
    var first = true;
    var _iterator__ex2g4s = this.t1b_1.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      if (!first) {
        builder.s(Char$__init__impl__fq95zl(44));
      }
      first = false;
      element.l1b(builder);
    }
    builder.s(Char$__init__impl__fq95zl(93));
  };
  protoOf(JsonArray).r = function () {
    return this.t1b_1.r();
  };
  protoOf(JsonArray).u1b = function (element) {
    return this.t1b_1.i2(element);
  };
  protoOf(JsonArray).i2 = function (element) {
    if (!(element instanceof JsonElement))
      return false;
    var tmp = ensureNotNull(element);
    return this.u1b(tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonArray).t = function () {
    return this.t1b_1.t();
  };
  protoOf(JsonArray).v1b = function (elements) {
    return this.t1b_1.j2(elements);
  };
  protoOf(JsonArray).j2 = function (elements) {
    return this.v1b(elements);
  };
  protoOf(JsonArray).i1 = function (index) {
    return this.t1b_1.i1(index);
  };
  protoOf(JsonArray).w1b = function (element) {
    return this.t1b_1.l2(element);
  };
  protoOf(JsonArray).l2 = function (element) {
    if (!(element instanceof JsonElement))
      return -1;
    var tmp = ensureNotNull(element);
    return this.w1b(tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonArray).x1b = function (element) {
    return this.t1b_1.m2(element);
  };
  protoOf(JsonArray).m2 = function (element) {
    if (!(element instanceof JsonElement))
      return -1;
    var tmp = ensureNotNull(element);
    return this.x1b(tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonArray).n2 = function () {
    return this.t1b_1.n2();
  };
  protoOf(JsonArray).j1 = function (index) {
    return this.t1b_1.j1(index);
  };
  protoOf(JsonArray).o2 = function (fromIndex, toIndex) {
    return this.t1b_1.o2(fromIndex, toIndex);
  };
  protoOf(JsonArray).asJsReadonlyArrayView = function () {
    return this.t1b_1.asJsReadonlyArrayView();
  };
  protoOf(JsonArray).d1 = function () {
    return this.t1b_1.d1();
  };
  function error(_this__u8e3s4, element) {
    _init_properties_JsonElement_kt__7cbdc2();
    throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Element ' + toString(getKClassFromExpression(_this__u8e3s4)) + ' is not a ' + element);
  }
  function parseLongImpl(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    return StringJsonLexer_0(Json$Default$getInstance(), _this__u8e3s4.r1b()).y1b();
  }
  var JsonNull$instance;
  function JsonNull$getInstance() {
    if (JsonNull$instance == null)
      new JsonNull();
    return JsonNull$instance;
  }
  function JsonNull() {
    JsonNull$instance = this;
    JsonPrimitive.call(this);
    this.z1b_1 = 'null';
  }
  protoOf(JsonNull).q1b = function () {
    return false;
  };
  protoOf(JsonNull).r1b = function () {
    return this.z1b_1;
  };
  protoOf(JsonNull).a1c = function () {
    return JsonNullSerializer$getInstance();
  };
  protoOf(JsonNull).g10 = function (typeParamsSerializers) {
    return this.a1c();
  };
  function JsonLiteral(body, isString, coerceToInlineType) {
    coerceToInlineType = coerceToInlineType === VOID ? null : coerceToInlineType;
    JsonPrimitive.call(this);
    this.b1c_1 = isString;
    this.c1c_1 = coerceToInlineType;
    this.d1c_1 = toString(body);
    if (!(this.c1c_1 == null)) {
      // Inline function 'kotlin.require' call
      // Inline function 'kotlin.require' call
      if (!this.c1c_1.dq()) {
        var message = 'Failed requirement.';
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
    }
  }
  protoOf(JsonLiteral).q1b = function () {
    return this.b1c_1;
  };
  protoOf(JsonLiteral).r1b = function () {
    return this.d1c_1;
  };
  protoOf(JsonLiteral).toString = function () {
    var tmp;
    if (this.b1c_1) {
      // Inline function 'kotlin.text.buildString' call
      var capacity = this.d1c_1.length + 2 | 0;
      // Inline function 'kotlin.apply' call
      var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
      printQuoted(this_0, this.d1c_1);
      tmp = this_0.toString();
    } else {
      tmp = this.d1c_1;
    }
    return tmp;
  };
  protoOf(JsonLiteral).l1b = function (builder) {
    if (this.b1c_1) {
      printQuoted(builder, this.d1c_1);
    } else {
      builder.q(this.d1c_1);
    }
  };
  protoOf(JsonLiteral).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof JsonLiteral))
      THROW_CCE();
    if (!(this.b1c_1 === other.b1c_1))
      return false;
    if (!(this.d1c_1 === other.d1c_1))
      return false;
    return true;
  };
  protoOf(JsonLiteral).hashCode = function () {
    var result = getBooleanHashCode(this.b1c_1);
    result = imul(31, result) + getStringHashCode(this.d1c_1) | 0;
    return result;
  };
  function get_contentOrNull(_this__u8e3s4) {
    _init_properties_JsonElement_kt__7cbdc2();
    var tmp;
    if (_this__u8e3s4 instanceof JsonNull) {
      tmp = null;
    } else {
      tmp = _this__u8e3s4.r1b();
    }
    return tmp;
  }
  function JsonPrimitive_0(value) {
    _init_properties_JsonElement_kt__7cbdc2();
    if (value == null)
      return JsonNull$getInstance();
    return new JsonLiteral(value, true);
  }
  var properties_initialized_JsonElement_kt_abxy8s;
  function _init_properties_JsonElement_kt__7cbdc2() {
    var state = properties_initialized_JsonElement_kt_abxy8s;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_JsonElement_kt_abxy8s = 0;
    try {
      jsonUnquotedLiteralDescriptor = InlinePrimitiveDescriptor('kotlinx.serialization.json.JsonUnquotedLiteral', serializer(StringCompanionObject$instance));
    } catch ($p) {
      var reason = $p;
      properties_initialized_JsonElement_kt_abxy8s = 2;
      staticInitializationFailure(reason);
    }
  }
  var JsonElementSerializer$instance;
  function JsonElementSerializer$getInstance() {
    if (JsonElementSerializer$instance == null)
      new JsonElementSerializer();
    return JsonElementSerializer$instance;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda($this$buildSerialDescriptor) {
    $this$buildSerialDescriptor.hp('JsonPrimitive', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda));
    $this$buildSerialDescriptor.hp('JsonNull', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_0));
    $this$buildSerialDescriptor.hp('JsonLiteral', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_1));
    $this$buildSerialDescriptor.hp('JsonObject', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_2));
    $this$buildSerialDescriptor.hp('JsonArray', defer(JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_3));
    return Unit$instance;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda() {
    return JsonPrimitiveSerializer$getInstance().e1c_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_0() {
    return JsonNullSerializer$getInstance().f1c_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_1() {
    return JsonLiteralSerializer$getInstance().g1c_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_2() {
    return JsonObjectSerializer$getInstance().h1c_1;
  }
  function JsonElementSerializer$JsonElementSerializer$descriptor$lambda$lambda_3() {
    return JsonArraySerializer$getInstance().i1c_1;
  }
  function JsonElementSerializer() {
    JsonElementSerializer$instance = this;
    var tmp = PolymorphicKind$SEALED$getInstance();
    this.j1c_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonElement', tmp, [], JsonElementSerializer$JsonElementSerializer$descriptor$lambda);
  }
  protoOf(JsonElementSerializer).to = function () {
    return this.j1c_1;
  };
  protoOf(JsonElementSerializer).k1c = function (encoder, value) {
    verify(encoder);
    if (value instanceof JsonPrimitive) {
      encoder.nt(JsonPrimitiveSerializer$getInstance(), value);
    } else {
      if (value instanceof JsonObject) {
        encoder.nt(JsonObjectSerializer$getInstance(), value);
      } else {
        if (value instanceof JsonArray) {
          encoder.nt(JsonArraySerializer$getInstance(), value);
        } else {
          noWhenBranchMatchedException();
        }
      }
    }
  };
  protoOf(JsonElementSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.k1c(encoder, tmp instanceof JsonElement ? tmp : THROW_CCE());
  };
  protoOf(JsonElementSerializer).vo = function (decoder) {
    var input = asJsonDecoder(decoder);
    return input.k1b();
  };
  var JsonObjectSerializer$JsonObjectDescriptor$instance;
  function JsonObjectSerializer$JsonObjectDescriptor$getInstance() {
    if (JsonObjectSerializer$JsonObjectDescriptor$instance == null)
      new JsonObjectSerializer$JsonObjectDescriptor();
    return JsonObjectSerializer$JsonObjectDescriptor$instance;
  }
  var JsonObjectSerializer$instance;
  function JsonObjectSerializer$getInstance() {
    if (JsonObjectSerializer$instance == null)
      new JsonObjectSerializer();
    return JsonObjectSerializer$instance;
  }
  function JsonObjectSerializer$JsonObjectDescriptor() {
    JsonObjectSerializer$JsonObjectDescriptor$instance = this;
    this.l1c_1 = MapSerializer(serializer(StringCompanionObject$instance), JsonElementSerializer$getInstance()).to();
    this.m1c_1 = 'kotlinx.serialization.json.JsonObject';
  }
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).bq = function () {
    return this.m1c_1;
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).gq = function (index) {
    return this.l1c_1.gq(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).hq = function (name) {
    return this.l1c_1.hq(name);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).iq = function (index) {
    return this.l1c_1.iq(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).jq = function (index) {
    return this.l1c_1.jq(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).kq = function (index) {
    return this.l1c_1.kq(index);
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).cq = function () {
    return this.l1c_1.cq();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).up = function () {
    return this.l1c_1.up();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).dq = function () {
    return this.l1c_1.dq();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).eq = function () {
    return this.l1c_1.eq();
  };
  protoOf(JsonObjectSerializer$JsonObjectDescriptor).fq = function () {
    return this.l1c_1.fq();
  };
  function JsonObjectSerializer() {
    JsonObjectSerializer$instance = this;
    this.h1c_1 = JsonObjectSerializer$JsonObjectDescriptor$getInstance();
  }
  protoOf(JsonObjectSerializer).to = function () {
    return this.h1c_1;
  };
  protoOf(JsonObjectSerializer).n1c = function (encoder, value) {
    verify(encoder);
    MapSerializer(serializer(StringCompanionObject$instance), JsonElementSerializer$getInstance()).uo(encoder, value);
  };
  protoOf(JsonObjectSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.n1c(encoder, tmp instanceof JsonObject ? tmp : THROW_CCE());
  };
  protoOf(JsonObjectSerializer).vo = function (decoder) {
    verify_0(decoder);
    return new JsonObject(MapSerializer(serializer(StringCompanionObject$instance), JsonElementSerializer$getInstance()).vo(decoder));
  };
  var JsonPrimitiveSerializer$instance;
  function JsonPrimitiveSerializer$getInstance() {
    if (JsonPrimitiveSerializer$instance == null)
      new JsonPrimitiveSerializer();
    return JsonPrimitiveSerializer$instance;
  }
  function JsonPrimitiveSerializer() {
    JsonPrimitiveSerializer$instance = this;
    this.e1c_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonPrimitive', PrimitiveKind$STRING$getInstance(), []);
  }
  protoOf(JsonPrimitiveSerializer).to = function () {
    return this.e1c_1;
  };
  protoOf(JsonPrimitiveSerializer).o1c = function (encoder, value) {
    verify(encoder);
    var tmp;
    if (value instanceof JsonNull) {
      encoder.nt(JsonNullSerializer$getInstance(), JsonNull$getInstance());
      tmp = Unit$instance;
    } else {
      var tmp_0 = JsonLiteralSerializer$getInstance();
      encoder.nt(tmp_0, value instanceof JsonLiteral ? value : THROW_CCE());
      tmp = Unit$instance;
    }
    return tmp;
  };
  protoOf(JsonPrimitiveSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.o1c(encoder, tmp instanceof JsonPrimitive ? tmp : THROW_CCE());
  };
  protoOf(JsonPrimitiveSerializer).vo = function (decoder) {
    var jsonDecoder = asJsonDecoder(decoder);
    var result = jsonDecoder.k1b();
    if (!(result instanceof JsonPrimitive)) {
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var shortMessage = 'Unexpected JSON element, expected JsonPrimitive, had ' + toString(getKClassFromExpression(result));
      var tmp;
      if (jsonDecoder.j1b().z18_1.h1b_1) {
        var tmp$ret$3 = toString(result);
        tmp = toString(minify(tmp$ret$3));
      } else {
        tmp = null;
      }
      var inputValue = tmp;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue), shortMessage, -1, null, inputValue, null);
    }
    return result;
  };
  var JsonArraySerializer$JsonArrayDescriptor$instance;
  function JsonArraySerializer$JsonArrayDescriptor$getInstance() {
    if (JsonArraySerializer$JsonArrayDescriptor$instance == null)
      new JsonArraySerializer$JsonArrayDescriptor();
    return JsonArraySerializer$JsonArrayDescriptor$instance;
  }
  var JsonArraySerializer$instance;
  function JsonArraySerializer$getInstance() {
    if (JsonArraySerializer$instance == null)
      new JsonArraySerializer();
    return JsonArraySerializer$instance;
  }
  function JsonArraySerializer$JsonArrayDescriptor() {
    JsonArraySerializer$JsonArrayDescriptor$instance = this;
    this.p1c_1 = ListSerializer(JsonElementSerializer$getInstance()).to();
    this.q1c_1 = 'kotlinx.serialization.json.JsonArray';
  }
  protoOf(JsonArraySerializer$JsonArrayDescriptor).bq = function () {
    return this.q1c_1;
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).gq = function (index) {
    return this.p1c_1.gq(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).hq = function (name) {
    return this.p1c_1.hq(name);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).iq = function (index) {
    return this.p1c_1.iq(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).jq = function (index) {
    return this.p1c_1.jq(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).kq = function (index) {
    return this.p1c_1.kq(index);
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).cq = function () {
    return this.p1c_1.cq();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).up = function () {
    return this.p1c_1.up();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).dq = function () {
    return this.p1c_1.dq();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).eq = function () {
    return this.p1c_1.eq();
  };
  protoOf(JsonArraySerializer$JsonArrayDescriptor).fq = function () {
    return this.p1c_1.fq();
  };
  function JsonArraySerializer() {
    JsonArraySerializer$instance = this;
    this.i1c_1 = JsonArraySerializer$JsonArrayDescriptor$getInstance();
  }
  protoOf(JsonArraySerializer).to = function () {
    return this.i1c_1;
  };
  protoOf(JsonArraySerializer).r1c = function (encoder, value) {
    verify(encoder);
    ListSerializer(JsonElementSerializer$getInstance()).uo(encoder, value);
  };
  protoOf(JsonArraySerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.r1c(encoder, tmp instanceof JsonArray ? tmp : THROW_CCE());
  };
  protoOf(JsonArraySerializer).vo = function (decoder) {
    verify_0(decoder);
    return new JsonArray(ListSerializer(JsonElementSerializer$getInstance()).vo(decoder));
  };
  function defer(deferred) {
    return new defer$1(deferred);
  }
  var JsonNullSerializer$instance;
  function JsonNullSerializer$getInstance() {
    if (JsonNullSerializer$instance == null)
      new JsonNullSerializer();
    return JsonNullSerializer$instance;
  }
  function JsonNullSerializer() {
    JsonNullSerializer$instance = this;
    this.f1c_1 = buildSerialDescriptor('kotlinx.serialization.json.JsonNull', SerialKind$ENUM$getInstance(), []);
  }
  protoOf(JsonNullSerializer).to = function () {
    return this.f1c_1;
  };
  protoOf(JsonNullSerializer).s1c = function (encoder, value) {
    verify(encoder);
    encoder.qs();
  };
  protoOf(JsonNullSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.s1c(encoder, tmp instanceof JsonNull ? tmp : THROW_CCE());
  };
  protoOf(JsonNullSerializer).vo = function (decoder) {
    verify_0(decoder);
    if (decoder.gr()) {
      throw decodingExceptionOf("Expected 'null' literal");
    }
    decoder.hr();
    return JsonNull$getInstance();
  };
  var JsonLiteralSerializer$instance;
  function JsonLiteralSerializer$getInstance() {
    if (JsonLiteralSerializer$instance == null)
      new JsonLiteralSerializer();
    return JsonLiteralSerializer$instance;
  }
  function JsonLiteralSerializer() {
    JsonLiteralSerializer$instance = this;
    this.g1c_1 = PrimitiveSerialDescriptor('kotlinx.serialization.json.JsonLiteral', PrimitiveKind$STRING$getInstance());
  }
  protoOf(JsonLiteralSerializer).to = function () {
    return this.g1c_1;
  };
  protoOf(JsonLiteralSerializer).t1c = function (encoder, value) {
    verify(encoder);
    if (value.b1c_1) {
      return encoder.zs(value.d1c_1);
    }
    if (!(value.c1c_1 == null)) {
      return encoder.bt(value.c1c_1).zs(value.d1c_1);
    }
    var tmp0_safe_receiver = toLongOrNull(value.d1c_1);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return encoder.vs(tmp0_safe_receiver);
    }
    var tmp1_safe_receiver = toULongOrNull(value.d1c_1);
    var tmp = tmp1_safe_receiver;
    if ((tmp == null ? null : new ULong(tmp)) == null)
      null;
    else {
      var tmp_0 = tmp1_safe_receiver;
      // Inline function 'kotlin.let' call
      var it = (tmp_0 == null ? null : new ULong(tmp_0)).fo_1;
      var tmp_1 = encoder.bt(serializer_0(ULong$Companion$getInstance()).to());
      // Inline function 'kotlin.ULong.toLong' call
      var tmp$ret$4 = ULong$__get_data__impl__cmi1vp(it);
      tmp_1.vs(tmp$ret$4);
      return Unit$instance;
    }
    var tmp2_safe_receiver = toDoubleOrNull(value.d1c_1);
    if (tmp2_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return encoder.xs(tmp2_safe_receiver);
    }
    var tmp3_safe_receiver = toBooleanStrictOrNull(value.d1c_1);
    if (tmp3_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return encoder.rs(tmp3_safe_receiver);
    }
    encoder.zs(value.d1c_1);
  };
  protoOf(JsonLiteralSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.t1c(encoder, tmp instanceof JsonLiteral ? tmp : THROW_CCE());
  };
  protoOf(JsonLiteralSerializer).vo = function (decoder) {
    var jsonDecoder = asJsonDecoder(decoder);
    var result = jsonDecoder.k1b();
    if (!(result instanceof JsonLiteral)) {
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var shortMessage = 'Unexpected JSON element, expected JsonLiteral, had ' + toString(getKClassFromExpression(result));
      var tmp;
      if (jsonDecoder.j1b().z18_1.h1b_1) {
        var tmp$ret$3 = toString(result);
        tmp = toString(minify(tmp$ret$3));
      } else {
        tmp = null;
      }
      var inputValue = tmp;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue), shortMessage, -1, null, inputValue, null);
    }
    return result;
  };
  function verify(encoder) {
    asJsonEncoder(encoder);
  }
  function asJsonDecoder(_this__u8e3s4) {
    var tmp0_elvis_lhs = isInterface(_this__u8e3s4, JsonDecoder) ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException$IllegalStateException_init_$Create$('This serializer can be used only with Json format.' + ('Expected Decoder to be JsonDecoder, got ' + toString(getKClassFromExpression(_this__u8e3s4))));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function verify_0(decoder) {
    asJsonDecoder(decoder);
  }
  function asJsonEncoder(_this__u8e3s4) {
    var tmp0_elvis_lhs = isInterface(_this__u8e3s4, JsonEncoder) ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalStateException$IllegalStateException_init_$Create$('This serializer can be used only with Json format.' + ('Expected Encoder to be JsonEncoder, got ' + toString(getKClassFromExpression(_this__u8e3s4))));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function _no_name_provided_$_get_original__fd135h($this) {
    var tmp0 = $this.u1c_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('original', 1, tmp, _no_name_provided_$defer$o$_get_original_$ref_93zap7(), null);
    return tmp0.n1();
  }
  function _no_name_provided_$defer$o$_get_original_$ref_93zap7() {
    return constructCallableReference(function (p0) {
      return _no_name_provided_$_get_original__fd135h(p0);
    }, 1, 0, 9);
  }
  function defer$1($deferred) {
    this.u1c_1 = lazy($deferred);
  }
  protoOf(defer$1).bq = function () {
    return _no_name_provided_$_get_original__fd135h(this).bq();
  };
  protoOf(defer$1).cq = function () {
    return _no_name_provided_$_get_original__fd135h(this).cq();
  };
  protoOf(defer$1).eq = function () {
    return _no_name_provided_$_get_original__fd135h(this).eq();
  };
  protoOf(defer$1).gq = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).gq(index);
  };
  protoOf(defer$1).hq = function (name) {
    return _no_name_provided_$_get_original__fd135h(this).hq(name);
  };
  protoOf(defer$1).iq = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).iq(index);
  };
  protoOf(defer$1).jq = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).jq(index);
  };
  protoOf(defer$1).kq = function (index) {
    return _no_name_provided_$_get_original__fd135h(this).kq(index);
  };
  function JsonEncoder() {
  }
  function JsonDecodingException(fullMessage, shortMessage, offset, path, input, hint) {
    JsonException.call(this, fullMessage);
    captureStack(this, JsonDecodingException);
    this.x1c_1 = shortMessage;
    this.y1c_1 = offset;
    this.z1c_1 = path;
    this.a1d_1 = input;
    this.b1d_1 = hint;
  }
  function JsonException(message) {
    SerializationException$SerializationException_init_$Init$(message, this);
    captureStack(this, JsonException);
    this.s1b_1 = message;
    delete this.message;
  }
  protoOf(JsonException).e = function () {
    return this.s1b_1;
  };
  function JsonEncodingException(shortMessage, classSerialName, hint) {
    classSerialName = classSerialName === VOID ? null : classSerialName;
    hint = hint === VOID ? null : hint;
    JsonException.call(this, formatEncodingException(shortMessage, hint));
    captureStack(this, JsonEncodingException);
    this.d1d_1 = shortMessage;
    this.e1d_1 = classSerialName;
    this.f1d_1 = hint;
  }
  var JsonNamingStrategy$Builtins$instance;
  function JsonNamingStrategy$Builtins$getInstance() {
    JsonNamingStrategy$static_init();
    return JsonNamingStrategy$Builtins$instance;
  }
  function JsonNamingStrategy$Builtins$convertCamelCase($this, serialName, delimiter) {
    // Inline function 'kotlin.text.buildString' call
    var capacity = imul(serialName.length, 2);
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$(capacity);
    var bufferedChar = null;
    var previousUpperCharsCount = 0;
    // Inline function 'kotlin.text.forEach' call
    var inductionVariable = 0;
    while (inductionVariable < charSequenceLength(serialName)) {
      var element = charSequenceGet(serialName, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      if (isUpperCase(element)) {
        var tmp;
        var tmp_0;
        if (previousUpperCharsCount === 0) {
          // Inline function 'kotlin.text.isNotEmpty' call
          tmp_0 = charSequenceLength(this_0) > 0;
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp = !(last(this_0) === delimiter);
        } else {
          tmp = false;
        }
        if (tmp) {
          this_0.s(delimiter);
        }
        var tmp0_safe_receiver = bufferedChar;
        var tmp_1 = tmp0_safe_receiver;
        if ((tmp_1 == null ? null : new Char(tmp_1)) == null)
          null;
        else {
          var tmp_2 = tmp0_safe_receiver;
          // Inline function 'kotlin.let' call
          var p0 = (tmp_2 == null ? null : new Char(tmp_2)).w1_1;
          this_0.s(p0);
        }
        previousUpperCharsCount = previousUpperCharsCount + 1 | 0;
        // Inline function 'kotlin.text.lowercaseChar' call
        // Inline function 'kotlin.text.lowercase' call
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        var tmp$ret$9 = toString_1(element).toLowerCase();
        bufferedChar = charCodeAt(tmp$ret$9, 0);
      } else {
        var tmp_3 = bufferedChar;
        if (!((tmp_3 == null ? null : new Char(tmp_3)) == null)) {
          if (previousUpperCharsCount > 1 && isLetter(element)) {
            this_0.s(delimiter);
          }
          this_0.s(bufferedChar);
          previousUpperCharsCount = 0;
          bufferedChar = null;
        }
        this_0.s(element);
      }
    }
    var tmp_4 = bufferedChar;
    if (!((tmp_4 == null ? null : new Char(tmp_4)) == null)) {
      this_0.s(bufferedChar);
    }
    return this_0.toString();
  }
  function JsonNamingStrategy$Builtins$SnakeCase$1() {
  }
  protoOf(JsonNamingStrategy$Builtins$SnakeCase$1).g1d = function (descriptor, elementIndex, serialName) {
    return JsonNamingStrategy$Builtins$convertCamelCase(JsonNamingStrategy$Builtins$getInstance(), serialName, Char$__init__impl__fq95zl(95));
  };
  protoOf(JsonNamingStrategy$Builtins$SnakeCase$1).toString = function () {
    return 'kotlinx.serialization.json.JsonNamingStrategy.SnakeCase';
  };
  function JsonNamingStrategy$Builtins$KebabCase$1() {
  }
  protoOf(JsonNamingStrategy$Builtins$KebabCase$1).g1d = function (descriptor, elementIndex, serialName) {
    return JsonNamingStrategy$Builtins$convertCamelCase(JsonNamingStrategy$Builtins$getInstance(), serialName, Char$__init__impl__fq95zl(45));
  };
  protoOf(JsonNamingStrategy$Builtins$KebabCase$1).toString = function () {
    return 'kotlinx.serialization.json.JsonNamingStrategy.KebabCase';
  };
  var JsonNamingStrategy$static_init_state;
  function JsonNamingStrategy$static_init() {
    var state = JsonNamingStrategy$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonNamingStrategy);
    }
    JsonNamingStrategy$static_init_state = 0;
    try {
      if (JsonNamingStrategy$Builtins$instance == null)
        new JsonNamingStrategy$Builtins();
    } catch ($p) {
      var reason = $p;
      JsonNamingStrategy$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonNamingStrategy$Builtins() {
    JsonNamingStrategy$Builtins$instance = this;
    this.h1d_1 = new JsonNamingStrategy$Builtins$SnakeCase$1();
    this.i1d_1 = new JsonNamingStrategy$Builtins$KebabCase$1();
  }
  function JsonNamingStrategy() {
  }
  function Composer(writer) {
    this.j1d_1 = writer;
    this.k1d_1 = true;
  }
  protoOf(Composer).l1d = function () {
    this.k1d_1 = true;
  };
  protoOf(Composer).m1d = function () {
    return Unit$instance;
  };
  protoOf(Composer).n1d = function () {
    this.k1d_1 = false;
  };
  protoOf(Composer).o1d = function () {
    this.k1d_1 = false;
  };
  protoOf(Composer).p1d = function () {
    return Unit$instance;
  };
  protoOf(Composer).q1d = function (v) {
    return this.j1d_1.r1d(v);
  };
  protoOf(Composer).s1d = function (v) {
    return this.j1d_1.t1d(v);
  };
  protoOf(Composer).u1d = function (v) {
    return this.j1d_1.t1d(v.toString());
  };
  protoOf(Composer).v1d = function (v) {
    return this.j1d_1.t1d(v.toString());
  };
  protoOf(Composer).w1d = function (v) {
    return this.j1d_1.x1d(fromInt(v));
  };
  protoOf(Composer).y1d = function (v) {
    return this.j1d_1.x1d(fromInt(v));
  };
  protoOf(Composer).z1d = function (v) {
    return this.j1d_1.x1d(fromInt(v));
  };
  protoOf(Composer).a1e = function (v) {
    return this.j1d_1.x1d(v);
  };
  protoOf(Composer).b1e = function (v) {
    return this.j1d_1.t1d(v.toString());
  };
  protoOf(Composer).c1e = function (value) {
    return this.j1d_1.d1e(value);
  };
  function Composer_0(sb, json) {
    return json.z18_1.u1a_1 ? new ComposerWithPrettyPrint(sb, json) : new Composer(sb);
  }
  function ComposerForUnsignedNumbers(writer, forceQuoting) {
    Composer.call(this, writer);
    this.g1e_1 = forceQuoting;
  }
  protoOf(ComposerForUnsignedNumbers).z1d = function (v) {
    if (this.g1e_1) {
      // Inline function 'kotlin.toUInt' call
      var tmp$ret$0 = UInt$__init__impl__unqkj9(v);
      this.c1e(UInt$toString_impl_7thbfb(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toUInt' call
      var tmp$ret$1 = UInt$__init__impl__unqkj9(v);
      this.s1d(UInt$toString_impl_7thbfb(tmp$ret$1));
    }
  };
  protoOf(ComposerForUnsignedNumbers).a1e = function (v) {
    if (this.g1e_1) {
      // Inline function 'kotlin.toULong' call
      var tmp$ret$0 = ULong$__init__impl__fjierw(v);
      this.c1e(ULong$toString_impl_7aquc2(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toULong' call
      var tmp$ret$1 = ULong$__init__impl__fjierw(v);
      this.s1d(ULong$toString_impl_7aquc2(tmp$ret$1));
    }
  };
  protoOf(ComposerForUnsignedNumbers).w1d = function (v) {
    if (this.g1e_1) {
      // Inline function 'kotlin.toUByte' call
      var tmp$ret$0 = UByte$__init__impl__jlrdug(v);
      this.c1e(UByte$toString_impl_38hv9i(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toUByte' call
      var tmp$ret$1 = UByte$__init__impl__jlrdug(v);
      this.s1d(UByte$toString_impl_38hv9i(tmp$ret$1));
    }
  };
  protoOf(ComposerForUnsignedNumbers).y1d = function (v) {
    if (this.g1e_1) {
      // Inline function 'kotlin.toUShort' call
      var tmp$ret$0 = UShort$__init__impl__7pn4oy(v);
      this.c1e(UShort$toString_impl_f4m4f0(tmp$ret$0));
    } else {
      // Inline function 'kotlin.toUShort' call
      var tmp$ret$1 = UShort$__init__impl__7pn4oy(v);
      this.s1d(UShort$toString_impl_f4m4f0(tmp$ret$1));
    }
  };
  function ComposerForUnquotedLiterals(writer, forceQuoting) {
    Composer.call(this, writer);
    this.j1e_1 = forceQuoting;
  }
  protoOf(ComposerForUnquotedLiterals).c1e = function (value) {
    if (this.j1e_1) {
      protoOf(Composer).c1e.call(this, value);
    } else {
      protoOf(Composer).s1d.call(this, value);
    }
  };
  function ComposerWithPrettyPrint(writer, json) {
    Composer.call(this, writer);
    this.m1e_1 = json;
    this.n1e_1 = 0;
  }
  protoOf(ComposerWithPrettyPrint).l1d = function () {
    this.k1d_1 = true;
    this.n1e_1 = this.n1e_1 + 1 | 0;
  };
  protoOf(ComposerWithPrettyPrint).m1d = function () {
    this.n1e_1 = this.n1e_1 - 1 | 0;
  };
  protoOf(ComposerWithPrettyPrint).n1d = function () {
    this.k1d_1 = false;
    this.s1d('\n');
    // Inline function 'kotlin.repeat' call
    var times = this.n1e_1;
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.s1d(this.m1e_1.z18_1.w1a_1);
      }
       while (inductionVariable < times);
  };
  protoOf(ComposerWithPrettyPrint).o1d = function () {
    if (this.k1d_1)
      this.k1d_1 = false;
    else {
      this.n1d();
    }
  };
  protoOf(ComposerWithPrettyPrint).p1d = function () {
    this.q1d(Char$__init__impl__fq95zl(32));
  };
  function JsonElementMarker$readIfAbsent($this, descriptor, index) {
    $this.p1e_1 = (!descriptor.kq(index) && descriptor.jq(index).up());
    return $this.p1e_1;
  }
  function JsonElementMarker$JsonElementMarker$readIfAbsent$ref(p0) {
    return constructCallableReference(function (p0_0, p1) {
      var tmp0 = p0;
      return JsonElementMarker$readIfAbsent(tmp0, p0_0, p1);
    }, 2, 0, 10, 'readIfAbsent', [p0]);
  }
  function JsonElementMarker(descriptor) {
    this.o1e_1 = new ElementMarker(descriptor, JsonElementMarker$JsonElementMarker$readIfAbsent$ref(this));
    this.p1e_1 = false;
  }
  protoOf(JsonElementMarker).q1e = function (index) {
    this.o1e_1.wx(index);
  };
  protoOf(JsonElementMarker).r1e = function () {
    return this.o1e_1.xx();
  };
  function minify(_this__u8e3s4, offset) {
    offset = offset === VOID ? -1 : offset;
    if (charSequenceLength(_this__u8e3s4) < 200)
      return _this__u8e3s4;
    if (offset === -1) {
      var start = charSequenceLength(_this__u8e3s4) - 60 | 0;
      if (start <= 0)
        return _this__u8e3s4;
      // Inline function 'kotlin.text.substring' call
      var endIndex = charSequenceLength(_this__u8e3s4);
      return '.....' + toString(charSequenceSubSequence(_this__u8e3s4, start, endIndex));
    }
    var start_0 = offset - 30 | 0;
    var end = offset + 30 | 0;
    var prefix = start_0 <= 0 ? '' : '.....';
    var suffix = end >= charSequenceLength(_this__u8e3s4) ? '' : '.....';
    var tmp2 = coerceAtLeast(start_0, 0);
    // Inline function 'kotlin.text.substring' call
    var endIndex_0 = coerceAtMost(end, charSequenceLength(_this__u8e3s4));
    return prefix + toString(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex_0)) + suffix;
  }
  function access$formatDecodingException$tJsonExceptionsKt(offset, shortMessage, path, hint, input) {
    return formatDecodingException(offset, shortMessage, path, hint, input);
  }
  function decodingExceptionOf(shortMessage, hint) {
    hint = hint === VOID ? null : hint;
    return new JsonDecodingException(formatDecodingException(-1, shortMessage, null, hint, null), shortMessage, -1, null, null, hint);
  }
  function formatDecodingException(offset, shortMessage, path, hint, input) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    if (offset >= 0) {
      this_0.q('Unexpected JSON token at offset ' + offset + ': ');
    }
    this_0.q(shortMessage);
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (!(path == null || isBlank(path))) {
      this_0.q(' at path: ');
      this_0.q(path);
    }
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (!(hint == null || isBlank(hint))) {
      this_0.q('\n' + hint);
    }
    if (!(input == null)) {
      this_0.q('\nJSON input: ');
      this_0.q(input);
    }
    return this_0.toString();
  }
  function invalidTrailingComma(_this__u8e3s4, entity) {
    entity = entity === VOID ? 'object' : entity;
    _this__u8e3s4.s1e('Trailing comma before the end of JSON ' + entity, _this__u8e3s4.q19_1 - 1 | 0, "Trailing commas are non-complaint JSON and not allowed by default. Use 'allowTrailingComma = true' in 'Json {}' builder to support them.");
  }
  function throwInvalidFloatingPointDecoded(_this__u8e3s4, result) {
    _this__u8e3s4.t1e(nonFiniteFpMessage(result, null), VOID, "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'");
  }
  function InvalidFloatingPointEncoded(value, key) {
    key = key === VOID ? null : key;
    return new JsonEncodingException(nonFiniteFpMessage(value, key), VOID, "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'");
  }
  function InvalidKeyKindException(keyDescriptor) {
    return new JsonEncodingException("Value of type '" + keyDescriptor.bq() + "' can't be used in JSON as a key in the map. " + ("It should have either primitive or enum kind, but its kind is '" + keyDescriptor.cq().toString() + "'"), keyDescriptor.bq(), "Use 'allowStructuredMapKeys = true' in 'Json {}' builder to convert such maps to [key1, value1, key2, value2,...] arrays.");
  }
  function access$nonFiniteFpMessage$tJsonExceptionsKt(value, key) {
    return nonFiniteFpMessage(value, key);
  }
  function decodingExceptionOf_0(_this__u8e3s4, shortMessage, offset, path, hint, input) {
    // Inline function 'kotlinx.serialization.json.internal.ifDebugInput' call
    var tmp;
    if (_this__u8e3s4.p19_1.h1b_1) {
      tmp = toString(minify(input, offset));
    } else {
      tmp = null;
    }
    var inputValue = tmp;
    return new JsonDecodingException(formatDecodingException(offset, shortMessage, path, hint, inputValue), shortMessage, offset, path, inputValue, hint);
  }
  function formatEncodingException(shortMessage, hint) {
    var tmp;
    // Inline function 'kotlin.text.isNullOrBlank' call
    if (hint == null || isBlank(hint)) {
      tmp = '';
    } else {
      tmp = '\n' + hint;
    }
    return shortMessage + tmp;
  }
  function nonFiniteFpMessage(value, key) {
    return 'Unexpected special floating-point value ' + toString(value) + (!(key == null) ? ' with key ' + key + '. ' : '. ') + 'By default, ' + 'non-finite floating point values are prohibited because they do not conform JSON specification.';
  }
  function get_JsonDeserializationNamesKey() {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return JsonDeserializationNamesKey;
  }
  var JsonDeserializationNamesKey;
  function get_JsonSerializationNamesKey() {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return JsonSerializationNamesKey;
  }
  var JsonSerializationNamesKey;
  function ignoreUnknownKeys(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp;
    if (json.z18_1.r1a_1) {
      tmp = true;
    } else {
      var tmp0 = _this__u8e3s4.fq();
      var tmp$ret$0;
      $l$block_0: {
        // Inline function 'kotlin.collections.any' call
        var tmp_0;
        if (isInterface(tmp0, Collection)) {
          tmp_0 = tmp0.r();
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (element instanceof JsonIgnoreUnknownKeys) {
            tmp$ret$0 = true;
            break $l$block_0;
          }
        }
        tmp$ret$0 = false;
      }
      tmp = tmp$ret$0;
    }
    return tmp;
  }
  function getJsonNameIndex(_this__u8e3s4, json, name) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    if (decodeCaseInsensitive(json, _this__u8e3s4)) {
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$0 = name.toLowerCase();
      return getJsonNameIndexSlowPath(_this__u8e3s4, json, tmp$ret$0);
    }
    var strategy = namingStrategy(_this__u8e3s4, json);
    if (!(strategy == null))
      return getJsonNameIndexSlowPath(_this__u8e3s4, json, name);
    var index = _this__u8e3s4.hq(name);
    if (!(index === -3))
      return index;
    if (!json.z18_1.b1b_1)
      return index;
    return getJsonNameIndexSlowPath(_this__u8e3s4, json, name);
  }
  function getJsonNameIndexOrThrow(_this__u8e3s4, json, name, suffix) {
    suffix = suffix === VOID ? '' : suffix;
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var index = getJsonNameIndex(_this__u8e3s4, json, name);
    if (index === -3)
      throw SerializationException$SerializationException_init_$Create$(_this__u8e3s4.bq() + " does not contain element with name '" + name + "'" + suffix);
    return index;
  }
  function getJsonElementName(_this__u8e3s4, json, index) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var strategy = namingStrategy(_this__u8e3s4, json);
    return strategy == null ? _this__u8e3s4.gq(index) : serializationNamesIndices(_this__u8e3s4, json, strategy)[index];
  }
  function getJsonEncodedNames(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var strategy = namingStrategy(_this__u8e3s4, json);
    return strategy == null ? jsonCachedSerialNames(_this__u8e3s4) : toSet(serializationNamesIndices(_this__u8e3s4, json, strategy));
  }
  function decodeCaseInsensitive(_this__u8e3s4, descriptor) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return _this__u8e3s4.z18_1.d1b_1 && equals(descriptor.cq(), SerialKind$ENUM$getInstance());
  }
  function getJsonNameIndexSlowPath(_this__u8e3s4, json, name) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp0_elvis_lhs = deserializationNamesMap(json, _this__u8e3s4).s2(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  }
  function namingStrategy(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    return equals(_this__u8e3s4.cq(), StructureKind$CLASS$getInstance()) ? json.z18_1.c1b_1 : null;
  }
  function serializationNamesIndices(_this__u8e3s4, json, strategy) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp = get_schemaCache(json);
    var tmp_0 = get_JsonSerializationNamesKey();
    return tmp.v1e(_this__u8e3s4, tmp_0, serializationNamesIndices$lambda(_this__u8e3s4, strategy));
  }
  function deserializationNamesMap(_this__u8e3s4, descriptor) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    var tmp = get_schemaCache(_this__u8e3s4);
    var tmp_0 = get_JsonDeserializationNamesKey();
    return tmp.v1e(descriptor, tmp_0, deserializationNamesMap$lambda(descriptor, _this__u8e3s4));
  }
  function buildDeserializationNamesMap(_this__u8e3s4, json) {
    _init_properties_JsonNamesMap_kt__cbbp0k();
    // Inline function 'kotlin.collections.mutableMapOf' call
    var builder = LinkedHashMap$LinkedHashMap_init_$Create$();
    var useLowercaseEnums = decodeCaseInsensitive(json, _this__u8e3s4);
    var strategyForClasses = namingStrategy(_this__u8e3s4, json);
    var inductionVariable = 0;
    var last = _this__u8e3s4.eq();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.filterIsInstance' call
        var tmp0 = _this__u8e3s4.iq(i);
        // Inline function 'kotlin.collections.filterIsInstanceTo' call
        var destination = ArrayList$ArrayList_init_$Create$();
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (element instanceof JsonNames) {
            destination.c1(element);
          }
        }
        var tmp0_safe_receiver = singleOrNull(destination);
        var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.w1e_1;
        if (tmp1_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.collections.forEach' call
          var inductionVariable_0 = 0;
          var last_0 = tmp1_safe_receiver.length;
          while (inductionVariable_0 < last_0) {
            var element_0 = tmp1_safe_receiver[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var tmp;
            if (useLowercaseEnums) {
              // Inline function 'kotlin.text.lowercase' call
              // Inline function 'kotlin.js.asDynamic' call
              tmp = element_0.toLowerCase();
            } else {
              tmp = element_0;
            }
            buildDeserializationNamesMap$putOrThrow(builder, _this__u8e3s4, tmp, i);
          }
        }
        var tmp_0;
        if (useLowercaseEnums) {
          // Inline function 'kotlin.text.lowercase' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = _this__u8e3s4.gq(i).toLowerCase();
        } else if (!(strategyForClasses == null)) {
          tmp_0 = strategyForClasses.g1d(_this__u8e3s4, i, _this__u8e3s4.gq(i));
        } else {
          tmp_0 = null;
        }
        var nameToPut = tmp_0;
        if (nameToPut == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          buildDeserializationNamesMap$putOrThrow(builder, _this__u8e3s4, nameToPut, i);
        }
      }
       while (inductionVariable < last);
    // Inline function 'kotlin.collections.ifEmpty' call
    var tmp_1;
    if (builder.r()) {
      tmp_1 = emptyMap();
    } else {
      tmp_1 = builder;
    }
    return tmp_1;
  }
  function serializationNamesIndices$lambda($this_serializationNamesIndices, $strategy) {
    return function () {
      // Inline function 'kotlin.collections.mutableSetOf' call
      var trackingSet = LinkedHashSet$LinkedHashSet_init_$Create$();
      var tmp = 0;
      var tmp_0 = $this_serializationNamesIndices.eq();
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = Array(tmp_0);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        var baseName = $this_serializationNamesIndices.gq(tmp_2);
        var name = $strategy.g1d($this_serializationNamesIndices, tmp_2, baseName);
        if (!trackingSet.c1(name))
          throw new JsonEncodingException("The transformed name '" + name + "' for property " + baseName + ' already exists ' + ('in ' + toString($this_serializationNamesIndices)), $this_serializationNamesIndices.bq());
        tmp_1[tmp_2] = name;
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function deserializationNamesMap$lambda($descriptor, $this_deserializationNamesMap) {
    return function () {
      return buildDeserializationNamesMap($descriptor, $this_deserializationNamesMap);
    };
  }
  function buildDeserializationNamesMap$putOrThrow(_this__u8e3s4, $this_buildDeserializationNamesMap, name, index) {
    var entity = equals($this_buildDeserializationNamesMap.cq(), SerialKind$ENUM$getInstance()) ? 'enum value' : 'property';
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    if ((isInterface(_this__u8e3s4, KtMap) ? _this__u8e3s4 : THROW_CCE()).q2(name)) {
      throw decodingExceptionOf("The suggested name '" + name + "' for " + entity + ' ' + $this_buildDeserializationNamesMap.gq(index) + ' is already one of the names for ' + entity + ' ' + ($this_buildDeserializationNamesMap.gq(getValue(_this__u8e3s4, name)) + ' in ' + toString($this_buildDeserializationNamesMap)));
    }
    // Inline function 'kotlin.collections.set' call
    _this__u8e3s4.z2(name, index);
  }
  var properties_initialized_JsonNamesMap_kt_ljpf42;
  function _init_properties_JsonNamesMap_kt__cbbp0k() {
    var state = properties_initialized_JsonNamesMap_kt_ljpf42;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_JsonNamesMap_kt_ljpf42 = 0;
    try {
      JsonDeserializationNamesKey = new DescriptorSchemaCache$Key();
      JsonSerializationNamesKey = new DescriptorSchemaCache$Key();
    } catch ($p) {
      var reason = $p;
      properties_initialized_JsonNamesMap_kt_ljpf42 = 2;
      staticInitializationFailure(reason);
    }
  }
  var JsonPath$Tombstone$instance;
  var JsonPath$RedactedKey$instance;
  function JsonPath$Tombstone() {
  }
  function JsonPath$RedactedKey() {
  }
  function JsonPath$resize($this) {
    var newSize = imul($this.b1f_1, 2);
    $this.z1e_1 = copyOf($this.z1e_1, newSize);
    var tmp = 0;
    var tmp_0 = new Int32Array(newSize);
    while (tmp < newSize) {
      tmp_0[tmp] = -1;
      tmp = tmp + 1 | 0;
    }
    var newIndices = tmp_0;
    // Inline function 'kotlin.collections.copyInto' call
    var this_0 = $this.a1f_1;
    var endIndex = this_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(this_0, newIndices, 0, 0, endIndex);
    $this.a1f_1 = newIndices;
  }
  function JsonPath(configuration) {
    this.x1e_1 = configuration.i1b_1;
    this.y1e_1 = configuration.h1b_1;
    // Inline function 'kotlin.arrayOfNulls' call
    this.z1e_1 = Array(8);
    var tmp = 0;
    var tmp_0 = new Int32Array(8);
    while (tmp < 8) {
      tmp_0[tmp] = -1;
      tmp = tmp + 1 | 0;
    }
    this.a1f_1 = tmp_0;
    this.b1f_1 = -1;
  }
  protoOf(JsonPath).c1f = function (sd) {
    this.b1f_1 = this.b1f_1 + 1 | 0;
    var depth = this.b1f_1;
    if (depth >= this.x1e_1) {
      jsonTooNested(this.x1e_1);
    }
    if (depth === this.z1e_1.length) {
      JsonPath$resize(this);
    }
    this.z1e_1[depth] = sd;
  };
  protoOf(JsonPath).d1f = function (index) {
    this.a1f_1[this.b1f_1] = index;
  };
  protoOf(JsonPath).e1f = function (key) {
    var tmp;
    if (!(this.a1f_1[this.b1f_1] === -2)) {
      this.b1f_1 = this.b1f_1 + 1 | 0;
      tmp = this.b1f_1 === this.z1e_1.length;
    } else {
      tmp = false;
    }
    if (tmp) {
      JsonPath$resize(this);
    }
    this.z1e_1[this.b1f_1] = this.y1e_1 ? key : JsonPath$RedactedKey$instance;
    this.a1f_1[this.b1f_1] = -2;
  };
  protoOf(JsonPath).f1f = function () {
    if (this.a1f_1[this.b1f_1] === -2) {
      this.z1e_1[this.b1f_1] = JsonPath$Tombstone$instance;
    }
  };
  protoOf(JsonPath).g1f = function () {
    var depth = this.b1f_1;
    if (this.a1f_1[depth] === -2) {
      this.a1f_1[depth] = -1;
      this.b1f_1 = this.b1f_1 - 1 | 0;
    }
    if (!(this.b1f_1 === -1)) {
      this.b1f_1 = this.b1f_1 - 1 | 0;
    }
  };
  protoOf(JsonPath).h1f = function () {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder$StringBuilder_init_$Create$_0();
    this_0.q('$');
    // Inline function 'kotlin.repeat' call
    var times = this.b1f_1 + 1 | 0;
    var inductionVariable = 0;
    if (inductionVariable < times)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = this.z1e_1[index];
        if (!(element == null) && isInterface(element, SerialDescriptor)) {
          if (equals(element.cq(), StructureKind$LIST$getInstance())) {
            if (!(this.a1f_1[index] === -1)) {
              this_0.q('[');
              this_0.uc(this.a1f_1[index]);
              this_0.q(']');
            }
          } else {
            var idx = this.a1f_1[index];
            if (idx >= 0) {
              this_0.q('.');
              this_0.q(element.gq(idx));
            }
          }
        } else {
          if (element === JsonPath$RedactedKey$instance) {
            this_0.q('[<debug info disabled>]');
          } else {
            if (!(element === JsonPath$Tombstone$instance)) {
              this_0.q('[');
              this_0.q("'");
              this_0.w(element);
              this_0.q("'");
              this_0.q(']');
            }
          }
        }
      }
       while (inductionVariable < times);
    return this_0.toString();
  };
  protoOf(JsonPath).toString = function () {
    return this.h1f();
  };
  function JsonSerializersModuleValidator$checkKind($this, descriptor, actualClass) {
    var kind = descriptor.cq();
    var tmp;
    if (kind instanceof PolymorphicKind) {
      tmp = true;
    } else {
      tmp = equals(kind, SerialKind$CONTEXTUAL$getInstance());
    }
    if (tmp) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Serializer for ' + actualClass.o() + " can't be registered as a subclass for polymorphic serialization " + ('because its kind ' + kind.toString() + ' is not concrete. To work with multiple hierarchies, register it as a base class.'));
    }
    if ($this.i1f_1)
      return Unit$instance;
    if (!$this.j1f_1)
      return Unit$instance;
    var tmp_0;
    var tmp_1;
    if (equals(kind, StructureKind$LIST$getInstance()) || equals(kind, StructureKind$MAP$getInstance())) {
      tmp_1 = true;
    } else {
      tmp_1 = kind instanceof PrimitiveKind;
    }
    if (tmp_1) {
      tmp_0 = true;
    } else {
      tmp_0 = kind instanceof SerialKind$ENUM;
    }
    if (tmp_0) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Serializer for ' + actualClass.o() + ' of kind ' + kind.toString() + ' cannot be serialized polymorphically with class discriminator.');
    }
  }
  function JsonSerializersModuleValidator(configuration) {
    this.i1f_1 = configuration.y1a_1;
    this.j1f_1 = !configuration.g1b_1.equals(ClassDiscriminatorMode$NONE$getInstance());
  }
  protoOf(JsonSerializersModuleValidator).e18 = function (kClass, provider) {
  };
  protoOf(JsonSerializersModuleValidator).h18 = function (baseClass, actualClass, actualSerializer) {
    var descriptor = actualSerializer.to();
    JsonSerializersModuleValidator$checkKind(this, descriptor, actualClass);
  };
  protoOf(JsonSerializersModuleValidator).i18 = function (baseClass, defaultSerializerProvider) {
  };
  protoOf(JsonSerializersModuleValidator).j18 = function (baseClass, defaultDeserializerProvider) {
  };
  function encodeByWriter(json, writer, serializer, value) {
    var tmp = LexerMode$OBJ$getInstance();
    // Inline function 'kotlin.arrayOfNulls' call
    var size = get_entries().d1();
    var tmp$ret$0 = Array(size);
    var encoder = StreamingJsonEncoder$StreamingJsonEncoder_init_$Create$(writer, json, tmp, tmp$ret$0);
    encoder.nt(serializer, value);
  }
  function JsonTreeReader$readObject($this) {
    // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.readObjectImpl' call
    var lastToken = $this.t1f_1.y1f(6);
    if ($this.t1f_1.z1f() === 4) {
      $this.t1f_1.t1e('Unexpected leading comma');
    }
    // Inline function 'kotlin.collections.linkedMapOf' call
    var result = LinkedHashMap$LinkedHashMap_init_$Create$();
    $l$loop: while ($this.t1f_1.a1g()) {
      var key = $this.u1f_1 ? $this.t1f_1.c1g() : $this.t1f_1.b1g();
      $this.t1f_1.y1f(5);
      var element = $this.d1g();
      // Inline function 'kotlin.collections.set' call
      result.z2(key, element);
      lastToken = $this.t1f_1.e1g();
      var tmp0_subject = lastToken;
      if (tmp0_subject !== 4)
        if (tmp0_subject === 7)
          break $l$loop;
        else {
          $this.t1f_1.t1e('Expected end of the object or comma');
        }
    }
    if (lastToken === 6) {
      $this.t1f_1.y1f(7);
    } else if (lastToken === 4) {
      if (!$this.v1f_1) {
        invalidTrailingComma($this.t1f_1);
      }
      $this.t1f_1.y1f(7);
    }
    return new JsonObject(result);
  }
  function JsonTreeReader$readObject_0($this, $receiver, $completion) {
    return (new JsonTreeReader$$readObjectCOROUTINE$($this, $receiver, $completion)).h9();
  }
  function JsonTreeReader$readArray($this) {
    var lastToken = $this.t1f_1.e1g();
    if ($this.t1f_1.z1f() === 4) {
      $this.t1f_1.t1e('Unexpected leading comma');
    }
    // Inline function 'kotlin.collections.arrayListOf' call
    var result = ArrayList$ArrayList_init_$Create$();
    $l$loop: while ($this.t1f_1.a1g()) {
      var element = $this.d1g();
      result.c1(element);
      lastToken = $this.t1f_1.e1g();
      if (!(lastToken === 4)) {
        var tmp0 = $this.t1f_1;
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
        var condition = lastToken === 9;
        var position = tmp0.q19_1;
        if (!condition) {
          var tmp$ret$2 = 'Expected end of the array or comma';
          tmp0.t1e(tmp$ret$2, position);
        }
        break $l$loop;
      }
    }
    if (lastToken === 8) {
      $this.t1f_1.y1f(9);
    } else if (lastToken === 4) {
      if (!$this.v1f_1) {
        invalidTrailingComma($this.t1f_1, 'array');
      }
      $this.t1f_1.y1f(9);
    }
    return new JsonArray(result);
  }
  function JsonTreeReader$readValue($this, isString) {
    var tmp;
    if ($this.u1f_1 || !isString) {
      tmp = $this.t1f_1.c1g();
    } else {
      tmp = $this.t1f_1.b1g();
    }
    var string = tmp;
    if (!isString && string === 'null')
      return JsonNull$getInstance();
    return new JsonLiteral(string, isString);
  }
  function JsonTreeReader$readDeepRecursive($this) {
    return invoke(new DeepRecursiveFunction(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda_0($this, null)), Unit$instance);
  }
  function JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda(this$0, resultContinuation) {
    this.b1h_1 = this$0;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).g1h = function ($this$DeepRecursiveFunction, it, $completion) {
    return this.h1h($this$DeepRecursiveFunction, it, $completion).h9();
  };
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).t9 = function (p1, p2, $completion) {
    var tmp = ensureNotNull(p1);
    var tmp_0 = tmp instanceof DeepRecursiveScope ? tmp : THROW_CCE();
    var tmp_1 = ensureNotNull(p2);
    return this.g1h(tmp_0, tmp_1 instanceof Unit ? tmp_1 : THROW_CCE(), $completion);
  };
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 3;
            var tmp0_subject = this.b1h_1.t1f_1.z1f();
            if (tmp0_subject === 1) {
              this.e1h_1 = JsonTreeReader$readValue(this.b1h_1, true);
              this.z8_1 = 2;
              continue $sm;
            } else {
              if (tmp0_subject === 0) {
                this.e1h_1 = JsonTreeReader$readValue(this.b1h_1, false);
                this.z8_1 = 2;
                continue $sm;
              } else {
                if (tmp0_subject === 6) {
                  this.f1h_1 = this.b1h_1;
                  this.f1h_1.x1f_1 = this.f1h_1.x1f_1 + 1 | 0;
                  if (this.f1h_1.x1f_1 >= this.f1h_1.w1f_1) {
                    jsonTooNested(this.f1h_1.w1f_1);
                  }
                  this.z8_1 = 1;
                  suspendResult = JsonTreeReader$readObject_0(this.b1h_1, this.c1h_1, this);
                  if (suspendResult === get_COROUTINE_SUSPENDED()) {
                    return suspendResult;
                  }
                  continue $sm;
                } else {
                  if (tmp0_subject === 8) {
                    var this_0 = this.b1h_1;
                    this_0.x1f_1 = this_0.x1f_1 + 1 | 0;
                    if (this_0.x1f_1 >= this_0.w1f_1) {
                      jsonTooNested(this_0.w1f_1);
                    }
                    var result = JsonTreeReader$readArray(this.b1h_1);
                    this_0.x1f_1 = this_0.x1f_1 - 1 | 0;
                    this.e1h_1 = result;
                    this.z8_1 = 2;
                    continue $sm;
                  } else {
                    this.b1h_1.t1f_1.t1e("Can't begin reading element, unexpected token");
                  }
                }
              }
            }

            break;
          case 1:
            var result_0 = suspendResult;
            this.f1h_1.x1f_1 = this.f1h_1.x1f_1 - 1 | 0;
            this.e1h_1 = result_0;
            this.z8_1 = 2;
            continue $sm;
          case 2:
            return this.e1h_1;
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
  protoOf(JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda).h1h = function ($this$DeepRecursiveFunction, it, completion) {
    var i = new JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda(this.b1h_1, completion);
    i.c1h_1 = $this$DeepRecursiveFunction;
    i.d1h_1 = it;
    return i;
  };
  function JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda_0(this$0, resultContinuation) {
    var i = new JsonTreeReader$JsonTreeReader$readDeepRecursive$slambda(this$0, resultContinuation);
    return constructCallableReference(function ($this$DeepRecursiveFunction, it, $completion) {
      return i.g1h($this$DeepRecursiveFunction, it, $completion);
    }, 2);
  }
  function JsonTreeReader$$readObjectCOROUTINE$(_this__u8e3s4, _this__u8e3s4_0, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this.n1g_1 = _this__u8e3s4;
    this.o1g_1 = _this__u8e3s4_0;
  }
  protoOf(JsonTreeReader$$readObjectCOROUTINE$).h9 = function () {
    var suspendResult = this.b9_1;
    $sm: do
      try {
        var tmp = this.z8_1;
        switch (tmp) {
          case 0:
            this.a9_1 = 5;
            this.q1g_1 = this.n1g_1;
            this.r1g_1 = this.q1g_1.t1f_1.y1f(6);
            if (this.q1g_1.t1f_1.z1f() === 4) {
              this.q1g_1.t1f_1.t1e('Unexpected leading comma');
            }

            this.p1g_1 = LinkedHashMap$LinkedHashMap_init_$Create$();
            this.z8_1 = 1;
            continue $sm;
          case 1:
            if (!this.q1g_1.t1f_1.a1g()) {
              this.z8_1 = 4;
              continue $sm;
            }

            this.s1g_1 = this.q1g_1.u1f_1 ? this.q1g_1.t1f_1.c1g() : this.q1g_1.t1f_1.b1g();
            this.q1g_1.t1f_1.y1f(5);
            this.z8_1 = 2;
            suspendResult = this.o1g_1.pm(Unit$instance, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            var element = suspendResult;
            var tmp0 = this.p1g_1;
            var key = this.s1g_1;
            tmp0.z2(key, element);
            this.r1g_1 = this.q1g_1.t1f_1.e1g();
            var tmp0_subject = this.r1g_1;
            if (tmp0_subject === 4) {
              this.z8_1 = 3;
              continue $sm;
            } else {
              if (tmp0_subject === 7) {
                this.z8_1 = 4;
                continue $sm;
              } else {
                this.q1g_1.t1f_1.t1e('Expected end of the object or comma');
              }
            }

            break;
          case 3:
            this.z8_1 = 1;
            continue $sm;
          case 4:
            if (this.r1g_1 === 6) {
              this.q1g_1.t1f_1.y1f(7);
            } else if (this.r1g_1 === 4) {
              if (!this.q1g_1.v1f_1) {
                invalidTrailingComma(this.q1g_1.t1f_1);
              }
              this.q1g_1.t1f_1.y1f(7);
            }

            return new JsonObject(this.p1g_1);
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
  function JsonTreeReader(configuration, lexer) {
    this.t1f_1 = lexer;
    this.u1f_1 = configuration.s1a_1;
    this.v1f_1 = configuration.e1b_1;
    this.w1f_1 = configuration.i1b_1;
    this.x1f_1 = this.t1f_1.r19_1.b1f_1;
  }
  protoOf(JsonTreeReader).d1g = function () {
    var token = this.t1f_1.z1f();
    var tmp;
    if (token === 1) {
      tmp = JsonTreeReader$readValue(this, true);
    } else if (token === 0) {
      tmp = JsonTreeReader$readValue(this, false);
    } else if (token === 6) {
      this.x1f_1 = this.x1f_1 + 1 | 0;
      if (this.x1f_1 >= this.w1f_1) {
        jsonTooNested(this.w1f_1);
      }
      var result;
      if (this.x1f_1 === 200) {
        this.x1f_1 = this.x1f_1 - 1 | 0;
        result = JsonTreeReader$readDeepRecursive(this);
      } else {
        result = JsonTreeReader$readObject(this);
        this.x1f_1 = this.x1f_1 - 1 | 0;
      }
      tmp = result;
    } else if (token === 8) {
      // Inline function 'kotlinx.serialization.json.internal.JsonTreeReader.withDepthControl' call
      this.x1f_1 = this.x1f_1 + 1 | 0;
      if (this.x1f_1 >= this.w1f_1) {
        jsonTooNested(this.w1f_1);
      }
      var result_0 = JsonTreeReader$readArray(this);
      this.x1f_1 = this.x1f_1 - 1 | 0;
      tmp = result_0;
    } else {
      this.t1f_1.t1e('Cannot read Json element because of unexpected ' + tokenDescription(token));
    }
    return tmp;
  };
  function jsonTooNested(maxStackDepth) {
    throw decodingExceptionOf('Json input is too nested and may be impossible to parse without stack overflow.', 'Current nesting limit is ' + maxStackDepth + ". To adjust it, use 'maxNestingDepth' in 'Json {}' builder.");
  }
  var LexerMode$static_init_state;
  function LexerMode$static_init() {
    var state = LexerMode$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(LexerMode);
    }
    LexerMode$static_init_state = 0;
    try {
      LexerMode$OBJ$instance = new LexerMode('OBJ', 0, Char$__init__impl__fq95zl(123), Char$__init__impl__fq95zl(125));
      LexerMode$LIST$instance = new LexerMode('LIST', 1, Char$__init__impl__fq95zl(91), Char$__init__impl__fq95zl(93));
      LexerMode$MAP$instance = new LexerMode('MAP', 2, Char$__init__impl__fq95zl(123), Char$__init__impl__fq95zl(125));
      LexerMode$POLY_OBJ$instance = new LexerMode('POLY_OBJ', 3, Char$__init__impl__fq95zl(91), Char$__init__impl__fq95zl(93));
    } catch ($p) {
      var reason = $p;
      LexerMode$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var LexerMode$OBJ$instance;
  var LexerMode$LIST$instance;
  var LexerMode$MAP$instance;
  var LexerMode$POLY_OBJ$instance;
  function LexerMode$values() {
    LexerMode$static_init();
    return [LexerMode$OBJ$getInstance(), LexerMode$LIST$getInstance(), LexerMode$MAP$getInstance(), LexerMode$POLY_OBJ$getInstance()];
  }
  function get_entries() {
    LexerMode$static_init();
    if (LexerMode$ENTRIES == null)
      LexerMode$ENTRIES = enumEntries(LexerMode$values());
    return LexerMode$ENTRIES;
  }
  function LexerMode$OBJ$getInstance() {
    LexerMode$static_init();
    return LexerMode$OBJ$instance;
  }
  function LexerMode$LIST$getInstance() {
    LexerMode$static_init();
    return LexerMode$LIST$instance;
  }
  function LexerMode$MAP$getInstance() {
    LexerMode$static_init();
    return LexerMode$MAP$instance;
  }
  function LexerMode$POLY_OBJ$getInstance() {
    LexerMode$static_init();
    return LexerMode$POLY_OBJ$instance;
  }
  var LexerMode$ENTRIES;
  function LexerMode(name, ordinal, begin, end) {
    Enum.call(this, name, ordinal);
    this.k1h_1 = begin;
    this.l1h_1 = end;
  }
  function modeFor(_this__u8e3s4, desc) {
    var tmp0_subject = desc.cq();
    var tmp;
    if (tmp0_subject instanceof PolymorphicKind) {
      tmp = LexerMode$POLY_OBJ$getInstance();
    } else {
      if (equals(tmp0_subject, StructureKind$LIST$getInstance())) {
        tmp = LexerMode$LIST$getInstance();
      } else {
        if (equals(tmp0_subject, StructureKind$MAP$getInstance())) {
          // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
          var keyDescriptor = carrierDescriptor(desc.jq(0), _this__u8e3s4.ks());
          var keyKind = keyDescriptor.cq();
          var tmp_0;
          var tmp_1;
          if (keyKind instanceof PrimitiveKind) {
            tmp_1 = true;
          } else {
            tmp_1 = equals(keyKind, SerialKind$ENUM$getInstance());
          }
          if (tmp_1) {
            tmp_0 = LexerMode$MAP$getInstance();
          } else {
            if (_this__u8e3s4.z18_1.t1a_1) {
              tmp_0 = LexerMode$LIST$getInstance();
            } else {
              throw InvalidKeyKindException(keyDescriptor);
            }
          }
          tmp = tmp_0;
        } else {
          tmp = LexerMode$OBJ$getInstance();
        }
      }
    }
    return tmp;
  }
  function carrierDescriptor(_this__u8e3s4, module_0) {
    var tmp;
    if (equals(_this__u8e3s4.cq(), SerialKind$CONTEXTUAL$getInstance())) {
      var tmp0_safe_receiver = getContextualDescriptor(module_0, _this__u8e3s4);
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : carrierDescriptor(tmp0_safe_receiver, module_0);
      tmp = tmp1_elvis_lhs == null ? _this__u8e3s4 : tmp1_elvis_lhs;
    } else if (_this__u8e3s4.dq()) {
      tmp = carrierDescriptor(_this__u8e3s4.jq(0), module_0);
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function classDiscriminator(_this__u8e3s4, json) {
    var _iterator__ex2g4s = _this__u8e3s4.fq().t();
    while (_iterator__ex2g4s.u()) {
      var annotation = _iterator__ex2g4s.v();
      if (annotation instanceof JsonClassDiscriminator)
        return annotation.m1h_1;
    }
    return json.z18_1.z1a_1;
  }
  function throwJsonElementPolymorphicException(serialName, element) {
    var tmp0_shortMessage = 'Class with serial name ' + serialName + ' cannot be serialized polymorphically because it is represented as ' + getKClassFromExpression(element).o() + '.';
    throw new JsonEncodingException(tmp0_shortMessage, serialName, 'Make sure that its JsonTransformingSerializer returns JsonObject, so class discriminator can be added to it.');
  }
  function access$checkEncodingConflicts$tPolymorphicKt($receiver, serializer, actualSerializer, classDiscriminator) {
    return checkEncodingConflicts($receiver, serializer, actualSerializer, classDiscriminator);
  }
  function checkKind(kind) {
    if (kind instanceof SerialKind$ENUM) {
      // Inline function 'kotlin.error' call
      var message = "Enums cannot be serialized polymorphically with 'type' parameter. You can use 'JsonBuilder.useArrayPolymorphism' instead";
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    if (kind instanceof PrimitiveKind) {
      // Inline function 'kotlin.error' call
      var message_0 = "Primitives cannot be serialized polymorphically with 'type' parameter. You can use 'JsonBuilder.useArrayPolymorphism' instead";
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
    }
    if (kind instanceof PolymorphicKind) {
      // Inline function 'kotlin.error' call
      var message_1 = 'Actual serializer for polymorphic cannot be polymorphic itself';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_1));
    }
  }
  function checkEncodingConflicts(_this__u8e3s4, serializer, actualSerializer, classDiscriminator) {
    if (getJsonEncodedNames(actualSerializer.to(), _this__u8e3s4).i2(classDiscriminator)) {
      var baseName = serializer.to().bq();
      var actualName = actualSerializer.to().bq();
      var text = _this__u8e3s4.z18_1.g1b_1.equals(ClassDiscriminatorMode$ALL_JSON_OBJECTS$getInstance()) && baseName === actualName ? 'in ALL_JSON_OBJECTS class discriminator mode' : "as base class '" + baseName + "'";
      var tmp0_shortMessage = "Class '" + actualName + "' cannot be serialized " + text + ' because' + (" it has property name that conflicts with JSON class discriminator '" + classDiscriminator + "'.");
      var tmp1_hint = 'You can either change class discriminator in JsonConfiguration, or rename property with @SerialName annotation.';
      throw new JsonEncodingException(tmp0_shortMessage, actualName, tmp1_hint);
    }
  }
  function DescriptorSchemaCache$Key() {
  }
  function DescriptorSchemaCache() {
    this.u1e_1 = createMapForCache(16);
  }
  protoOf(DescriptorSchemaCache).n1h = function (descriptor, key, value) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = this.u1e_1;
    var value_0 = this_0.s2(descriptor);
    var tmp;
    if (value_0 == null) {
      var answer = createMapForCache(2);
      this_0.z2(descriptor, answer);
      tmp = answer;
    } else {
      tmp = value_0;
    }
    var tmp0 = tmp;
    var tmp2 = key instanceof DescriptorSchemaCache$Key ? key : THROW_CCE();
    // Inline function 'kotlin.collections.set' call
    var value_1 = !(value == null) ? value : THROW_CCE();
    tmp0.z2(tmp2, value_1);
  };
  protoOf(DescriptorSchemaCache).v1e = function (descriptor, key, defaultValue) {
    var tmp0_safe_receiver = this.o1h(descriptor, key);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    var value = defaultValue();
    this.n1h(descriptor, key, value);
    return value;
  };
  protoOf(DescriptorSchemaCache).o1h = function (descriptor, key) {
    var tmp0_safe_receiver = this.u1e_1.s2(descriptor);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      tmp = tmp0_safe_receiver.s2(key instanceof DescriptorSchemaCache$Key ? key : THROW_CCE());
    }
    var tmp_0 = tmp;
    return !(tmp_0 == null) && !(tmp_0 == null) ? tmp_0 : null;
  };
  var StreamingJsonDecoder$static_init_state;
  function StreamingJsonDecoder$static_init() {
    var state = StreamingJsonDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(StreamingJsonDecoder);
    }
    StreamingJsonDecoder$static_init_state = 0;
    try {
      AbstractDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      StreamingJsonDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function StreamingJsonDecoder$DiscriminatorHolder(discriminatorToSkip) {
    this.p1h_1 = discriminatorToSkip;
  }
  function StreamingJsonDecoder$trySkip($this, $receiver, unknownKey) {
    if ($receiver == null)
      return false;
    if ($receiver.p1h_1 === unknownKey) {
      $receiver.p1h_1 = null;
      return true;
    }
    return false;
  }
  function StreamingJsonDecoder$skipLeftoverElements($this, descriptor) {
    while (!($this.ms(descriptor) === -1)) {
    }
  }
  function StreamingJsonDecoder$checkLeadingComma($this) {
    if ($this.j19_1.z1f() === 4) {
      $this.j19_1.t1e('Unexpected leading comma');
    }
  }
  function StreamingJsonDecoder$decodeMapIndex($this) {
    var hasComma = false;
    var decodingKey = !(($this.l19_1 % 2 | 0) === 0);
    if (decodingKey) {
      if (!($this.l19_1 === -1)) {
        hasComma = $this.j19_1.r1h();
      }
    } else {
      $this.j19_1.q1h(Char$__init__impl__fq95zl(58));
    }
    var tmp;
    if ($this.j19_1.a1g()) {
      if (decodingKey) {
        if ($this.l19_1 === -1) {
          var tmp0 = $this.j19_1;
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
          var condition = !hasComma;
          var position = tmp0.q19_1;
          if (!condition) {
            var tmp$ret$1 = 'Unexpected leading comma';
            tmp0.t1e(tmp$ret$1, position);
          }
        } else {
          var tmp0_0 = $this.j19_1;
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.require' call
          var condition_0 = hasComma;
          var position_0 = tmp0_0.q19_1;
          if (!condition_0) {
            var tmp$ret$3 = 'Expected comma after the key-value pair';
            tmp0_0.t1e(tmp$ret$3, position_0);
          }
        }
      }
      $this.l19_1 = $this.l19_1 + 1 | 0;
      tmp = $this.l19_1;
    } else {
      if (hasComma && !$this.h19_1.z18_1.e1b_1) {
        invalidTrailingComma($this.j19_1);
      }
      tmp = -1;
    }
    return tmp;
  }
  function StreamingJsonDecoder$coerceInputValue($this, descriptor, index) {
    var tmp0 = $this.h19_1;
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
      var isOptional = descriptor.kq(index);
      var elementDescriptor = descriptor.jq(index);
      var tmp;
      if (isOptional && !elementDescriptor.up()) {
        tmp = $this.j19_1.s1h(true);
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_2;
      }
      if (equals(elementDescriptor.cq(), SerialKind$ENUM$getInstance())) {
        var tmp_0;
        if (elementDescriptor.up()) {
          tmp_0 = $this.j19_1.s1h(false);
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_2;
        }
        var tmp0_elvis_lhs = $this.j19_1.t1h($this.n19_1.s1a_1);
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          tmp$ret$0 = false;
          break $l$block_2;
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        var enumValue = tmp_1;
        var enumIndex = getJsonNameIndex(elementDescriptor, tmp0, enumValue);
        var coerceToNull = !tmp0.z18_1.v1a_1 && elementDescriptor.up();
        if (enumIndex === -3 && (isOptional || coerceToNull)) {
          $this.j19_1.b1g();
          tmp$ret$0 = true;
          break $l$block_2;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function StreamingJsonDecoder$decodeObjectIndex($this, descriptor) {
    var hasComma = $this.j19_1.r1h();
    while ($this.j19_1.a1g()) {
      hasComma = false;
      var key = StreamingJsonDecoder$decodeStringKey($this);
      $this.j19_1.q1h(Char$__init__impl__fq95zl(58));
      var index = getJsonNameIndex(descriptor, $this.h19_1, key);
      var tmp;
      if (!(index === -3)) {
        var tmp_0;
        if ($this.n19_1.x1a_1 && StreamingJsonDecoder$coerceInputValue($this, descriptor, index)) {
          hasComma = $this.j19_1.r1h();
          tmp_0 = false;
        } else {
          var tmp0_safe_receiver = $this.o19_1;
          if (tmp0_safe_receiver == null)
            null;
          else {
            tmp0_safe_receiver.q1e(index);
          }
          return index;
        }
        tmp = tmp_0;
      } else {
        tmp = true;
      }
      var isUnknown = tmp;
      if (isUnknown) {
        hasComma = StreamingJsonDecoder$handleUnknown($this, descriptor, key);
      }
    }
    if (hasComma && !$this.h19_1.z18_1.e1b_1) {
      invalidTrailingComma($this.j19_1);
    }
    var tmp1_safe_receiver = $this.o19_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.r1e();
    return tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
  }
  function StreamingJsonDecoder$handleUnknown($this, descriptor, key) {
    if (ignoreUnknownKeys(descriptor, $this.h19_1) || StreamingJsonDecoder$trySkip($this, $this.m19_1, key)) {
      $this.j19_1.v1h($this.n19_1.s1a_1);
    } else {
      $this.j19_1.r19_1.g1f();
      $this.j19_1.u1h(key);
    }
    return $this.j19_1.r1h();
  }
  function StreamingJsonDecoder$decodeListIndex($this) {
    var hasComma = $this.j19_1.r1h();
    var tmp;
    if ($this.j19_1.a1g()) {
      if (!($this.l19_1 === -1) && !hasComma) {
        $this.j19_1.t1e('Expected end of the array or comma');
      }
      $this.l19_1 = $this.l19_1 + 1 | 0;
      tmp = $this.l19_1;
    } else {
      if (hasComma && !$this.h19_1.z18_1.e1b_1) {
        invalidTrailingComma($this.j19_1, 'array');
      }
      tmp = -1;
    }
    return tmp;
  }
  function StreamingJsonDecoder$decodeStringKey($this) {
    var tmp;
    if ($this.n19_1.s1a_1) {
      tmp = $this.j19_1.x1h();
    } else {
      tmp = $this.j19_1.w1h();
    }
    return tmp;
  }
  function StreamingJsonDecoder(json, mode, lexer, descriptor, discriminatorHolder) {
    StreamingJsonDecoder$static_init();
    AbstractDecoder.call(this);
    this.h19_1 = json;
    this.i19_1 = mode;
    this.j19_1 = lexer;
    this.k19_1 = this.h19_1.ks();
    this.l19_1 = -1;
    this.m19_1 = discriminatorHolder;
    this.n19_1 = this.h19_1.z18_1;
    this.o19_1 = this.n19_1.v1a_1 ? null : new JsonElementMarker(descriptor);
  }
  protoOf(StreamingJsonDecoder).j1b = function () {
    return this.h19_1;
  };
  protoOf(StreamingJsonDecoder).ks = function () {
    return this.k19_1;
  };
  protoOf(StreamingJsonDecoder).k1b = function () {
    return (new JsonTreeReader(this.h19_1.z18_1, this.j19_1)).d1g();
  };
  protoOf(StreamingJsonDecoder).ur = function (deserializer) {
    try {
      var tmp;
      if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
        tmp = true;
      } else {
        tmp = this.h19_1.z18_1.y1a_1;
      }
      if (tmp) {
        return deserializer.vo(this);
      }
      var discriminator = classDiscriminator(deserializer.to(), this.h19_1);
      var tmp0_elvis_lhs = this.j19_1.y1h(discriminator, this.n19_1.s1a_1);
      var tmp_0;
      if (tmp0_elvis_lhs == null) {
        var tmp2 = isInterface(deserializer, DeserializationStrategy) ? deserializer : THROW_CCE();
        var tmp$ret$0;
        $l$block: {
          // Inline function 'kotlinx.serialization.json.internal.decodeSerializableValuePolymorphic' call
          var tmp_1;
          if (!(tmp2 instanceof AbstractPolymorphicSerializer)) {
            tmp_1 = true;
          } else {
            tmp_1 = this.j1b().z18_1.y1a_1;
          }
          if (tmp_1) {
            tmp$ret$0 = tmp2.vo(this);
            break $l$block;
          }
          var discriminator_0 = classDiscriminator(tmp2.to(), this.j1b());
          var tmp2_0 = this.k1b();
          // Inline function 'kotlinx.serialization.json.internal.cast' call
          var serialName = tmp2.to().bq();
          if (!(tmp2_0 instanceof JsonObject)) {
            var tmp2_1 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(tmp2_0).o() + ' as the serialized body of ' + serialName;
            // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
            var path = this.j19_1.r19_1.h1f();
            var tmp_2;
            if (this.j1b().z18_1.h1b_1) {
              var tmp$ret$6 = toString(tmp2_0);
              tmp_2 = toString(minify(tmp$ret$6));
            } else {
              tmp_2 = null;
            }
            var inputValue = tmp_2;
            throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_1, path, null, inputValue), tmp2_1, -1, path, inputValue, null);
          }
          var jsonTree = tmp2_0;
          var tmp0_safe_receiver = jsonTree.p1b(discriminator_0);
          var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_jsonPrimitive(tmp0_safe_receiver);
          var type = tmp1_safe_receiver == null ? null : get_contentOrNull(tmp1_safe_receiver);
          var tmp_3;
          try {
            tmp_3 = findPolymorphicSerializer(tmp2, this, type);
          } catch ($p) {
            if ($p instanceof SerializationException) {
              var it = $p;
              // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
              var shortMessage = ensureNotNull(it.message);
              var tmp_4;
              if (this.j1b().z18_1.h1b_1) {
                var tmp$ret$10 = jsonTree.toString();
                tmp_4 = toString(minify(tmp$ret$10));
              } else {
                tmp_4 = null;
              }
              var inputValue_0 = tmp_4;
              throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue_0), shortMessage, -1, null, inputValue_0, null);
            } else {
              throw $p;
            }
          }
          var tmp_5 = tmp_3;
          var actualSerializer = isInterface(tmp_5, DeserializationStrategy) ? tmp_5 : THROW_CCE();
          tmp$ret$0 = readPolymorphicJson(this.j1b(), discriminator_0, jsonTree, actualSerializer);
        }
        return tmp$ret$0;
      } else {
        tmp_0 = tmp0_elvis_lhs;
      }
      var type_0 = tmp_0;
      var tmp_6;
      try {
        tmp_6 = findPolymorphicSerializer(deserializer, this, type_0);
      } catch ($p_0) {
        var tmp_7;
        if ($p_0 instanceof SerializationException) {
          var it_0 = $p_0;
          var message = removeSuffix(substringBefore(ensureNotNull(it_0.message), Char$__init__impl__fq95zl(10)), '.');
          var hint = substringAfter(ensureNotNull(it_0.message), Char$__init__impl__fq95zl(10), '');
          this.j19_1.t1e(message, VOID, hint);
        } else {
          throw $p_0;
        }
        tmp_6 = tmp_7;
      }
      var tmp_8 = tmp_6;
      var actualSerializer_0 = isInterface(tmp_8, DeserializationStrategy) ? tmp_8 : THROW_CCE();
      this.m19_1 = new StreamingJsonDecoder$DiscriminatorHolder(discriminator);
      return actualSerializer_0.vo(this);
    } catch ($p_1) {
      if ($p_1 instanceof MissingFieldException) {
        var e = $p_1;
        if (contains_0(ensureNotNull(e.message), 'at path'))
          throw e;
        throw missingFieldExceptionWithNewMessage(e, plus(e.message, ' at path: ') + this.j19_1.r19_1.h1f());
      } else {
        throw $p_1;
      }
    }
  };
  protoOf(StreamingJsonDecoder).vr = function (descriptor) {
    var newMode = modeFor(this.h19_1, descriptor);
    this.j19_1.r19_1.c1f(descriptor);
    this.j19_1.q1h(newMode.k1h_1);
    StreamingJsonDecoder$checkLeadingComma(this);
    switch (newMode.a1_1) {
      case 1:
      case 2:
      case 3:
        var tmp = new StreamingJsonDecoder(this.h19_1, newMode, this.j19_1, descriptor, this.m19_1);
        break;
      default:
        var tmp_0;
        if (this.i19_1.equals(newMode) && this.h19_1.z18_1.v1a_1) {
          tmp_0 = this;
        } else {
          tmp_0 = new StreamingJsonDecoder(this.h19_1, newMode, this.j19_1, descriptor, this.m19_1);
        }

        tmp = tmp_0;
        break;
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).wr = function (descriptor) {
    if (descriptor.eq() === 0 && ignoreUnknownKeys(descriptor, this.h19_1)) {
      StreamingJsonDecoder$skipLeftoverElements(this, descriptor);
    }
    if (this.j19_1.r1h() && !this.h19_1.z18_1.e1b_1) {
      invalidTrailingComma(this.j19_1, '');
    }
    this.j19_1.q1h(this.i19_1.l1h_1);
    this.j19_1.r19_1.g1f();
  };
  protoOf(StreamingJsonDecoder).gr = function () {
    var tmp;
    var tmp0_safe_receiver = this.o19_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.p1e_1;
    if (!(tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs)) {
      tmp = !this.j19_1.z1h();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).hr = function () {
    return null;
  };
  protoOf(StreamingJsonDecoder).hs = function (descriptor, index, deserializer, previousValue) {
    var isMapKey = this.i19_1.equals(LexerMode$MAP$getInstance()) && (index & 1) === 0;
    if (isMapKey) {
      this.j19_1.r19_1.f1f();
    }
    var value = protoOf(AbstractDecoder).hs.call(this, descriptor, index, deserializer, previousValue);
    if (isMapKey) {
      this.j19_1.r19_1.e1f(value);
    }
    return value;
  };
  protoOf(StreamingJsonDecoder).ms = function (descriptor) {
    var index;
    switch (this.i19_1.a1_1) {
      case 0:
        index = StreamingJsonDecoder$decodeObjectIndex(this, descriptor);
        break;
      case 2:
        index = StreamingJsonDecoder$decodeMapIndex(this);
        break;
      default:
        index = StreamingJsonDecoder$decodeListIndex(this);
        break;
    }
    if (!this.i19_1.equals(LexerMode$MAP$getInstance())) {
      this.j19_1.r19_1.d1f(index);
    }
    return index;
  };
  protoOf(StreamingJsonDecoder).ir = function () {
    return this.j19_1.a1i();
  };
  protoOf(StreamingJsonDecoder).jr = function () {
    var value = this.j19_1.b1i();
    if (!(value === fromInt(convertToByte(value)))) {
      this.j19_1.t1e("Failed to parse byte for input '" + value.toString() + "'");
    }
    return convertToByte(value);
  };
  protoOf(StreamingJsonDecoder).kr = function () {
    var value = this.j19_1.b1i();
    if (!(value === fromInt(convertToShort(value)))) {
      this.j19_1.t1e("Failed to parse short for input '" + value.toString() + "'");
    }
    return convertToShort(value);
  };
  protoOf(StreamingJsonDecoder).lr = function () {
    var value = this.j19_1.b1i();
    if (!(value === fromInt(convertToInt(value)))) {
      this.j19_1.t1e("Failed to parse int for input '" + value.toString() + "'");
    }
    return convertToInt(value);
  };
  protoOf(StreamingJsonDecoder).mr = function () {
    return this.j19_1.b1i();
  };
  protoOf(StreamingJsonDecoder).nr = function () {
    var tmp0 = this.j19_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.c1g();
      try {
        // Inline function 'kotlin.text.toFloat' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp$ret$0 = toDouble(input);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.t1e("Failed to parse type '" + 'float' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.h19_1.z18_1.a1b_1;
    if (specialFp || isFinite(result))
      return result;
    throwInvalidFloatingPointDecoded(this.j19_1, result);
  };
  protoOf(StreamingJsonDecoder).or = function () {
    var tmp0 = this.j19_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.c1g();
      try {
        tmp$ret$0 = toDouble(input);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.t1e("Failed to parse type '" + 'double' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.h19_1.z18_1.a1b_1;
    if (specialFp || isFinite_0(result))
      return result;
    throwInvalidFloatingPointDecoded(this.j19_1, result);
  };
  protoOf(StreamingJsonDecoder).pr = function () {
    var string = this.j19_1.c1g();
    if (!(string.length === 1)) {
      this.j19_1.t1e("Expected single char, but got '" + string + "'");
    }
    return charCodeAt(string, 0);
  };
  protoOf(StreamingJsonDecoder).qr = function () {
    var tmp;
    if (this.n19_1.s1a_1) {
      tmp = this.j19_1.x1h();
    } else {
      tmp = this.j19_1.b1g();
    }
    return tmp;
  };
  protoOf(StreamingJsonDecoder).sr = function (descriptor) {
    return get_isUnsignedNumber(descriptor) ? new JsonDecoderForUnsignedTypes(this.j19_1, this.h19_1) : protoOf(AbstractDecoder).sr.call(this, descriptor);
  };
  protoOf(StreamingJsonDecoder).rr = function (enumDescriptor) {
    return getJsonNameIndexOrThrow(enumDescriptor, this.h19_1, this.qr(), ' at path ' + this.j19_1.r19_1.h1f());
  };
  var JsonDecoderForUnsignedTypes$static_init_state;
  function JsonDecoderForUnsignedTypes$static_init() {
    var state = JsonDecoderForUnsignedTypes$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonDecoderForUnsignedTypes);
    }
    JsonDecoderForUnsignedTypes$static_init_state = 0;
    try {
      AbstractDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonDecoderForUnsignedTypes$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonDecoderForUnsignedTypes(lexer, json) {
    JsonDecoderForUnsignedTypes$static_init();
    AbstractDecoder.call(this);
    this.c1i_1 = lexer;
    this.d1i_1 = json.ks();
  }
  protoOf(JsonDecoderForUnsignedTypes).ks = function () {
    return this.d1i_1;
  };
  protoOf(JsonDecoderForUnsignedTypes).ms = function (descriptor) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(JsonDecoderForUnsignedTypes).lr = function () {
    var tmp0 = this.c1i_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.c1g();
      try {
        // Inline function 'kotlin.UInt.toInt' call
        var this_0 = toUInt(input);
        tmp$ret$0 = UInt$__get_data__impl__yvdep0(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.t1e("Failed to parse type '" + 'UInt' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(JsonDecoderForUnsignedTypes).mr = function () {
    var tmp0 = this.c1i_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.c1g();
      try {
        // Inline function 'kotlin.ULong.toLong' call
        var this_0 = toULong(input);
        tmp$ret$0 = ULong$__get_data__impl__cmi1vp(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.t1e("Failed to parse type '" + 'ULong' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(JsonDecoderForUnsignedTypes).jr = function () {
    var tmp0 = this.c1i_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.c1g();
      try {
        // Inline function 'kotlin.UByte.toByte' call
        var this_0 = toUByte(input);
        tmp$ret$0 = UByte$__get_data__impl__8eji49(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.t1e("Failed to parse type '" + 'UByte' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(JsonDecoderForUnsignedTypes).kr = function () {
    var tmp0 = this.c1i_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.parseString' call
      var input = tmp0.c1g();
      try {
        // Inline function 'kotlin.UShort.toShort' call
        var this_0 = toUShort(input);
        tmp$ret$0 = UShort$__get_data__impl__lsr6bz(this_0);
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          tmp0.t1e("Failed to parse type '" + 'UShort' + "' for input '" + input + "'");
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  function get_unsignedNumberDescriptors() {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return unsignedNumberDescriptors;
  }
  var unsignedNumberDescriptors;
  function StreamingJsonEncoder$StreamingJsonEncoder_init_$Init$(output, json, mode, modeReuseCache, $this) {
    StreamingJsonEncoder.call($this, Composer_0(output, json), json, mode, modeReuseCache);
    return $this;
  }
  function StreamingJsonEncoder$StreamingJsonEncoder_init_$Create$(output, json, mode, modeReuseCache) {
    return StreamingJsonEncoder$StreamingJsonEncoder_init_$Init$(output, json, mode, modeReuseCache, objectCreate(protoOf(StreamingJsonEncoder)));
  }
  function StreamingJsonEncoder$encodeTypeInfo($this, discriminator, serialName) {
    $this.k1f_1.n1d();
    $this.zs(discriminator);
    $this.k1f_1.q1d(Char$__init__impl__fq95zl(58));
    $this.k1f_1.p1d();
    $this.zs(serialName);
  }
  function StreamingJsonEncoder(composer, json, mode, modeReuseCache) {
    AbstractEncoder.call(this);
    this.k1f_1 = composer;
    this.l1f_1 = json;
    this.m1f_1 = mode;
    this.n1f_1 = modeReuseCache;
    this.o1f_1 = this.l1f_1.ks();
    this.p1f_1 = this.l1f_1.z18_1;
    this.q1f_1 = false;
    this.r1f_1 = null;
    this.s1f_1 = null;
    var i = this.m1f_1.a1_1;
    if (!(this.n1f_1 == null)) {
      if (!(this.n1f_1[i] === null) || !(this.n1f_1[i] === this)) {
        this.n1f_1[i] = this;
      }
    }
  }
  protoOf(StreamingJsonEncoder).j1b = function () {
    return this.l1f_1;
  };
  protoOf(StreamingJsonEncoder).ks = function () {
    return this.o1f_1;
  };
  protoOf(StreamingJsonEncoder).v1c = function (element) {
    var tmp;
    if (!(this.r1f_1 == null)) {
      tmp = !(element instanceof JsonObject);
    } else {
      tmp = false;
    }
    if (tmp) {
      throwJsonElementPolymorphicException(this.s1f_1, element);
    }
    this.nt(JsonElementSerializer$getInstance(), element);
  };
  protoOf(StreamingJsonEncoder).st = function (descriptor, index) {
    return this.p1f_1.q1a_1;
  };
  protoOf(StreamingJsonEncoder).nt = function (serializer, value) {
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.encodePolymorphically' call
      if (this.j1b().z18_1.y1a_1) {
        serializer.uo(this, value);
        break $l$block;
      }
      var isPolymorphicSerializer = serializer instanceof AbstractPolymorphicSerializer;
      var tmp;
      if (isPolymorphicSerializer) {
        tmp = !this.j1b().z18_1.g1b_1.equals(ClassDiscriminatorMode$NONE$getInstance());
      } else {
        switch (this.j1b().z18_1.g1b_1.a1_1) {
          case 0:
          case 2:
            var tmp_0 = false;
            break;
          case 1:
            // Inline function 'kotlin.let' call

            var it = serializer.to().cq();
            tmp_0 = equals(it, StructureKind$CLASS$getInstance()) || equals(it, StructureKind$OBJECT$getInstance());
            break;
          default:
            noWhenBranchMatchedException();
            break;
        }
        tmp = tmp_0;
      }
      var needDiscriminator = tmp;
      var baseClassDiscriminator = needDiscriminator ? classDiscriminator(serializer.to(), this.j1b()) : null;
      var tmp_1;
      if (isPolymorphicSerializer) {
        var casted = serializer instanceof AbstractPolymorphicSerializer ? serializer : THROW_CCE();
        $l$block_0: {
          // Inline function 'kotlin.requireNotNull' call
          if (value == null) {
            var message = 'Value for serializer ' + toString(serializer.to()) + ' should always be non-null. Please report issue to the kotlinx.serialization tracker.';
            throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
          } else {
            break $l$block_0;
          }
        }
        var actual = findPolymorphicSerializer_0(casted, this, value);
        tmp_1 = isInterface(actual, SerializationStrategy) ? actual : THROW_CCE();
      } else {
        tmp_1 = serializer;
      }
      var actualSerializer = tmp_1;
      if (!(baseClassDiscriminator == null)) {
        access$checkEncodingConflicts$tPolymorphicKt(this.j1b(), serializer, actualSerializer, baseClassDiscriminator);
        checkKind(actualSerializer.to().cq());
        var serialName = actualSerializer.to().bq();
        this.r1f_1 = baseClassDiscriminator;
        this.s1f_1 = serialName;
      }
      actualSerializer.uo(this, value);
    }
  };
  protoOf(StreamingJsonEncoder).vr = function (descriptor) {
    var newMode = modeFor(this.l1f_1, descriptor);
    if (!(newMode.k1h_1 === Char$__init__impl__fq95zl(0))) {
      this.k1f_1.q1d(newMode.k1h_1);
      this.k1f_1.l1d();
    }
    var discriminator = this.r1f_1;
    if (!(discriminator == null)) {
      var tmp0_elvis_lhs = this.s1f_1;
      StreamingJsonEncoder$encodeTypeInfo(this, discriminator, tmp0_elvis_lhs == null ? descriptor.bq() : tmp0_elvis_lhs);
      this.r1f_1 = null;
      this.s1f_1 = null;
    }
    if (this.m1f_1.equals(newMode)) {
      return this;
    }
    var tmp1_safe_receiver = this.n1f_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver[newMode.a1_1];
    return tmp2_elvis_lhs == null ? new StreamingJsonEncoder(this.k1f_1, this.l1f_1, newMode, this.n1f_1) : tmp2_elvis_lhs;
  };
  protoOf(StreamingJsonEncoder).wr = function (descriptor) {
    if (!(this.m1f_1.l1h_1 === Char$__init__impl__fq95zl(0))) {
      this.k1f_1.m1d();
      this.k1f_1.o1d();
      this.k1f_1.q1d(this.m1f_1.l1h_1);
    }
  };
  protoOf(StreamingJsonEncoder).os = function (descriptor, index) {
    switch (this.m1f_1.a1_1) {
      case 1:
        if (!this.k1f_1.k1d_1) {
          this.k1f_1.q1d(Char$__init__impl__fq95zl(44));
        }

        this.k1f_1.n1d();
        break;
      case 2:
        if (!this.k1f_1.k1d_1) {
          var tmp;
          if ((index % 2 | 0) === 0) {
            this.k1f_1.q1d(Char$__init__impl__fq95zl(44));
            this.k1f_1.n1d();
            tmp = true;
          } else {
            this.k1f_1.q1d(Char$__init__impl__fq95zl(58));
            this.k1f_1.p1d();
            tmp = false;
          }
          this.q1f_1 = tmp;
        } else {
          this.q1f_1 = true;
          this.k1f_1.n1d();
        }

        break;
      case 3:
        if (index === 0)
          this.q1f_1 = true;
        if (index === 1) {
          this.k1f_1.q1d(Char$__init__impl__fq95zl(44));
          this.k1f_1.p1d();
          this.q1f_1 = false;
        }

        break;
      default:
        if (!this.k1f_1.k1d_1) {
          this.k1f_1.q1d(Char$__init__impl__fq95zl(44));
        }

        this.k1f_1.n1d();
        this.zs(getJsonElementName(descriptor, this.l1f_1, index));
        this.k1f_1.q1d(Char$__init__impl__fq95zl(58));
        this.k1f_1.p1d();
        break;
    }
    return true;
  };
  protoOf(StreamingJsonEncoder).ot = function (descriptor, index, serializer, value) {
    if (!(value == null) || this.p1f_1.v1a_1) {
      protoOf(AbstractEncoder).ot.call(this, descriptor, index, serializer, value);
    }
  };
  protoOf(StreamingJsonEncoder).bt = function (descriptor) {
    var tmp;
    if (get_isUnsignedNumber(descriptor)) {
      // Inline function 'kotlinx.serialization.json.internal.StreamingJsonEncoder.composerAs' call
      var tmp_0;
      if (this.k1f_1 instanceof ComposerForUnsignedNumbers) {
        tmp_0 = this.k1f_1;
      } else {
        var tmp0 = this.k1f_1.j1d_1;
        var p1 = this.q1f_1;
        tmp_0 = new ComposerForUnsignedNumbers(tmp0, p1);
      }
      var tmp$ret$0 = tmp_0;
      tmp = new StreamingJsonEncoder(tmp$ret$0, this.l1f_1, this.m1f_1, null);
    } else if (get_isUnquotedLiteral(descriptor)) {
      // Inline function 'kotlinx.serialization.json.internal.StreamingJsonEncoder.composerAs' call
      var tmp_1;
      if (this.k1f_1 instanceof ComposerForUnquotedLiterals) {
        tmp_1 = this.k1f_1;
      } else {
        var tmp0_0 = this.k1f_1.j1d_1;
        var p1_0 = this.q1f_1;
        tmp_1 = new ComposerForUnquotedLiterals(tmp0_0, p1_0);
      }
      var tmp$ret$2 = tmp_1;
      tmp = new StreamingJsonEncoder(tmp$ret$2, this.l1f_1, this.m1f_1, null);
    } else if (!(this.r1f_1 == null)) {
      // Inline function 'kotlin.apply' call
      this.s1f_1 = descriptor.bq();
      tmp = this;
    } else {
      tmp = protoOf(AbstractEncoder).bt.call(this, descriptor);
    }
    return tmp;
  };
  protoOf(StreamingJsonEncoder).qs = function () {
    this.k1f_1.s1d('null');
  };
  protoOf(StreamingJsonEncoder).rs = function (value) {
    if (this.q1f_1) {
      this.zs(value.toString());
    } else {
      this.k1f_1.b1e(value);
    }
  };
  protoOf(StreamingJsonEncoder).ss = function (value) {
    if (this.q1f_1) {
      this.zs(value.toString());
    } else {
      this.k1f_1.w1d(value);
    }
  };
  protoOf(StreamingJsonEncoder).ts = function (value) {
    if (this.q1f_1) {
      this.zs(value.toString());
    } else {
      this.k1f_1.y1d(value);
    }
  };
  protoOf(StreamingJsonEncoder).us = function (value) {
    if (this.q1f_1) {
      this.zs(value.toString());
    } else {
      this.k1f_1.z1d(value);
    }
  };
  protoOf(StreamingJsonEncoder).vs = function (value) {
    if (this.q1f_1) {
      this.zs(value.toString());
    } else {
      this.k1f_1.a1e(value);
    }
  };
  protoOf(StreamingJsonEncoder).ws = function (value) {
    if (this.q1f_1) {
      this.zs(value.toString());
    } else {
      this.k1f_1.u1d(value);
    }
    if (!this.p1f_1.a1b_1 && !isFinite(value)) {
      throw InvalidFloatingPointEncoded(value);
    }
  };
  protoOf(StreamingJsonEncoder).xs = function (value) {
    if (this.q1f_1) {
      this.zs(value.toString());
    } else {
      this.k1f_1.v1d(value);
    }
    if (!this.p1f_1.a1b_1 && !isFinite_0(value)) {
      throw InvalidFloatingPointEncoded(value);
    }
  };
  protoOf(StreamingJsonEncoder).ys = function (value) {
    this.zs(toString_1(value));
  };
  protoOf(StreamingJsonEncoder).zs = function (value) {
    return this.k1f_1.c1e(value);
  };
  protoOf(StreamingJsonEncoder).at = function (enumDescriptor, index) {
    this.zs(enumDescriptor.gq(index));
  };
  function get_isUnsignedNumber(_this__u8e3s4) {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return _this__u8e3s4.dq() && get_unsignedNumberDescriptors().i2(_this__u8e3s4);
  }
  function get_isUnquotedLiteral(_this__u8e3s4) {
    _init_properties_StreamingJsonEncoder_kt__pn1bsi();
    return _this__u8e3s4.dq() && equals(_this__u8e3s4, get_jsonUnquotedLiteralDescriptor());
  }
  var properties_initialized_StreamingJsonEncoder_kt_6ifwwk;
  function _init_properties_StreamingJsonEncoder_kt__pn1bsi() {
    var state = properties_initialized_StreamingJsonEncoder_kt_6ifwwk;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_StreamingJsonEncoder_kt_6ifwwk = 0;
    try {
      unsignedNumberDescriptors = setOf([serializer_1(UInt$Companion$getInstance()).to(), serializer_0(ULong$Companion$getInstance()).to(), serializer_2(UByte$Companion$getInstance()).to(), serializer_3(UShort$Companion$getInstance()).to()]);
    } catch ($p) {
      var reason = $p;
      properties_initialized_StreamingJsonEncoder_kt_6ifwwk = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_ESCAPE_STRINGS() {
    _init_properties_StringOps_kt__fcy1db();
    return ESCAPE_STRINGS;
  }
  var ESCAPE_STRINGS;
  var ESCAPE_MARKERS;
  function printQuoted(_this__u8e3s4, value) {
    _init_properties_StringOps_kt__fcy1db();
    _this__u8e3s4.s(Char$__init__impl__fq95zl(34));
    var lastPos = 0;
    var inductionVariable = 0;
    var last = value.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.code' call
        var this_0 = charCodeAt(value, i);
        var c = Char$toInt_impl_972ymf(this_0);
        if (c < get_ESCAPE_STRINGS().length && !(get_ESCAPE_STRINGS()[c] == null)) {
          _this__u8e3s4.rc(value, lastPos, i);
          _this__u8e3s4.q(get_ESCAPE_STRINGS()[c]);
          lastPos = i + 1 | 0;
        }
      }
       while (inductionVariable < last);
    if (!(lastPos === 0)) {
      _this__u8e3s4.rc(value, lastPos, value.length);
    } else {
      _this__u8e3s4.q(value);
    }
    _this__u8e3s4.s(Char$__init__impl__fq95zl(34));
  }
  function toBooleanStrictOrNull_0(_this__u8e3s4) {
    _init_properties_StringOps_kt__fcy1db();
    return equals_0(_this__u8e3s4, 'true', true) ? true : equals_0(_this__u8e3s4, 'false', true) ? false : null;
  }
  function toHexChar(i) {
    _init_properties_StringOps_kt__fcy1db();
    var d = i & 15;
    var tmp;
    if (d < 10) {
      // Inline function 'kotlin.code' call
      var this_0 = Char$__init__impl__fq95zl(48);
      var tmp$ret$0 = Char$toInt_impl_972ymf(this_0);
      tmp = numberToChar(d + tmp$ret$0 | 0);
    } else {
      var tmp_0 = d - 10 | 0;
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(97);
      var tmp$ret$1 = Char$toInt_impl_972ymf(this_1);
      tmp = numberToChar(tmp_0 + tmp$ret$1 | 0);
    }
    return tmp;
  }
  var properties_initialized_StringOps_kt_wzaea7;
  function _init_properties_StringOps_kt__fcy1db() {
    var state = properties_initialized_StringOps_kt_wzaea7;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_StringOps_kt_wzaea7 = 0;
    try {
      // Inline function 'kotlin.arrayOfNulls' call
      // Inline function 'kotlin.apply' call
      var this_0 = Array(93);
      var inductionVariable = 0;
      if (inductionVariable <= 31)
        do {
          var c = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var c1 = toHexChar(c >> 12);
          var c2 = toHexChar(c >> 8);
          var c3 = toHexChar(c >> 4);
          var c4 = toHexChar(c);
          this_0[c] = '\\u' + toString_1(c1) + toString_1(c2) + toString_1(c3) + toString_1(c4);
        }
         while (inductionVariable <= 31);
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(34);
      this_0[Char$toInt_impl_972ymf(this_1)] = '\\"';
      // Inline function 'kotlin.code' call
      var this_2 = Char$__init__impl__fq95zl(92);
      this_0[Char$toInt_impl_972ymf(this_2)] = '\\\\';
      // Inline function 'kotlin.code' call
      var this_3 = Char$__init__impl__fq95zl(9);
      this_0[Char$toInt_impl_972ymf(this_3)] = '\\t';
      // Inline function 'kotlin.code' call
      var this_4 = Char$__init__impl__fq95zl(8);
      this_0[Char$toInt_impl_972ymf(this_4)] = '\\b';
      // Inline function 'kotlin.code' call
      var this_5 = Char$__init__impl__fq95zl(10);
      this_0[Char$toInt_impl_972ymf(this_5)] = '\\n';
      // Inline function 'kotlin.code' call
      var this_6 = Char$__init__impl__fq95zl(13);
      this_0[Char$toInt_impl_972ymf(this_6)] = '\\r';
      this_0[12] = '\\f';
      ESCAPE_STRINGS = this_0;
      // Inline function 'kotlin.apply' call
      var this_7 = new Int8Array(128);
      var inductionVariable_0 = 0;
      if (inductionVariable_0 <= 31)
        do {
          var c_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          this_7[c_0] = 1;
        }
         while (inductionVariable_0 <= 31);
      // Inline function 'kotlin.code' call
      var this_8 = Char$__init__impl__fq95zl(34);
      var tmp = Char$toInt_impl_972ymf(this_8);
      // Inline function 'kotlin.code' call
      var this_9 = Char$__init__impl__fq95zl(34);
      var tmp$ret$3 = Char$toInt_impl_972ymf(this_9);
      this_7[tmp] = toByte(tmp$ret$3);
      // Inline function 'kotlin.code' call
      var this_10 = Char$__init__impl__fq95zl(92);
      var tmp_0 = Char$toInt_impl_972ymf(this_10);
      // Inline function 'kotlin.code' call
      var this_11 = Char$__init__impl__fq95zl(92);
      var tmp$ret$5 = Char$toInt_impl_972ymf(this_11);
      this_7[tmp_0] = toByte(tmp$ret$5);
      // Inline function 'kotlin.code' call
      var this_12 = Char$__init__impl__fq95zl(9);
      var tmp_1 = Char$toInt_impl_972ymf(this_12);
      // Inline function 'kotlin.code' call
      var this_13 = Char$__init__impl__fq95zl(116);
      var tmp$ret$7 = Char$toInt_impl_972ymf(this_13);
      this_7[tmp_1] = toByte(tmp$ret$7);
      // Inline function 'kotlin.code' call
      var this_14 = Char$__init__impl__fq95zl(8);
      var tmp_2 = Char$toInt_impl_972ymf(this_14);
      // Inline function 'kotlin.code' call
      var this_15 = Char$__init__impl__fq95zl(98);
      var tmp$ret$9 = Char$toInt_impl_972ymf(this_15);
      this_7[tmp_2] = toByte(tmp$ret$9);
      // Inline function 'kotlin.code' call
      var this_16 = Char$__init__impl__fq95zl(10);
      var tmp_3 = Char$toInt_impl_972ymf(this_16);
      // Inline function 'kotlin.code' call
      var this_17 = Char$__init__impl__fq95zl(110);
      var tmp$ret$11 = Char$toInt_impl_972ymf(this_17);
      this_7[tmp_3] = toByte(tmp$ret$11);
      // Inline function 'kotlin.code' call
      var this_18 = Char$__init__impl__fq95zl(13);
      var tmp_4 = Char$toInt_impl_972ymf(this_18);
      // Inline function 'kotlin.code' call
      var this_19 = Char$__init__impl__fq95zl(114);
      var tmp$ret$13 = Char$toInt_impl_972ymf(this_19);
      this_7[tmp_4] = toByte(tmp$ret$13);
      // Inline function 'kotlin.code' call
      var this_20 = Char$__init__impl__fq95zl(102);
      var tmp$ret$14 = Char$toInt_impl_972ymf(this_20);
      this_7[12] = toByte(tmp$ret$14);
      ESCAPE_MARKERS = this_7;
    } catch ($p) {
      var reason = $p;
      properties_initialized_StringOps_kt_wzaea7 = 2;
      staticInitializationFailure(reason);
    }
  }
  function readPolymorphicJson(_this__u8e3s4, discriminator, element, deserializer) {
    var descriptor = deserializer.to();
    return (new JsonTreeDecoder(_this__u8e3s4, element, descriptor, discriminator, descriptor)).ur(deserializer);
  }
  var AbstractJsonTreeDecoder$static_init_state;
  function AbstractJsonTreeDecoder$static_init() {
    var state = AbstractJsonTreeDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(AbstractJsonTreeDecoder);
    }
    AbstractJsonTreeDecoder$static_init_state = 0;
    try {
      NamedValueDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      AbstractJsonTreeDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function AbstractJsonTreeDecoder$unparsedPrimitive($this, literal, primitive, tag) {
    var type = startsWith(primitive, 'i') ? 'an ' + primitive : 'a ' + primitive;
    var tmp2 = "Failed to parse literal '" + literal.toString() + "' as " + type + ' value';
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var path = $this.k1i(tag);
    var tmp;
    if ($this.j1b().z18_1.h1b_1) {
      var tmp$ret$3 = toString($this.l1i());
      tmp = toString(minify(tmp$ret$3));
    } else {
      tmp = null;
    }
    var inputValue = tmp;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
  }
  function AbstractJsonTreeDecoder(json, value, polymorphicDiscriminator) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    AbstractJsonTreeDecoder$static_init();
    NamedValueDecoder.call(this);
    this.g1i_1 = json;
    this.h1i_1 = value;
    this.i1i_1 = polymorphicDiscriminator;
    this.j1i_1 = this.j1b().z18_1;
  }
  protoOf(AbstractJsonTreeDecoder).j1b = function () {
    return this.g1i_1;
  };
  protoOf(AbstractJsonTreeDecoder).n1 = function () {
    return this.h1i_1;
  };
  protoOf(AbstractJsonTreeDecoder).ks = function () {
    return this.j1b().ks();
  };
  protoOf(AbstractJsonTreeDecoder).l1i = function () {
    var tmp0_safe_receiver = this.u15();
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = this.m1i(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? this.n1() : tmp1_elvis_lhs;
  };
  protoOf(AbstractJsonTreeDecoder).k1i = function (currentTag) {
    return this.w15() + ('.' + currentTag);
  };
  protoOf(AbstractJsonTreeDecoder).k1b = function () {
    return this.l1i();
  };
  protoOf(AbstractJsonTreeDecoder).ur = function (deserializer) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.decodeSerializableValuePolymorphic' call
      var tmp;
      if (!(deserializer instanceof AbstractPolymorphicSerializer)) {
        tmp = true;
      } else {
        tmp = this.j1b().z18_1.y1a_1;
      }
      if (tmp) {
        tmp$ret$0 = deserializer.vo(this);
        break $l$block;
      }
      var discriminator = classDiscriminator(deserializer.to(), this.j1b());
      var tmp2 = this.k1b();
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = deserializer.to().bq();
      if (!(tmp2 instanceof JsonObject)) {
        var tmp2_0 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.w15();
        var tmp_0;
        if (this.j1b().z18_1.h1b_1) {
          var tmp$ret$6 = toString(tmp2);
          tmp_0 = toString(minify(tmp$ret$6));
        } else {
          tmp_0 = null;
        }
        var inputValue = tmp_0;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
      }
      var jsonTree = tmp2;
      var tmp0_safe_receiver = jsonTree.p1b(discriminator);
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_jsonPrimitive(tmp0_safe_receiver);
      var type = tmp1_safe_receiver == null ? null : get_contentOrNull(tmp1_safe_receiver);
      var tmp_1;
      try {
        tmp_1 = findPolymorphicSerializer(deserializer, this, type);
      } catch ($p) {
        if ($p instanceof SerializationException) {
          var it = $p;
          // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
          var shortMessage = ensureNotNull(it.message);
          var tmp_2;
          if (this.j1b().z18_1.h1b_1) {
            var tmp$ret$10 = jsonTree.toString();
            tmp_2 = toString(minify(tmp$ret$10));
          } else {
            tmp_2 = null;
          }
          var inputValue_0 = tmp_2;
          throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, shortMessage, null, null, inputValue_0), shortMessage, -1, null, inputValue_0, null);
        } else {
          throw $p;
        }
      }
      var tmp_3 = tmp_1;
      var actualSerializer = isInterface(tmp_3, DeserializationStrategy) ? tmp_3 : THROW_CCE();
      tmp$ret$0 = readPolymorphicJson(this.j1b(), discriminator, jsonTree, actualSerializer);
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).v15 = function (parentName, childName) {
    return childName;
  };
  protoOf(AbstractJsonTreeDecoder).vr = function (descriptor) {
    var currentObject = this.l1i();
    var tmp0_subject = descriptor.cq();
    var tmp;
    var tmp_0;
    if (equals(tmp0_subject, StructureKind$LIST$getInstance())) {
      tmp_0 = true;
    } else {
      tmp_0 = tmp0_subject instanceof PolymorphicKind;
    }
    if (tmp_0) {
      var tmp_1 = this.j1b();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = descriptor.bq();
      if (!(currentObject instanceof JsonArray)) {
        var tmp2 = 'Expected ' + getKClass(JsonArray).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.w15();
        var tmp_2;
        if (this.j1b().z18_1.h1b_1) {
          var tmp$ret$6 = toString(currentObject);
          tmp_2 = toString(minify(tmp$ret$6));
        } else {
          tmp_2 = null;
        }
        var inputValue = tmp_2;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      tmp = new JsonTreeListDecoder(tmp_1, currentObject);
    } else {
      if (equals(tmp0_subject, StructureKind$MAP$getInstance())) {
        // Inline function 'kotlinx.serialization.json.internal.selectMapMode' call
        var this_0 = this.j1b();
        var keyDescriptor = carrierDescriptor(descriptor.jq(0), this_0.ks());
        var keyKind = keyDescriptor.cq();
        var tmp_3;
        var tmp_4;
        if (keyKind instanceof PrimitiveKind) {
          tmp_4 = true;
        } else {
          tmp_4 = equals(keyKind, SerialKind$ENUM$getInstance());
        }
        if (tmp_4) {
          var tmp_5 = this.j1b();
          // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
          // Inline function 'kotlinx.serialization.json.internal.cast' call
          var serialName_0 = descriptor.bq();
          if (!(currentObject instanceof JsonObject)) {
            var tmp2_0 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName_0;
            // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
            var path_0 = this.w15();
            var tmp_6;
            if (this.j1b().z18_1.h1b_1) {
              var tmp$ret$15 = toString(currentObject);
              tmp_6 = toString(minify(tmp$ret$15));
            } else {
              tmp_6 = null;
            }
            var inputValue_0 = tmp_6;
            throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path_0, null, inputValue_0), tmp2_0, -1, path_0, inputValue_0, null);
          }
          tmp_3 = new JsonTreeMapDecoder(tmp_5, currentObject, descriptor);
        } else {
          if (this_0.z18_1.t1a_1) {
            var tmp_7 = this.j1b();
            // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
            // Inline function 'kotlinx.serialization.json.internal.cast' call
            var serialName_1 = descriptor.bq();
            if (!(currentObject instanceof JsonArray)) {
              var tmp2_1 = 'Expected ' + getKClass(JsonArray).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName_1;
              // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
              var path_1 = this.w15();
              var tmp_8;
              if (this.j1b().z18_1.h1b_1) {
                var tmp$ret$23 = toString(currentObject);
                tmp_8 = toString(minify(tmp$ret$23));
              } else {
                tmp_8 = null;
              }
              var inputValue_1 = tmp_8;
              throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_1, path_1, null, inputValue_1), tmp2_1, -1, path_1, inputValue_1, null);
            }
            tmp_3 = new JsonTreeListDecoder(tmp_7, currentObject);
          } else {
            throw InvalidKeyKindException(keyDescriptor);
          }
        }
        tmp = tmp_3;
      } else {
        var tmp_9 = this.j1b();
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
        // Inline function 'kotlinx.serialization.json.internal.cast' call
        var serialName_2 = descriptor.bq();
        if (!(currentObject instanceof JsonObject)) {
          var tmp2_2 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(currentObject).o() + ' as the serialized body of ' + serialName_2;
          // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
          var path_2 = this.w15();
          var tmp_10;
          if (this.j1b().z18_1.h1b_1) {
            var tmp$ret$30 = toString(currentObject);
            tmp_10 = toString(minify(tmp$ret$30));
          } else {
            tmp_10 = null;
          }
          var inputValue_2 = tmp_10;
          throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_2, path_2, null, inputValue_2), tmp2_2, -1, path_2, inputValue_2, null);
        }
        tmp = new JsonTreeDecoder(tmp_9, currentObject, descriptor, this.i1i_1);
      }
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeDecoder).wr = function (descriptor) {
  };
  protoOf(AbstractJsonTreeDecoder).gr = function () {
    return !(this.l1i() instanceof JsonNull);
  };
  protoOf(AbstractJsonTreeDecoder).n1i = function (tag, enumDescriptor) {
    var tmp = this.j1b();
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
    var tmp2 = this.m1i(tag);
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var serialName = enumDescriptor.bq();
    if (!(tmp2 instanceof JsonPrimitive)) {
      var tmp2_0 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var path = this.k1i(tag);
      var tmp_0;
      if (this.j1b().z18_1.h1b_1) {
        var tmp$ret$7 = toString(tmp2);
        tmp_0 = toString(minify(tmp$ret$7));
      } else {
        tmp_0 = null;
      }
      var inputValue = tmp_0;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
    }
    return getJsonNameIndexOrThrow(enumDescriptor, tmp, tmp2.r1b());
  };
  protoOf(AbstractJsonTreeDecoder).i16 = function (tag, enumDescriptor) {
    var tmp = ensureNotNull(tag);
    return this.n1i(typeof tmp === 'string' ? tmp : THROW_CCE(), enumDescriptor);
  };
  protoOf(AbstractJsonTreeDecoder).o1i = function (tag) {
    return !(this.m1i(tag) === JsonNull$getInstance());
  };
  protoOf(AbstractJsonTreeDecoder).y15 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.o1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).p1i = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.m1i(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'boolean';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp;
        if (this.j1b().z18_1.h1b_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_booleanOrNull(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'boolean', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'boolean', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).z15 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.p1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).q1i = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.m1i(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'byte';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp;
        if (this.j1b().z18_1.h1b_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_0;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-128, 127);
        if (contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_0 = convertToByte(result);
        } else {
          tmp_0 = null;
        }
        var tmp0_elvis_lhs = tmp_0;
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'byte', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'byte', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).a16 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.q1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).r1i = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.m1i(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'short';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp;
        if (this.j1b().z18_1.h1b_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_0;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-32768, 32767);
        if (contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_0 = convertToShort(result);
        } else {
          tmp_0 = null;
        }
        var tmp0_elvis_lhs = tmp_0;
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'short', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'short', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).b16 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.r1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).s1i = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.m1i(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'int';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp;
        if (this.j1b().z18_1.h1b_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var result = parseLongImpl(literal);
        var tmp_0;
        // Inline function 'kotlin.ranges.contains' call
        var this_0 = numberRangeToNumber(-2147483648, 2147483647);
        if (contains(isInterface(this_0, ClosedRange) ? this_0 : THROW_CCE(), result)) {
          tmp_0 = convertToInt(result);
        } else {
          tmp_0 = null;
        }
        var tmp0_elvis_lhs = tmp_0;
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'int', tag);
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'int', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).c16 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.s1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).t1i = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.m1i(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'long';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp;
        if (this.j1b().z18_1.h1b_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = parseLongImpl(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'long', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'long', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).d16 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.t1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).u1i = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.m1i(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'float';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp;
        if (this.j1b().z18_1.h1b_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_float(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'float', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'float', tag);
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.j1b().z18_1.a1b_1;
    if (specialFp || isFinite(result))
      return result;
    // Inline function 'kotlinx.serialization.json.internal.InvalidFloatingPointDecoded' call
    var tmp2_0 = access$nonFiniteFpMessage$tJsonExceptionsKt(result, tag);
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var hint = "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'";
    var tmp_1;
    if (this.j1b().z18_1.h1b_1) {
      var tmp$ret$13 = toString(this.l1i());
      tmp_1 = toString(minify(tmp$ret$13));
    } else {
      tmp_1 = null;
    }
    var inputValue_0 = tmp_1;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, null, hint, inputValue_0), tmp2_0, -1, null, inputValue_0, hint);
  };
  protoOf(AbstractJsonTreeDecoder).e16 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.u1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).v1i = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.m1i(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'double';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp;
        if (this.j1b().z18_1.h1b_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = get_double(literal);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'double', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'double', tag);
        } else {
          throw $p;
        }
      }
    }
    var result = tmp$ret$0;
    var specialFp = this.j1b().z18_1.a1b_1;
    if (specialFp || isFinite_0(result))
      return result;
    // Inline function 'kotlinx.serialization.json.internal.InvalidFloatingPointDecoded' call
    var tmp2_0 = access$nonFiniteFpMessage$tJsonExceptionsKt(result, tag);
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var hint = "It is possible to deserialize them using 'JsonBuilder.allowSpecialFloatingPointValues = true'";
    var tmp_1;
    if (this.j1b().z18_1.h1b_1) {
      var tmp$ret$13 = toString(this.l1i());
      tmp_1 = toString(minify(tmp$ret$13));
    } else {
      tmp_1 = null;
    }
    var inputValue_0 = tmp_1;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, null, hint, inputValue_0), tmp2_0, -1, null, inputValue_0, hint);
  };
  protoOf(AbstractJsonTreeDecoder).f16 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.v1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).w1i = function (tag) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var value = this.m1i(tag);
      if (!(value instanceof JsonPrimitive)) {
        var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'char';
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp;
        if (this.j1b().z18_1.h1b_1) {
          var tmp$ret$7 = toString(value);
          tmp = toString(minify(tmp$ret$7));
        } else {
          tmp = null;
        }
        var inputValue = tmp;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
      }
      var literal = value;
      try {
        var tmp0_elvis_lhs = new Char(single(literal.r1b()));
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'char', tag);
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        tmp$ret$0 = tmp_0.w1_1;
        break $l$block;
      } catch ($p) {
        if ($p instanceof IllegalArgumentException) {
          var e = $p;
          AbstractJsonTreeDecoder$unparsedPrimitive(this, literal, 'char', tag);
        } else {
          throw $p;
        }
      }
    }
    return tmp$ret$0;
  };
  protoOf(AbstractJsonTreeDecoder).g16 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.w1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).x1i = function (tag) {
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
    // Inline function 'kotlinx.serialization.json.internal.cast' call
    var value = this.m1i(tag);
    if (!(value instanceof JsonPrimitive)) {
      var tmp2 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(value).o() + ' as the serialized body of ' + 'string';
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var path = this.k1i(tag);
      var tmp;
      if (this.j1b().z18_1.h1b_1) {
        var tmp$ret$6 = toString(value);
        tmp = toString(minify(tmp$ret$6));
      } else {
        tmp = null;
      }
      var inputValue = tmp;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, path, null, inputValue), tmp2, -1, path, inputValue, null);
    }
    var value_0 = value;
    if (!(value_0 instanceof JsonLiteral)) {
      var tmp2_0 = "Expected string value for a non-null key '" + tag + "', got null literal instead";
      var tmp4 = this.k1i(tag);
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var hint = "Use 'coerceInputValues = true' in 'Json {}' builder to coerce nulls if property has a default value.";
      var tmp_0;
      if (this.j1b().z18_1.h1b_1) {
        var tmp$ret$10 = toString(this.l1i());
        tmp_0 = toString(minify(tmp$ret$10));
      } else {
        tmp_0 = null;
      }
      var inputValue_0 = tmp_0;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, tmp4, hint, inputValue_0), tmp2_0, -1, tmp4, inputValue_0, hint);
    }
    if (!value_0.b1c_1 && !this.j1b().z18_1.s1a_1) {
      var tmp2_1 = "String literal for value of key '" + tag + "' should be quoted";
      var tmp4_0 = this.k1i(tag);
      // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
      var hint_0 = "Use 'isLenient = true' in 'Json {}' builder to accept non-compliant JSON.";
      var tmp_1;
      if (this.j1b().z18_1.h1b_1) {
        var tmp$ret$14 = toString(this.l1i());
        tmp_1 = toString(minify(tmp$ret$14));
      } else {
        tmp_1 = null;
      }
      var inputValue_1 = tmp_1;
      throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_1, tmp4_0, hint_0, inputValue_1), tmp2_1, -1, tmp4_0, inputValue_1, hint_0);
    }
    return value_0.d1c_1;
  };
  protoOf(AbstractJsonTreeDecoder).h16 = function (tag) {
    var tmp = ensureNotNull(tag);
    return this.x1i(typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(AbstractJsonTreeDecoder).y1i = function (tag, inlineDescriptor) {
    var tmp;
    if (get_isUnsignedNumber(inlineDescriptor)) {
      var tmp_0 = this.j1b();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.getPrimitiveValue' call
      var tmp2 = this.m1i(tag);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = inlineDescriptor.bq();
      if (!(tmp2 instanceof JsonPrimitive)) {
        var tmp2_0 = 'Expected ' + getKClass(JsonPrimitive).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.k1i(tag);
        var tmp_1;
        if (this.j1b().z18_1.h1b_1) {
          var tmp$ret$7 = toString(tmp2);
          tmp_1 = toString(minify(tmp$ret$7));
        } else {
          tmp_1 = null;
        }
        var inputValue = tmp_1;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
      }
      var lexer = StringJsonLexer_0(tmp_0, tmp2.r1b());
      tmp = new JsonDecoderForUnsignedTypes(lexer, this.j1b());
    } else {
      tmp = protoOf(NamedValueDecoder).j16.call(this, tag, inlineDescriptor);
    }
    return tmp;
  };
  protoOf(AbstractJsonTreeDecoder).j16 = function (tag, inlineDescriptor) {
    var tmp = ensureNotNull(tag);
    return this.y1i(typeof tmp === 'string' ? tmp : THROW_CCE(), inlineDescriptor);
  };
  protoOf(AbstractJsonTreeDecoder).sr = function (descriptor) {
    return !(this.u15() == null) ? protoOf(NamedValueDecoder).sr.call(this, descriptor) : (new JsonPrimitiveDecoder(this.j1b(), this.n1(), this.i1i_1)).sr(descriptor);
  };
  var JsonTreeDecoder$static_init_state;
  function JsonTreeDecoder$static_init() {
    var state = JsonTreeDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonTreeDecoder);
    }
    JsonTreeDecoder$static_init_state = 0;
    try {
      AbstractJsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonTreeDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonTreeDecoder$coerceInputValue($this, descriptor, index, element) {
    var tmp0 = $this.j1b();
    var tmp$ret$0;
    $l$block_2: {
      // Inline function 'kotlinx.serialization.json.internal.tryCoerceValue' call
      var isOptional = descriptor.kq(index);
      var elementDescriptor = descriptor.jq(index);
      var tmp;
      if (isOptional && !elementDescriptor.up()) {
        tmp = element instanceof JsonNull;
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_2;
      }
      if (equals(elementDescriptor.cq(), SerialKind$ENUM$getInstance())) {
        var tmp_0;
        if (elementDescriptor.up()) {
          tmp_0 = element instanceof JsonNull;
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp$ret$0 = false;
          break $l$block_2;
        }
        var tmp0_safe_receiver = element instanceof JsonPrimitive ? element : null;
        var tmp0_elvis_lhs = tmp0_safe_receiver == null ? null : get_contentOrNull(tmp0_safe_receiver);
        var tmp_1;
        if (tmp0_elvis_lhs == null) {
          tmp$ret$0 = false;
          break $l$block_2;
        } else {
          tmp_1 = tmp0_elvis_lhs;
        }
        var enumValue = tmp_1;
        var enumIndex = getJsonNameIndex(elementDescriptor, tmp0, enumValue);
        var coerceToNull = !tmp0.z18_1.v1a_1 && elementDescriptor.up();
        if (enumIndex === -3 && (isOptional || coerceToNull)) {
          tmp$ret$0 = true;
          break $l$block_2;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  }
  function JsonTreeDecoder$throwUnknownKey($this, key) {
    var tmp2 = "Encountered an unknown key '" + key + "'";
    var tmp4 = $this.w15();
    // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
    var hint = "Use 'ignoreUnknownKeys = true' in 'Json {}' builder or '@JsonIgnoreUnknownKeys' annotation to ignore unknown keys.";
    var tmp;
    if ($this.j1b().z18_1.h1b_1) {
      var tmp$ret$3 = $this.n1().toString();
      tmp = toString(minify(tmp$ret$3));
    } else {
      tmp = null;
    }
    var inputValue = tmp;
    throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2, tmp4, hint, inputValue), tmp2, -1, tmp4, inputValue, hint);
  }
  function JsonTreeDecoder(json, value, descriptor, polymorphicDiscriminator, polyDescriptor) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    polyDescriptor = polyDescriptor === VOID ? null : polyDescriptor;
    JsonTreeDecoder$static_init();
    AbstractJsonTreeDecoder.call(this, json, value, polymorphicDiscriminator);
    this.f1j_1 = value;
    this.g1j_1 = polyDescriptor;
    this.h1j_1 = this.n1().l1().t();
    this.i1j_1 = this.j1i_1.v1a_1 ? null : new JsonElementMarker(descriptor);
    this.j1j_1 = null;
    this.k1j_1 = null;
  }
  protoOf(JsonTreeDecoder).n1 = function () {
    return this.f1j_1;
  };
  protoOf(JsonTreeDecoder).ms = function (descriptor) {
    var entries = this.h1j_1;
    $l$loop: while (entries.u()) {
      var entry = entries.v();
      var key = entry.m1();
      var index = getJsonNameIndex(descriptor, this.j1b(), key);
      if (!(index === -3)) {
        if (this.j1i_1.x1a_1 && JsonTreeDecoder$coerceInputValue(this, descriptor, index, entry.n1())) {
          continue $l$loop;
        }
        var tmp0_safe_receiver = this.i1j_1;
        if (tmp0_safe_receiver == null)
          null;
        else {
          tmp0_safe_receiver.q1e(index);
        }
        this.j1j_1 = key;
        this.k1j_1 = entry.n1();
        return index;
      }
      if (!(key === this.i1i_1) && !ignoreUnknownKeys(descriptor, this.j1b())) {
        JsonTreeDecoder$throwUnknownKey(this, key);
      }
    }
    var tmp1_safe_receiver = this.i1j_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.r1e();
    var markerIndex = tmp2_elvis_lhs == null ? -1 : tmp2_elvis_lhs;
    if (!(markerIndex === -1)) {
      this.j1j_1 = descriptor.gq(markerIndex);
      this.k1j_1 = null;
    }
    return markerIndex;
  };
  protoOf(JsonTreeDecoder).gr = function () {
    var tmp;
    var tmp0_safe_receiver = this.i1j_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.p1e_1;
    if (!(tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs)) {
      tmp = protoOf(AbstractJsonTreeDecoder).gr.call(this);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(JsonTreeDecoder).q15 = function (descriptor, index) {
    var tmp0_elvis_lhs = this.j1j_1;
    return tmp0_elvis_lhs == null ? descriptor.gq(index) : tmp0_elvis_lhs;
  };
  protoOf(JsonTreeDecoder).m1i = function (tag) {
    var tmp0_elvis_lhs = this.k1j_1;
    return tmp0_elvis_lhs == null ? getValue(this.n1(), tag) : tmp0_elvis_lhs;
  };
  protoOf(JsonTreeDecoder).vr = function (descriptor) {
    if (descriptor === this.g1j_1) {
      var tmp = this.j1b();
      var tmp2 = this.l1i();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonTreeDecoder.cast' call
      // Inline function 'kotlinx.serialization.json.internal.cast' call
      var serialName = this.g1j_1.bq();
      if (!(tmp2 instanceof JsonObject)) {
        var tmp2_0 = 'Expected ' + getKClass(JsonObject).o() + ', but had ' + getKClassFromExpression(tmp2).o() + ' as the serialized body of ' + serialName;
        // Inline function 'kotlinx.serialization.json.internal.decodingExceptionOf' call
        var path = this.w15();
        var tmp_0;
        if (this.j1b().z18_1.h1b_1) {
          var tmp$ret$6 = toString(tmp2);
          tmp_0 = toString(minify(tmp$ret$6));
        } else {
          tmp_0 = null;
        }
        var inputValue = tmp_0;
        throw new JsonDecodingException(access$formatDecodingException$tJsonExceptionsKt(-1, tmp2_0, path, null, inputValue), tmp2_0, -1, path, inputValue, null);
      }
      return new JsonTreeDecoder(tmp, tmp2, descriptor, this.i1i_1, this.g1j_1);
    }
    return protoOf(AbstractJsonTreeDecoder).vr.call(this, descriptor);
  };
  var JsonTreeListDecoder$static_init_state;
  function JsonTreeListDecoder$static_init() {
    var state = JsonTreeListDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonTreeListDecoder);
    }
    JsonTreeListDecoder$static_init_state = 0;
    try {
      AbstractJsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonTreeListDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonTreeListDecoder(json, value) {
    JsonTreeListDecoder$static_init();
    AbstractJsonTreeDecoder.call(this, json, value);
    this.r1j_1 = value;
    this.s1j_1 = this.r1j_1.d1();
    this.t1j_1 = -1;
  }
  protoOf(JsonTreeListDecoder).n1 = function () {
    return this.r1j_1;
  };
  protoOf(JsonTreeListDecoder).q15 = function (descriptor, index) {
    return index.toString();
  };
  protoOf(JsonTreeListDecoder).m1i = function (tag) {
    return this.r1j_1.i1(toInt(tag));
  };
  protoOf(JsonTreeListDecoder).ms = function (descriptor) {
    while (this.t1j_1 < (this.s1j_1 - 1 | 0)) {
      this.t1j_1 = this.t1j_1 + 1 | 0;
      return this.t1j_1;
    }
    return -1;
  };
  var JsonPrimitiveDecoder$static_init_state;
  function JsonPrimitiveDecoder$static_init() {
    var state = JsonPrimitiveDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonPrimitiveDecoder);
    }
    JsonPrimitiveDecoder$static_init_state = 0;
    try {
      AbstractJsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonPrimitiveDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonPrimitiveDecoder(json, value, polymorphicDiscriminator) {
    polymorphicDiscriminator = polymorphicDiscriminator === VOID ? null : polymorphicDiscriminator;
    JsonPrimitiveDecoder$static_init();
    AbstractJsonTreeDecoder.call(this, json, value, polymorphicDiscriminator);
    this.a1k_1 = value;
    this.k16('primitive');
  }
  protoOf(JsonPrimitiveDecoder).n1 = function () {
    return this.a1k_1;
  };
  protoOf(JsonPrimitiveDecoder).ms = function (descriptor) {
    return 0;
  };
  protoOf(JsonPrimitiveDecoder).m1i = function (tag) {
    // Inline function 'kotlin.require' call
    if (!(tag === 'primitive')) {
      var message = "This input can only handle primitives with 'primitive' tag";
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return this.a1k_1;
  };
  var JsonTreeMapDecoder$static_init_state;
  function JsonTreeMapDecoder$static_init() {
    var state = JsonTreeMapDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(JsonTreeMapDecoder);
    }
    JsonTreeMapDecoder$static_init_state = 0;
    try {
      JsonTreeDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      JsonTreeMapDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function JsonTreeMapDecoder(json, value, descriptor) {
    JsonTreeMapDecoder$static_init();
    JsonTreeDecoder.call(this, json, value, descriptor);
    this.n1k_1 = toList(value.t2());
    this.o1k_1 = imul(this.n1k_1.d1(), 2);
    this.p1k_1 = -1;
  }
  protoOf(JsonTreeMapDecoder).q15 = function (descriptor, index) {
    var i = index / 2 | 0;
    return this.n1k_1.i1(i);
  };
  protoOf(JsonTreeMapDecoder).ms = function (descriptor) {
    while (this.p1k_1 < (this.o1k_1 - 1 | 0)) {
      this.p1k_1 = this.p1k_1 + 1 | 0;
      return this.p1k_1;
    }
    return -1;
  };
  protoOf(JsonTreeMapDecoder).m1i = function (tag) {
    return (this.p1k_1 % 2 | 0) === 0 ? JsonPrimitive_0(tag) : getValue(this.n1(), tag);
  };
  protoOf(JsonTreeMapDecoder).wr = function (descriptor) {
  };
  function AbstractJsonLexer$appendEscape($this, lastPosition, current) {
    $this.q1k(lastPosition, current);
    return AbstractJsonLexer$appendEsc($this, current + 1 | 0);
  }
  function AbstractJsonLexer$decodedString($this, lastPosition, currentPosition) {
    $this.q1k(lastPosition, currentPosition);
    var result = $this.t19_1.toString();
    $this.t19_1.xc(0);
    return result;
  }
  function AbstractJsonLexer$takePeeked($this) {
    // Inline function 'kotlin.also' call
    var this_0 = ensureNotNull($this.s19_1);
    $this.s19_1 = null;
    return this_0;
  }
  function AbstractJsonLexer$wasUnquotedString($this) {
    return !(charSequenceGet($this.r1k(), $this.q19_1 - 1 | 0) === Char$__init__impl__fq95zl(34));
  }
  function AbstractJsonLexer$appendEsc($this, startPosition) {
    var currentPosition = startPosition;
    currentPosition = $this.s1k(currentPosition);
    if (currentPosition === -1) {
      $this.t1e('Expected escape sequence to continue, got EOF');
    }
    var tmp = $this.r1k();
    var _unary__edvuaz = currentPosition;
    currentPosition = _unary__edvuaz + 1 | 0;
    var currentChar = charSequenceGet(tmp, _unary__edvuaz);
    if (currentChar === Char$__init__impl__fq95zl(117)) {
      return AbstractJsonLexer$appendHex($this, $this.r1k(), currentPosition);
    }
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(currentChar);
    var c = escapeToChar(tmp$ret$0);
    if (c === Char$__init__impl__fq95zl(0)) {
      $this.t1e("Invalid escaped char '" + toString_1(currentChar) + "'");
    }
    $this.t19_1.s(c);
    return currentPosition;
  }
  function AbstractJsonLexer$appendHex($this, source, startPos) {
    if ((startPos + 4 | 0) >= charSequenceLength(source)) {
      $this.q19_1 = startPos;
      $this.t1k();
      if (($this.q19_1 + 4 | 0) >= charSequenceLength(source)) {
        $this.t1e('Unexpected EOF during unicode escape');
      }
      return AbstractJsonLexer$appendHex($this, source, $this.q19_1);
    }
    $this.t19_1.s(numberToChar((((AbstractJsonLexer$fromHexChar($this, source, startPos) << 12) + (AbstractJsonLexer$fromHexChar($this, source, startPos + 1 | 0) << 8) | 0) + (AbstractJsonLexer$fromHexChar($this, source, startPos + 2 | 0) << 4) | 0) + AbstractJsonLexer$fromHexChar($this, source, startPos + 3 | 0) | 0));
    return startPos + 4 | 0;
  }
  function AbstractJsonLexer$fromHexChar($this, source, currentPosition) {
    var character = charSequenceGet(source, currentPosition);
    var tmp;
    if (Char$__init__impl__fq95zl(48) <= character ? character <= Char$__init__impl__fq95zl(57) : false) {
      // Inline function 'kotlin.code' call
      var tmp_0 = Char$toInt_impl_972ymf(character);
      // Inline function 'kotlin.code' call
      var this_0 = Char$__init__impl__fq95zl(48);
      tmp = tmp_0 - Char$toInt_impl_972ymf(this_0) | 0;
    } else if (Char$__init__impl__fq95zl(97) <= character ? character <= Char$__init__impl__fq95zl(102) : false) {
      // Inline function 'kotlin.code' call
      var tmp_1 = Char$toInt_impl_972ymf(character);
      // Inline function 'kotlin.code' call
      var this_1 = Char$__init__impl__fq95zl(97);
      tmp = (tmp_1 - Char$toInt_impl_972ymf(this_1) | 0) + 10 | 0;
    } else if (Char$__init__impl__fq95zl(65) <= character ? character <= Char$__init__impl__fq95zl(70) : false) {
      // Inline function 'kotlin.code' call
      var tmp_2 = Char$toInt_impl_972ymf(character);
      // Inline function 'kotlin.code' call
      var this_2 = Char$__init__impl__fq95zl(65);
      tmp = (tmp_2 - Char$toInt_impl_972ymf(this_2) | 0) + 10 | 0;
    } else {
      $this.t1e("Invalid toHexChar char '" + toString_1(character) + "' in unicode escape");
    }
    return tmp;
  }
  function consumeBoolean2($this, start) {
    var current = $this.s1k(start);
    if (current >= charSequenceLength($this.r1k()) || current === -1) {
      $this.t1e('EOF');
    }
    var tmp = $this.r1k();
    var _unary__edvuaz = current;
    current = _unary__edvuaz + 1 | 0;
    // Inline function 'kotlin.code' call
    var this_0 = charSequenceGet(tmp, _unary__edvuaz);
    var tmp0_subject = Char$toInt_impl_972ymf(this_0) | 32;
    var tmp_0;
    // Inline function 'kotlin.code' call
    var this_1 = Char$__init__impl__fq95zl(116);
    if (tmp0_subject === Char$toInt_impl_972ymf(this_1)) {
      AbstractJsonLexer$consumeBooleanLiteral($this, 'rue', current);
      tmp_0 = true;
    } else {
      // Inline function 'kotlin.code' call
      var this_2 = Char$__init__impl__fq95zl(102);
      if (tmp0_subject === Char$toInt_impl_972ymf(this_2)) {
        AbstractJsonLexer$consumeBooleanLiteral($this, 'alse', current);
        tmp_0 = false;
      } else {
        $this.t1e("Expected valid boolean literal prefix, but had '" + $this.c1g() + "'");
      }
    }
    return tmp_0;
  }
  function AbstractJsonLexer$consumeBooleanLiteral($this, literalSuffix, current) {
    if ((charSequenceLength($this.r1k()) - current | 0) < literalSuffix.length) {
      $this.t1e('Unexpected end of boolean literal');
    }
    var inductionVariable = 0;
    var last = charSequenceLength(literalSuffix) - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var expected = charCodeAt(literalSuffix, i);
        var actual = charSequenceGet($this.r1k(), current + i | 0);
        // Inline function 'kotlin.code' call
        // Inline function 'kotlin.code' call
        if (!(Char$toInt_impl_972ymf(expected) === (Char$toInt_impl_972ymf(actual) | 32))) {
          $this.t1e("Expected valid boolean literal prefix, but had '" + $this.c1g() + "'");
        }
      }
       while (inductionVariable <= last);
    $this.q19_1 = current + literalSuffix.length | 0;
  }
  function AbstractJsonLexer$consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive) {
    switch (isExponentPositive) {
      case false:
        // Inline function 'kotlin.math.pow' call

        var x = -toNumber(exponentAccumulator);
        var tmp = Math.pow(10.0, x);
        break;
      case true:
        // Inline function 'kotlin.math.pow' call

        var x_0 = toNumber(exponentAccumulator);
        tmp = Math.pow(10.0, x_0);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function AbstractJsonLexer(configuration) {
    this.p19_1 = configuration;
    this.q19_1 = 0;
    this.r19_1 = new JsonPath(this.p19_1);
    this.s19_1 = null;
    this.t19_1 = StringBuilder$StringBuilder_init_$Create$_0();
  }
  protoOf(AbstractJsonLexer).t1k = function () {
  };
  protoOf(AbstractJsonLexer).r1h = function () {
    var current = this.u1k();
    var source = this.r1k();
    if (current >= charSequenceLength(source) || current === -1)
      return false;
    if (charSequenceGet(source, current) === Char$__init__impl__fq95zl(44)) {
      this.q19_1 = this.q19_1 + 1 | 0;
      return true;
    }
    return false;
  };
  protoOf(AbstractJsonLexer).v1k = function (c) {
    return c === Char$__init__impl__fq95zl(125) || c === Char$__init__impl__fq95zl(93) || (c === Char$__init__impl__fq95zl(58) || c === Char$__init__impl__fq95zl(44)) ? false : true;
  };
  protoOf(AbstractJsonLexer).u19 = function () {
    var nextToken = this.e1g();
    if (!(nextToken === 10)) {
      this.t1e('Expected EOF after parsing, but had ' + toString_1(charSequenceGet(this.r1k(), this.q19_1 - 1 | 0)) + ' instead');
    }
  };
  protoOf(AbstractJsonLexer).y1f = function (expected) {
    var token = this.e1g();
    if (!(token === expected)) {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected_0 = tokenDescription(expected);
      var position = true && this.q19_1 > 0 ? this.q19_1 - 1 | 0 : this.q19_1;
      var s = this.q19_1 === charSequenceLength(this.r1k()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.r1k(), position));
      var tmp$ret$1 = 'Expected ' + expected_0 + ", but had '" + s + "' instead";
      this.t1e(tmp$ret$1, position);
    }
    return token;
  };
  protoOf(AbstractJsonLexer).w1k = function (expected) {
    if (this.q19_1 > 0 && expected === Char$__init__impl__fq95zl(34)) {
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.withPositionRollback' call
        var snapshot = this.q19_1;
        try {
          this.q19_1 = this.q19_1 - 1 | 0;
          tmp$ret$0 = this.c1g();
          break $l$block;
        }finally {
          this.q19_1 = snapshot;
        }
      }
      var inputLiteral = tmp$ret$0;
      if (inputLiteral === 'null') {
        this.s1e("Expected string literal but 'null' literal was found", this.q19_1 - 1 | 0, "Use 'coerceInputValues = true' in 'Json {}' builder to coerce nulls if property has a default value.");
      }
    }
    // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
    var expectedToken = charToTokenClass(expected);
    var expected_0 = tokenDescription(expectedToken);
    var position = true && this.q19_1 > 0 ? this.q19_1 - 1 | 0 : this.q19_1;
    var s = this.q19_1 === charSequenceLength(this.r1k()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.r1k(), position));
    var tmp$ret$3 = 'Expected ' + expected_0 + ", but had '" + s + "' instead";
    this.t1e(tmp$ret$3, position);
  };
  protoOf(AbstractJsonLexer).z1f = function () {
    var source = this.r1k();
    var cpos = this.q19_1;
    $l$loop_0: while (true) {
      cpos = this.s1k(cpos);
      if (cpos === -1)
        break $l$loop_0;
      var ch = charSequenceGet(source, cpos);
      if (ch === Char$__init__impl__fq95zl(32) || ch === Char$__init__impl__fq95zl(10) || ch === Char$__init__impl__fq95zl(13) || ch === Char$__init__impl__fq95zl(9)) {
        cpos = cpos + 1 | 0;
        continue $l$loop_0;
      }
      this.q19_1 = cpos;
      return charToTokenClass(ch);
    }
    this.q19_1 = cpos;
    return 10;
  };
  protoOf(AbstractJsonLexer).s1h = function (doConsume) {
    var current = this.u1k();
    current = this.s1k(current);
    var len = charSequenceLength(this.r1k()) - current | 0;
    if (len < 4 || current === -1)
      return false;
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!(charCodeAt('null', i) === charSequenceGet(this.r1k(), current + i | 0)))
          return false;
      }
       while (inductionVariable <= 3);
    if (len > 4 && charToTokenClass(charSequenceGet(this.r1k(), current + 4 | 0)) === 0)
      return false;
    if (doConsume) {
      this.q19_1 = current + 4 | 0;
    }
    return true;
  };
  protoOf(AbstractJsonLexer).z1h = function (doConsume, $super) {
    doConsume = doConsume === VOID ? true : doConsume;
    return $super === VOID ? this.s1h(doConsume) : $super.s1h.call(this, doConsume);
  };
  protoOf(AbstractJsonLexer).t1h = function (isLenient) {
    var token = this.z1f();
    var tmp;
    if (isLenient) {
      if (!(token === 1) && !(token === 0))
        return null;
      tmp = this.c1g();
    } else {
      if (!(token === 1))
        return null;
      tmp = this.b1g();
    }
    var string = tmp;
    this.s19_1 = string;
    return string;
  };
  protoOf(AbstractJsonLexer).x1k = function () {
    this.s19_1 = null;
  };
  protoOf(AbstractJsonLexer).y1k = function (startPos, endPos) {
    // Inline function 'kotlin.text.substring' call
    var this_0 = this.r1k();
    return toString(charSequenceSubSequence(this_0, startPos, endPos));
  };
  protoOf(AbstractJsonLexer).b1g = function () {
    if (!(this.s19_1 == null)) {
      return AbstractJsonLexer$takePeeked(this);
    }
    return this.w1h();
  };
  protoOf(AbstractJsonLexer).consumeString2 = function (source, startPosition, current) {
    var currentPosition = current;
    var lastPosition = startPosition;
    var char = charSequenceGet(source, currentPosition);
    var usedAppend = false;
    while (!(char === Char$__init__impl__fq95zl(34))) {
      if (char === Char$__init__impl__fq95zl(92)) {
        usedAppend = true;
        currentPosition = this.s1k(AbstractJsonLexer$appendEscape(this, lastPosition, currentPosition));
        if (currentPosition === -1) {
          this.t1e('Unexpected EOF', currentPosition);
        }
        lastPosition = currentPosition;
      } else {
        currentPosition = currentPosition + 1 | 0;
        if (currentPosition >= charSequenceLength(source)) {
          usedAppend = true;
          this.q1k(lastPosition, currentPosition);
          currentPosition = this.s1k(currentPosition);
          if (currentPosition === -1) {
            this.t1e('Unexpected EOF', currentPosition);
          }
          lastPosition = currentPosition;
        }
      }
      char = charSequenceGet(source, currentPosition);
    }
    var tmp;
    if (!usedAppend) {
      tmp = this.y1k(lastPosition, currentPosition);
    } else {
      tmp = AbstractJsonLexer$decodedString(this, lastPosition, currentPosition);
    }
    var string = tmp;
    this.q19_1 = currentPosition + 1 | 0;
    return string;
  };
  protoOf(AbstractJsonLexer).x1h = function () {
    var result = this.c1g();
    if (result === 'null' && AbstractJsonLexer$wasUnquotedString(this)) {
      this.t1e("Unexpected 'null' value instead of string literal");
    }
    return result;
  };
  protoOf(AbstractJsonLexer).c1g = function () {
    if (!(this.s19_1 == null)) {
      return AbstractJsonLexer$takePeeked(this);
    }
    var current = this.u1k();
    if (current >= charSequenceLength(this.r1k()) || current === -1) {
      this.t1e('EOF', current);
    }
    var token = charToTokenClass(charSequenceGet(this.r1k(), current));
    if (token === 1) {
      return this.b1g();
    }
    if (!(token === 0)) {
      this.t1e('Expected beginning of the string, but got ' + toString_1(charSequenceGet(this.r1k(), current)));
    }
    var usedAppend = false;
    while (charToTokenClass(charSequenceGet(this.r1k(), current)) === 0) {
      current = current + 1 | 0;
      if (current >= charSequenceLength(this.r1k())) {
        usedAppend = true;
        this.q1k(this.q19_1, current);
        var eof = this.s1k(current);
        if (eof === -1) {
          this.q19_1 = current;
          return AbstractJsonLexer$decodedString(this, 0, 0);
        } else {
          current = eof;
        }
      }
    }
    var tmp;
    if (!usedAppend) {
      tmp = this.y1k(this.q19_1, current);
    } else {
      tmp = AbstractJsonLexer$decodedString(this, this.q19_1, current);
    }
    var result = tmp;
    this.q19_1 = current;
    return result;
  };
  protoOf(AbstractJsonLexer).q1k = function (fromIndex, toIndex) {
    this.t19_1.rc(this.r1k(), fromIndex, toIndex);
  };
  protoOf(AbstractJsonLexer).v1h = function (allowLenientStrings) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var tokenStack = ArrayList$ArrayList_init_$Create$();
    var lastToken = this.z1f();
    if (!(lastToken === 8) && !(lastToken === 6)) {
      this.c1g();
      return Unit$instance;
    }
    $l$loop: while (true) {
      lastToken = this.z1f();
      if (lastToken === 1) {
        if (allowLenientStrings)
          this.c1g();
        else
          this.w1h();
        continue $l$loop;
      }
      var tmp0_subject = lastToken;
      if (tmp0_subject === 8 || tmp0_subject === 6) {
        tokenStack.c1(lastToken);
      } else if (tmp0_subject === 9) {
        if (!(last_0(tokenStack) === 8)) {
          this.t1e('found ] instead of }');
        }
        removeLast(tokenStack);
      } else if (tmp0_subject === 7) {
        if (!(last_0(tokenStack) === 6)) {
          this.t1e('found } instead of ]');
        }
        removeLast(tokenStack);
      } else if (tmp0_subject === 10) {
        this.t1e('Unexpected end of input due to malformed JSON during ignoring unknown keys');
      }
      this.e1g();
      if (tokenStack.d1() === 0)
        return Unit$instance;
    }
  };
  protoOf(AbstractJsonLexer).toString = function () {
    return "JsonReader(source='" + toString(this.r1k()) + "', currentPosition=" + this.q19_1 + ')';
  };
  protoOf(AbstractJsonLexer).u1h = function (key) {
    var processed = this.y1k(0, this.q19_1);
    var lastIndexOf_0 = lastIndexOf(processed, key);
    this.s1e("Encountered an unknown key '" + key + "'", lastIndexOf_0, "Use 'ignoreUnknownKeys = true' in 'Json {}' builder or '@JsonIgnoreUnknownKeys' annotation to ignore unknown keys.");
  };
  protoOf(AbstractJsonLexer).s1e = function (message, position, hint) {
    throw decodingExceptionOf_0(this, message, position, this.r19_1.h1f(), hint, this.r1k());
  };
  protoOf(AbstractJsonLexer).t1e = function (message, position, hint, $super) {
    position = position === VOID ? this.q19_1 : position;
    hint = hint === VOID ? null : hint;
    return $super === VOID ? this.s1e(message, position, hint) : $super.s1e.call(this, message, position, hint);
  };
  protoOf(AbstractJsonLexer).b1i = function () {
    var current = this.u1k();
    current = this.s1k(current);
    if (current >= charSequenceLength(this.r1k()) || current === -1) {
      this.t1e('EOF');
    }
    var tmp;
    if (charSequenceGet(this.r1k(), current) === Char$__init__impl__fq95zl(34)) {
      current = current + 1 | 0;
      if (current === charSequenceLength(this.r1k())) {
        this.t1e('EOF');
      }
      tmp = true;
    } else {
      tmp = false;
    }
    var hasQuotation = tmp;
    var accumulator = 0n;
    var exponentAccumulator = 0n;
    var isNegative = false;
    var isExponentPositive = false;
    var hasExponent = false;
    var start = current;
    $l$loop_4: while (!(current === charSequenceLength(this.r1k()))) {
      var ch = charSequenceGet(this.r1k(), current);
      if ((ch === Char$__init__impl__fq95zl(101) || ch === Char$__init__impl__fq95zl(69)) && !hasExponent) {
        if (current === start) {
          this.t1e("Unexpected symbol '" + toString_1(ch) + "' in numeric literal", current);
        }
        isExponentPositive = true;
        hasExponent = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === Char$__init__impl__fq95zl(45) && hasExponent) {
        if (current === start) {
          this.t1e("Unexpected symbol '-' in numeric literal", current);
        }
        isExponentPositive = false;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === Char$__init__impl__fq95zl(43) && hasExponent) {
        if (current === start) {
          this.t1e("Unexpected symbol '+' in numeric literal", current);
        }
        isExponentPositive = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      if (ch === Char$__init__impl__fq95zl(45)) {
        if (!(current === start)) {
          this.t1e("Unexpected symbol '-' in numeric literal", current);
        }
        isNegative = true;
        current = current + 1 | 0;
        continue $l$loop_4;
      }
      var token = charToTokenClass(ch);
      if (!(token === 0))
        break $l$loop_4;
      current = current + 1 | 0;
      var digit = Char$minus_impl_uffpsb(ch, Char$__init__impl__fq95zl(48));
      if (!(0 <= digit ? digit <= 9 : false)) {
        this.t1e("Unexpected symbol '" + toString_1(ch) + "' in numeric literal", current - 1 | 0);
      }
      if (hasExponent) {
        // Inline function 'kotlin.Long.times' call
        var this_0 = exponentAccumulator;
        // Inline function 'kotlin.Long.plus' call
        var this_1 = multiply(this_0, fromInt(10));
        exponentAccumulator = add(this_1, fromInt(digit));
        continue $l$loop_4;
      }
      // Inline function 'kotlin.Long.times' call
      var this_2 = accumulator;
      // Inline function 'kotlin.Long.minus' call
      var this_3 = multiply(this_2, fromInt(10));
      accumulator = subtract(this_3, fromInt(digit));
      if (accumulator > 0n) {
        this.t1e('Numeric value overflow');
      }
    }
    var hasChars = !(current === start);
    if (start === current || (isNegative && start === (current - 1 | 0))) {
      this.t1e('Expected numeric literal', current);
    }
    if (hasQuotation) {
      if (!hasChars) {
        this.t1e('EOF');
      }
      if (!(charSequenceGet(this.r1k(), current) === Char$__init__impl__fq95zl(34))) {
        this.t1e('Expected closing quotation mark', current);
      }
      current = current + 1 | 0;
    }
    this.q19_1 = current;
    if (hasExponent) {
      var doubleAccumulator = toNumber(accumulator) * AbstractJsonLexer$consumeNumericLiteral$calculateExponent(exponentAccumulator, isExponentPositive);
      if (doubleAccumulator > toNumber(9223372036854775807n) || doubleAccumulator < toNumber(-9223372036854775808n)) {
        this.t1e('Numeric value overflow');
      }
      // Inline function 'kotlin.math.floor' call
      if (!(Math.floor(doubleAccumulator) === doubleAccumulator)) {
        this.t1e("Can't convert " + doubleAccumulator + ' to Long');
      }
      accumulator = numberToLong(doubleAccumulator);
    }
    var tmp_0;
    if (isNegative) {
      tmp_0 = accumulator;
    } else if (!(accumulator === -9223372036854775808n)) {
      tmp_0 = negate(accumulator);
    } else {
      this.t1e('Numeric value overflow');
    }
    return tmp_0;
  };
  protoOf(AbstractJsonLexer).y1b = function () {
    var result = this.b1i();
    var next = this.e1g();
    if (!(next === 10)) {
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected = tokenDescription(10);
      var position = true && this.q19_1 > 0 ? this.q19_1 - 1 | 0 : this.q19_1;
      var s = this.q19_1 === charSequenceLength(this.r1k()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.r1k(), position));
      var tmp$ret$1 = "Expected input to contain a single valid number, but got '" + s + "' after it";
      this.t1e(tmp$ret$1, position);
    }
    return result;
  };
  protoOf(AbstractJsonLexer).a1i = function () {
    var current = this.u1k();
    if (current === charSequenceLength(this.r1k())) {
      this.t1e('EOF');
    }
    var tmp;
    if (charSequenceGet(this.r1k(), current) === Char$__init__impl__fq95zl(34)) {
      current = current + 1 | 0;
      tmp = true;
    } else {
      tmp = false;
    }
    var hasQuotation = tmp;
    var result = consumeBoolean2(this, current);
    if (hasQuotation) {
      if (this.q19_1 === charSequenceLength(this.r1k())) {
        this.t1e('EOF');
      }
      if (!(charSequenceGet(this.r1k(), this.q19_1) === Char$__init__impl__fq95zl(34))) {
        this.t1e('Expected closing quotation mark');
      }
      this.q19_1 = this.q19_1 + 1 | 0;
    }
    return result;
  };
  function tokenDescription(token) {
    return token === 1 ? "quotation mark '\"'" : token === 2 ? "string escape sequence '\\'" : token === 4 ? "comma ','" : token === 5 ? "colon ':'" : token === 6 ? "start of the object '{'" : token === 7 ? "end of the object '}'" : token === 8 ? "start of the array '['" : token === 9 ? "end of the array ']'" : token === 10 ? 'end of the input' : token === 127 ? 'invalid token' : 'valid token';
  }
  function charToTokenClass(c) {
    var tmp;
    // Inline function 'kotlin.code' call
    if (Char$toInt_impl_972ymf(c) < 126) {
      // Inline function 'kotlin.code' call
      tmp = CharMappings$getInstance().a1l_1[Char$toInt_impl_972ymf(c)];
    } else {
      tmp = 0;
    }
    return tmp;
  }
  function escapeToChar(c) {
    return c < 117 ? CharMappings$getInstance().z1k_1[c] : Char$__init__impl__fq95zl(0);
  }
  var CharMappings$instance;
  function CharMappings$getInstance() {
    if (CharMappings$instance == null)
      new CharMappings();
    return CharMappings$instance;
  }
  function CharMappings$initEscape($this) {
    var inductionVariable = 0;
    if (inductionVariable <= 31)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        CharMappings$initC2ESC($this, i, Char$__init__impl__fq95zl(117));
      }
       while (inductionVariable <= 31);
    CharMappings$initC2ESC($this, 8, Char$__init__impl__fq95zl(98));
    CharMappings$initC2ESC($this, 9, Char$__init__impl__fq95zl(116));
    CharMappings$initC2ESC($this, 10, Char$__init__impl__fq95zl(110));
    CharMappings$initC2ESC($this, 12, Char$__init__impl__fq95zl(102));
    CharMappings$initC2ESC($this, 13, Char$__init__impl__fq95zl(114));
    CharMappings$initC2ESC_0($this, Char$__init__impl__fq95zl(47), Char$__init__impl__fq95zl(47));
    CharMappings$initC2ESC_0($this, Char$__init__impl__fq95zl(34), Char$__init__impl__fq95zl(34));
    CharMappings$initC2ESC_0($this, Char$__init__impl__fq95zl(92), Char$__init__impl__fq95zl(92));
  }
  function CharMappings$initCharToToken($this) {
    var inductionVariable = 0;
    if (inductionVariable <= 32)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        CharMappings$initC2TC($this, i, 127);
      }
       while (inductionVariable <= 32);
    CharMappings$initC2TC($this, 9, 3);
    CharMappings$initC2TC($this, 10, 3);
    CharMappings$initC2TC($this, 13, 3);
    CharMappings$initC2TC($this, 32, 3);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(44), 4);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(58), 5);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(123), 6);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(125), 7);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(91), 8);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(93), 9);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(34), 1);
    CharMappings$initC2TC_0($this, Char$__init__impl__fq95zl(92), 2);
  }
  function CharMappings$initC2ESC($this, c, esc) {
    if (!(esc === Char$__init__impl__fq95zl(117))) {
      // Inline function 'kotlin.code' call
      var tmp$ret$0 = Char$toInt_impl_972ymf(esc);
      $this.z1k_1[tmp$ret$0] = numberToChar(c);
    }
  }
  function CharMappings$initC2ESC_0($this, c, esc) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(c);
    return CharMappings$initC2ESC($this, tmp$ret$0, esc);
  }
  function CharMappings$initC2TC($this, c, cl) {
    $this.a1l_1[c] = cl;
  }
  function CharMappings$initC2TC_0($this, c, cl) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(c);
    return CharMappings$initC2TC($this, tmp$ret$0, cl);
  }
  function CharMappings() {
    CharMappings$instance = this;
    this.z1k_1 = charArray(117);
    this.a1l_1 = new Int8Array(126);
    CharMappings$initEscape(this);
    CharMappings$initCharToToken(this);
  }
  function StringJsonLexerWithComments(source, configuration) {
    StringJsonLexer.call(this, source, configuration);
  }
  protoOf(StringJsonLexerWithComments).e1g = function () {
    var source = this.r1k();
    var cpos = this.u1k();
    if (cpos >= source.length || cpos === -1)
      return 10;
    this.q19_1 = cpos + 1 | 0;
    return charToTokenClass(charCodeAt(source, cpos));
  };
  protoOf(StringJsonLexerWithComments).a1g = function () {
    var current = this.u1k();
    if (current >= this.r1k().length || current === -1)
      return false;
    return this.v1k(charCodeAt(this.r1k(), current));
  };
  protoOf(StringJsonLexerWithComments).q1h = function (expected) {
    var source = this.r1k();
    var current = this.u1k();
    if (current >= source.length || current === -1) {
      this.q19_1 = -1;
      this.w1k(expected);
    }
    var c = charCodeAt(source, current);
    this.q19_1 = current + 1 | 0;
    if (c === expected)
      return Unit$instance;
    else {
      this.w1k(expected);
    }
  };
  protoOf(StringJsonLexerWithComments).z1f = function () {
    var source = this.r1k();
    var cpos = this.u1k();
    if (cpos >= source.length || cpos === -1)
      return 10;
    this.q19_1 = cpos;
    return charToTokenClass(charCodeAt(source, cpos));
  };
  protoOf(StringJsonLexerWithComments).u1k = function () {
    var current = this.q19_1;
    if (current === -1)
      return current;
    var source = this.r1k();
    $l$loop_1: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9)) {
        current = current + 1 | 0;
        continue $l$loop_1;
      }
      if (c === Char$__init__impl__fq95zl(47) && (current + 1 | 0) < source.length) {
        var tmp0_subject = charCodeAt(source, current + 1 | 0);
        if (tmp0_subject === Char$__init__impl__fq95zl(47)) {
          current = indexOf_0(source, Char$__init__impl__fq95zl(10), current + 2 | 0);
          if (current === -1) {
            current = source.length;
          } else {
            current = current + 1 | 0;
          }
          continue $l$loop_1;
        } else if (tmp0_subject === Char$__init__impl__fq95zl(42)) {
          current = indexOf(source, '*/', current + 2 | 0);
          if (current === -1) {
            this.q19_1 = source.length;
            this.t1e('Expected end of the block comment: "*/", but had EOF instead');
          } else {
            current = current + 2 | 0;
          }
          continue $l$loop_1;
        }
      }
      break $l$loop_1;
    }
    this.q19_1 = current;
    return current;
  };
  function StringJsonLexer(source, configuration) {
    AbstractJsonLexer.call(this, configuration);
    this.m1l_1 = source;
  }
  protoOf(StringJsonLexer).r1k = function () {
    return this.m1l_1;
  };
  protoOf(StringJsonLexer).s1k = function (position) {
    return position < this.r1k().length ? position : -1;
  };
  protoOf(StringJsonLexer).e1g = function () {
    var source = this.r1k();
    var cpos = this.q19_1;
    $l$loop: while (!(cpos === -1) && cpos < source.length) {
      var _unary__edvuaz = cpos;
      cpos = _unary__edvuaz + 1 | 0;
      var c = charCodeAt(source, _unary__edvuaz);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9))
        continue $l$loop;
      this.q19_1 = cpos;
      return charToTokenClass(c);
    }
    this.q19_1 = source.length;
    return 10;
  };
  protoOf(StringJsonLexer).a1g = function () {
    var current = this.q19_1;
    if (current === -1)
      return false;
    var source = this.r1k();
    $l$loop: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9)) {
        current = current + 1 | 0;
        continue $l$loop;
      }
      this.q19_1 = current;
      return this.v1k(c);
    }
    this.q19_1 = current;
    return false;
  };
  protoOf(StringJsonLexer).u1k = function () {
    var current = this.q19_1;
    if (current === -1)
      return current;
    var source = this.r1k();
    $l$loop: while (current < source.length) {
      var c = charCodeAt(source, current);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9)) {
        current = current + 1 | 0;
      } else {
        break $l$loop;
      }
    }
    this.q19_1 = current;
    return current;
  };
  protoOf(StringJsonLexer).q1h = function (expected) {
    if (this.q19_1 === -1) {
      this.w1k(expected);
    }
    var source = this.r1k();
    var cpos = this.q19_1;
    $l$loop: while (cpos < source.length) {
      var _unary__edvuaz = cpos;
      cpos = _unary__edvuaz + 1 | 0;
      var c = charCodeAt(source, _unary__edvuaz);
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.isWs' call
      if (c === Char$__init__impl__fq95zl(32) || c === Char$__init__impl__fq95zl(10) || c === Char$__init__impl__fq95zl(13) || c === Char$__init__impl__fq95zl(9))
        continue $l$loop;
      this.q19_1 = cpos;
      if (c === expected)
        return Unit$instance;
      this.w1k(expected);
    }
    this.q19_1 = -1;
    this.w1k(expected);
  };
  protoOf(StringJsonLexer).w1h = function () {
    this.q1h(Char$__init__impl__fq95zl(34));
    var current = this.q19_1;
    var closingQuote = indexOf_0(this.r1k(), Char$__init__impl__fq95zl(34), current);
    if (closingQuote === -1) {
      this.c1g();
      // Inline function 'kotlinx.serialization.json.internal.AbstractJsonLexer.fail' call
      var expected = tokenDescription(1);
      var position = false && this.q19_1 > 0 ? this.q19_1 - 1 | 0 : this.q19_1;
      var s = this.q19_1 === charSequenceLength(this.r1k()) || position < 0 ? 'EOF' : toString_1(charSequenceGet(this.r1k(), position));
      var tmp$ret$1 = 'Expected ' + expected + ", but had '" + s + "' instead";
      this.t1e(tmp$ret$1, position);
    }
    var inductionVariable = current;
    if (inductionVariable < closingQuote)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (charCodeAt(this.r1k(), i) === Char$__init__impl__fq95zl(92)) {
          return this.consumeString2(this.r1k(), this.q19_1, i);
        }
      }
       while (inductionVariable < closingQuote);
    this.q19_1 = closingQuote + 1 | 0;
    return substring(this.r1k(), current, closingQuote);
  };
  protoOf(StringJsonLexer).y1h = function (keyToMatch, isLenient) {
    var positionSnapshot = this.q19_1;
    try {
      if (!(this.e1g() === 6))
        return null;
      var firstKey = this.t1h(isLenient);
      if (!(firstKey === keyToMatch))
        return null;
      this.x1k();
      if (!(this.e1g() === 5))
        return null;
      return this.t1h(isLenient);
    }finally {
      this.q19_1 = positionSnapshot;
      this.x1k();
    }
  };
  function StringJsonLexer_0(json, source) {
    return !json.z18_1.f1b_1 ? new StringJsonLexer(source, json.z18_1) : new StringJsonLexerWithComments(source, json.z18_1);
  }
  function get_schemaCache(_this__u8e3s4) {
    return _this__u8e3s4.b19_1;
  }
  function StringJsonWriter() {
    this.f19_1 = StringBuilder$StringBuilder_init_$Create$(128);
  }
  protoOf(StringJsonWriter).x1d = function (value) {
    this.f19_1.vc(value);
  };
  protoOf(StringJsonWriter).r1d = function (char) {
    this.f19_1.s(char);
  };
  protoOf(StringJsonWriter).t1d = function (text) {
    this.f19_1.q(text);
  };
  protoOf(StringJsonWriter).d1e = function (text) {
    printQuoted(this.f19_1, text);
  };
  protoOf(StringJsonWriter).g19 = function () {
    this.f19_1.yc();
  };
  protoOf(StringJsonWriter).toString = function () {
    return this.f19_1.toString();
  };
  function createMapForCache(initialCapacity) {
    return HashMap$HashMap_init_$Create$(initialCapacity);
  }
  //region block: post-declaration
  protoOf(defer$1).up = get_isNullable;
  protoOf(defer$1).dq = get_isInline;
  protoOf(defer$1).fq = get_annotations;
  defineProp(protoOf(JsonException), 'message', function () {
    return this.e();
  });
  protoOf(JsonSerializersModuleValidator).g18 = contextual;
  //endregion
  //region block: init
  Json$static_init_state = 1;
  JsonImpl$static_init_state = 1;
  ClassDiscriminatorMode$static_init_state = 1;
  JsonElement$Companion$instance = new JsonElement$Companion();
  JsonObject$Companion$instance = new JsonObject$Companion();
  JsonPrimitive$Companion$instance = new JsonPrimitive$Companion();
  JsonArray$Companion$instance = new JsonArray$Companion();
  properties_initialized_JsonElement_kt_abxy8s = 1;
  JsonNamingStrategy$static_init_state = 1;
  properties_initialized_JsonNamesMap_kt_ljpf42 = 1;
  JsonPath$Tombstone$instance = new JsonPath$Tombstone();
  JsonPath$RedactedKey$instance = new JsonPath$RedactedKey();
  LexerMode$static_init_state = 1;
  StreamingJsonDecoder$static_init_state = 1;
  JsonDecoderForUnsignedTypes$static_init_state = 1;
  properties_initialized_StreamingJsonEncoder_kt_6ifwwk = 1;
  properties_initialized_StringOps_kt_wzaea7 = 1;
  AbstractJsonTreeDecoder$static_init_state = 1;
  JsonTreeDecoder$static_init_state = 1;
  JsonTreeListDecoder$static_init_state = 1;
  JsonPrimitiveDecoder$static_init_state = 1;
  JsonTreeMapDecoder$static_init_state = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = JsonElementSerializer$getInstance;
  _.$_$.b = JsonNamingStrategy$Builtins$getInstance;
  _.$_$.c = JsonArray;
  _.$_$.d = JsonDecoder;
  _.$_$.e = JsonEncoder;
  _.$_$.f = JsonObject;
  _.$_$.g = JsonPrimitive;
  _.$_$.h = Json_0;
  _.$_$.i = get_boolean;
  _.$_$.j = get_booleanOrNull;
  _.$_$.k = get_double;
  _.$_$.l = get_doubleOrNull;
  _.$_$.m = get_float;
  _.$_$.n = get_floatOrNull;
  _.$_$.o = get_int;
  _.$_$.p = get_intOrNull;
  _.$_$.q = get_jsonObject;
  _.$_$.r = get_jsonPrimitive;
  _.$_$.s = get_long;
  _.$_$.t = get_longOrNull;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-json.js.map
