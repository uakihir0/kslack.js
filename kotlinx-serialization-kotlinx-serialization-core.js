(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-serialization-kotlinx-serialization-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-serialization-kotlinx-serialization-core'.");
    }
    globalThis['kotlinx-serialization-kotlinx-serialization-core'] = factory(typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined' ? {} : globalThis['kotlinx-serialization-kotlinx-serialization-core'], globalThis['kotlin-kotlin-stdlib']);
  }
}(function (_, kotlin_kotlin) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var protoOf = kotlin_kotlin.$_$.fc;
  var initMetadataForInterface = kotlin_kotlin.$_$.lb;
  var VOID = kotlin_kotlin.$_$.c;
  var asList = kotlin_kotlin.$_$.z5;
  var objectCreate = kotlin_kotlin.$_$.ec;
  var StringCompanionObject$instance = kotlin_kotlin.$_$.q2;
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var constructCallableReference = kotlin_kotlin.$_$.ya;
  var emptyList = kotlin_kotlin.$_$.w6;
  var LazyThreadSafetyMode$PUBLICATION$getInstance = kotlin_kotlin.$_$.g2;
  var lazy = kotlin_kotlin.$_$.eh;
  var KProperty1 = kotlin_kotlin.$_$.ed;
  var getPropertyCallableRef = kotlin_kotlin.$_$.eb;
  var toString = kotlin_kotlin.$_$.jc;
  var initMetadataForClass = kotlin_kotlin.$_$.hb;
  var getKClassFromExpression = kotlin_kotlin.$_$.yc;
  var captureStack = kotlin_kotlin.$_$.qa;
  var IllegalArgumentException$IllegalArgumentException_init_$Init$ = kotlin_kotlin.$_$.k4;
  var IllegalArgumentException$IllegalArgumentException_init_$Init$_0 = kotlin_kotlin.$_$.m4;
  var IllegalArgumentException$IllegalArgumentException_init_$Init$_1 = kotlin_kotlin.$_$.o4;
  var IllegalArgumentException = kotlin_kotlin.$_$.ag;
  var collectionSizeOrDefault = kotlin_kotlin.$_$.c6;
  var ArrayList$ArrayList_init_$Create$ = kotlin_kotlin.$_$.h3;
  var Result$__get_value__impl__988e58 = kotlin_kotlin.$_$.s;
  var Result$__get_isFailure__impl__57ml9p = kotlin_kotlin.$_$.r;
  var THROW_CCE = kotlin_kotlin.$_$.hg;
  var isInterface = kotlin_kotlin.$_$.wb;
  var ensureNotNull = kotlin_kotlin.$_$.zg;
  var KClass = kotlin_kotlin.$_$.bd;
  var Triple = kotlin_kotlin.$_$.jg;
  var getKClass = kotlin_kotlin.$_$.zc;
  var Pair = kotlin_kotlin.$_$.eg;
  var Map$Entry = kotlin_kotlin.$_$.o5;
  var KtMap = kotlin_kotlin.$_$.q5;
  var KtMutableMap = kotlin_kotlin.$_$.t5;
  var LinkedHashMap = kotlin_kotlin.$_$.l5;
  var HashMap = kotlin_kotlin.$_$.j5;
  var KtSet = kotlin_kotlin.$_$.v5;
  var KtMutableSet = kotlin_kotlin.$_$.u5;
  var LinkedHashSet = kotlin_kotlin.$_$.m5;
  var HashSet = kotlin_kotlin.$_$.k5;
  var Collection = kotlin_kotlin.$_$.i5;
  var KtList = kotlin_kotlin.$_$.n5;
  var KtMutableList = kotlin_kotlin.$_$.r5;
  var ArrayList = kotlin_kotlin.$_$.h5;
  var copyToArray = kotlin_kotlin.$_$.t6;
  var Result = kotlin_kotlin.$_$.fg;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.gc;
  var staticInitializationFailure = kotlin_kotlin.$_$.r9;
  var equals = kotlin_kotlin.$_$.ab;
  var getStringHashCode = kotlin_kotlin.$_$.fb;
  var isBlank = kotlin_kotlin.$_$.vd;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.n4;
  var toList = kotlin_kotlin.$_$.l8;
  var ArrayList$ArrayList_init_$Create$_0 = kotlin_kotlin.$_$.i3;
  var HashSet$HashSet_init_$Create$ = kotlin_kotlin.$_$.o3;
  var toHashSet = kotlin_kotlin.$_$.i8;
  var toBooleanArray = kotlin_kotlin.$_$.g8;
  var withIndex = kotlin_kotlin.$_$.s8;
  var to = kotlin_kotlin.$_$.kh;
  var toMap = kotlin_kotlin.$_$.n8;
  var lazy_0 = kotlin_kotlin.$_$.fh;
  var contentEquals = kotlin_kotlin.$_$.e6;
  var initMetadataForObject = kotlin_kotlin.$_$.nb;
  var Char = kotlin_kotlin.$_$.sf;
  var Duration$toIsoString_impl_5nxjoi = kotlin_kotlin.$_$.g;
  var Duration = kotlin_kotlin.$_$.mf;
  var Duration$Companion$getInstance = kotlin_kotlin.$_$.t2;
  var Instant = kotlin_kotlin.$_$.nf;
  var Instant$Companion$getInstance = kotlin_kotlin.$_$.u2;
  var Uuid = kotlin_kotlin.$_$.pf;
  var Uuid$Companion$getInstance = kotlin_kotlin.$_$.v2;
  var toIntOrNull = kotlin_kotlin.$_$.ze;
  var hashCode = kotlin_kotlin.$_$.gb;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.r4;
  var IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$ = kotlin_kotlin.$_$.u4;
  var isArray = kotlin_kotlin.$_$.ob;
  var arrayIterator = kotlin_kotlin.$_$.oa;
  var coerceAtLeast = kotlin_kotlin.$_$.oc;
  var addAll = kotlin_kotlin.$_$.w5;
  var LinkedHashMap$LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.r3;
  var LinkedHashMap$LinkedHashMap_init_$Create$_0 = kotlin_kotlin.$_$.s3;
  var ArrayList$ArrayList_init_$Create$_1 = kotlin_kotlin.$_$.j3;
  var HashSet$HashSet_init_$Create$_0 = kotlin_kotlin.$_$.p3;
  var LinkedHashSet$LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.u3;
  var LinkedHashSet$LinkedHashSet_init_$Create$_0 = kotlin_kotlin.$_$.v3;
  var HashMap$HashMap_init_$Create$ = kotlin_kotlin.$_$.l3;
  var HashMap$HashMap_init_$Create$_0 = kotlin_kotlin.$_$.m3;
  var until = kotlin_kotlin.$_$.tc;
  var step = kotlin_kotlin.$_$.sc;
  var getValue = kotlin_kotlin.$_$.f7;
  var LinkedHashMap$LinkedHashMap_init_$Create$_1 = kotlin_kotlin.$_$.q3;
  var HashSet$HashSet_init_$Create$_1 = kotlin_kotlin.$_$.n3;
  var LinkedHashSet$LinkedHashSet_init_$Create$_1 = kotlin_kotlin.$_$.t3;
  var HashMap$HashMap_init_$Create$_1 = kotlin_kotlin.$_$.k3;
  var initMetadataForCompanion = kotlin_kotlin.$_$.ib;
  var get_lastIndex = kotlin_kotlin.$_$.m7;
  var shiftLeft = kotlin_kotlin.$_$.ha;
  var countTrailingZeroBits = kotlin_kotlin.$_$.xg;
  var getOrNull = kotlin_kotlin.$_$.e7;
  var joinToString = kotlin_kotlin.$_$.j7;
  var indexOf = kotlin_kotlin.$_$.g7;
  var contentToString = kotlin_kotlin.$_$.i6;
  var Enum = kotlin_kotlin.$_$.xf;
  var toString_0 = kotlin_kotlin.$_$.jh;
  var KTypeParameter = kotlin_kotlin.$_$.fd;
  var booleanArray = kotlin_kotlin.$_$.pa;
  var emptyMap = kotlin_kotlin.$_$.x6;
  var contentHashCode = kotlin_kotlin.$_$.h6;
  var Char$Companion$getInstance = kotlin_kotlin.$_$.w2;
  var isCharArray = kotlin_kotlin.$_$.rb;
  var copyOf = kotlin_kotlin.$_$.n6;
  var DoubleCompanionObject$instance = kotlin_kotlin.$_$.m2;
  var isDoubleArray = kotlin_kotlin.$_$.tb;
  var copyOf_0 = kotlin_kotlin.$_$.p6;
  var FloatCompanionObject$instance = kotlin_kotlin.$_$.n2;
  var isFloatArray = kotlin_kotlin.$_$.ub;
  var copyOf_1 = kotlin_kotlin.$_$.q6;
  var Long$Companion$instance = kotlin_kotlin.$_$.x2;
  var isLongArray = kotlin_kotlin.$_$.ca;
  var copyOf_2 = kotlin_kotlin.$_$.l6;
  var ULong$Companion$getInstance = kotlin_kotlin.$_$.b3;
  var ULongArray$__get_size__impl__iuihob = kotlin_kotlin.$_$.s1;
  var ULongArray = kotlin_kotlin.$_$.og;
  var ULongArray$__get_storage__impl__wn23jt = kotlin_kotlin.$_$.t1;
  var ULongArray$__init__impl__fz0jjx = kotlin_kotlin.$_$.p1;
  var ULong$__init__impl__fjierw = kotlin_kotlin.$_$.l1;
  var ULongArray$get_impl_9mm87h = kotlin_kotlin.$_$.q1;
  var ULong$__get_data__impl__cmi1vp = kotlin_kotlin.$_$.m1;
  var IntCompanionObject$instance = kotlin_kotlin.$_$.o2;
  var isIntArray = kotlin_kotlin.$_$.vb;
  var copyOf_3 = kotlin_kotlin.$_$.s6;
  var UInt$Companion$getInstance = kotlin_kotlin.$_$.a3;
  var UIntArray$__get_size__impl__b1m232 = kotlin_kotlin.$_$.j1;
  var UIntArray = kotlin_kotlin.$_$.mg;
  var UIntArray$__get_storage__impl__setvsg = kotlin_kotlin.$_$.k1;
  var UIntArray$__init__impl__z8af7q = kotlin_kotlin.$_$.g1;
  var UInt$__init__impl__unqkj9 = kotlin_kotlin.$_$.c1;
  var UIntArray$get_impl_5hlxjw = kotlin_kotlin.$_$.h1;
  var UInt$__get_data__impl__yvdep0 = kotlin_kotlin.$_$.d1;
  var ShortCompanionObject$instance = kotlin_kotlin.$_$.p2;
  var isShortArray = kotlin_kotlin.$_$.yb;
  var copyOf_4 = kotlin_kotlin.$_$.k6;
  var UShort$Companion$getInstance = kotlin_kotlin.$_$.c3;
  var UShortArray$__get_size__impl__gijssl = kotlin_kotlin.$_$.b2;
  var UShortArray = kotlin_kotlin.$_$.qg;
  var UShortArray$__get_storage__impl__odbr99 = kotlin_kotlin.$_$.c2;
  var UShortArray$__init__impl__g8f5o3 = kotlin_kotlin.$_$.y1;
  var UShort$__init__impl__7pn4oy = kotlin_kotlin.$_$.u1;
  var UShortArray$get_impl_hghiaf = kotlin_kotlin.$_$.z1;
  var UShort$__get_data__impl__lsr6bz = kotlin_kotlin.$_$.v1;
  var ByteCompanionObject$instance = kotlin_kotlin.$_$.l2;
  var isByteArray = kotlin_kotlin.$_$.qb;
  var copyOf_5 = kotlin_kotlin.$_$.o6;
  var UByte$Companion$getInstance = kotlin_kotlin.$_$.z2;
  var UByteArray$__get_size__impl__g71o8f = kotlin_kotlin.$_$.a1;
  var UByteArray = kotlin_kotlin.$_$.kg;
  var UByteArray$__get_storage__impl__n13fgz = kotlin_kotlin.$_$.b1;
  var UByteArray$__init__impl__r6hmvd = kotlin_kotlin.$_$.w;
  var UByte$__init__impl__jlrdug = kotlin_kotlin.$_$.t;
  var UByteArray$get_impl_5kd94x = kotlin_kotlin.$_$.y;
  var UByte$__get_data__impl__8eji49 = kotlin_kotlin.$_$.u;
  var BooleanCompanionObject$instance = kotlin_kotlin.$_$.k2;
  var isBooleanArray = kotlin_kotlin.$_$.pb;
  var copyOf_6 = kotlin_kotlin.$_$.m6;
  var charArray = kotlin_kotlin.$_$.sa;
  var ULongArray$__init__impl__fz0jjx_0 = kotlin_kotlin.$_$.o1;
  var ULongArray$set_impl_iwotcp = kotlin_kotlin.$_$.r1;
  var UIntArray$__init__impl__z8af7q_0 = kotlin_kotlin.$_$.f1;
  var UIntArray$set_impl_3sgnlc = kotlin_kotlin.$_$.i1;
  var UShortArray$__init__impl__g8f5o3_0 = kotlin_kotlin.$_$.x1;
  var UShortArray$set_impl_qqk3fn = kotlin_kotlin.$_$.a2;
  var UByteArray$__init__impl__r6hmvd_0 = kotlin_kotlin.$_$.x;
  var UByteArray$set_impl_eufua5 = kotlin_kotlin.$_$.z;
  var trimIndent = kotlin_kotlin.$_$.jf;
  var Unit = kotlin_kotlin.$_$.sg;
  var charSequenceLength = kotlin_kotlin.$_$.va;
  var lastOrNull = kotlin_kotlin.$_$.o7;
  var get_lastIndex_0 = kotlin_kotlin.$_$.n7;
  var ULong = kotlin_kotlin.$_$.pg;
  var UInt = kotlin_kotlin.$_$.ng;
  var UByte = kotlin_kotlin.$_$.lg;
  var UShort = kotlin_kotlin.$_$.rg;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.gh;
  var asSequence = kotlin_kotlin.$_$.a6;
  var get_js = kotlin_kotlin.$_$.ac;
  var PrimitiveClasses$getInstance = kotlin_kotlin.$_$.s2;
  var findAssociatedObject = kotlin_kotlin.$_$.b;
  var get_indices = kotlin_kotlin.$_$.i7;
  var get_indices_0 = kotlin_kotlin.$_$.h7;
  var mapOf = kotlin_kotlin.$_$.t7;
  var Result$Companion$instance = kotlin_kotlin.$_$.y2;
  var Result$__init__impl__6qmjmw = kotlin_kotlin.$_$.p;
  var createFailure = kotlin_kotlin.$_$.yg;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(SerializationStrategy, 'SerializationStrategy');
  initMetadataForInterface(DeserializationStrategy, 'DeserializationStrategy');
  initMetadataForInterface(KSerializer, 'KSerializer', VOID, VOID, [SerializationStrategy, DeserializationStrategy]);
  initMetadataForClass(AbstractPolymorphicSerializer, 'AbstractPolymorphicSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PolymorphicSerializer, 'PolymorphicSerializer', VOID, AbstractPolymorphicSerializer);
  initMetadataForClass(SerializationException, 'SerializationException', SerializationException$SerializationException_init_$Create$, IllegalArgumentException);
  initMetadataForClass(UnknownFieldException, 'UnknownFieldException', VOID, SerializationException);
  initMetadataForClass(MissingFieldException, 'MissingFieldException', VOID, SerializationException);
  function get_isNullable() {
    return false;
  }
  function get_isInline() {
    return false;
  }
  function get_annotations() {
    return emptyList();
  }
  initMetadataForInterface(SerialDescriptor, 'SerialDescriptor');
  initMetadataForClass(ContextDescriptor, 'ContextDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(elementNames$1);
  initMetadataForClass(elementNames$$inlined$Iterable$1);
  initMetadataForClass(elementDescriptors$1);
  initMetadataForClass(elementDescriptors$$inlined$Iterable$1);
  initMetadataForClass(ClassSerialDescriptorBuilder, 'ClassSerialDescriptorBuilder');
  initMetadataForInterface(CachedNames, 'CachedNames');
  initMetadataForClass(SerialDescriptorImpl, 'SerialDescriptorImpl', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(SerialKind, 'SerialKind');
  initMetadataForClass(PolymorphicKind, 'PolymorphicKind', VOID, SerialKind);
  initMetadataForObject(PolymorphicKind$SEALED, 'SEALED', VOID, PolymorphicKind);
  initMetadataForObject(PolymorphicKind$OPEN, 'OPEN', VOID, PolymorphicKind);
  initMetadataForObject(SerialKind$ENUM, 'ENUM', VOID, SerialKind);
  initMetadataForObject(SerialKind$CONTEXTUAL, 'CONTEXTUAL', VOID, SerialKind);
  initMetadataForClass(PrimitiveKind, 'PrimitiveKind', VOID, SerialKind);
  initMetadataForObject(PrimitiveKind$BOOLEAN, 'BOOLEAN', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$BYTE, 'BYTE', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$CHAR, 'CHAR', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$SHORT, 'SHORT', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$INT, 'INT', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$LONG, 'LONG', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$FLOAT, 'FLOAT', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$DOUBLE, 'DOUBLE', VOID, PrimitiveKind);
  initMetadataForObject(PrimitiveKind$STRING, 'STRING', VOID, PrimitiveKind);
  initMetadataForClass(StructureKind, 'StructureKind', VOID, SerialKind);
  initMetadataForObject(StructureKind$CLASS, 'CLASS', VOID, StructureKind);
  initMetadataForObject(StructureKind$LIST, 'LIST', VOID, StructureKind);
  initMetadataForObject(StructureKind$MAP, 'MAP', VOID, StructureKind);
  initMetadataForObject(StructureKind$OBJECT, 'OBJECT', VOID, StructureKind);
  function decodeSerializableValue(deserializer) {
    return deserializer.vo(this);
  }
  initMetadataForInterface(Decoder, 'Decoder');
  function decodeSequentially() {
    return false;
  }
  function decodeCollectionSize(descriptor) {
    return -1;
  }
  function decodeSerializableElement$default(descriptor, index, deserializer, previousValue, $super) {
    previousValue = previousValue === VOID ? null : previousValue;
    return $super === VOID ? this.hs(descriptor, index, deserializer, previousValue) : $super.hs.call(this, descriptor, index, deserializer, previousValue);
  }
  initMetadataForInterface(CompositeDecoder, 'CompositeDecoder');
  initMetadataForClass(AbstractDecoder, 'AbstractDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  function encodeNotNullMark() {
  }
  function beginCollection(descriptor, collectionSize) {
    return this.vr(descriptor);
  }
  function encodeSerializableValue(serializer, value) {
    serializer.uo(this, value);
  }
  function encodeNullableSerializableValue(serializer, value) {
    var isNullabilitySupported = serializer.to().up();
    if (isNullabilitySupported) {
      return this.nt(isInterface(serializer, SerializationStrategy) ? serializer : THROW_CCE(), value);
    }
    if (value == null) {
      this.qs();
    } else {
      this.qt();
      this.nt(serializer, value);
    }
  }
  initMetadataForInterface(Encoder, 'Encoder');
  function shouldEncodeElementDefault(descriptor, index) {
    return true;
  }
  initMetadataForInterface(CompositeEncoder, 'CompositeEncoder');
  initMetadataForClass(AbstractEncoder, 'AbstractEncoder', VOID, VOID, [Encoder, CompositeEncoder]);
  initMetadataForObject(NothingSerializer_0, 'NothingSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(DurationSerializer, 'DurationSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(InstantSerializer, 'InstantSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UuidSerializer, 'UuidSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(ListLikeDescriptor, 'ListLikeDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(ArrayClassDesc, 'ArrayClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(MapLikeDescriptor, 'MapLikeDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(LinkedHashMapClassDesc, 'LinkedHashMapClassDesc', VOID, MapLikeDescriptor);
  initMetadataForClass(ArrayListClassDesc, 'ArrayListClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(HashSetClassDesc, 'HashSetClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(LinkedHashSetClassDesc, 'LinkedHashSetClassDesc', VOID, ListLikeDescriptor);
  initMetadataForClass(HashMapClassDesc, 'HashMapClassDesc', VOID, MapLikeDescriptor);
  initMetadataForClass(PrimitiveArrayDescriptor, 'PrimitiveArrayDescriptor', VOID, ListLikeDescriptor);
  initMetadataForClass(AbstractCollectionSerializer, 'AbstractCollectionSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(CollectionLikeSerializer, 'CollectionLikeSerializer', VOID, AbstractCollectionSerializer);
  initMetadataForClass(ReferenceArraySerializer, 'ReferenceArraySerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(MapLikeSerializer, 'MapLikeSerializer', VOID, AbstractCollectionSerializer);
  initMetadataForClass(LinkedHashMapSerializer, 'LinkedHashMapSerializer', VOID, MapLikeSerializer);
  initMetadataForClass(CollectionSerializer, 'CollectionSerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(ArrayListSerializer, 'ArrayListSerializer', VOID, CollectionSerializer);
  initMetadataForClass(HashSetSerializer, 'HashSetSerializer', VOID, CollectionSerializer);
  initMetadataForClass(LinkedHashSetSerializer, 'LinkedHashSetSerializer', VOID, CollectionSerializer);
  initMetadataForClass(HashMapSerializer, 'HashMapSerializer', VOID, MapLikeSerializer);
  initMetadataForClass(PrimitiveArraySerializer, 'PrimitiveArraySerializer', VOID, CollectionLikeSerializer);
  initMetadataForClass(PrimitiveArrayBuilder, 'PrimitiveArrayBuilder');
  initMetadataForCompanion(ElementMarker$Companion);
  initMetadataForClass(ElementMarker, 'ElementMarker');
  initMetadataForClass(PluginGeneratedSerialDescriptor, 'PluginGeneratedSerialDescriptor', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(EnumDescriptor, 'EnumDescriptor', VOID, PluginGeneratedSerialDescriptor);
  initMetadataForClass(EnumSerializer, 'EnumSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(InlineClassDescriptor, 'InlineClassDescriptor', VOID, PluginGeneratedSerialDescriptor);
  function typeParametersSerializers() {
    return get_EMPTY_SERIALIZER_ARRAY();
  }
  initMetadataForInterface(GeneratedSerializer, 'GeneratedSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(InlinePrimitiveDescriptor$1, VOID, VOID, VOID, [GeneratedSerializer]);
  initMetadataForObject(NoOpEncoder, 'NoOpEncoder', VOID, AbstractEncoder);
  initMetadataForObject(NothingSerialDescriptor, 'NothingSerialDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForClass(NullableSerializer, 'NullableSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(SerialDescriptorForNullable, 'SerialDescriptorForNullable', VOID, VOID, [SerialDescriptor, CachedNames]);
  initMetadataForClass(ObjectSerializer, 'ObjectSerializer', VOID, VOID, [KSerializer]);
  initMetadataForInterface(SerializerFactory, 'SerializerFactory');
  initMetadataForObject(CharArraySerializer_0, 'CharArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(DoubleArraySerializer_0, 'DoubleArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(FloatArraySerializer_0, 'FloatArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(LongArraySerializer_0, 'LongArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(ULongArraySerializer_0, 'ULongArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(IntArraySerializer_0, 'IntArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(UIntArraySerializer_0, 'UIntArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(ShortArraySerializer_0, 'ShortArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(UShortArraySerializer_0, 'UShortArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(ByteArraySerializer_0, 'ByteArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(UByteArraySerializer_0, 'UByteArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForObject(BooleanArraySerializer_0, 'BooleanArraySerializer', VOID, PrimitiveArraySerializer, [KSerializer]);
  initMetadataForClass(CharArrayBuilder, 'CharArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(DoubleArrayBuilder, 'DoubleArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(FloatArrayBuilder, 'FloatArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(LongArrayBuilder, 'LongArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ULongArrayBuilder, 'ULongArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(IntArrayBuilder, 'IntArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UIntArrayBuilder, 'UIntArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ShortArrayBuilder, 'ShortArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UShortArrayBuilder, 'UShortArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(ByteArrayBuilder, 'ByteArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(UByteArrayBuilder, 'UByteArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForClass(BooleanArrayBuilder, 'BooleanArrayBuilder', VOID, PrimitiveArrayBuilder);
  initMetadataForObject(StringSerializer, 'StringSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(BooleanSerializer, 'BooleanSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(IntSerializer, 'IntSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(DoubleSerializer, 'DoubleSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(LongSerializer, 'LongSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(PrimitiveSerialDescriptor_0, 'PrimitiveSerialDescriptor', VOID, VOID, [SerialDescriptor]);
  initMetadataForObject(ByteSerializer, 'ByteSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(ShortSerializer, 'ShortSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(CharSerializer, 'CharSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(FloatSerializer, 'FloatSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UnitSerializer, 'UnitSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(TaggedDecoder, 'TaggedDecoder', VOID, VOID, [Decoder, CompositeDecoder]);
  initMetadataForClass(NamedValueDecoder, 'NamedValueDecoder', VOID, TaggedDecoder);
  initMetadataForClass(MapEntrySerializer$MapEntry, 'MapEntry', VOID, VOID, [Map$Entry]);
  initMetadataForClass(KeyValueSerializer, 'KeyValueSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(MapEntrySerializer_0, 'MapEntrySerializer', VOID, KeyValueSerializer);
  initMetadataForClass(PairSerializer_0, 'PairSerializer', VOID, KeyValueSerializer);
  initMetadataForClass(TripleSerializer_0, 'TripleSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(ULongSerializer, 'ULongSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UIntSerializer, 'UIntSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UByteSerializer, 'UByteSerializer', VOID, VOID, [KSerializer]);
  initMetadataForObject(UShortSerializer, 'UShortSerializer', VOID, VOID, [KSerializer]);
  initMetadataForClass(SerializersModule, 'SerializersModule');
  initMetadataForClass(SerialModuleImpl, 'SerialModuleImpl', VOID, SerializersModule);
  initMetadataForClass(ContextualProvider, 'ContextualProvider');
  initMetadataForClass(ContextualProvider$Argless, 'Argless', VOID, ContextualProvider);
  initMetadataForClass(ContextualProvider$WithTypeArguments, 'WithTypeArguments', VOID, ContextualProvider);
  function contextual(kClass, serializer) {
    return this.e18(kClass, SerializersModuleCollector$SerializersModuleCollector$contextual$lambda(serializer));
  }
  initMetadataForInterface(SerializersModuleCollector, 'SerializersModuleCollector');
  initMetadataForClass(SerializersModuleBuilder, 'SerializersModuleBuilder', VOID, VOID, [SerializersModuleCollector]);
  initMetadataForClass(SerializerAlreadyRegisteredException, 'SerializerAlreadyRegisteredException', VOID, IllegalArgumentException);
  initMetadataForClass(SerializableWith, 'SerializableWith', VOID, VOID, VOID, VOID, 0);
  initMetadataForClass(createCache$1);
  initMetadataForClass(createParametrizedCache$1);
  //endregion
  function KSerializer() {
  }
  function SerializationStrategy() {
  }
  function DeserializationStrategy() {
  }
  function PolymorphicSerializer$PolymorphicSerializer_init_$Init$(baseClass, classAnnotations, $this) {
    PolymorphicSerializer.call($this, baseClass);
    $this.xo_1 = asList(classAnnotations);
    return $this;
  }
  function PolymorphicSerializer$PolymorphicSerializer_init_$Create$(baseClass, classAnnotations) {
    return PolymorphicSerializer$PolymorphicSerializer_init_$Init$(baseClass, classAnnotations, objectCreate(protoOf(PolymorphicSerializer)));
  }
  function PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda$lambda(this$0) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.hp('type', serializer_0(StringCompanionObject$instance).to());
      $this$buildSerialDescriptor.hp('value', buildSerialDescriptor('kotlinx.serialization.Polymorphic<' + this$0.wo_1.o() + '>', SerialKind$CONTEXTUAL$getInstance(), []));
      $this$buildSerialDescriptor.bp_1 = this$0.xo_1;
      return Unit$instance;
    };
  }
  function PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda(this$0) {
    return function () {
      var tmp = PolymorphicKind$OPEN$getInstance();
      return withContext(buildSerialDescriptor('kotlinx.serialization.Polymorphic', tmp, [], PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda$lambda(this$0)), this$0.wo_1);
    };
  }
  function PolymorphicSerializer$PolymorphicSerializer$_get_descriptor_$ref_nv3tcz() {
    return constructCallableReference(function (p0) {
      return p0.to();
    }, 1, 0, 1);
  }
  function PolymorphicSerializer(baseClass) {
    AbstractPolymorphicSerializer.call(this);
    this.wo_1 = baseClass;
    this.xo_1 = emptyList();
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.yo_1 = lazy(tmp, PolymorphicSerializer$PolymorphicSerializer$descriptor$delegate$lambda(this));
  }
  protoOf(PolymorphicSerializer).ip = function () {
    return this.wo_1;
  };
  protoOf(PolymorphicSerializer).to = function () {
    var tmp0 = this.yo_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, PolymorphicSerializer$PolymorphicSerializer$_get_descriptor_$ref_nv3tcz(), null);
    return tmp0.n1();
  };
  protoOf(PolymorphicSerializer).toString = function () {
    return 'kotlinx.serialization.PolymorphicSerializer(baseClass: ' + toString(this.wo_1) + ')';
  };
  function findPolymorphicSerializer(_this__u8e3s4, decoder, klassName) {
    var tmp0_elvis_lhs = _this__u8e3s4.kp(decoder, klassName);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throwSubtypeNotRegistered(klassName, _this__u8e3s4.ip());
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function findPolymorphicSerializer_0(_this__u8e3s4, encoder, value) {
    var tmp0_elvis_lhs = _this__u8e3s4.lp(encoder, value);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throwSubtypeNotRegistered_0(getKClassFromExpression(value), _this__u8e3s4.ip());
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function UnknownFieldException$UnknownFieldException_init_$Init$(index, $this) {
    UnknownFieldException.call($this, 'An unknown field for index ' + index);
    return $this;
  }
  function UnknownFieldException$UnknownFieldException_init_$Create$(index) {
    var tmp = UnknownFieldException$UnknownFieldException_init_$Init$(index, objectCreate(protoOf(UnknownFieldException)));
    captureStack(tmp, UnknownFieldException$UnknownFieldException_init_$Create$);
    return tmp;
  }
  function UnknownFieldException(message) {
    SerializationException$SerializationException_init_$Init$_0(message, this);
    captureStack(this, UnknownFieldException);
  }
  function SerializationException$SerializationException_init_$Init$($this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$($this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException$SerializationException_init_$Create$() {
    var tmp = SerializationException$SerializationException_init_$Init$(objectCreate(protoOf(SerializationException)));
    captureStack(tmp, SerializationException$SerializationException_init_$Create$);
    return tmp;
  }
  function SerializationException$SerializationException_init_$Init$_0(message, $this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$_0(message, $this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException$SerializationException_init_$Create$_0(message) {
    var tmp = SerializationException$SerializationException_init_$Init$_0(message, objectCreate(protoOf(SerializationException)));
    captureStack(tmp, SerializationException$SerializationException_init_$Create$_0);
    return tmp;
  }
  function SerializationException$SerializationException_init_$Init$_1(message, cause, $this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$_1(message, cause, $this);
    SerializationException.call($this);
    return $this;
  }
  function SerializationException() {
    captureStack(this, SerializationException);
  }
  function MissingFieldException$MissingFieldException_init_$Init$(missingFields, serialName, $this) {
    var tmp0_message = missingFields.d1() === 1 ? "Field '" + missingFields.i1(0) + "' is required for type with serial name '" + serialName + "', but it was missing" : 'Fields ' + toString(missingFields) + " are required for type with serial name '" + serialName + "', but they were missing";
    MissingFieldException.call($this, tmp0_message, null, missingFields, serialName);
    return $this;
  }
  function MissingFieldException$MissingFieldException_init_$Create$(missingFields, serialName) {
    var tmp = MissingFieldException$MissingFieldException_init_$Init$(missingFields, serialName, objectCreate(protoOf(MissingFieldException)));
    captureStack(tmp, MissingFieldException$MissingFieldException_init_$Create$);
    return tmp;
  }
  function MissingFieldException(message, cause, missingFields, serialName) {
    SerializationException$SerializationException_init_$Init$_1(message, cause, this);
    captureStack(this, MissingFieldException);
    this.mp_1 = missingFields;
    this.np_1 = serialName;
  }
  protoOf(MissingFieldException).op = function (newMessage) {
    return new MissingFieldException(newMessage, this, this.mp_1, this.np_1);
  };
  function serializer(_this__u8e3s4, type) {
    var tmp0_elvis_lhs = serializerByKTypeImpl(_this__u8e3s4, type, true);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      platformSpecificSerializerNotRegistered(kclass(type));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function serializerByKTypeImpl(_this__u8e3s4, type, failOnMissingTypeArgSerializer) {
    var rootClass = kclass(type);
    var isNullable = type.l();
    // Inline function 'kotlin.collections.map' call
    var this_0 = type.k();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$2 = typeOrThrow(item);
      destination.c1(tmp$ret$2);
    }
    var typeArguments = destination;
    var tmp;
    if (typeArguments.r()) {
      var tmp_0;
      if (isInterface_0(rootClass) && !(_this__u8e3s4.qp(rootClass) == null)) {
        tmp_0 = null;
      } else {
        tmp_0 = findCachedSerializer(rootClass, isNullable);
      }
      tmp = tmp_0;
    } else {
      var tmp_1;
      if (_this__u8e3s4.pp()) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.Result.getOrNull' call
        var this_1 = findParametrizedCachedSerializer(rootClass, typeArguments, isNullable);
        tmp_1 = Result$__get_isFailure__impl__57ml9p(this_1) ? null : Result$__get_value__impl__988e58(this_1);
      }
      tmp = tmp_1;
    }
    var cachedSerializer = tmp;
    if (!(cachedSerializer == null))
      return cachedSerializer;
    var tmp_2;
    if (typeArguments.r()) {
      var tmp0_elvis_lhs = serializerOrNull(rootClass);
      var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? _this__u8e3s4.qp(rootClass) : tmp0_elvis_lhs;
      var tmp_3;
      if (tmp1_elvis_lhs == null) {
        // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
        tmp_3 = isInterface_0(rootClass) ? new PolymorphicSerializer(rootClass) : null;
      } else {
        tmp_3 = tmp1_elvis_lhs;
      }
      tmp_2 = tmp_3;
    } else {
      var tmp2_elvis_lhs = serializersForParameters(_this__u8e3s4, typeArguments, failOnMissingTypeArgSerializer);
      var tmp_4;
      if (tmp2_elvis_lhs == null) {
        return null;
      } else {
        tmp_4 = tmp2_elvis_lhs;
      }
      var serializers = tmp_4;
      var tmp3_elvis_lhs = parametrizedSerializerOrNull(rootClass, serializers, serializerByKTypeImpl$lambda(typeArguments));
      var tmp4_elvis_lhs = tmp3_elvis_lhs == null ? _this__u8e3s4.rp(rootClass, serializers) : tmp3_elvis_lhs;
      var tmp_5;
      if (tmp4_elvis_lhs == null) {
        // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
        tmp_5 = isInterface_0(rootClass) ? new PolymorphicSerializer(rootClass) : null;
      } else {
        tmp_5 = tmp4_elvis_lhs;
      }
      tmp_2 = tmp_5;
    }
    var contextualSerializer = tmp_2;
    var tmp_6;
    if (contextualSerializer == null) {
      tmp_6 = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp_6 = isInterface(contextualSerializer, KSerializer) ? contextualSerializer : THROW_CCE();
    }
    var tmp6_safe_receiver = tmp_6;
    return tmp6_safe_receiver == null ? null : nullable(tmp6_safe_receiver, isNullable);
  }
  function serializerOrNull(_this__u8e3s4) {
    var tmp0_elvis_lhs = compiledSerializerImpl(_this__u8e3s4);
    return tmp0_elvis_lhs == null ? builtinSerializerOrNull(_this__u8e3s4) : tmp0_elvis_lhs;
  }
  function serializersForParameters(_this__u8e3s4, typeArguments, failOnMissingTypeArgSerializer) {
    var tmp;
    if (failOnMissingTypeArgSerializer) {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(typeArguments, 10));
      var _iterator__ex2g4s = typeArguments.t();
      while (_iterator__ex2g4s.u()) {
        var item = _iterator__ex2g4s.v();
        var tmp$ret$2 = serializer(_this__u8e3s4, item);
        destination.c1(tmp$ret$2);
      }
      tmp = destination;
    } else {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(typeArguments, 10));
      var _iterator__ex2g4s_0 = typeArguments.t();
      while (_iterator__ex2g4s_0.u()) {
        var item_0 = _iterator__ex2g4s_0.v();
        var tmp0_elvis_lhs = serializerOrNull_0(_this__u8e3s4, item_0);
        var tmp_0;
        if (tmp0_elvis_lhs == null) {
          return null;
        } else {
          tmp_0 = tmp0_elvis_lhs;
        }
        var tmp$ret$5 = tmp_0;
        destination_0.c1(tmp$ret$5);
      }
      tmp = destination_0;
    }
    var serializers = tmp;
    return serializers;
  }
  function parametrizedSerializerOrNull(_this__u8e3s4, serializers, elementClassifierIfArray) {
    var tmp0_elvis_lhs = builtinParametrizedSerializer(_this__u8e3s4, serializers, elementClassifierIfArray);
    return tmp0_elvis_lhs == null ? compiledParametrizedSerializer(_this__u8e3s4, serializers) : tmp0_elvis_lhs;
  }
  function nullable(_this__u8e3s4, shouldBeNullable) {
    if (shouldBeNullable)
      return get_nullable(_this__u8e3s4);
    return isInterface(_this__u8e3s4, KSerializer) ? _this__u8e3s4 : THROW_CCE();
  }
  function serializerOrNull_0(_this__u8e3s4, type) {
    return serializerByKTypeImpl(_this__u8e3s4, type, false);
  }
  function builtinParametrizedSerializer(_this__u8e3s4, serializers, elementClassifierIfArray) {
    var tmp;
    if (_this__u8e3s4.equals(getKClass(Collection)) || _this__u8e3s4.equals(getKClass(KtList)) || (_this__u8e3s4.equals(getKClass(KtMutableList)) || _this__u8e3s4.equals(getKClass(ArrayList)))) {
      tmp = new ArrayListSerializer(serializers.i1(0));
    } else if (_this__u8e3s4.equals(getKClass(HashSet))) {
      tmp = new HashSetSerializer(serializers.i1(0));
    } else if (_this__u8e3s4.equals(getKClass(KtSet)) || (_this__u8e3s4.equals(getKClass(KtMutableSet)) || _this__u8e3s4.equals(getKClass(LinkedHashSet)))) {
      tmp = new LinkedHashSetSerializer(serializers.i1(0));
    } else if (_this__u8e3s4.equals(getKClass(HashMap))) {
      tmp = new HashMapSerializer(serializers.i1(0), serializers.i1(1));
    } else if (_this__u8e3s4.equals(getKClass(KtMap)) || (_this__u8e3s4.equals(getKClass(KtMutableMap)) || _this__u8e3s4.equals(getKClass(LinkedHashMap)))) {
      tmp = new LinkedHashMapSerializer(serializers.i1(0), serializers.i1(1));
    } else if (_this__u8e3s4.equals(getKClass(Map$Entry))) {
      tmp = MapEntrySerializer(serializers.i1(0), serializers.i1(1));
    } else if (_this__u8e3s4.equals(getKClass(Pair))) {
      tmp = PairSerializer(serializers.i1(0), serializers.i1(1));
    } else if (_this__u8e3s4.equals(getKClass(Triple))) {
      tmp = TripleSerializer(serializers.i1(0), serializers.i1(1), serializers.i1(2));
    } else {
      var tmp_0;
      if (isReferenceArray(_this__u8e3s4)) {
        var tmp_1 = ensureNotNull(elementClassifierIfArray());
        tmp_0 = ArraySerializer(isInterface(tmp_1, KClass) ? tmp_1 : THROW_CCE(), serializers.i1(0));
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    return tmp;
  }
  function compiledParametrizedSerializer(_this__u8e3s4, serializers) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(serializers);
    return constructSerializerForGivenTypeArgs(_this__u8e3s4, tmp$ret$0.slice());
  }
  function serializerByKTypeImpl$lambda($typeArguments) {
    return function () {
      return $typeArguments.i1(0).j();
    };
  }
  function get_SERIALIZERS_CACHE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return SERIALIZERS_CACHE;
  }
  var SERIALIZERS_CACHE;
  function get_SERIALIZERS_CACHE_NULLABLE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return SERIALIZERS_CACHE_NULLABLE;
  }
  var SERIALIZERS_CACHE_NULLABLE;
  function get_PARAMETRIZED_SERIALIZERS_CACHE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return PARAMETRIZED_SERIALIZERS_CACHE;
  }
  var PARAMETRIZED_SERIALIZERS_CACHE;
  function get_PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE() {
    _init_properties_SerializersCache_kt__hgwi2p();
    return PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE;
  }
  var PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE;
  function findCachedSerializer(clazz, isNullable) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp;
    if (!isNullable) {
      var tmp0_safe_receiver = get_SERIALIZERS_CACHE().sp(clazz);
      var tmp_0;
      if (tmp0_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlinx.serialization.internal.cast' call
        tmp_0 = isInterface(tmp0_safe_receiver, KSerializer) ? tmp0_safe_receiver : THROW_CCE();
      }
      tmp = tmp_0;
    } else {
      tmp = get_SERIALIZERS_CACHE_NULLABLE().sp(clazz);
    }
    return tmp;
  }
  function findParametrizedCachedSerializer(clazz, types, isNullable) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp;
    if (!isNullable) {
      var tmp_0 = get_PARAMETRIZED_SERIALIZERS_CACHE().tp(clazz, types);
      tmp = new Result(tmp_0) instanceof Result ? tmp_0 : THROW_CCE();
    } else {
      tmp = get_PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE().tp(clazz, types);
    }
    return tmp;
  }
  function SERIALIZERS_CACHE$lambda(it) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp0_elvis_lhs = serializerOrNull(it);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
      tmp = isInterface_0(it) ? new PolymorphicSerializer(it) : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function SERIALIZERS_CACHE_NULLABLE$lambda(it) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var tmp0_elvis_lhs = serializerOrNull(it);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlinx.serialization.polymorphicIfInterface' call
      tmp = isInterface_0(it) ? new PolymorphicSerializer(it) : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var tmp1_safe_receiver = tmp;
    var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : get_nullable(tmp1_safe_receiver);
    var tmp_0;
    if (tmp2_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp_0 = isInterface(tmp2_safe_receiver, KSerializer) ? tmp2_safe_receiver : THROW_CCE();
    }
    return tmp_0;
  }
  function PARAMETRIZED_SERIALIZERS_CACHE$lambda(clazz, types) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var serializers = ensureNotNull(serializersForParameters(EmptySerializersModule_0(), types, true));
    return parametrizedSerializerOrNull(clazz, serializers, PARAMETRIZED_SERIALIZERS_CACHE$lambda$lambda(types));
  }
  function PARAMETRIZED_SERIALIZERS_CACHE$lambda$lambda($types) {
    return function () {
      return $types.i1(0).j();
    };
  }
  function PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda(clazz, types) {
    _init_properties_SerializersCache_kt__hgwi2p();
    var serializers = ensureNotNull(serializersForParameters(EmptySerializersModule_0(), types, true));
    var tmp0_safe_receiver = parametrizedSerializerOrNull(clazz, serializers, PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda$lambda(types));
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : get_nullable(tmp0_safe_receiver);
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlinx.serialization.internal.cast' call
      tmp = isInterface(tmp1_safe_receiver, KSerializer) ? tmp1_safe_receiver : THROW_CCE();
    }
    return tmp;
  }
  function PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda$lambda($types) {
    return function () {
      return $types.i1(0).j();
    };
  }
  var properties_initialized_SerializersCache_kt_q8kf25;
  function _init_properties_SerializersCache_kt__hgwi2p() {
    var state = properties_initialized_SerializersCache_kt_q8kf25;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_SerializersCache_kt_q8kf25 = 0;
    try {
      SERIALIZERS_CACHE = createCache(SERIALIZERS_CACHE$lambda);
      SERIALIZERS_CACHE_NULLABLE = createCache(SERIALIZERS_CACHE_NULLABLE$lambda);
      PARAMETRIZED_SERIALIZERS_CACHE = createParametrizedCache(PARAMETRIZED_SERIALIZERS_CACHE$lambda);
      PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE = createParametrizedCache(PARAMETRIZED_SERIALIZERS_CACHE_NULLABLE$lambda);
    } catch ($p) {
      var reason = $p;
      properties_initialized_SerializersCache_kt_q8kf25 = 2;
      staticInitializationFailure(reason);
    }
  }
  function get_nullable(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4.to().up()) {
      tmp = isInterface(_this__u8e3s4, KSerializer) ? _this__u8e3s4 : THROW_CCE();
    } else {
      tmp = new NullableSerializer(_this__u8e3s4);
    }
    return tmp;
  }
  function serializer_0(_this__u8e3s4) {
    return StringSerializer$getInstance();
  }
  function MapSerializer(keySerializer, valueSerializer) {
    return new LinkedHashMapSerializer(keySerializer, valueSerializer);
  }
  function ListSerializer(elementSerializer) {
    return new ArrayListSerializer(elementSerializer);
  }
  function serializer_1(_this__u8e3s4) {
    return ULongSerializer$getInstance();
  }
  function serializer_2(_this__u8e3s4) {
    return UIntSerializer$getInstance();
  }
  function serializer_3(_this__u8e3s4) {
    return UByteSerializer$getInstance();
  }
  function serializer_4(_this__u8e3s4) {
    return UShortSerializer$getInstance();
  }
  function MapEntrySerializer(keySerializer, valueSerializer) {
    return new MapEntrySerializer_0(keySerializer, valueSerializer);
  }
  function PairSerializer(keySerializer, valueSerializer) {
    return new PairSerializer_0(keySerializer, valueSerializer);
  }
  function TripleSerializer(aSerializer, bSerializer, cSerializer) {
    return new TripleSerializer_0(aSerializer, bSerializer, cSerializer);
  }
  function ArraySerializer(kClass, elementSerializer) {
    return new ReferenceArraySerializer(kClass, elementSerializer);
  }
  function serializer_5(_this__u8e3s4) {
    return LongSerializer$getInstance();
  }
  function serializer_6(_this__u8e3s4) {
    return IntSerializer$getInstance();
  }
  function serializer_7(_this__u8e3s4) {
    return ByteSerializer$getInstance();
  }
  function serializer_8(_this__u8e3s4) {
    return ShortSerializer$getInstance();
  }
  function serializer_9(_this__u8e3s4) {
    return CharSerializer$getInstance();
  }
  function CharArraySerializer() {
    return CharArraySerializer$getInstance();
  }
  function serializer_10(_this__u8e3s4) {
    return DoubleSerializer$getInstance();
  }
  function DoubleArraySerializer() {
    return DoubleArraySerializer$getInstance();
  }
  function serializer_11(_this__u8e3s4) {
    return FloatSerializer$getInstance();
  }
  function FloatArraySerializer() {
    return FloatArraySerializer$getInstance();
  }
  function LongArraySerializer() {
    return LongArraySerializer$getInstance();
  }
  function ULongArraySerializer() {
    return ULongArraySerializer$getInstance();
  }
  function IntArraySerializer() {
    return IntArraySerializer$getInstance();
  }
  function UIntArraySerializer() {
    return UIntArraySerializer$getInstance();
  }
  function ShortArraySerializer() {
    return ShortArraySerializer$getInstance();
  }
  function UShortArraySerializer() {
    return UShortArraySerializer$getInstance();
  }
  function ByteArraySerializer() {
    return ByteArraySerializer$getInstance();
  }
  function UByteArraySerializer() {
    return UByteArraySerializer$getInstance();
  }
  function serializer_12(_this__u8e3s4) {
    return BooleanSerializer$getInstance();
  }
  function BooleanArraySerializer() {
    return BooleanArraySerializer$getInstance();
  }
  function serializer_13(_this__u8e3s4) {
    return UnitSerializer$getInstance();
  }
  function NothingSerializer() {
    return NothingSerializer$getInstance();
  }
  function serializer_14(_this__u8e3s4) {
    return DurationSerializer$getInstance();
  }
  function serializer_15(_this__u8e3s4) {
    return InstantSerializer$getInstance();
  }
  function serializer_16(_this__u8e3s4) {
    return UuidSerializer$getInstance();
  }
  function getContextualDescriptor(_this__u8e3s4, descriptor) {
    var tmp0_safe_receiver = get_capturedKClass(descriptor);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp0_safe_receiver_0 = _this__u8e3s4.qp(tmp0_safe_receiver);
      tmp = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.to();
    }
    return tmp;
  }
  function withContext(_this__u8e3s4, context) {
    return new ContextDescriptor(_this__u8e3s4, context);
  }
  function get_capturedKClass(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 instanceof ContextDescriptor) {
      tmp = _this__u8e3s4.zp_1;
    } else {
      if (_this__u8e3s4 instanceof SerialDescriptorForNullable) {
        tmp = get_capturedKClass(_this__u8e3s4.vp_1);
      } else {
        tmp = null;
      }
    }
    return tmp;
  }
  function ContextDescriptor(original, kClass) {
    this.yp_1 = original;
    this.zp_1 = kClass;
    this.aq_1 = this.yp_1.bq() + '<' + this.zp_1.o() + '>';
  }
  protoOf(ContextDescriptor).bq = function () {
    return this.aq_1;
  };
  protoOf(ContextDescriptor).equals = function (other) {
    var tmp0_elvis_lhs = other instanceof ContextDescriptor ? other : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var another = tmp;
    return equals(this.yp_1, another.yp_1) && another.zp_1.equals(this.zp_1);
  };
  protoOf(ContextDescriptor).hashCode = function () {
    var result = this.zp_1.hashCode();
    result = imul(31, result) + getStringHashCode(this.aq_1) | 0;
    return result;
  };
  protoOf(ContextDescriptor).toString = function () {
    return 'ContextDescriptor(kClass: ' + toString(this.zp_1) + ', original: ' + toString(this.yp_1) + ')';
  };
  protoOf(ContextDescriptor).cq = function () {
    return this.yp_1.cq();
  };
  protoOf(ContextDescriptor).up = function () {
    return this.yp_1.up();
  };
  protoOf(ContextDescriptor).dq = function () {
    return this.yp_1.dq();
  };
  protoOf(ContextDescriptor).eq = function () {
    return this.yp_1.eq();
  };
  protoOf(ContextDescriptor).fq = function () {
    return this.yp_1.fq();
  };
  protoOf(ContextDescriptor).gq = function (index) {
    return this.yp_1.gq(index);
  };
  protoOf(ContextDescriptor).hq = function (name) {
    return this.yp_1.hq(name);
  };
  protoOf(ContextDescriptor).iq = function (index) {
    return this.yp_1.iq(index);
  };
  protoOf(ContextDescriptor).jq = function (index) {
    return this.yp_1.jq(index);
  };
  protoOf(ContextDescriptor).kq = function (index) {
    return this.yp_1.kq(index);
  };
  function SerialDescriptor() {
  }
  function get_elementNames(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new elementNames$$inlined$Iterable$1(_this__u8e3s4);
  }
  function get_elementDescriptors(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new elementDescriptors$$inlined$Iterable$1(_this__u8e3s4);
  }
  function elementNames$1($this_elementNames) {
    this.mq_1 = $this_elementNames;
    this.lq_1 = $this_elementNames.eq();
  }
  protoOf(elementNames$1).u = function () {
    return this.lq_1 > 0;
  };
  protoOf(elementNames$1).v = function () {
    var tmp = this.mq_1.eq();
    var _unary__edvuaz = this.lq_1;
    this.lq_1 = _unary__edvuaz - 1 | 0;
    return this.mq_1.gq(tmp - _unary__edvuaz | 0);
  };
  function elementNames$$inlined$Iterable$1($this_elementNames) {
    this.nq_1 = $this_elementNames;
  }
  protoOf(elementNames$$inlined$Iterable$1).t = function () {
    return new elementNames$1(this.nq_1);
  };
  function elementDescriptors$1($this_elementDescriptors) {
    this.pq_1 = $this_elementDescriptors;
    this.oq_1 = $this_elementDescriptors.eq();
  }
  protoOf(elementDescriptors$1).u = function () {
    return this.oq_1 > 0;
  };
  protoOf(elementDescriptors$1).v = function () {
    var tmp = this.pq_1.eq();
    var _unary__edvuaz = this.oq_1;
    this.oq_1 = _unary__edvuaz - 1 | 0;
    return this.pq_1.jq(tmp - _unary__edvuaz | 0);
  };
  function elementDescriptors$$inlined$Iterable$1($this_elementDescriptors) {
    this.qq_1 = $this_elementDescriptors;
  }
  protoOf(elementDescriptors$$inlined$Iterable$1).t = function () {
    return new elementDescriptors$1(this.qq_1);
  };
  function buildClassSerialDescriptor(serialName, typeParameters, builderAction) {
    var tmp;
    if (builderAction === VOID) {
      tmp = buildClassSerialDescriptor$lambda;
    } else {
      tmp = builderAction;
    }
    builderAction = tmp;
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var sdBuilder = new ClassSerialDescriptorBuilder(serialName);
    builderAction(sdBuilder);
    return new SerialDescriptorImpl(serialName, StructureKind$CLASS$getInstance(), sdBuilder.cp_1.d1(), toList(typeParameters), sdBuilder);
  }
  function buildSerialDescriptor(serialName, kind, typeParameters, builder) {
    var tmp;
    if (builder === VOID) {
      tmp = buildSerialDescriptor$lambda;
    } else {
      tmp = builder;
    }
    builder = tmp;
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!!equals(kind, StructureKind$CLASS$getInstance())) {
      var message_0 = "For StructureKind.CLASS please use 'buildClassSerialDescriptor' instead";
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var sdBuilder = new ClassSerialDescriptorBuilder(serialName);
    builder(sdBuilder);
    return new SerialDescriptorImpl(serialName, kind, sdBuilder.cp_1.d1(), toList(typeParameters), sdBuilder);
  }
  function ClassSerialDescriptorBuilder(serialName) {
    this.zo_1 = serialName;
    this.ap_1 = false;
    this.bp_1 = emptyList();
    this.cp_1 = ArrayList$ArrayList_init_$Create$_0();
    this.dp_1 = HashSet$HashSet_init_$Create$();
    this.ep_1 = ArrayList$ArrayList_init_$Create$_0();
    this.fp_1 = ArrayList$ArrayList_init_$Create$_0();
    this.gp_1 = ArrayList$ArrayList_init_$Create$_0();
  }
  protoOf(ClassSerialDescriptorBuilder).rq = function (elementName, descriptor, annotations, isOptional) {
    // Inline function 'kotlin.require' call
    if (!this.dp_1.c1(elementName)) {
      var message = "Element with name '" + elementName + "' is already registered in " + this.zo_1;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.collections.plusAssign' call
    this.cp_1.c1(elementName);
    // Inline function 'kotlin.collections.plusAssign' call
    this.ep_1.c1(descriptor);
    // Inline function 'kotlin.collections.plusAssign' call
    this.fp_1.c1(annotations);
    // Inline function 'kotlin.collections.plusAssign' call
    this.gp_1.c1(isOptional);
  };
  protoOf(ClassSerialDescriptorBuilder).hp = function (elementName, descriptor, annotations, isOptional, $super) {
    annotations = annotations === VOID ? emptyList() : annotations;
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.rq(elementName, descriptor, annotations, isOptional);
      tmp = Unit$instance;
    } else {
      tmp = $super.rq.call(this, elementName, descriptor, annotations, isOptional);
    }
    return tmp;
  };
  function PrimitiveSerialDescriptor(serialName, kind) {
    // Inline function 'kotlin.text.isNotBlank' call
    // Inline function 'kotlin.require' call
    if (!!isBlank(serialName)) {
      var message = 'Blank serial names are prohibited';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return PrimitiveDescriptorSafe(serialName, kind);
  }
  function SerialDescriptorImpl$_get__hashCode__18ueju($this) {
    var tmp0 = $this.dr_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('_hashCode', 1, tmp, SerialDescriptorImpl$SerialDescriptorImpl$_get__hashCode_$ref_ljpskm(), null);
    return tmp0.n1();
  }
  function SerialDescriptorImpl$SerialDescriptorImpl$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.cr_1);
    };
  }
  function SerialDescriptorImpl$SerialDescriptorImpl$_get__hashCode_$ref_ljpskm() {
    return constructCallableReference(function (p0) {
      return SerialDescriptorImpl$_get__hashCode__18ueju(p0);
    }, 1, 0, 2);
  }
  function SerialDescriptorImpl(serialName, kind, elementsCount, typeParameters, builder) {
    this.sq_1 = serialName;
    this.tq_1 = kind;
    this.uq_1 = elementsCount;
    this.vq_1 = builder.bp_1;
    this.wq_1 = toHashSet(builder.cp_1);
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_0 = builder.cp_1;
    this.xq_1 = copyToArray(this_0);
    this.yq_1 = compactArray(builder.ep_1);
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_1 = builder.fp_1;
    this.zq_1 = copyToArray(this_1);
    this.ar_1 = toBooleanArray(builder.gp_1);
    // Inline function 'kotlin.collections.map' call
    var this_2 = withIndex(this.xq_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s = this_2.t();
    while (_iterator__ex2g4s.u()) {
      var item = _iterator__ex2g4s.v();
      var tmp$ret$4 = to(item.kf_1, item.jf_1);
      destination.c1(tmp$ret$4);
    }
    this.br_1 = toMap(destination);
    this.cr_1 = compactArray(typeParameters);
    this.dr_1 = lazy_0(SerialDescriptorImpl$SerialDescriptorImpl$_hashCode$delegate$lambda(this));
  }
  protoOf(SerialDescriptorImpl).bq = function () {
    return this.sq_1;
  };
  protoOf(SerialDescriptorImpl).cq = function () {
    return this.tq_1;
  };
  protoOf(SerialDescriptorImpl).eq = function () {
    return this.uq_1;
  };
  protoOf(SerialDescriptorImpl).fq = function () {
    return this.vq_1;
  };
  protoOf(SerialDescriptorImpl).er = function () {
    return this.wq_1;
  };
  protoOf(SerialDescriptorImpl).gq = function (index) {
    return getChecked(this.xq_1, index);
  };
  protoOf(SerialDescriptorImpl).hq = function (name) {
    var tmp0_elvis_lhs = this.br_1.s2(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  };
  protoOf(SerialDescriptorImpl).iq = function (index) {
    return getChecked(this.zq_1, index);
  };
  protoOf(SerialDescriptorImpl).jq = function (index) {
    return getChecked(this.yq_1, index);
  };
  protoOf(SerialDescriptorImpl).kq = function (index) {
    return getChecked_0(this.ar_1, index);
  };
  protoOf(SerialDescriptorImpl).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof SerialDescriptorImpl)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.bq() === other.bq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!contentEquals(this.cr_1, other.cr_1)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.eq() === other.eq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.eq();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.jq(index).bq() === other.jq(index).bq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.jq(index).cq(), other.jq(index).cq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(SerialDescriptorImpl).hashCode = function () {
    return SerialDescriptorImpl$_get__hashCode__18ueju(this);
  };
  protoOf(SerialDescriptorImpl).toString = function () {
    return toStringImpl(this);
  };
  function buildClassSerialDescriptor$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  function buildSerialDescriptor$lambda(_this__u8e3s4) {
    return Unit$instance;
  }
  var PolymorphicKind$SEALED$instance;
  function PolymorphicKind$SEALED$getInstance() {
    if (PolymorphicKind$SEALED$instance == null)
      new PolymorphicKind$SEALED();
    return PolymorphicKind$SEALED$instance;
  }
  var PolymorphicKind$OPEN$instance;
  function PolymorphicKind$OPEN$getInstance() {
    if (PolymorphicKind$OPEN$instance == null)
      new PolymorphicKind$OPEN();
    return PolymorphicKind$OPEN$instance;
  }
  function PolymorphicKind$SEALED() {
    PolymorphicKind$SEALED$instance = this;
    PolymorphicKind.call(this);
  }
  function PolymorphicKind$OPEN() {
    PolymorphicKind$OPEN$instance = this;
    PolymorphicKind.call(this);
  }
  function PolymorphicKind() {
    SerialKind.call(this);
  }
  var SerialKind$ENUM$instance;
  function SerialKind$ENUM$getInstance() {
    if (SerialKind$ENUM$instance == null)
      new SerialKind$ENUM();
    return SerialKind$ENUM$instance;
  }
  var SerialKind$CONTEXTUAL$instance;
  function SerialKind$CONTEXTUAL$getInstance() {
    if (SerialKind$CONTEXTUAL$instance == null)
      new SerialKind$CONTEXTUAL();
    return SerialKind$CONTEXTUAL$instance;
  }
  function SerialKind$ENUM() {
    SerialKind$ENUM$instance = this;
    SerialKind.call(this);
  }
  function SerialKind$CONTEXTUAL() {
    SerialKind$CONTEXTUAL$instance = this;
    SerialKind.call(this);
  }
  function SerialKind() {
  }
  protoOf(SerialKind).toString = function () {
    return ensureNotNull(getKClassFromExpression(this).o());
  };
  protoOf(SerialKind).hashCode = function () {
    return getStringHashCode(this.toString());
  };
  var PrimitiveKind$BOOLEAN$instance;
  function PrimitiveKind$BOOLEAN$getInstance() {
    if (PrimitiveKind$BOOLEAN$instance == null)
      new PrimitiveKind$BOOLEAN();
    return PrimitiveKind$BOOLEAN$instance;
  }
  var PrimitiveKind$BYTE$instance;
  function PrimitiveKind$BYTE$getInstance() {
    if (PrimitiveKind$BYTE$instance == null)
      new PrimitiveKind$BYTE();
    return PrimitiveKind$BYTE$instance;
  }
  var PrimitiveKind$CHAR$instance;
  function PrimitiveKind$CHAR$getInstance() {
    if (PrimitiveKind$CHAR$instance == null)
      new PrimitiveKind$CHAR();
    return PrimitiveKind$CHAR$instance;
  }
  var PrimitiveKind$SHORT$instance;
  function PrimitiveKind$SHORT$getInstance() {
    if (PrimitiveKind$SHORT$instance == null)
      new PrimitiveKind$SHORT();
    return PrimitiveKind$SHORT$instance;
  }
  var PrimitiveKind$INT$instance;
  function PrimitiveKind$INT$getInstance() {
    if (PrimitiveKind$INT$instance == null)
      new PrimitiveKind$INT();
    return PrimitiveKind$INT$instance;
  }
  var PrimitiveKind$LONG$instance;
  function PrimitiveKind$LONG$getInstance() {
    if (PrimitiveKind$LONG$instance == null)
      new PrimitiveKind$LONG();
    return PrimitiveKind$LONG$instance;
  }
  var PrimitiveKind$FLOAT$instance;
  function PrimitiveKind$FLOAT$getInstance() {
    if (PrimitiveKind$FLOAT$instance == null)
      new PrimitiveKind$FLOAT();
    return PrimitiveKind$FLOAT$instance;
  }
  var PrimitiveKind$DOUBLE$instance;
  function PrimitiveKind$DOUBLE$getInstance() {
    if (PrimitiveKind$DOUBLE$instance == null)
      new PrimitiveKind$DOUBLE();
    return PrimitiveKind$DOUBLE$instance;
  }
  var PrimitiveKind$STRING$instance;
  function PrimitiveKind$STRING$getInstance() {
    if (PrimitiveKind$STRING$instance == null)
      new PrimitiveKind$STRING();
    return PrimitiveKind$STRING$instance;
  }
  function PrimitiveKind$BOOLEAN() {
    PrimitiveKind$BOOLEAN$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$BYTE() {
    PrimitiveKind$BYTE$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$CHAR() {
    PrimitiveKind$CHAR$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$SHORT() {
    PrimitiveKind$SHORT$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$INT() {
    PrimitiveKind$INT$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$LONG() {
    PrimitiveKind$LONG$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$FLOAT() {
    PrimitiveKind$FLOAT$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$DOUBLE() {
    PrimitiveKind$DOUBLE$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind$STRING() {
    PrimitiveKind$STRING$instance = this;
    PrimitiveKind.call(this);
  }
  function PrimitiveKind() {
    SerialKind.call(this);
  }
  var StructureKind$CLASS$instance;
  function StructureKind$CLASS$getInstance() {
    if (StructureKind$CLASS$instance == null)
      new StructureKind$CLASS();
    return StructureKind$CLASS$instance;
  }
  var StructureKind$LIST$instance;
  function StructureKind$LIST$getInstance() {
    if (StructureKind$LIST$instance == null)
      new StructureKind$LIST();
    return StructureKind$LIST$instance;
  }
  var StructureKind$MAP$instance;
  function StructureKind$MAP$getInstance() {
    if (StructureKind$MAP$instance == null)
      new StructureKind$MAP();
    return StructureKind$MAP$instance;
  }
  var StructureKind$OBJECT$instance;
  function StructureKind$OBJECT$getInstance() {
    if (StructureKind$OBJECT$instance == null)
      new StructureKind$OBJECT();
    return StructureKind$OBJECT$instance;
  }
  function StructureKind$CLASS() {
    StructureKind$CLASS$instance = this;
    StructureKind.call(this);
  }
  function StructureKind$LIST() {
    StructureKind$LIST$instance = this;
    StructureKind.call(this);
  }
  function StructureKind$MAP() {
    StructureKind$MAP$instance = this;
    StructureKind.call(this);
  }
  function StructureKind$OBJECT() {
    StructureKind$OBJECT$instance = this;
    StructureKind.call(this);
  }
  function StructureKind() {
    SerialKind.call(this);
  }
  var AbstractDecoder$static_init_state;
  function AbstractDecoder$static_init() {
    var state = AbstractDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(AbstractDecoder);
    }
    AbstractDecoder$static_init_state = 0;
  }
  function AbstractDecoder() {
    AbstractDecoder$static_init();
  }
  protoOf(AbstractDecoder).fr = function () {
    throw SerializationException$SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(AbstractDecoder).gr = function () {
    return true;
  };
  protoOf(AbstractDecoder).hr = function () {
    return null;
  };
  protoOf(AbstractDecoder).ir = function () {
    var tmp = this.fr();
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).jr = function () {
    var tmp = this.fr();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).kr = function () {
    var tmp = this.fr();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).lr = function () {
    var tmp = this.fr();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).mr = function () {
    var tmp = this.fr();
    return typeof tmp === 'bigint' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).nr = function () {
    var tmp = this.fr();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).or = function () {
    var tmp = this.fr();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).pr = function () {
    var tmp = this.fr();
    return tmp instanceof Char ? tmp.w1_1 : THROW_CCE();
  };
  protoOf(AbstractDecoder).qr = function () {
    var tmp = this.fr();
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).rr = function (enumDescriptor) {
    var tmp = this.fr();
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(AbstractDecoder).sr = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).tr = function (deserializer, previousValue) {
    return this.ur(deserializer);
  };
  protoOf(AbstractDecoder).vr = function (descriptor) {
    return this;
  };
  protoOf(AbstractDecoder).wr = function (descriptor) {
  };
  protoOf(AbstractDecoder).xr = function (descriptor, index) {
    return this.ir();
  };
  protoOf(AbstractDecoder).yr = function (descriptor, index) {
    return this.jr();
  };
  protoOf(AbstractDecoder).zr = function (descriptor, index) {
    return this.kr();
  };
  protoOf(AbstractDecoder).as = function (descriptor, index) {
    return this.lr();
  };
  protoOf(AbstractDecoder).bs = function (descriptor, index) {
    return this.mr();
  };
  protoOf(AbstractDecoder).cs = function (descriptor, index) {
    return this.nr();
  };
  protoOf(AbstractDecoder).ds = function (descriptor, index) {
    return this.or();
  };
  protoOf(AbstractDecoder).es = function (descriptor, index) {
    return this.pr();
  };
  protoOf(AbstractDecoder).fs = function (descriptor, index) {
    return this.qr();
  };
  protoOf(AbstractDecoder).gs = function (descriptor, index) {
    return this.sr(descriptor.jq(index));
  };
  protoOf(AbstractDecoder).hs = function (descriptor, index, deserializer, previousValue) {
    return this.tr(deserializer, previousValue);
  };
  protoOf(AbstractDecoder).js = function (descriptor, index, deserializer, previousValue) {
    // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
    var isNullabilitySupported = deserializer.to().up();
    var tmp;
    if (isNullabilitySupported || this.gr()) {
      tmp = this.tr(deserializer, previousValue);
    } else {
      tmp = this.hr();
    }
    return tmp;
  };
  function AbstractEncoder() {
  }
  protoOf(AbstractEncoder).vr = function (descriptor) {
    return this;
  };
  protoOf(AbstractEncoder).wr = function (descriptor) {
  };
  protoOf(AbstractEncoder).os = function (descriptor, index) {
    return true;
  };
  protoOf(AbstractEncoder).ps = function (value) {
    throw SerializationException$SerializationException_init_$Create$_0('Non-serializable ' + toString(getKClassFromExpression(value)) + ' is not supported by ' + toString(getKClassFromExpression(this)) + ' encoder');
  };
  protoOf(AbstractEncoder).qs = function () {
    throw SerializationException$SerializationException_init_$Create$_0("'null' is not supported by default");
  };
  protoOf(AbstractEncoder).rs = function (value) {
    return this.ps(value);
  };
  protoOf(AbstractEncoder).ss = function (value) {
    return this.ps(value);
  };
  protoOf(AbstractEncoder).ts = function (value) {
    return this.ps(value);
  };
  protoOf(AbstractEncoder).us = function (value) {
    return this.ps(value);
  };
  protoOf(AbstractEncoder).vs = function (value) {
    return this.ps(value);
  };
  protoOf(AbstractEncoder).ws = function (value) {
    return this.ps(value);
  };
  protoOf(AbstractEncoder).xs = function (value) {
    return this.ps(value);
  };
  protoOf(AbstractEncoder).ys = function (value) {
    return this.ps(new Char(value));
  };
  protoOf(AbstractEncoder).zs = function (value) {
    return this.ps(value);
  };
  protoOf(AbstractEncoder).at = function (enumDescriptor, index) {
    return this.ps(index);
  };
  protoOf(AbstractEncoder).bt = function (descriptor) {
    return this;
  };
  protoOf(AbstractEncoder).ct = function (descriptor, index, value) {
    if (this.os(descriptor, index)) {
      this.rs(value);
    }
  };
  protoOf(AbstractEncoder).dt = function (descriptor, index, value) {
    if (this.os(descriptor, index)) {
      this.ss(value);
    }
  };
  protoOf(AbstractEncoder).et = function (descriptor, index, value) {
    if (this.os(descriptor, index)) {
      this.ts(value);
    }
  };
  protoOf(AbstractEncoder).ft = function (descriptor, index, value) {
    if (this.os(descriptor, index)) {
      this.us(value);
    }
  };
  protoOf(AbstractEncoder).gt = function (descriptor, index, value) {
    if (this.os(descriptor, index)) {
      this.vs(value);
    }
  };
  protoOf(AbstractEncoder).ht = function (descriptor, index, value) {
    if (this.os(descriptor, index)) {
      this.ws(value);
    }
  };
  protoOf(AbstractEncoder).it = function (descriptor, index, value) {
    if (this.os(descriptor, index)) {
      this.xs(value);
    }
  };
  protoOf(AbstractEncoder).jt = function (descriptor, index, value) {
    if (this.os(descriptor, index)) {
      this.ys(value);
    }
  };
  protoOf(AbstractEncoder).kt = function (descriptor, index, value) {
    if (this.os(descriptor, index)) {
      this.zs(value);
    }
  };
  protoOf(AbstractEncoder).lt = function (descriptor, index) {
    return this.os(descriptor, index) ? this.bt(descriptor.jq(index)) : NoOpEncoder$getInstance();
  };
  protoOf(AbstractEncoder).mt = function (descriptor, index, serializer, value) {
    if (this.os(descriptor, index)) {
      this.nt(serializer, value);
    }
  };
  protoOf(AbstractEncoder).ot = function (descriptor, index, serializer, value) {
    if (this.os(descriptor, index)) {
      this.pt(serializer, value);
    }
  };
  function Decoder() {
  }
  function CompositeDecoder() {
  }
  function Encoder() {
  }
  function CompositeEncoder() {
  }
  function AbstractPolymorphicSerializer$decodeSequentially($this, compositeDecoder) {
    var klassName = compositeDecoder.fs($this.to(), 0);
    var serializer = findPolymorphicSerializer($this, compositeDecoder, klassName);
    return compositeDecoder.is($this.to(), 1, serializer);
  }
  function AbstractPolymorphicSerializer() {
  }
  protoOf(AbstractPolymorphicSerializer).jp = function (encoder, value) {
    var actualSerializer = findPolymorphicSerializer_0(this, encoder, value);
    // Inline function 'kotlinx.serialization.encoding.encodeStructure' call
    var descriptor = this.to();
    var composite = encoder.vr(descriptor);
    composite.kt(this.to(), 0, actualSerializer.to().bq());
    var tmp = this.to();
    // Inline function 'kotlinx.serialization.internal.cast' call
    var tmp$ret$2 = isInterface(actualSerializer, SerializationStrategy) ? actualSerializer : THROW_CCE();
    composite.mt(tmp, 1, tmp$ret$2, value);
    composite.wr(descriptor);
  };
  protoOf(AbstractPolymorphicSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.jp(encoder, tmp);
  };
  protoOf(AbstractPolymorphicSerializer).vo = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.to();
    var composite = decoder.vr(descriptor);
    var tmp$ret$1;
    $l$block: {
      var klassName = null;
      var value = null;
      if (composite.ls()) {
        tmp$ret$1 = AbstractPolymorphicSerializer$decodeSequentially(this, composite);
        break $l$block;
      }
      mainLoop: while (true) {
        var index = composite.ms(this.to());
        switch (index) {
          case -1:
            break mainLoop;
          case 0:
            klassName = composite.fs(this.to(), index);
            break;
          case 1:
            var tmp0 = klassName;
            var tmp$ret$2;
            $l$block_0: {
              // Inline function 'kotlin.requireNotNull' call
              if (tmp0 == null) {
                var message = 'Cannot read polymorphic value before its type token';
                throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
              } else {
                tmp$ret$2 = tmp0;
                break $l$block_0;
              }
            }

            klassName = tmp$ret$2;
            var serializer = findPolymorphicSerializer(this, composite, klassName);
            value = composite.is(this.to(), index, serializer);
            break;
          default:
            var tmp0_elvis_lhs = klassName;
            throw SerializationException$SerializationException_init_$Create$_0('Invalid index in polymorphic deserialization of ' + (tmp0_elvis_lhs == null ? 'unknown class' : tmp0_elvis_lhs) + ('\n Expected 0, 1 or DECODE_DONE(-1), but found ' + index));
        }
      }
      var tmp0_0 = value;
      var tmp$ret$4;
      $l$block_1: {
        // Inline function 'kotlin.requireNotNull' call
        if (tmp0_0 == null) {
          var message_0 = 'Polymorphic value has not been read for class ' + klassName;
          throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
        } else {
          tmp$ret$4 = tmp0_0;
          break $l$block_1;
        }
      }
      var tmp = tmp$ret$4;
      tmp$ret$1 = !(tmp == null) ? tmp : THROW_CCE();
    }
    var result = tmp$ret$1;
    composite.wr(descriptor);
    return result;
  };
  protoOf(AbstractPolymorphicSerializer).kp = function (decoder, klassName) {
    return decoder.ks().tt(this.ip(), klassName);
  };
  protoOf(AbstractPolymorphicSerializer).lp = function (encoder, value) {
    return encoder.ks().ut(this.ip(), value);
  };
  function throwSubtypeNotRegistered(subClassName, baseClass) {
    var scope = "in the polymorphic scope of '" + baseClass.o() + "'";
    throw SerializationException$SerializationException_init_$Create$_0(subClassName == null ? 'Class discriminator was missing and no default serializers were registered ' + scope + '.' : "Serializer for subclass '" + subClassName + "' is not found " + scope + '.\n' + ("Check if class with serial name '" + subClassName + "' exists and serializer is registered in a corresponding SerializersModule.\n") + ("To be registered automatically, class '" + subClassName + "' has to be '@Serializable', and the base class '" + baseClass.o() + "' has to be sealed and '@Serializable'."));
  }
  function throwSubtypeNotRegistered_0(subClass, baseClass) {
    var tmp0_elvis_lhs = subClass.o();
    throwSubtypeNotRegistered(tmp0_elvis_lhs == null ? toString(subClass) : tmp0_elvis_lhs, baseClass);
  }
  var NothingSerializer$instance;
  function NothingSerializer$getInstance() {
    if (NothingSerializer$instance == null)
      new NothingSerializer_0();
    return NothingSerializer$instance;
  }
  function NothingSerializer_0() {
    NothingSerializer$instance = this;
    this.vt_1 = NothingSerialDescriptor$getInstance();
  }
  protoOf(NothingSerializer_0).to = function () {
    return this.vt_1;
  };
  protoOf(NothingSerializer_0).wt = function (encoder, value) {
    throw SerializationException$SerializationException_init_$Create$_0("'kotlin.Nothing' cannot be serialized");
  };
  protoOf(NothingSerializer_0).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    var tmp_0;
    if (false) {
      tmp_0 = tmp;
    } else {
      tmp_0 = THROW_CCE();
    }
    return this.wt(encoder, tmp_0);
  };
  protoOf(NothingSerializer_0).vo = function (decoder) {
    throw SerializationException$SerializationException_init_$Create$_0("'kotlin.Nothing' does not have instances");
  };
  var DurationSerializer$instance;
  function DurationSerializer$getInstance() {
    if (DurationSerializer$instance == null)
      new DurationSerializer();
    return DurationSerializer$instance;
  }
  function DurationSerializer() {
    DurationSerializer$instance = this;
    this.xt_1 = new PrimitiveSerialDescriptor_0('kotlin.time.Duration', PrimitiveKind$STRING$getInstance());
  }
  protoOf(DurationSerializer).to = function () {
    return this.xt_1;
  };
  protoOf(DurationSerializer).yt = function (encoder, value) {
    encoder.zs(Duration$toIsoString_impl_5nxjoi(value));
  };
  protoOf(DurationSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.yt(encoder, tmp instanceof Duration ? tmp.ll_1 : THROW_CCE());
  };
  protoOf(DurationSerializer).zt = function (decoder) {
    return Duration$Companion$getInstance().ml(decoder.qr());
  };
  protoOf(DurationSerializer).vo = function (decoder) {
    return new Duration(this.zt(decoder));
  };
  var InstantSerializer$instance;
  function InstantSerializer$getInstance() {
    if (InstantSerializer$instance == null)
      new InstantSerializer();
    return InstantSerializer$instance;
  }
  function InstantSerializer() {
    InstantSerializer$instance = this;
    this.au_1 = new PrimitiveSerialDescriptor_0('kotlin.time.Instant', PrimitiveKind$STRING$getInstance());
  }
  protoOf(InstantSerializer).to = function () {
    return this.au_1;
  };
  protoOf(InstantSerializer).bu = function (encoder, value) {
    encoder.zs(value.toString());
  };
  protoOf(InstantSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.bu(encoder, tmp instanceof Instant ? tmp : THROW_CCE());
  };
  protoOf(InstantSerializer).vo = function (decoder) {
    return Instant$Companion$getInstance().yl(decoder.qr());
  };
  var UuidSerializer$instance;
  function UuidSerializer$getInstance() {
    if (UuidSerializer$instance == null)
      new UuidSerializer();
    return UuidSerializer$instance;
  }
  function UuidSerializer() {
    UuidSerializer$instance = this;
    this.cu_1 = new PrimitiveSerialDescriptor_0('kotlin.uuid.Uuid', PrimitiveKind$STRING$getInstance());
  }
  protoOf(UuidSerializer).to = function () {
    return this.cu_1;
  };
  protoOf(UuidSerializer).du = function (encoder, value) {
    encoder.zs(value.toString());
  };
  protoOf(UuidSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.du(encoder, tmp instanceof Uuid ? tmp : THROW_CCE());
  };
  protoOf(UuidSerializer).vo = function (decoder) {
    return Uuid$Companion$getInstance().en(decoder.qr());
  };
  function CachedNames() {
  }
  function ArrayClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayClassDesc).bq = function () {
    return 'kotlin.Array';
  };
  function LinkedHashMapClassDesc(keyDesc, valueDesc) {
    MapLikeDescriptor.call(this, 'kotlin.collections.LinkedHashMap', keyDesc, valueDesc);
  }
  function ArrayListClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(ArrayListClassDesc).bq = function () {
    return 'kotlin.collections.ArrayList';
  };
  function HashSetClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(HashSetClassDesc).bq = function () {
    return 'kotlin.collections.HashSet';
  };
  function LinkedHashSetClassDesc(elementDesc) {
    ListLikeDescriptor.call(this, elementDesc);
  }
  protoOf(LinkedHashSetClassDesc).bq = function () {
    return 'kotlin.collections.LinkedHashSet';
  };
  function HashMapClassDesc(keyDesc, valueDesc) {
    MapLikeDescriptor.call(this, 'kotlin.collections.HashMap', keyDesc, valueDesc);
  }
  function ListLikeDescriptor(elementDescriptor) {
    this.gu_1 = elementDescriptor;
    this.hu_1 = 1;
  }
  protoOf(ListLikeDescriptor).cq = function () {
    return StructureKind$LIST$getInstance();
  };
  protoOf(ListLikeDescriptor).eq = function () {
    return this.hu_1;
  };
  protoOf(ListLikeDescriptor).gq = function (index) {
    requireNonNegativeIndex(index, this.bq());
    return index.toString();
  };
  protoOf(ListLikeDescriptor).hq = function (name) {
    var tmp0_safe_receiver = toIntOrNull(name);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (tmp0_safe_receiver >= 0) {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? -3 : tmp1_elvis_lhs;
  };
  protoOf(ListLikeDescriptor).kq = function (index) {
    requireNonNegativeIndex(index, this.bq());
    return false;
  };
  protoOf(ListLikeDescriptor).iq = function (index) {
    requireNonNegativeIndex(index, this.bq());
    return emptyList();
  };
  protoOf(ListLikeDescriptor).jq = function (index) {
    requireNonNegativeIndex(index, this.bq());
    return this.gu_1;
  };
  protoOf(ListLikeDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ListLikeDescriptor))
      return false;
    if (equals(this.gu_1, other.gu_1) && this.bq() === other.bq())
      return true;
    return false;
  };
  protoOf(ListLikeDescriptor).hashCode = function () {
    return imul(hashCode(this.gu_1), 31) + getStringHashCode(this.bq()) | 0;
  };
  protoOf(ListLikeDescriptor).toString = function () {
    return this.bq() + '(' + toString(this.gu_1) + ')';
  };
  function MapLikeDescriptor(serialName, keyDescriptor, valueDescriptor) {
    this.iu_1 = serialName;
    this.ju_1 = keyDescriptor;
    this.ku_1 = valueDescriptor;
    this.lu_1 = 2;
  }
  protoOf(MapLikeDescriptor).bq = function () {
    return this.iu_1;
  };
  protoOf(MapLikeDescriptor).cq = function () {
    return StructureKind$MAP$getInstance();
  };
  protoOf(MapLikeDescriptor).eq = function () {
    return this.lu_1;
  };
  protoOf(MapLikeDescriptor).gq = function (index) {
    requireNonNegativeIndex(index, this.bq());
    return index.toString();
  };
  protoOf(MapLikeDescriptor).hq = function (name) {
    var tmp0_safe_receiver = toIntOrNull(name);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.takeIf' call
      var tmp_0;
      if (tmp0_safe_receiver >= 0) {
        tmp_0 = tmp0_safe_receiver;
      } else {
        tmp_0 = null;
      }
      tmp = tmp_0;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? -3 : tmp1_elvis_lhs;
  };
  protoOf(MapLikeDescriptor).kq = function (index) {
    requireNonNegativeIndex(index, this.bq());
    return false;
  };
  protoOf(MapLikeDescriptor).iq = function (index) {
    requireNonNegativeIndex(index, this.bq());
    return emptyList();
  };
  protoOf(MapLikeDescriptor).jq = function (index) {
    requireNonNegativeIndex(index, this.bq());
    switch (index % 2 | 0) {
      case 0:
        var tmp = this.ju_1;
        break;
      case 1:
        tmp = this.ku_1;
        break;
      default:
        // Inline function 'kotlin.error' call

        var message = 'Unreached';
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return tmp;
  };
  protoOf(MapLikeDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MapLikeDescriptor))
      return false;
    if (!(this.bq() === other.bq()))
      return false;
    if (!equals(this.ju_1, other.ju_1))
      return false;
    if (!equals(this.ku_1, other.ku_1))
      return false;
    return true;
  };
  protoOf(MapLikeDescriptor).hashCode = function () {
    var result = getStringHashCode(this.bq());
    result = imul(31, result) + hashCode(this.ju_1) | 0;
    result = imul(31, result) + hashCode(this.ku_1) | 0;
    return result;
  };
  protoOf(MapLikeDescriptor).toString = function () {
    return this.bq() + '(' + toString(this.ju_1) + ', ' + toString(this.ku_1) + ')';
  };
  function requireNonNegativeIndex(index, name) {
    if (index < 0)
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('Illegal index ' + index + ', ' + name + ' expects only non-negative indices');
  }
  function PrimitiveArrayDescriptor(primitive) {
    ListLikeDescriptor.call(this, primitive);
    this.uu_1 = primitive.bq() + 'Array';
  }
  protoOf(PrimitiveArrayDescriptor).bq = function () {
    return this.uu_1;
  };
  function ReferenceArraySerializer(kClass, eSerializer) {
    CollectionLikeSerializer.call(this, eSerializer);
    this.wu_1 = kClass;
    this.xu_1 = new ArrayClassDesc(eSerializer.to());
  }
  protoOf(ReferenceArraySerializer).to = function () {
    return this.xu_1;
  };
  protoOf(ReferenceArraySerializer).yu = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ReferenceArraySerializer).zu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.yu(isArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).av = function (_this__u8e3s4) {
    return arrayIterator(_this__u8e3s4);
  };
  protoOf(ReferenceArraySerializer).bv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.av(isArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).cv = function (initialCapacityHint) {
    if (initialCapacityHint === -1) {
      // Inline function 'kotlin.collections.arrayListOf' call
      return ArrayList$ArrayList_init_$Create$_0();
    }
    return ArrayList$ArrayList_init_$Create$(initialCapacityHint);
  };
  protoOf(ReferenceArraySerializer).dv = function (_this__u8e3s4) {
    return _this__u8e3s4.d1();
  };
  protoOf(ReferenceArraySerializer).ev = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.dv(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).fv = function (_this__u8e3s4) {
    return toNativeArrayImpl(_this__u8e3s4, this.wu_1);
  };
  protoOf(ReferenceArraySerializer).gv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.fv(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ReferenceArraySerializer).hv = function (_this__u8e3s4, expectedSize) {
    var expectedCapacity = coerceAtLeast(expectedSize, 0);
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList$ArrayList_init_$Create$(expectedCapacity);
    addAll(this_0, _this__u8e3s4);
    return this_0;
  };
  protoOf(ReferenceArraySerializer).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.hv(isArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ReferenceArraySerializer).jv = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.x2(index, element);
  };
  protoOf(ReferenceArraySerializer).kv = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.jv(tmp instanceof ArrayList ? tmp : THROW_CCE(), index, element);
  };
  function LinkedHashMapSerializer(kSerializer, vSerializer) {
    MapLikeSerializer.call(this, kSerializer, vSerializer);
    this.tv_1 = new LinkedHashMapClassDesc(kSerializer.to(), vSerializer.to());
  }
  protoOf(LinkedHashMapSerializer).to = function () {
    return this.tv_1;
  };
  protoOf(LinkedHashMapSerializer).uv = function (_this__u8e3s4) {
    return _this__u8e3s4.d1();
  };
  protoOf(LinkedHashMapSerializer).zu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.uv(isInterface(tmp, KtMap) ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).vv = function (_this__u8e3s4) {
    // Inline function 'kotlin.collections.iterator' call
    return _this__u8e3s4.l1().t();
  };
  protoOf(LinkedHashMapSerializer).bv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.vv(isInterface(tmp, KtMap) ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).cv = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return LinkedHashMap$LinkedHashMap_init_$Create$();
    return newLinkedHashMap(initialCapacityHint);
  };
  protoOf(LinkedHashMapSerializer).wv = function (_this__u8e3s4) {
    return imul(_this__u8e3s4.d1(), 2);
  };
  protoOf(LinkedHashMapSerializer).ev = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.wv(tmp instanceof LinkedHashMap ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).xv = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(LinkedHashMapSerializer).gv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.xv(tmp instanceof LinkedHashMap ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashMapSerializer).yv = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof LinkedHashMap)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.d1())
      return LinkedHashMap$LinkedHashMap_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newLinkedHashMap(expectedSize);
    this_0.b3(_this__u8e3s4);
    return this_0;
  };
  protoOf(LinkedHashMapSerializer).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.yv(isInterface(tmp, KtMap) ? tmp : THROW_CCE(), expectedSize);
  };
  function ArrayListSerializer(element) {
    CollectionSerializer.call(this, element);
    this.ew_1 = new ArrayListClassDesc(element.to());
  }
  protoOf(ArrayListSerializer).to = function () {
    return this.ew_1;
  };
  protoOf(ArrayListSerializer).cv = function (initialCapacityHint) {
    if (initialCapacityHint === -1) {
      // Inline function 'kotlin.collections.arrayListOf' call
      return ArrayList$ArrayList_init_$Create$_0();
    }
    return ArrayList$ArrayList_init_$Create$(initialCapacityHint);
  };
  protoOf(ArrayListSerializer).fw = function (_this__u8e3s4) {
    return _this__u8e3s4.d1();
  };
  protoOf(ArrayListSerializer).ev = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.fw(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ArrayListSerializer).gw = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(ArrayListSerializer).gv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.gw(tmp instanceof ArrayList ? tmp : THROW_CCE());
  };
  protoOf(ArrayListSerializer).hw = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof ArrayList) {
      // Inline function 'kotlin.also' call
      _this__u8e3s4.t5(expectedSize);
      return _this__u8e3s4;
    }
    if (expectedSize === _this__u8e3s4.d1())
      return ArrayList$ArrayList_init_$Create$_1(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList$ArrayList_init_$Create$(expectedSize);
    this_0.h1(_this__u8e3s4);
    return this_0;
  };
  protoOf(ArrayListSerializer).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.hw(isInterface(tmp, KtList) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ArrayListSerializer).iw = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.x2(index, element);
  };
  protoOf(ArrayListSerializer).kv = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.iw(tmp instanceof ArrayList ? tmp : THROW_CCE(), index, element);
  };
  function HashSetSerializer(eSerializer) {
    CollectionSerializer.call(this, eSerializer);
    this.nw_1 = new HashSetClassDesc(eSerializer.to());
  }
  protoOf(HashSetSerializer).to = function () {
    return this.nw_1;
  };
  protoOf(HashSetSerializer).cv = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return HashSet$HashSet_init_$Create$();
    return newHashSet(initialCapacityHint);
  };
  protoOf(HashSetSerializer).ow = function (_this__u8e3s4) {
    return _this__u8e3s4.d1();
  };
  protoOf(HashSetSerializer).ev = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ow(tmp instanceof HashSet ? tmp : THROW_CCE());
  };
  protoOf(HashSetSerializer).pw = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(HashSetSerializer).gv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.pw(tmp instanceof HashSet ? tmp : THROW_CCE());
  };
  protoOf(HashSetSerializer).qw = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof HashSet)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.d1())
      return HashSet$HashSet_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newHashSet(expectedSize);
    this_0.h1(_this__u8e3s4);
    return this_0;
  };
  protoOf(HashSetSerializer).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.qw(isInterface(tmp, KtSet) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(HashSetSerializer).rw = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.c1(element);
  };
  protoOf(HashSetSerializer).kv = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.rw(tmp instanceof HashSet ? tmp : THROW_CCE(), index, element);
  };
  function LinkedHashSetSerializer(eSerializer) {
    CollectionSerializer.call(this, eSerializer);
    this.tw_1 = new LinkedHashSetClassDesc(eSerializer.to());
  }
  protoOf(LinkedHashSetSerializer).to = function () {
    return this.tw_1;
  };
  protoOf(LinkedHashSetSerializer).cv = function (initialCapacityHint) {
    if (initialCapacityHint === -1) {
      // Inline function 'kotlin.collections.linkedSetOf' call
      return LinkedHashSet$LinkedHashSet_init_$Create$();
    }
    return newLinkedHashSet(initialCapacityHint);
  };
  protoOf(LinkedHashSetSerializer).uw = function (_this__u8e3s4) {
    return _this__u8e3s4.d1();
  };
  protoOf(LinkedHashSetSerializer).ev = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.uw(tmp instanceof LinkedHashSet ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashSetSerializer).vw = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(LinkedHashSetSerializer).gv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.vw(tmp instanceof LinkedHashSet ? tmp : THROW_CCE());
  };
  protoOf(LinkedHashSetSerializer).qw = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof LinkedHashSet)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.d1())
      return LinkedHashSet$LinkedHashSet_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newLinkedHashSet(expectedSize);
    this_0.h1(_this__u8e3s4);
    return this_0;
  };
  protoOf(LinkedHashSetSerializer).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.qw(isInterface(tmp, KtSet) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(LinkedHashSetSerializer).ww = function (_this__u8e3s4, index, element) {
    _this__u8e3s4.c1(element);
  };
  protoOf(LinkedHashSetSerializer).kv = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ww(tmp instanceof LinkedHashSet ? tmp : THROW_CCE(), index, element);
  };
  function HashMapSerializer(kSerializer, vSerializer) {
    MapLikeSerializer.call(this, kSerializer, vSerializer);
    this.zw_1 = new HashMapClassDesc(kSerializer.to(), vSerializer.to());
  }
  protoOf(HashMapSerializer).to = function () {
    return this.zw_1;
  };
  protoOf(HashMapSerializer).uv = function (_this__u8e3s4) {
    return _this__u8e3s4.d1();
  };
  protoOf(HashMapSerializer).zu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.uv(isInterface(tmp, KtMap) ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).vv = function (_this__u8e3s4) {
    // Inline function 'kotlin.collections.iterator' call
    return _this__u8e3s4.l1().t();
  };
  protoOf(HashMapSerializer).bv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.vv(isInterface(tmp, KtMap) ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).cv = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return HashMap$HashMap_init_$Create$();
    return newHashMap(initialCapacityHint);
  };
  protoOf(HashMapSerializer).ax = function (_this__u8e3s4) {
    return imul(_this__u8e3s4.d1(), 2);
  };
  protoOf(HashMapSerializer).ev = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ax(tmp instanceof HashMap ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).bx = function (_this__u8e3s4) {
    return _this__u8e3s4;
  };
  protoOf(HashMapSerializer).gv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.bx(tmp instanceof HashMap ? tmp : THROW_CCE());
  };
  protoOf(HashMapSerializer).yv = function (_this__u8e3s4, expectedSize) {
    if (_this__u8e3s4 instanceof HashMap)
      return _this__u8e3s4;
    if (expectedSize <= _this__u8e3s4.d1())
      return HashMap$HashMap_init_$Create$_0(_this__u8e3s4);
    // Inline function 'kotlin.also' call
    var this_0 = newHashMap(expectedSize);
    this_0.b3(_this__u8e3s4);
    return this_0;
  };
  protoOf(HashMapSerializer).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.yv(isInterface(tmp, KtMap) ? tmp : THROW_CCE(), expectedSize);
  };
  function CollectionLikeSerializer(elementSerializer) {
    AbstractCollectionSerializer.call(this);
    this.lv_1 = elementSerializer;
  }
  protoOf(CollectionLikeSerializer).mv = function (encoder, value) {
    var size = this.zu(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.to();
    var composite = encoder.rt(descriptor, size);
    var iterator = this.bv(value);
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        composite.mt(this.to(), index, this.lv_1, iterator.v());
      }
       while (inductionVariable < size);
    composite.wr(descriptor);
  };
  protoOf(CollectionLikeSerializer).uo = function (encoder, value) {
    return this.mv(encoder, value);
  };
  protoOf(CollectionLikeSerializer).nv = function (decoder, builder, startIndex, size) {
    // Inline function 'kotlin.require' call
    if (!(size >= 0)) {
      var message = 'Size must be known in advance when using READ_ALL';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.ov(decoder, startIndex + index | 0, builder, false);
      }
       while (inductionVariable < size);
  };
  protoOf(CollectionLikeSerializer).ov = function (decoder, index, builder, checkIndex) {
    this.kv(builder, index, decoder.is(this.to(), index, this.lv_1));
  };
  function MapLikeSerializer(keySerializer, valueSerializer) {
    AbstractCollectionSerializer.call(this);
    this.zv_1 = keySerializer;
    this.aw_1 = valueSerializer;
  }
  protoOf(MapLikeSerializer).bw = function (decoder, builder, startIndex, size) {
    // Inline function 'kotlin.require' call
    if (!(size >= 0)) {
      var message = 'Size must be known in advance when using READ_ALL';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var progression = step(until(0, imul(size, 2)), 2);
    var inductionVariable = progression.q1_1;
    var last = progression.r1_1;
    var step_0 = progression.s1_1;
    if (step_0 > 0 && inductionVariable <= last || (step_0 < 0 && last <= inductionVariable))
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + step_0 | 0;
        this.cw(decoder, startIndex + index | 0, builder, false);
      }
       while (!(index === last));
  };
  protoOf(MapLikeSerializer).nv = function (decoder, builder, startIndex, size) {
    var tmp = ensureNotNull(builder);
    return this.bw(decoder, isInterface(tmp, KtMutableMap) ? tmp : THROW_CCE(), startIndex, size);
  };
  protoOf(MapLikeSerializer).cw = function (decoder, index, builder, checkIndex) {
    var key = decoder.is(this.to(), index, this.zv_1);
    var tmp;
    if (checkIndex) {
      // Inline function 'kotlin.also' call
      var this_0 = decoder.ms(this.to());
      // Inline function 'kotlin.require' call
      if (!(this_0 === (index + 1 | 0))) {
        var message = 'Value must follow key in a map, index for key: ' + index + ', returned index for value: ' + this_0;
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      }
      tmp = this_0;
    } else {
      tmp = index + 1 | 0;
    }
    var vIndex = tmp;
    var tmp_0;
    var tmp_1;
    if (builder.q2(key)) {
      tmp_1 = !(this.aw_1.to().cq() instanceof PrimitiveKind);
    } else {
      tmp_1 = false;
    }
    if (tmp_1) {
      tmp_0 = decoder.hs(this.to(), vIndex, this.aw_1, getValue(builder, key));
    } else {
      tmp_0 = decoder.is(this.to(), vIndex, this.aw_1);
    }
    var value = tmp_0;
    // Inline function 'kotlin.collections.set' call
    builder.z2(key, value);
  };
  protoOf(MapLikeSerializer).ov = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.cw(decoder, index, isInterface(tmp, KtMutableMap) ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(MapLikeSerializer).mv = function (encoder, value) {
    var size = this.zu(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.to();
    var composite = encoder.rt(descriptor, size);
    var iterator = this.bv(value);
    var index = 0;
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = iterator;
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      // Inline function 'kotlin.collections.component1' call
      var k = element.m1();
      // Inline function 'kotlin.collections.component2' call
      var v = element.n1();
      var tmp = this.to();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      composite.mt(tmp, _unary__edvuaz, this.zv_1, k);
      var tmp_0 = this.to();
      var _unary__edvuaz_0 = index;
      index = _unary__edvuaz_0 + 1 | 0;
      composite.mt(tmp_0, _unary__edvuaz_0, this.aw_1, v);
    }
    composite.wr(descriptor);
  };
  protoOf(MapLikeSerializer).uo = function (encoder, value) {
    return this.mv(encoder, value);
  };
  function newLinkedHashMap(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return LinkedHashMap$LinkedHashMap_init_$Create$_1(capacity);
  }
  function CollectionSerializer(element) {
    CollectionLikeSerializer.call(this, element);
  }
  protoOf(CollectionSerializer).kw = function (_this__u8e3s4) {
    return _this__u8e3s4.d1();
  };
  protoOf(CollectionSerializer).zu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.kw(isInterface(tmp, Collection) ? tmp : THROW_CCE());
  };
  protoOf(CollectionSerializer).lw = function (_this__u8e3s4) {
    return _this__u8e3s4.t();
  };
  protoOf(CollectionSerializer).bv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.lw(isInterface(tmp, Collection) ? tmp : THROW_CCE());
  };
  function newHashSet(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return HashSet$HashSet_init_$Create$_1(capacity);
  }
  function newLinkedHashSet(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return LinkedHashSet$LinkedHashSet_init_$Create$_1(capacity);
  }
  function newHashMap(expectedCapacity) {
    var capacity = estimateCapacityForHashMap(expectedCapacity);
    return HashMap$HashMap_init_$Create$_1(capacity);
  }
  function AbstractCollectionSerializer() {
  }
  protoOf(AbstractCollectionSerializer).qv = function (decoder, previous) {
    var compositeDecoder = decoder.vr(this.to());
    var expectedSize = compositeDecoder.ns(this.to());
    // Inline function 'kotlin.require' call
    if (!(expectedSize >= -1)) {
      var message = 'Decoded collection size should be either non-negative, or -1 (meaning, unknown). Was: ' + expectedSize;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var tmp;
    if (!(previous == null)) {
      tmp = this.iv(previous, this.zu(previous) + coerceAtLeast(expectedSize, 0) | 0);
    } else {
      tmp = this.cv(expectedSize);
    }
    var builder = tmp;
    var startIndex = this.ev(builder);
    if (compositeDecoder.ls()) {
      this.nv(compositeDecoder, builder, startIndex, expectedSize);
    } else {
      $l$loop: while (true) {
        var index = compositeDecoder.ms(this.to());
        if (index === -1)
          break $l$loop;
        this.pv(compositeDecoder, startIndex + index | 0, builder);
      }
    }
    compositeDecoder.wr(this.to());
    return this.gv(builder);
  };
  protoOf(AbstractCollectionSerializer).vo = function (decoder) {
    return this.qv(decoder, null);
  };
  protoOf(AbstractCollectionSerializer).pv = function (decoder, index, builder, checkIndex, $super) {
    checkIndex = checkIndex === VOID ? true : checkIndex;
    var tmp;
    if ($super === VOID) {
      this.ov(decoder, index, builder, checkIndex);
      tmp = Unit$instance;
    } else {
      tmp = $super.ov.call(this, decoder, index, builder, checkIndex);
    }
    return tmp;
  };
  function PrimitiveArraySerializer(primitiveSerializer) {
    CollectionLikeSerializer.call(this, primitiveSerializer);
    this.dx_1 = new PrimitiveArrayDescriptor(primitiveSerializer.to());
  }
  protoOf(PrimitiveArraySerializer).to = function () {
    return this.dx_1;
  };
  protoOf(PrimitiveArraySerializer).ex = function (_this__u8e3s4) {
    return _this__u8e3s4.fx();
  };
  protoOf(PrimitiveArraySerializer).ev = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.ex(tmp instanceof PrimitiveArrayBuilder ? tmp : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).gx = function (_this__u8e3s4) {
    return _this__u8e3s4.hx();
  };
  protoOf(PrimitiveArraySerializer).gv = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.gx(tmp instanceof PrimitiveArrayBuilder ? tmp : THROW_CCE());
  };
  protoOf(PrimitiveArraySerializer).ix = function (_this__u8e3s4) {
    // Inline function 'kotlin.error' call
    var message = 'This method lead to boxing and must not be used, use writeContents instead';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(PrimitiveArraySerializer).bv = function (_this__u8e3s4) {
    return this.ix(_this__u8e3s4);
  };
  protoOf(PrimitiveArraySerializer).jx = function (_this__u8e3s4, index, element) {
    // Inline function 'kotlin.error' call
    var message = 'This method lead to boxing and must not be used, use Builder.append instead';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(PrimitiveArraySerializer).kv = function (_this__u8e3s4, index, element) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.jx(tmp instanceof PrimitiveArrayBuilder ? tmp : THROW_CCE(), index, element);
  };
  protoOf(PrimitiveArraySerializer).cv = function (initialCapacityHint) {
    if (initialCapacityHint === -1)
      return this.kx();
    return this.lx(initialCapacityHint);
  };
  protoOf(PrimitiveArraySerializer).ox = function (encoder, value) {
    var size = this.zu(value);
    // Inline function 'kotlinx.serialization.encoding.encodeCollection' call
    var descriptor = this.dx_1;
    var composite = encoder.rt(descriptor, size);
    this.nx(composite, value, size);
    composite.wr(descriptor);
  };
  protoOf(PrimitiveArraySerializer).uo = function (encoder, value) {
    return this.ox(encoder, value);
  };
  protoOf(PrimitiveArraySerializer).mv = function (encoder, value) {
    return this.ox(encoder, value);
  };
  protoOf(PrimitiveArraySerializer).vo = function (decoder) {
    return this.qv(decoder, null);
  };
  function PrimitiveArrayBuilder() {
  }
  protoOf(PrimitiveArrayBuilder).qx = function (requiredCapacity, $super) {
    requiredCapacity = requiredCapacity === VOID ? this.fx() + 1 | 0 : requiredCapacity;
    var tmp;
    if ($super === VOID) {
      this.px(requiredCapacity);
      tmp = Unit$instance;
    } else {
      tmp = $super.px.call(this, requiredCapacity);
    }
    return tmp;
  };
  var ElementMarker$Companion$instance;
  function ElementMarker$Companion$getInstance() {
    ElementMarker$static_init();
    return ElementMarker$Companion$instance;
  }
  var ElementMarker$static_init_state;
  function ElementMarker$static_init() {
    var state = ElementMarker$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ElementMarker);
    }
    ElementMarker$static_init_state = 0;
    try {
      if (ElementMarker$Companion$instance == null)
        new ElementMarker$Companion();
    } catch ($p) {
      var reason = $p;
      ElementMarker$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ElementMarker$Companion() {
    ElementMarker$Companion$instance = this;
    this.rx_1 = new BigInt64Array(0);
  }
  function ElementMarker$prepareHighMarksArray($this, elementsCount) {
    var slotsCount = (elementsCount - 1 | 0) >>> 6 | 0;
    var elementsInLastSlot = elementsCount & 63;
    var highMarks = new BigInt64Array(slotsCount);
    if (!(elementsInLastSlot === 0)) {
      highMarks[get_lastIndex(highMarks)] = shiftLeft(-1n, elementsCount);
    }
    return highMarks;
  }
  function ElementMarker$markHigh($this, index) {
    var slot = (index >>> 6 | 0) - 1 | 0;
    var offsetInSlot = index & 63;
    $this.vx_1[slot] = $this.vx_1[slot] | shiftLeft(1n, offsetInSlot);
  }
  function ElementMarker$nextUnmarkedHighIndex($this) {
    var inductionVariable = 0;
    var last = $this.vx_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var slot = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var slotOffset = imul(slot + 1 | 0, 64);
        var slotMarks = $this.vx_1[slot];
        while (!(slotMarks === -1n)) {
          var indexInSlot = countTrailingZeroBits(~slotMarks);
          slotMarks = slotMarks | shiftLeft(1n, indexInSlot);
          var index = slotOffset + indexInSlot | 0;
          if ($this.tx_1($this.sx_1, index)) {
            $this.vx_1[slot] = slotMarks;
            return index;
          }
        }
        $this.vx_1[slot] = slotMarks;
      }
       while (inductionVariable <= last);
    return -1;
  }
  function ElementMarker(descriptor, readIfAbsent) {
    ElementMarker$Companion$getInstance();
    ElementMarker$static_init();
    this.sx_1 = descriptor;
    this.tx_1 = readIfAbsent;
    var elementsCount = this.sx_1.eq();
    if (elementsCount <= 64) {
      var tmp;
      if (elementsCount === 64) {
        tmp = 0n;
      } else {
        tmp = shiftLeft(-1n, elementsCount);
      }
      this.ux_1 = tmp;
      this.vx_1 = ElementMarker$Companion$getInstance().rx_1;
    } else {
      this.ux_1 = 0n;
      this.vx_1 = ElementMarker$prepareHighMarksArray(this, elementsCount);
    }
  }
  protoOf(ElementMarker).wx = function (index) {
    if (index < 64) {
      this.ux_1 = this.ux_1 | shiftLeft(1n, index);
    } else {
      ElementMarker$markHigh(this, index);
    }
  };
  protoOf(ElementMarker).xx = function () {
    var elementsCount = this.sx_1.eq();
    while (!(this.ux_1 === -1n)) {
      var index = countTrailingZeroBits(~this.ux_1);
      this.ux_1 = this.ux_1 | shiftLeft(1n, index);
      if (this.tx_1(this.sx_1, index)) {
        return index;
      }
    }
    if (elementsCount > 64) {
      return ElementMarker$nextUnmarkedHighIndex(this);
    }
    return -1;
  };
  function createAnnotatedEnumSerializer(serialName, values, names, entryAnnotations, classAnnotations) {
    var descriptor = new EnumDescriptor(serialName, values.length);
    if (classAnnotations == null)
      null;
    else {
      // Inline function 'kotlin.collections.forEach' call
      var inductionVariable = 0;
      var last = classAnnotations.length;
      while (inductionVariable < last) {
        var element = classAnnotations[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        descriptor.ky(element);
      }
    }
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var inductionVariable_0 = 0;
    var last_0 = values.length;
    while (inductionVariable_0 < last_0) {
      var item = values[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var tmp0_elvis_lhs = getOrNull(names, _unary__edvuaz);
      var elementName = tmp0_elvis_lhs == null ? item.z_1 : tmp0_elvis_lhs;
      descriptor.ly(elementName);
      var tmp1_safe_receiver = getOrNull(entryAnnotations, _unary__edvuaz);
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.collections.forEach' call
        var inductionVariable_1 = 0;
        var last_1 = tmp1_safe_receiver.length;
        while (inductionVariable_1 < last_1) {
          var element_0 = tmp1_safe_receiver[inductionVariable_1];
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          descriptor.my(element_0);
        }
      }
    }
    return EnumSerializer$EnumSerializer_init_$Create$(serialName, values, descriptor);
  }
  function createSimpleEnumSerializer(serialName, values) {
    return new EnumSerializer(serialName, values);
  }
  function EnumDescriptor$_get_elementDescriptors__n9a689($this) {
    var tmp0 = $this.az_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('elementDescriptors', 1, tmp, EnumDescriptor$EnumDescriptor$_get_elementDescriptors_$ref_e7ynua(), null);
    return tmp0.n1();
  }
  function EnumDescriptor$EnumDescriptor$elementDescriptors$delegate$lambda($elementsCount, $name, this$0) {
    return function () {
      var tmp = 0;
      var tmp_0 = $elementsCount;
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = Array(tmp_0);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        tmp_1[tmp_2] = buildSerialDescriptor($name + '.' + this$0.gq(tmp_2), StructureKind$OBJECT$getInstance(), []);
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function EnumDescriptor$EnumDescriptor$_get_elementDescriptors_$ref_e7ynua() {
    return constructCallableReference(function (p0) {
      return EnumDescriptor$_get_elementDescriptors__n9a689(p0);
    }, 1, 0, 3);
  }
  function EnumDescriptor(name, elementsCount) {
    PluginGeneratedSerialDescriptor.call(this, name, VOID, elementsCount);
    this.zy_1 = SerialKind$ENUM$getInstance();
    this.az_1 = lazy_0(EnumDescriptor$EnumDescriptor$elementDescriptors$delegate$lambda(elementsCount, name, this));
  }
  protoOf(EnumDescriptor).cq = function () {
    return this.zy_1;
  };
  protoOf(EnumDescriptor).jq = function (index) {
    return getChecked(EnumDescriptor$_get_elementDescriptors__n9a689(this), index);
  };
  protoOf(EnumDescriptor).equals = function (other) {
    if (this === other)
      return true;
    if (other == null)
      return false;
    if (!isInterface(other, SerialDescriptor))
      return false;
    if (!(other.cq() === SerialKind$ENUM$getInstance()))
      return false;
    if (!(this.bq() === other.bq()))
      return false;
    if (!equals(cachedSerialNames(this), cachedSerialNames(other)))
      return false;
    return true;
  };
  protoOf(EnumDescriptor).toString = function () {
    return joinToString(get_elementNames(this), ', ', this.bq() + '(', ')');
  };
  protoOf(EnumDescriptor).hashCode = function () {
    var result = getStringHashCode(this.bq());
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var _iterator__ex2g4s = get_elementNames(this).t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var hash = accumulator;
      // Inline function 'kotlin.hashCode' call
      var tmp1_elvis_lhs = element == null ? null : hashCode(element);
      accumulator = imul(31, hash) + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    var elementsHashCode = accumulator;
    result = imul(31, result) + elementsHashCode | 0;
    return result;
  };
  function EnumSerializer$EnumSerializer_init_$Init$(serialName, values, descriptor, $this) {
    EnumSerializer.call($this, serialName, values);
    $this.ez_1 = descriptor;
    return $this;
  }
  function EnumSerializer$EnumSerializer_init_$Create$(serialName, values, descriptor) {
    return EnumSerializer$EnumSerializer_init_$Init$(serialName, values, descriptor, objectCreate(protoOf(EnumSerializer)));
  }
  function EnumSerializer$createUnmarkedDescriptor($this, serialName) {
    var d = new EnumDescriptor(serialName, $this.dz_1.length);
    // Inline function 'kotlin.collections.forEach' call
    var indexedObject = $this.dz_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var element = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      d.ly(element.z_1);
    }
    return d;
  }
  function EnumSerializer$EnumSerializer$descriptor$delegate$lambda(this$0, $serialName) {
    return function () {
      var tmp0_elvis_lhs = this$0.ez_1;
      return tmp0_elvis_lhs == null ? EnumSerializer$createUnmarkedDescriptor(this$0, $serialName) : tmp0_elvis_lhs;
    };
  }
  function EnumSerializer$EnumSerializer$_get_descriptor_$ref_fevh6z() {
    return constructCallableReference(function (p0) {
      return p0.to();
    }, 1, 0, 4);
  }
  function EnumSerializer(serialName, values) {
    this.dz_1 = values;
    this.ez_1 = null;
    this.fz_1 = lazy_0(EnumSerializer$EnumSerializer$descriptor$delegate$lambda(this, serialName));
  }
  protoOf(EnumSerializer).to = function () {
    var tmp0 = this.fz_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, EnumSerializer$EnumSerializer$_get_descriptor_$ref_fevh6z(), null);
    return tmp0.n1();
  };
  protoOf(EnumSerializer).gz = function (encoder, value) {
    var index = indexOf(this.dz_1, value);
    if (index === -1) {
      throw SerializationException$SerializationException_init_$Create$_0(toString(value) + ' is not a valid enum ' + this.to().bq() + ', ' + ('must be one of ' + contentToString(this.dz_1)));
    }
    encoder.at(this.to(), index);
  };
  protoOf(EnumSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.gz(encoder, tmp instanceof Enum ? tmp : THROW_CCE());
  };
  protoOf(EnumSerializer).vo = function (decoder) {
    var index = decoder.rr(this.to());
    if (!(0 <= index ? index <= (this.dz_1.length - 1 | 0) : false)) {
      throw SerializationException$SerializationException_init_$Create$_0('' + index + ' is not among valid ' + this.to().bq() + ' enum values, ' + ('values size is ' + this.dz_1.length));
    }
    return this.dz_1[index];
  };
  protoOf(EnumSerializer).toString = function () {
    return 'kotlinx.serialization.internal.EnumSerializer<' + this.to().bq() + '>';
  };
  function InlinePrimitiveDescriptor(name, primitiveSerializer) {
    return new InlineClassDescriptor(name, new InlinePrimitiveDescriptor$1(primitiveSerializer));
  }
  function InlineClassDescriptor(name, generatedSerializer) {
    PluginGeneratedSerialDescriptor.call(this, name, generatedSerializer, 1);
    this.tz_1 = true;
  }
  protoOf(InlineClassDescriptor).dq = function () {
    return this.tz_1;
  };
  protoOf(InlineClassDescriptor).hashCode = function () {
    return imul(protoOf(PluginGeneratedSerialDescriptor).hashCode.call(this), 31);
  };
  protoOf(InlineClassDescriptor).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof InlineClassDescriptor)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.bq() === other.bq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(other.tz_1 && contentEquals(this.bz(), other.bz()))) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.eq() === other.eq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.eq();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.jq(index).bq() === other.jq(index).bq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.jq(index).cq(), other.jq(index).cq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  function InlinePrimitiveDescriptor$1($primitiveSerializer) {
    this.uz_1 = $primitiveSerializer;
  }
  protoOf(InlinePrimitiveDescriptor$1).vz = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [this.uz_1];
  };
  protoOf(InlinePrimitiveDescriptor$1).to = function () {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(InlinePrimitiveDescriptor$1).uo = function (encoder, value) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  protoOf(InlinePrimitiveDescriptor$1).vo = function (decoder) {
    // Inline function 'kotlin.error' call
    var message = 'unsupported';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  };
  function missingFieldExceptionWithNewMessage(exception, message) {
    return exception.op(message);
  }
  function jsonCachedSerialNames(_this__u8e3s4) {
    return cachedSerialNames(_this__u8e3s4);
  }
  var NoOpEncoder$instance;
  function NoOpEncoder$getInstance() {
    if (NoOpEncoder$instance == null)
      new NoOpEncoder();
    return NoOpEncoder$instance;
  }
  function NoOpEncoder() {
    NoOpEncoder$instance = this;
    AbstractEncoder.call(this);
    this.xz_1 = EmptySerializersModule_0();
  }
  protoOf(NoOpEncoder).ks = function () {
    return this.xz_1;
  };
  protoOf(NoOpEncoder).ps = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).qs = function () {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).rs = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).ss = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).ts = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).us = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).vs = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).ws = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).xs = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).ys = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).zs = function (value) {
    return Unit$instance;
  };
  protoOf(NoOpEncoder).at = function (enumDescriptor, index) {
    return Unit$instance;
  };
  var NothingSerialDescriptor$instance;
  function NothingSerialDescriptor$getInstance() {
    if (NothingSerialDescriptor$instance == null)
      new NothingSerialDescriptor();
    return NothingSerialDescriptor$instance;
  }
  function NothingSerialDescriptor$error($this) {
    throw IllegalStateException$IllegalStateException_init_$Create$('Descriptor for type `kotlin.Nothing` does not have elements');
  }
  function NothingSerialDescriptor() {
    NothingSerialDescriptor$instance = this;
    this.yz_1 = StructureKind$OBJECT$getInstance();
    this.zz_1 = 'kotlin.Nothing';
  }
  protoOf(NothingSerialDescriptor).cq = function () {
    return this.yz_1;
  };
  protoOf(NothingSerialDescriptor).bq = function () {
    return this.zz_1;
  };
  protoOf(NothingSerialDescriptor).eq = function () {
    return 0;
  };
  protoOf(NothingSerialDescriptor).gq = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).hq = function (name) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).kq = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).jq = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).iq = function (index) {
    NothingSerialDescriptor$error(this);
  };
  protoOf(NothingSerialDescriptor).toString = function () {
    return 'NothingSerialDescriptor';
  };
  protoOf(NothingSerialDescriptor).equals = function (other) {
    return this === other;
  };
  protoOf(NothingSerialDescriptor).hashCode = function () {
    return getStringHashCode(this.zz_1) + imul(31, this.yz_1.hashCode()) | 0;
  };
  function NullableSerializer(serializer) {
    this.a10_1 = serializer;
    this.b10_1 = new SerialDescriptorForNullable(this.a10_1.to());
  }
  protoOf(NullableSerializer).to = function () {
    return this.b10_1;
  };
  protoOf(NullableSerializer).c10 = function (encoder, value) {
    if (!(value == null)) {
      encoder.qt();
      encoder.nt(this.a10_1, value);
    } else {
      encoder.qs();
    }
  };
  protoOf(NullableSerializer).uo = function (encoder, value) {
    return this.c10(encoder, value);
  };
  protoOf(NullableSerializer).vo = function (decoder) {
    return decoder.gr() ? decoder.ur(this.a10_1) : decoder.hr();
  };
  protoOf(NullableSerializer).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof NullableSerializer))
      THROW_CCE();
    if (!equals(this.a10_1, other.a10_1))
      return false;
    return true;
  };
  protoOf(NullableSerializer).hashCode = function () {
    return hashCode(this.a10_1);
  };
  function SerialDescriptorForNullable(original) {
    this.vp_1 = original;
    this.wp_1 = this.vp_1.bq() + '?';
    this.xp_1 = cachedSerialNames(this.vp_1);
  }
  protoOf(SerialDescriptorForNullable).bq = function () {
    return this.wp_1;
  };
  protoOf(SerialDescriptorForNullable).er = function () {
    return this.xp_1;
  };
  protoOf(SerialDescriptorForNullable).up = function () {
    return true;
  };
  protoOf(SerialDescriptorForNullable).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof SerialDescriptorForNullable))
      return false;
    if (!equals(this.vp_1, other.vp_1))
      return false;
    return true;
  };
  protoOf(SerialDescriptorForNullable).toString = function () {
    return toString(this.vp_1) + '?';
  };
  protoOf(SerialDescriptorForNullable).hashCode = function () {
    return imul(hashCode(this.vp_1), 31);
  };
  protoOf(SerialDescriptorForNullable).cq = function () {
    return this.vp_1.cq();
  };
  protoOf(SerialDescriptorForNullable).dq = function () {
    return this.vp_1.dq();
  };
  protoOf(SerialDescriptorForNullable).eq = function () {
    return this.vp_1.eq();
  };
  protoOf(SerialDescriptorForNullable).fq = function () {
    return this.vp_1.fq();
  };
  protoOf(SerialDescriptorForNullable).gq = function (index) {
    return this.vp_1.gq(index);
  };
  protoOf(SerialDescriptorForNullable).hq = function (name) {
    return this.vp_1.hq(name);
  };
  protoOf(SerialDescriptorForNullable).iq = function (index) {
    return this.vp_1.iq(index);
  };
  protoOf(SerialDescriptorForNullable).jq = function (index) {
    return this.vp_1.jq(index);
  };
  protoOf(SerialDescriptorForNullable).kq = function (index) {
    return this.vp_1.kq(index);
  };
  function ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda$lambda(this$0) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.bp_1 = this$0.e10_1;
      return Unit$instance;
    };
  }
  function ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda($serialName, this$0) {
    return function () {
      var tmp = StructureKind$OBJECT$getInstance();
      return buildSerialDescriptor($serialName, tmp, [], ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda$lambda(this$0));
    };
  }
  function ObjectSerializer$ObjectSerializer$_get_descriptor_$ref_cec957() {
    return constructCallableReference(function (p0) {
      return p0.to();
    }, 1, 0, 5);
  }
  function ObjectSerializer(serialName, objectInstance) {
    this.d10_1 = objectInstance;
    this.e10_1 = emptyList();
    var tmp = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.f10_1 = lazy(tmp, ObjectSerializer$ObjectSerializer$descriptor$delegate$lambda(serialName, this));
  }
  protoOf(ObjectSerializer).to = function () {
    var tmp0 = this.f10_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('descriptor', 1, tmp, ObjectSerializer$ObjectSerializer$_get_descriptor_$ref_cec957(), null);
    return tmp0.n1();
  };
  protoOf(ObjectSerializer).jp = function (encoder, value) {
    encoder.vr(this.to()).wr(this.to());
  };
  protoOf(ObjectSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.jp(encoder, tmp);
  };
  protoOf(ObjectSerializer).vo = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.to();
    var composite = decoder.vr(descriptor);
    var tmp$ret$1;
    $l$block_0: {
      if (composite.ls()) {
        tmp$ret$1 = Unit$instance;
        break $l$block_0;
      }
      var index = composite.ms(this.to());
      if (index === -1) {
        tmp$ret$1 = Unit$instance;
        break $l$block_0;
      } else
        throw SerializationException$SerializationException_init_$Create$_0('Unexpected index ' + index);
    }
    var result = tmp$ret$1;
    composite.wr(descriptor);
    return this.d10_1;
  };
  function get_EMPTY_DESCRIPTOR_ARRAY() {
    _init_properties_Platform_common_kt__3qzecs();
    return EMPTY_DESCRIPTOR_ARRAY;
  }
  var EMPTY_DESCRIPTOR_ARRAY;
  function kclass(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var t = _this__u8e3s4.j();
    var tmp;
    if (!(t == null) && isInterface(t, KClass)) {
      tmp = t;
    } else {
      if (!(t == null) && isInterface(t, KTypeParameter)) {
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Captured type parameter ' + toString(t) + ' from generic non-reified function. ' + ('Such functionality cannot be supported because ' + toString(t) + ' is erased, either specify serializer explicitly or make ') + ('calling function inline with reified ' + toString(t) + '.'));
      } else {
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Only KClass supported as classifier, got ' + toString_0(t));
      }
    }
    var tmp_0 = tmp;
    return isInterface(tmp_0, KClass) ? tmp_0 : THROW_CCE();
  }
  function typeOrThrow(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var tmp0 = _this__u8e3s4.lj_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.requireNotNull' call
      if (tmp0 == null) {
        var message = 'Star projections in type arguments are not allowed, but had ' + toString_0(_this__u8e3s4.lj_1);
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
      } else {
        tmp$ret$0 = tmp0;
        break $l$block;
      }
    }
    return tmp$ret$0;
  }
  function compactArray(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    // Inline function 'kotlin.takeUnless' call
    var tmp;
    // Inline function 'kotlin.collections.isNullOrEmpty' call
    if (!(_this__u8e3s4 == null || _this__u8e3s4.r())) {
      tmp = _this__u8e3s4;
    } else {
      tmp = null;
    }
    var tmp0_safe_receiver = tmp;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.collections.toTypedArray' call
      tmp_0 = copyToArray(tmp0_safe_receiver);
    }
    var tmp1_elvis_lhs = tmp_0;
    return tmp1_elvis_lhs == null ? get_EMPTY_DESCRIPTOR_ARRAY() : tmp1_elvis_lhs;
  }
  function cachedSerialNames(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    if (isInterface(_this__u8e3s4, CachedNames))
      return _this__u8e3s4.er();
    var result = HashSet$HashSet_init_$Create$_1(_this__u8e3s4.eq());
    var inductionVariable = 0;
    var last = _this__u8e3s4.eq();
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.plusAssign' call
        var element = _this__u8e3s4.gq(i);
        result.c1(element);
      }
       while (inductionVariable < last);
    return result;
  }
  function notRegisteredMessage(_this__u8e3s4) {
    _init_properties_Platform_common_kt__3qzecs();
    var tmp0_elvis_lhs = _this__u8e3s4.o();
    return notRegisteredMessage_0(tmp0_elvis_lhs == null ? '<local class name not available>' : tmp0_elvis_lhs);
  }
  function notRegisteredMessage_0(className) {
    _init_properties_Platform_common_kt__3qzecs();
    return "Serializer for class '" + className + "' is not found.\n" + "Please ensure that class is marked as '@Serializable' and that the serialization compiler plugin is applied.\n";
  }
  var properties_initialized_Platform_common_kt_i7q4ty;
  function _init_properties_Platform_common_kt__3qzecs() {
    var state = properties_initialized_Platform_common_kt_i7q4ty;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Platform_common_kt_i7q4ty = 0;
    try {
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      EMPTY_DESCRIPTOR_ARRAY = [];
    } catch ($p) {
      var reason = $p;
      properties_initialized_Platform_common_kt_i7q4ty = 2;
      staticInitializationFailure(reason);
    }
  }
  function throwMissingFieldException(seen, goldenMask, descriptor) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var missingFields = ArrayList$ArrayList_init_$Create$_0();
    var missingFieldsBits = goldenMask & ~seen;
    var inductionVariable = 0;
    if (inductionVariable < 32)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!((missingFieldsBits & 1) === 0)) {
          // Inline function 'kotlin.collections.plusAssign' call
          var element = descriptor.gq(i);
          missingFields.c1(element);
        }
        missingFieldsBits = missingFieldsBits >>> 1 | 0;
      }
       while (inductionVariable < 32);
    throw MissingFieldException$MissingFieldException_init_$Create$(missingFields, descriptor.bq());
  }
  function throwArrayMissingFieldException(seenArray, goldenMaskArray, descriptor) {
    // Inline function 'kotlin.collections.mutableListOf' call
    var missingFields = ArrayList$ArrayList_init_$Create$_0();
    var inductionVariable = 0;
    var last = goldenMaskArray.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var maskSlot = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var missingFieldsBits = goldenMaskArray[maskSlot] & ~seenArray[maskSlot];
        if (!(missingFieldsBits === 0)) {
          var inductionVariable_0 = 0;
          if (inductionVariable_0 < 32)
            do {
              var i = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              if (!((missingFieldsBits & 1) === 0)) {
                // Inline function 'kotlin.collections.plusAssign' call
                var element = descriptor.gq(imul(maskSlot, 32) + i | 0);
                missingFields.c1(element);
              }
              missingFieldsBits = missingFieldsBits >>> 1 | 0;
            }
             while (inductionVariable_0 < 32);
        }
      }
       while (inductionVariable <= last);
    throw MissingFieldException$MissingFieldException_init_$Create$(missingFields, descriptor.bq());
  }
  function PluginGeneratedSerialDescriptor$_get_childSerializers__8wfmej($this) {
    var tmp0 = $this.hy_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('childSerializers', 1, tmp, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_childSerializers_$ref_m4ubb5(), null);
    return tmp0.n1();
  }
  function PluginGeneratedSerialDescriptor$_get__hashCode__tss0oe($this) {
    var tmp0 = $this.jy_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('_hashCode', 1, tmp, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get__hashCode_$ref_v4hu2k(), null);
    return tmp0.n1();
  }
  function PluginGeneratedSerialDescriptor$buildIndices($this) {
    var indices = HashMap$HashMap_init_$Create$();
    var inductionVariable = 0;
    var last = $this.cy_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.collections.set' call
        var key = $this.cy_1[i];
        indices.z2(key, i);
      }
       while (inductionVariable <= last);
    return indices;
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.zx_1;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.vz();
      return tmp1_elvis_lhs == null ? get_EMPTY_SERIALIZER_ARRAY() : tmp1_elvis_lhs;
    };
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_childSerializers_$ref_m4ubb5() {
    return constructCallableReference(function (p0) {
      return PluginGeneratedSerialDescriptor$_get_childSerializers__8wfmej(p0);
    }, 1, 0, 6);
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this$0) {
    return function () {
      var tmp0_safe_receiver = this$0.zx_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.wz();
      var tmp;
      if (tmp1_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.collections.map' call
        // Inline function 'kotlin.collections.mapTo' call
        var destination = ArrayList$ArrayList_init_$Create$(tmp1_safe_receiver.length);
        var inductionVariable = 0;
        var last = tmp1_safe_receiver.length;
        while (inductionVariable < last) {
          var item = tmp1_safe_receiver[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          var tmp$ret$2 = item.to();
          destination.c1(tmp$ret$2);
        }
        tmp = destination;
      }
      return compactArray(tmp);
    };
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_typeParameterDescriptors_$ref_ocgqmn() {
    return constructCallableReference(function (p0) {
      return p0.bz();
    }, 1, 0, 7);
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this$0) {
    return function () {
      return hashCodeImpl(this$0, this$0.bz());
    };
  }
  function PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get__hashCode_$ref_v4hu2k() {
    return constructCallableReference(function (p0) {
      return PluginGeneratedSerialDescriptor$_get__hashCode__tss0oe(p0);
    }, 1, 0, 8);
  }
  function PluginGeneratedSerialDescriptor(serialName, generatedSerializer, elementsCount) {
    generatedSerializer = generatedSerializer === VOID ? null : generatedSerializer;
    this.yx_1 = serialName;
    this.zx_1 = generatedSerializer;
    this.ay_1 = elementsCount;
    this.by_1 = -1;
    var tmp = 0;
    var tmp_0 = this.ay_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(tmp_0);
    while (tmp < tmp_0) {
      tmp_1[tmp] = '[UNINITIALIZED]';
      tmp = tmp + 1 | 0;
    }
    this.cy_1 = tmp_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.ay_1;
    this.dy_1 = Array(size);
    this.ey_1 = null;
    this.fy_1 = booleanArray(this.ay_1);
    this.gy_1 = emptyMap();
    var tmp_2 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.hy_1 = lazy(tmp_2, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$childSerializers$delegate$lambda(this));
    var tmp_3 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.iy_1 = lazy(tmp_3, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$typeParameterDescriptors$delegate$lambda(this));
    var tmp_4 = LazyThreadSafetyMode$PUBLICATION$getInstance();
    this.jy_1 = lazy(tmp_4, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_hashCode$delegate$lambda(this));
  }
  protoOf(PluginGeneratedSerialDescriptor).bq = function () {
    return this.yx_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).eq = function () {
    return this.ay_1;
  };
  protoOf(PluginGeneratedSerialDescriptor).cq = function () {
    return StructureKind$CLASS$getInstance();
  };
  protoOf(PluginGeneratedSerialDescriptor).fq = function () {
    var tmp0_elvis_lhs = this.ey_1;
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).er = function () {
    return this.gy_1.t2();
  };
  protoOf(PluginGeneratedSerialDescriptor).bz = function () {
    var tmp0 = this.iy_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('typeParameterDescriptors', 1, tmp, PluginGeneratedSerialDescriptor$PluginGeneratedSerialDescriptor$_get_typeParameterDescriptors_$ref_ocgqmn(), null);
    return tmp0.n1();
  };
  protoOf(PluginGeneratedSerialDescriptor).cz = function (name, isOptional) {
    this.by_1 = this.by_1 + 1 | 0;
    this.cy_1[this.by_1] = name;
    this.fy_1[this.by_1] = isOptional;
    this.dy_1[this.by_1] = null;
    if (this.by_1 === (this.ay_1 - 1 | 0)) {
      this.gy_1 = PluginGeneratedSerialDescriptor$buildIndices(this);
    }
  };
  protoOf(PluginGeneratedSerialDescriptor).ly = function (name, isOptional, $super) {
    isOptional = isOptional === VOID ? false : isOptional;
    var tmp;
    if ($super === VOID) {
      this.cz(name, isOptional);
      tmp = Unit$instance;
    } else {
      tmp = $super.cz.call(this, name, isOptional);
    }
    return tmp;
  };
  protoOf(PluginGeneratedSerialDescriptor).my = function (annotation) {
    // Inline function 'kotlin.let' call
    var it = this.dy_1[this.by_1];
    var tmp;
    if (it == null) {
      var result = ArrayList$ArrayList_init_$Create$(1);
      this.dy_1[this.by_1] = result;
      tmp = result;
    } else {
      tmp = it;
    }
    var list = tmp;
    list.c1(annotation);
  };
  protoOf(PluginGeneratedSerialDescriptor).ky = function (a) {
    if (this.ey_1 == null) {
      this.ey_1 = ArrayList$ArrayList_init_$Create$(1);
    }
    ensureNotNull(this.ey_1).c1(a);
  };
  protoOf(PluginGeneratedSerialDescriptor).jq = function (index) {
    return getChecked(PluginGeneratedSerialDescriptor$_get_childSerializers__8wfmej(this), index).to();
  };
  protoOf(PluginGeneratedSerialDescriptor).kq = function (index) {
    return getChecked_0(this.fy_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).iq = function (index) {
    var tmp0_elvis_lhs = getChecked(this.dy_1, index);
    return tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).gq = function (index) {
    return getChecked(this.cy_1, index);
  };
  protoOf(PluginGeneratedSerialDescriptor).hq = function (name) {
    var tmp0_elvis_lhs = this.gy_1.s2(name);
    return tmp0_elvis_lhs == null ? -3 : tmp0_elvis_lhs;
  };
  protoOf(PluginGeneratedSerialDescriptor).equals = function (other) {
    var tmp$ret$0;
    $l$block_5: {
      // Inline function 'kotlinx.serialization.internal.equalsImpl' call
      if (this === other) {
        tmp$ret$0 = true;
        break $l$block_5;
      }
      if (!(other instanceof PluginGeneratedSerialDescriptor)) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.bq() === other.bq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!contentEquals(this.bz(), other.bz())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      if (!(this.eq() === other.eq())) {
        tmp$ret$0 = false;
        break $l$block_5;
      }
      var inductionVariable = 0;
      var last = this.eq();
      if (inductionVariable < last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!(this.jq(index).bq() === other.jq(index).bq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
          if (!equals(this.jq(index).cq(), other.jq(index).cq())) {
            tmp$ret$0 = false;
            break $l$block_5;
          }
        }
         while (inductionVariable < last);
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(PluginGeneratedSerialDescriptor).hashCode = function () {
    return PluginGeneratedSerialDescriptor$_get__hashCode__tss0oe(this);
  };
  protoOf(PluginGeneratedSerialDescriptor).toString = function () {
    return toStringImpl(this);
  };
  function hashCodeImpl(_this__u8e3s4, typeParams) {
    var result = getStringHashCode(_this__u8e3s4.bq());
    result = imul(31, result) + contentHashCode(typeParams) | 0;
    var elementDescriptors = get_elementDescriptors(_this__u8e3s4);
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator = 1;
    var _iterator__ex2g4s = elementDescriptors.t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      var hash = accumulator;
      var tmp = imul(31, hash);
      // Inline function 'kotlin.hashCode' call
      var tmp0_safe_receiver = element.bq();
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
      accumulator = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    var namesHash = accumulator;
    // Inline function 'kotlinx.serialization.internal.elementsHashCodeBy' call
    // Inline function 'kotlin.collections.fold' call
    var accumulator_0 = 1;
    var _iterator__ex2g4s_0 = elementDescriptors.t();
    while (_iterator__ex2g4s_0.u()) {
      var element_0 = _iterator__ex2g4s_0.v();
      var hash_0 = accumulator_0;
      var tmp_0 = imul(31, hash_0);
      // Inline function 'kotlin.hashCode' call
      var tmp0_safe_receiver_0 = element_0.cq();
      var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode(tmp0_safe_receiver_0);
      accumulator_0 = tmp_0 + (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0) | 0;
    }
    var kindHash = accumulator_0;
    result = imul(31, result) + namesHash | 0;
    result = imul(31, result) + kindHash | 0;
    return result;
  }
  function toStringImpl(_this__u8e3s4) {
    var tmp = until(0, _this__u8e3s4.eq());
    var tmp_0 = _this__u8e3s4.bq() + '(';
    return joinToString(tmp, ', ', tmp_0, ')', VOID, VOID, toStringImpl$lambda(_this__u8e3s4));
  }
  function toStringImpl$lambda($this_toStringImpl) {
    return function (i) {
      return $this_toStringImpl.gq(i) + ': ' + $this_toStringImpl.jq(i).bq();
    };
  }
  function get_EMPTY_SERIALIZER_ARRAY() {
    _init_properties_PluginHelperInterfaces_kt__xgvzfp();
    return EMPTY_SERIALIZER_ARRAY;
  }
  var EMPTY_SERIALIZER_ARRAY;
  function GeneratedSerializer() {
  }
  function SerializerFactory() {
  }
  var properties_initialized_PluginHelperInterfaces_kt_ap8in1;
  function _init_properties_PluginHelperInterfaces_kt__xgvzfp() {
    var state = properties_initialized_PluginHelperInterfaces_kt_ap8in1;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_PluginHelperInterfaces_kt_ap8in1 = 0;
    try {
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      EMPTY_SERIALIZER_ARRAY = [];
    } catch ($p) {
      var reason = $p;
      properties_initialized_PluginHelperInterfaces_kt_ap8in1 = 2;
      staticInitializationFailure(reason);
    }
  }
  var CharArraySerializer$instance;
  function CharArraySerializer$getInstance() {
    if (CharArraySerializer$instance == null)
      new CharArraySerializer_0();
    return CharArraySerializer$instance;
  }
  function CharArraySerializer_0() {
    CharArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_9(Char$Companion$getInstance()));
  }
  protoOf(CharArraySerializer_0).j10 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(CharArraySerializer_0).zu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.j10(isCharArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(CharArraySerializer_0).k10 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return CharArrayBuilder$CharArrayBuilder_init_$Create$(_this__u8e3s4);
    return new CharArrayBuilder(copyOf(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(CharArraySerializer_0).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.k10(isCharArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(CharArraySerializer_0).lx = function (size) {
    return CharArrayBuilder$CharArrayBuilder_init_$Create$_0(size);
  };
  protoOf(CharArraySerializer_0).kx = function () {
    return CharArrayBuilder$CharArrayBuilder_init_$Create$_1();
  };
  protoOf(CharArraySerializer_0).l10 = function (decoder, index, builder, checkIndex) {
    builder.o10(decoder.es(this.dx_1, index));
  };
  protoOf(CharArraySerializer_0).ov = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.l10(decoder, index, tmp instanceof CharArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(CharArraySerializer_0).mx = function (decoder, index, builder, checkIndex) {
    return this.l10(decoder, index, builder instanceof CharArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(CharArraySerializer_0).p10 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.jt(this.dx_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(CharArraySerializer_0).nx = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.p10(encoder, isCharArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var DoubleArraySerializer$instance;
  function DoubleArraySerializer$getInstance() {
    if (DoubleArraySerializer$instance == null)
      new DoubleArraySerializer_0();
    return DoubleArraySerializer$instance;
  }
  function DoubleArraySerializer_0() {
    DoubleArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_10(DoubleCompanionObject$instance));
  }
  protoOf(DoubleArraySerializer_0).s10 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(DoubleArraySerializer_0).zu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.s10(isDoubleArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(DoubleArraySerializer_0).t10 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$(_this__u8e3s4);
    return new DoubleArrayBuilder(copyOf_0(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(DoubleArraySerializer_0).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.t10(isDoubleArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(DoubleArraySerializer_0).lx = function (size) {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_0(size);
  };
  protoOf(DoubleArraySerializer_0).kx = function () {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_1();
  };
  protoOf(DoubleArraySerializer_0).u10 = function (decoder, index, builder, checkIndex) {
    builder.x10(decoder.ds(this.dx_1, index));
  };
  protoOf(DoubleArraySerializer_0).ov = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.u10(decoder, index, tmp instanceof DoubleArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(DoubleArraySerializer_0).mx = function (decoder, index, builder, checkIndex) {
    return this.u10(decoder, index, builder instanceof DoubleArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(DoubleArraySerializer_0).y10 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.it(this.dx_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(DoubleArraySerializer_0).nx = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.y10(encoder, isDoubleArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var FloatArraySerializer$instance;
  function FloatArraySerializer$getInstance() {
    if (FloatArraySerializer$instance == null)
      new FloatArraySerializer_0();
    return FloatArraySerializer$instance;
  }
  function FloatArraySerializer_0() {
    FloatArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_11(FloatCompanionObject$instance));
  }
  protoOf(FloatArraySerializer_0).b11 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(FloatArraySerializer_0).zu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.b11(isFloatArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(FloatArraySerializer_0).c11 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return FloatArrayBuilder$FloatArrayBuilder_init_$Create$(_this__u8e3s4);
    return new FloatArrayBuilder(copyOf_1(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(FloatArraySerializer_0).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.c11(isFloatArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(FloatArraySerializer_0).lx = function (size) {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Create$_0(size);
  };
  protoOf(FloatArraySerializer_0).kx = function () {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Create$_1();
  };
  protoOf(FloatArraySerializer_0).d11 = function (decoder, index, builder, checkIndex) {
    builder.g11(decoder.cs(this.dx_1, index));
  };
  protoOf(FloatArraySerializer_0).ov = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.d11(decoder, index, tmp instanceof FloatArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(FloatArraySerializer_0).mx = function (decoder, index, builder, checkIndex) {
    return this.d11(decoder, index, builder instanceof FloatArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(FloatArraySerializer_0).h11 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.ht(this.dx_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(FloatArraySerializer_0).nx = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.h11(encoder, isFloatArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var LongArraySerializer$instance;
  function LongArraySerializer$getInstance() {
    if (LongArraySerializer$instance == null)
      new LongArraySerializer_0();
    return LongArraySerializer$instance;
  }
  function LongArraySerializer_0() {
    LongArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_5(Long$Companion$instance));
  }
  protoOf(LongArraySerializer_0).k11 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(LongArraySerializer_0).zu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.k11(isLongArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(LongArraySerializer_0).l11 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return LongArrayBuilder$LongArrayBuilder_init_$Create$(_this__u8e3s4);
    return new LongArrayBuilder(copyOf_2(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(LongArraySerializer_0).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.l11(isLongArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(LongArraySerializer_0).lx = function (size) {
    return LongArrayBuilder$LongArrayBuilder_init_$Create$_0(size);
  };
  protoOf(LongArraySerializer_0).kx = function () {
    return LongArrayBuilder$LongArrayBuilder_init_$Create$_1();
  };
  protoOf(LongArraySerializer_0).m11 = function (decoder, index, builder, checkIndex) {
    builder.p11(decoder.bs(this.dx_1, index));
  };
  protoOf(LongArraySerializer_0).ov = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.m11(decoder, index, tmp instanceof LongArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(LongArraySerializer_0).mx = function (decoder, index, builder, checkIndex) {
    return this.m11(decoder, index, builder instanceof LongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(LongArraySerializer_0).q11 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.gt(this.dx_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(LongArraySerializer_0).nx = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.q11(encoder, isLongArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var ULongArraySerializer$instance;
  function ULongArraySerializer$getInstance() {
    if (ULongArraySerializer$instance == null)
      new ULongArraySerializer_0();
    return ULongArraySerializer$instance;
  }
  function ULongArraySerializer_0() {
    ULongArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_1(ULong$Companion$getInstance()));
  }
  protoOf(ULongArraySerializer_0).t11 = function (_this__u8e3s4) {
    return ULongArray$__get_size__impl__iuihob(_this__u8e3s4);
  };
  protoOf(ULongArraySerializer_0).zu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.t11(tmp instanceof ULongArray ? tmp.af_1 : THROW_CCE());
  };
  protoOf(ULongArraySerializer_0).u11 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === ULongArray$__get_size__impl__iuihob(_this__u8e3s4))
      return ULongArrayBuilder$ULongArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = ULongArray$__init__impl__fz0jjx(copyOf_2(ULongArray$__get_storage__impl__wn23jt(_this__u8e3s4), expectedSize));
    return new ULongArrayBuilder(tmp$ret$0, ULongArray$__get_size__impl__iuihob(_this__u8e3s4));
  };
  protoOf(ULongArraySerializer_0).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.u11(tmp instanceof ULongArray ? tmp.af_1 : THROW_CCE(), expectedSize);
  };
  protoOf(ULongArraySerializer_0).lx = function (size) {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Create$_0(size);
  };
  protoOf(ULongArraySerializer_0).kx = function () {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Create$_1();
  };
  protoOf(ULongArraySerializer_0).v11 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toULong' call
    var this_0 = decoder.gs(this.dx_1, index).mr();
    var tmp$ret$0 = ULong$__init__impl__fjierw(this_0);
    builder.y11(tmp$ret$0);
  };
  protoOf(ULongArraySerializer_0).ov = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.v11(decoder, index, tmp instanceof ULongArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(ULongArraySerializer_0).mx = function (decoder, index, builder, checkIndex) {
    return this.v11(decoder, index, builder instanceof ULongArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ULongArraySerializer_0).z11 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.lt(this.dx_1, i);
        // Inline function 'kotlin.ULong.toLong' call
        var this_0 = ULongArray$get_impl_9mm87h(content, i);
        var tmp$ret$0 = ULong$__get_data__impl__cmi1vp(this_0);
        tmp.vs(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(ULongArraySerializer_0).nx = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.z11(encoder, tmp instanceof ULongArray ? tmp.af_1 : THROW_CCE(), size);
  };
  var IntArraySerializer$instance;
  function IntArraySerializer$getInstance() {
    if (IntArraySerializer$instance == null)
      new IntArraySerializer_0();
    return IntArraySerializer$instance;
  }
  function IntArraySerializer_0() {
    IntArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_6(IntCompanionObject$instance));
  }
  protoOf(IntArraySerializer_0).c12 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(IntArraySerializer_0).zu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.c12(isIntArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(IntArraySerializer_0).d12 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return IntArrayBuilder$IntArrayBuilder_init_$Create$(_this__u8e3s4);
    return new IntArrayBuilder(copyOf_3(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(IntArraySerializer_0).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.d12(isIntArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(IntArraySerializer_0).lx = function (size) {
    return IntArrayBuilder$IntArrayBuilder_init_$Create$_0(size);
  };
  protoOf(IntArraySerializer_0).kx = function () {
    return IntArrayBuilder$IntArrayBuilder_init_$Create$_1();
  };
  protoOf(IntArraySerializer_0).e12 = function (decoder, index, builder, checkIndex) {
    builder.h12(decoder.as(this.dx_1, index));
  };
  protoOf(IntArraySerializer_0).ov = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.e12(decoder, index, tmp instanceof IntArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(IntArraySerializer_0).mx = function (decoder, index, builder, checkIndex) {
    return this.e12(decoder, index, builder instanceof IntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(IntArraySerializer_0).i12 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.ft(this.dx_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(IntArraySerializer_0).nx = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.i12(encoder, isIntArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var UIntArraySerializer$instance;
  function UIntArraySerializer$getInstance() {
    if (UIntArraySerializer$instance == null)
      new UIntArraySerializer_0();
    return UIntArraySerializer$instance;
  }
  function UIntArraySerializer_0() {
    UIntArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_2(UInt$Companion$getInstance()));
  }
  protoOf(UIntArraySerializer_0).l12 = function (_this__u8e3s4) {
    return UIntArray$__get_size__impl__b1m232(_this__u8e3s4);
  };
  protoOf(UIntArraySerializer_0).zu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.l12(tmp instanceof UIntArray ? tmp.bf_1 : THROW_CCE());
  };
  protoOf(UIntArraySerializer_0).m12 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === UIntArray$__get_size__impl__b1m232(_this__u8e3s4))
      return UIntArrayBuilder$UIntArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = UIntArray$__init__impl__z8af7q(copyOf_3(UIntArray$__get_storage__impl__setvsg(_this__u8e3s4), expectedSize));
    return new UIntArrayBuilder(tmp$ret$0, UIntArray$__get_size__impl__b1m232(_this__u8e3s4));
  };
  protoOf(UIntArraySerializer_0).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.m12(tmp instanceof UIntArray ? tmp.bf_1 : THROW_CCE(), expectedSize);
  };
  protoOf(UIntArraySerializer_0).lx = function (size) {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Create$_0(size);
  };
  protoOf(UIntArraySerializer_0).kx = function () {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Create$_1();
  };
  protoOf(UIntArraySerializer_0).n12 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUInt' call
    var this_0 = decoder.gs(this.dx_1, index).lr();
    var tmp$ret$0 = UInt$__init__impl__unqkj9(this_0);
    builder.q12(tmp$ret$0);
  };
  protoOf(UIntArraySerializer_0).ov = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.n12(decoder, index, tmp instanceof UIntArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(UIntArraySerializer_0).mx = function (decoder, index, builder, checkIndex) {
    return this.n12(decoder, index, builder instanceof UIntArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UIntArraySerializer_0).r12 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.lt(this.dx_1, i);
        // Inline function 'kotlin.UInt.toInt' call
        var this_0 = UIntArray$get_impl_5hlxjw(content, i);
        var tmp$ret$0 = UInt$__get_data__impl__yvdep0(this_0);
        tmp.us(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UIntArraySerializer_0).nx = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.r12(encoder, tmp instanceof UIntArray ? tmp.bf_1 : THROW_CCE(), size);
  };
  var ShortArraySerializer$instance;
  function ShortArraySerializer$getInstance() {
    if (ShortArraySerializer$instance == null)
      new ShortArraySerializer_0();
    return ShortArraySerializer$instance;
  }
  function ShortArraySerializer_0() {
    ShortArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_8(ShortCompanionObject$instance));
  }
  protoOf(ShortArraySerializer_0).u12 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ShortArraySerializer_0).zu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.u12(isShortArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ShortArraySerializer_0).v12 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return ShortArrayBuilder$ShortArrayBuilder_init_$Create$(_this__u8e3s4);
    return new ShortArrayBuilder(copyOf_4(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(ShortArraySerializer_0).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.v12(isShortArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ShortArraySerializer_0).lx = function (size) {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Create$_0(size);
  };
  protoOf(ShortArraySerializer_0).kx = function () {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Create$_1();
  };
  protoOf(ShortArraySerializer_0).w12 = function (decoder, index, builder, checkIndex) {
    builder.z12(decoder.zr(this.dx_1, index));
  };
  protoOf(ShortArraySerializer_0).ov = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.w12(decoder, index, tmp instanceof ShortArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(ShortArraySerializer_0).mx = function (decoder, index, builder, checkIndex) {
    return this.w12(decoder, index, builder instanceof ShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ShortArraySerializer_0).a13 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.et(this.dx_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(ShortArraySerializer_0).nx = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.a13(encoder, isShortArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var UShortArraySerializer$instance;
  function UShortArraySerializer$getInstance() {
    if (UShortArraySerializer$instance == null)
      new UShortArraySerializer_0();
    return UShortArraySerializer$instance;
  }
  function UShortArraySerializer_0() {
    UShortArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_4(UShort$Companion$getInstance()));
  }
  protoOf(UShortArraySerializer_0).d13 = function (_this__u8e3s4) {
    return UShortArray$__get_size__impl__gijssl(_this__u8e3s4);
  };
  protoOf(UShortArraySerializer_0).zu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.d13(tmp instanceof UShortArray ? tmp.cf_1 : THROW_CCE());
  };
  protoOf(UShortArraySerializer_0).e13 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === UShortArray$__get_size__impl__gijssl(_this__u8e3s4))
      return UShortArrayBuilder$UShortArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = UShortArray$__init__impl__g8f5o3(copyOf_4(UShortArray$__get_storage__impl__odbr99(_this__u8e3s4), expectedSize));
    return new UShortArrayBuilder(tmp$ret$0, UShortArray$__get_size__impl__gijssl(_this__u8e3s4));
  };
  protoOf(UShortArraySerializer_0).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.e13(tmp instanceof UShortArray ? tmp.cf_1 : THROW_CCE(), expectedSize);
  };
  protoOf(UShortArraySerializer_0).lx = function (size) {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Create$_0(size);
  };
  protoOf(UShortArraySerializer_0).kx = function () {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Create$_1();
  };
  protoOf(UShortArraySerializer_0).f13 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = decoder.gs(this.dx_1, index).kr();
    var tmp$ret$0 = UShort$__init__impl__7pn4oy(this_0);
    builder.i13(tmp$ret$0);
  };
  protoOf(UShortArraySerializer_0).ov = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.f13(decoder, index, tmp instanceof UShortArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(UShortArraySerializer_0).mx = function (decoder, index, builder, checkIndex) {
    return this.f13(decoder, index, builder instanceof UShortArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UShortArraySerializer_0).j13 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.lt(this.dx_1, i);
        // Inline function 'kotlin.UShort.toShort' call
        var this_0 = UShortArray$get_impl_hghiaf(content, i);
        var tmp$ret$0 = UShort$__get_data__impl__lsr6bz(this_0);
        tmp.ts(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UShortArraySerializer_0).nx = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.j13(encoder, tmp instanceof UShortArray ? tmp.cf_1 : THROW_CCE(), size);
  };
  var ByteArraySerializer$instance;
  function ByteArraySerializer$getInstance() {
    if (ByteArraySerializer$instance == null)
      new ByteArraySerializer_0();
    return ByteArraySerializer$instance;
  }
  function ByteArraySerializer_0() {
    ByteArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_7(ByteCompanionObject$instance));
  }
  protoOf(ByteArraySerializer_0).m13 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(ByteArraySerializer_0).zu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.m13(isByteArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(ByteArraySerializer_0).n13 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return ByteArrayBuilder$ByteArrayBuilder_init_$Create$(_this__u8e3s4);
    return new ByteArrayBuilder(copyOf_5(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(ByteArraySerializer_0).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.n13(isByteArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(ByteArraySerializer_0).lx = function (size) {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Create$_0(size);
  };
  protoOf(ByteArraySerializer_0).kx = function () {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Create$_1();
  };
  protoOf(ByteArraySerializer_0).o13 = function (decoder, index, builder, checkIndex) {
    builder.r13(decoder.yr(this.dx_1, index));
  };
  protoOf(ByteArraySerializer_0).ov = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.o13(decoder, index, tmp instanceof ByteArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(ByteArraySerializer_0).mx = function (decoder, index, builder, checkIndex) {
    return this.o13(decoder, index, builder instanceof ByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(ByteArraySerializer_0).s13 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.dt(this.dx_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(ByteArraySerializer_0).nx = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.s13(encoder, isByteArray(tmp) ? tmp : THROW_CCE(), size);
  };
  var UByteArraySerializer$instance;
  function UByteArraySerializer$getInstance() {
    if (UByteArraySerializer$instance == null)
      new UByteArraySerializer_0();
    return UByteArraySerializer$instance;
  }
  function UByteArraySerializer_0() {
    UByteArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_3(UByte$Companion$getInstance()));
  }
  protoOf(UByteArraySerializer_0).v13 = function (_this__u8e3s4) {
    return UByteArray$__get_size__impl__g71o8f(_this__u8e3s4);
  };
  protoOf(UByteArraySerializer_0).zu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.v13(tmp instanceof UByteArray ? tmp.df_1 : THROW_CCE());
  };
  protoOf(UByteArraySerializer_0).w13 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === UByteArray$__get_size__impl__g71o8f(_this__u8e3s4))
      return UByteArrayBuilder$UByteArrayBuilder_init_$Create$(_this__u8e3s4);
    // Inline function 'kotlin.collections.copyOf' call
    var tmp$ret$0 = UByteArray$__init__impl__r6hmvd(copyOf_5(UByteArray$__get_storage__impl__n13fgz(_this__u8e3s4), expectedSize));
    return new UByteArrayBuilder(tmp$ret$0, UByteArray$__get_size__impl__g71o8f(_this__u8e3s4));
  };
  protoOf(UByteArraySerializer_0).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.w13(tmp instanceof UByteArray ? tmp.df_1 : THROW_CCE(), expectedSize);
  };
  protoOf(UByteArraySerializer_0).lx = function (size) {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Create$_0(size);
  };
  protoOf(UByteArraySerializer_0).kx = function () {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Create$_1();
  };
  protoOf(UByteArraySerializer_0).x13 = function (decoder, index, builder, checkIndex) {
    // Inline function 'kotlin.toUByte' call
    var this_0 = decoder.gs(this.dx_1, index).jr();
    var tmp$ret$0 = UByte$__init__impl__jlrdug(this_0);
    builder.a14(tmp$ret$0);
  };
  protoOf(UByteArraySerializer_0).ov = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.x13(decoder, index, tmp instanceof UByteArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(UByteArraySerializer_0).mx = function (decoder, index, builder, checkIndex) {
    return this.x13(decoder, index, builder instanceof UByteArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(UByteArraySerializer_0).b14 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = encoder.lt(this.dx_1, i);
        // Inline function 'kotlin.UByte.toByte' call
        var this_0 = UByteArray$get_impl_5kd94x(content, i);
        var tmp$ret$0 = UByte$__get_data__impl__8eji49(this_0);
        tmp.ss(tmp$ret$0);
      }
       while (inductionVariable < size);
  };
  protoOf(UByteArraySerializer_0).nx = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.b14(encoder, tmp instanceof UByteArray ? tmp.df_1 : THROW_CCE(), size);
  };
  var BooleanArraySerializer$instance;
  function BooleanArraySerializer$getInstance() {
    if (BooleanArraySerializer$instance == null)
      new BooleanArraySerializer_0();
    return BooleanArraySerializer$instance;
  }
  function BooleanArraySerializer_0() {
    BooleanArraySerializer$instance = this;
    PrimitiveArraySerializer.call(this, serializer_12(BooleanCompanionObject$instance));
  }
  protoOf(BooleanArraySerializer_0).e14 = function (_this__u8e3s4) {
    return _this__u8e3s4.length;
  };
  protoOf(BooleanArraySerializer_0).zu = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.e14(isBooleanArray(tmp) ? tmp : THROW_CCE());
  };
  protoOf(BooleanArraySerializer_0).f14 = function (_this__u8e3s4, expectedSize) {
    if (expectedSize === _this__u8e3s4.length)
      return BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$(_this__u8e3s4);
    return new BooleanArrayBuilder(copyOf_6(_this__u8e3s4, expectedSize), _this__u8e3s4.length);
  };
  protoOf(BooleanArraySerializer_0).iv = function (_this__u8e3s4, expectedSize) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.f14(isBooleanArray(tmp) ? tmp : THROW_CCE(), expectedSize);
  };
  protoOf(BooleanArraySerializer_0).lx = function (size) {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_0(size);
  };
  protoOf(BooleanArraySerializer_0).kx = function () {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_1();
  };
  protoOf(BooleanArraySerializer_0).g14 = function (decoder, index, builder, checkIndex) {
    builder.j14(decoder.xr(this.dx_1, index));
  };
  protoOf(BooleanArraySerializer_0).ov = function (decoder, index, builder, checkIndex) {
    var tmp = ensureNotNull(builder);
    return this.g14(decoder, index, tmp instanceof BooleanArrayBuilder ? tmp : THROW_CCE(), checkIndex);
  };
  protoOf(BooleanArraySerializer_0).mx = function (decoder, index, builder, checkIndex) {
    return this.g14(decoder, index, builder instanceof BooleanArrayBuilder ? builder : THROW_CCE(), checkIndex);
  };
  protoOf(BooleanArraySerializer_0).k14 = function (encoder, content, size) {
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        encoder.ct(this.dx_1, i, content[i]);
      }
       while (inductionVariable < size);
  };
  protoOf(BooleanArraySerializer_0).nx = function (encoder, content, size) {
    var tmp = ensureNotNull(content);
    return this.k14(encoder, isBooleanArray(tmp) ? tmp : THROW_CCE(), size);
  };
  function CharArrayBuilder$CharArrayBuilder_init_$Init$(bufferWithData, $this) {
    CharArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Create$(bufferWithData) {
    return CharArrayBuilder$CharArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(CharArrayBuilder)));
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    CharArrayBuilder.call($this, charArray(initialCapacity), 0);
    return $this;
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Create$_0(initialCapacity) {
    return CharArrayBuilder$CharArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(CharArrayBuilder)));
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Init$_1($this) {
    CharArrayBuilder.call($this, charArray(10), 0);
    return $this;
  }
  function CharArrayBuilder$CharArrayBuilder_init_$Create$_1() {
    return CharArrayBuilder$CharArrayBuilder_init_$Init$_1(objectCreate(protoOf(CharArrayBuilder)));
  }
  function CharArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.m10_1 = bufferWithData;
    this.n10_1 = initialPosition;
  }
  protoOf(CharArrayBuilder).fx = function () {
    return this.n10_1;
  };
  protoOf(CharArrayBuilder).px = function (requiredCapacity) {
    if (this.m10_1.length < requiredCapacity)
      this.m10_1 = copyOf(this.m10_1, coerceAtLeast(requiredCapacity, imul(this.m10_1.length, 2)));
  };
  protoOf(CharArrayBuilder).o10 = function (c) {
    this.qx();
    var tmp = this.m10_1;
    var _unary__edvuaz = this.n10_1;
    this.n10_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(CharArrayBuilder).hx = function () {
    return copyOf(this.m10_1, this.n10_1);
  };
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$(bufferWithData, $this) {
    DoubleArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$(bufferWithData) {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(DoubleArrayBuilder)));
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    DoubleArrayBuilder.call($this, new Float64Array(initialCapacity), 0);
    return $this;
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_0(initialCapacity) {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(DoubleArrayBuilder)));
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_1($this) {
    DoubleArrayBuilder.call($this, new Float64Array(10), 0);
    return $this;
  }
  function DoubleArrayBuilder$DoubleArrayBuilder_init_$Create$_1() {
    return DoubleArrayBuilder$DoubleArrayBuilder_init_$Init$_1(objectCreate(protoOf(DoubleArrayBuilder)));
  }
  function DoubleArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.v10_1 = bufferWithData;
    this.w10_1 = initialPosition;
  }
  protoOf(DoubleArrayBuilder).fx = function () {
    return this.w10_1;
  };
  protoOf(DoubleArrayBuilder).px = function (requiredCapacity) {
    if (this.v10_1.length < requiredCapacity)
      this.v10_1 = copyOf_0(this.v10_1, coerceAtLeast(requiredCapacity, imul(this.v10_1.length, 2)));
  };
  protoOf(DoubleArrayBuilder).x10 = function (c) {
    this.qx();
    var tmp = this.v10_1;
    var _unary__edvuaz = this.w10_1;
    this.w10_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(DoubleArrayBuilder).hx = function () {
    return copyOf_0(this.v10_1, this.w10_1);
  };
  function FloatArrayBuilder$FloatArrayBuilder_init_$Init$(bufferWithData, $this) {
    FloatArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Create$(bufferWithData) {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(FloatArrayBuilder)));
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    FloatArrayBuilder.call($this, new Float32Array(initialCapacity), 0);
    return $this;
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Create$_0(initialCapacity) {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(FloatArrayBuilder)));
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Init$_1($this) {
    FloatArrayBuilder.call($this, new Float32Array(10), 0);
    return $this;
  }
  function FloatArrayBuilder$FloatArrayBuilder_init_$Create$_1() {
    return FloatArrayBuilder$FloatArrayBuilder_init_$Init$_1(objectCreate(protoOf(FloatArrayBuilder)));
  }
  function FloatArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.e11_1 = bufferWithData;
    this.f11_1 = initialPosition;
  }
  protoOf(FloatArrayBuilder).fx = function () {
    return this.f11_1;
  };
  protoOf(FloatArrayBuilder).px = function (requiredCapacity) {
    if (this.e11_1.length < requiredCapacity)
      this.e11_1 = copyOf_1(this.e11_1, coerceAtLeast(requiredCapacity, imul(this.e11_1.length, 2)));
  };
  protoOf(FloatArrayBuilder).g11 = function (c) {
    this.qx();
    var tmp = this.e11_1;
    var _unary__edvuaz = this.f11_1;
    this.f11_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(FloatArrayBuilder).hx = function () {
    return copyOf_1(this.e11_1, this.f11_1);
  };
  function LongArrayBuilder$LongArrayBuilder_init_$Init$(bufferWithData, $this) {
    LongArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Create$(bufferWithData) {
    return LongArrayBuilder$LongArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(LongArrayBuilder)));
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    LongArrayBuilder.call($this, new BigInt64Array(initialCapacity), 0);
    return $this;
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Create$_0(initialCapacity) {
    return LongArrayBuilder$LongArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(LongArrayBuilder)));
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Init$_1($this) {
    LongArrayBuilder.call($this, new BigInt64Array(10), 0);
    return $this;
  }
  function LongArrayBuilder$LongArrayBuilder_init_$Create$_1() {
    return LongArrayBuilder$LongArrayBuilder_init_$Init$_1(objectCreate(protoOf(LongArrayBuilder)));
  }
  function LongArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.n11_1 = bufferWithData;
    this.o11_1 = initialPosition;
  }
  protoOf(LongArrayBuilder).fx = function () {
    return this.o11_1;
  };
  protoOf(LongArrayBuilder).px = function (requiredCapacity) {
    if (this.n11_1.length < requiredCapacity)
      this.n11_1 = copyOf_2(this.n11_1, coerceAtLeast(requiredCapacity, imul(this.n11_1.length, 2)));
  };
  protoOf(LongArrayBuilder).p11 = function (c) {
    this.qx();
    var tmp = this.n11_1;
    var _unary__edvuaz = this.o11_1;
    this.o11_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(LongArrayBuilder).hx = function () {
    return copyOf_2(this.n11_1, this.o11_1);
  };
  function ULongArrayBuilder$ULongArrayBuilder_init_$Init$(bufferWithData, $this) {
    ULongArrayBuilder.call($this, bufferWithData, ULongArray$__get_size__impl__iuihob(bufferWithData));
    return $this;
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Create$(bufferWithData) {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(ULongArrayBuilder)));
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    ULongArrayBuilder.call($this, ULongArray$__init__impl__fz0jjx_0(initialCapacity), 0);
    return $this;
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Create$_0(initialCapacity) {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(ULongArrayBuilder)));
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Init$_1($this) {
    ULongArrayBuilder.call($this, ULongArray$__init__impl__fz0jjx_0(10), 0);
    return $this;
  }
  function ULongArrayBuilder$ULongArrayBuilder_init_$Create$_1() {
    return ULongArrayBuilder$ULongArrayBuilder_init_$Init$_1(objectCreate(protoOf(ULongArrayBuilder)));
  }
  function ULongArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.w11_1 = bufferWithData;
    this.x11_1 = initialPosition;
  }
  protoOf(ULongArrayBuilder).fx = function () {
    return this.x11_1;
  };
  protoOf(ULongArrayBuilder).px = function (requiredCapacity) {
    if (ULongArray$__get_size__impl__iuihob(this.w11_1) < requiredCapacity) {
      var tmp0 = this.w11_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(ULongArray$__get_size__impl__iuihob(this.w11_1), 2));
      this.w11_1 = ULongArray$__init__impl__fz0jjx(copyOf_2(ULongArray$__get_storage__impl__wn23jt(tmp0), newSize));
    }
  };
  protoOf(ULongArrayBuilder).y11 = function (c) {
    this.qx();
    var tmp = this.w11_1;
    var _unary__edvuaz = this.x11_1;
    this.x11_1 = _unary__edvuaz + 1 | 0;
    ULongArray$set_impl_iwotcp(tmp, _unary__edvuaz, c);
  };
  protoOf(ULongArrayBuilder).l14 = function () {
    var tmp0 = this.w11_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.x11_1;
    return ULongArray$__init__impl__fz0jjx(copyOf_2(ULongArray$__get_storage__impl__wn23jt(tmp0), newSize));
  };
  protoOf(ULongArrayBuilder).hx = function () {
    return new ULongArray(this.l14());
  };
  function IntArrayBuilder$IntArrayBuilder_init_$Init$(bufferWithData, $this) {
    IntArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Create$(bufferWithData) {
    return IntArrayBuilder$IntArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(IntArrayBuilder)));
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    IntArrayBuilder.call($this, new Int32Array(initialCapacity), 0);
    return $this;
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Create$_0(initialCapacity) {
    return IntArrayBuilder$IntArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(IntArrayBuilder)));
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Init$_1($this) {
    IntArrayBuilder.call($this, new Int32Array(10), 0);
    return $this;
  }
  function IntArrayBuilder$IntArrayBuilder_init_$Create$_1() {
    return IntArrayBuilder$IntArrayBuilder_init_$Init$_1(objectCreate(protoOf(IntArrayBuilder)));
  }
  function IntArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.f12_1 = bufferWithData;
    this.g12_1 = initialPosition;
  }
  protoOf(IntArrayBuilder).fx = function () {
    return this.g12_1;
  };
  protoOf(IntArrayBuilder).px = function (requiredCapacity) {
    if (this.f12_1.length < requiredCapacity)
      this.f12_1 = copyOf_3(this.f12_1, coerceAtLeast(requiredCapacity, imul(this.f12_1.length, 2)));
  };
  protoOf(IntArrayBuilder).h12 = function (c) {
    this.qx();
    var tmp = this.f12_1;
    var _unary__edvuaz = this.g12_1;
    this.g12_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(IntArrayBuilder).hx = function () {
    return copyOf_3(this.f12_1, this.g12_1);
  };
  function UIntArrayBuilder$UIntArrayBuilder_init_$Init$(bufferWithData, $this) {
    UIntArrayBuilder.call($this, bufferWithData, UIntArray$__get_size__impl__b1m232(bufferWithData));
    return $this;
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Create$(bufferWithData) {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(UIntArrayBuilder)));
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    UIntArrayBuilder.call($this, UIntArray$__init__impl__z8af7q_0(initialCapacity), 0);
    return $this;
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Create$_0(initialCapacity) {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(UIntArrayBuilder)));
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Init$_1($this) {
    UIntArrayBuilder.call($this, UIntArray$__init__impl__z8af7q_0(10), 0);
    return $this;
  }
  function UIntArrayBuilder$UIntArrayBuilder_init_$Create$_1() {
    return UIntArrayBuilder$UIntArrayBuilder_init_$Init$_1(objectCreate(protoOf(UIntArrayBuilder)));
  }
  function UIntArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.o12_1 = bufferWithData;
    this.p12_1 = initialPosition;
  }
  protoOf(UIntArrayBuilder).fx = function () {
    return this.p12_1;
  };
  protoOf(UIntArrayBuilder).px = function (requiredCapacity) {
    if (UIntArray$__get_size__impl__b1m232(this.o12_1) < requiredCapacity) {
      var tmp0 = this.o12_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(UIntArray$__get_size__impl__b1m232(this.o12_1), 2));
      this.o12_1 = UIntArray$__init__impl__z8af7q(copyOf_3(UIntArray$__get_storage__impl__setvsg(tmp0), newSize));
    }
  };
  protoOf(UIntArrayBuilder).q12 = function (c) {
    this.qx();
    var tmp = this.o12_1;
    var _unary__edvuaz = this.p12_1;
    this.p12_1 = _unary__edvuaz + 1 | 0;
    UIntArray$set_impl_3sgnlc(tmp, _unary__edvuaz, c);
  };
  protoOf(UIntArrayBuilder).m14 = function () {
    var tmp0 = this.o12_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.p12_1;
    return UIntArray$__init__impl__z8af7q(copyOf_3(UIntArray$__get_storage__impl__setvsg(tmp0), newSize));
  };
  protoOf(UIntArrayBuilder).hx = function () {
    return new UIntArray(this.m14());
  };
  function ShortArrayBuilder$ShortArrayBuilder_init_$Init$(bufferWithData, $this) {
    ShortArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Create$(bufferWithData) {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(ShortArrayBuilder)));
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    ShortArrayBuilder.call($this, new Int16Array(initialCapacity), 0);
    return $this;
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Create$_0(initialCapacity) {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(ShortArrayBuilder)));
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Init$_1($this) {
    ShortArrayBuilder.call($this, new Int16Array(10), 0);
    return $this;
  }
  function ShortArrayBuilder$ShortArrayBuilder_init_$Create$_1() {
    return ShortArrayBuilder$ShortArrayBuilder_init_$Init$_1(objectCreate(protoOf(ShortArrayBuilder)));
  }
  function ShortArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.x12_1 = bufferWithData;
    this.y12_1 = initialPosition;
  }
  protoOf(ShortArrayBuilder).fx = function () {
    return this.y12_1;
  };
  protoOf(ShortArrayBuilder).px = function (requiredCapacity) {
    if (this.x12_1.length < requiredCapacity)
      this.x12_1 = copyOf_4(this.x12_1, coerceAtLeast(requiredCapacity, imul(this.x12_1.length, 2)));
  };
  protoOf(ShortArrayBuilder).z12 = function (c) {
    this.qx();
    var tmp = this.x12_1;
    var _unary__edvuaz = this.y12_1;
    this.y12_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(ShortArrayBuilder).hx = function () {
    return copyOf_4(this.x12_1, this.y12_1);
  };
  function UShortArrayBuilder$UShortArrayBuilder_init_$Init$(bufferWithData, $this) {
    UShortArrayBuilder.call($this, bufferWithData, UShortArray$__get_size__impl__gijssl(bufferWithData));
    return $this;
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Create$(bufferWithData) {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(UShortArrayBuilder)));
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    UShortArrayBuilder.call($this, UShortArray$__init__impl__g8f5o3_0(initialCapacity), 0);
    return $this;
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Create$_0(initialCapacity) {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(UShortArrayBuilder)));
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Init$_1($this) {
    UShortArrayBuilder.call($this, UShortArray$__init__impl__g8f5o3_0(10), 0);
    return $this;
  }
  function UShortArrayBuilder$UShortArrayBuilder_init_$Create$_1() {
    return UShortArrayBuilder$UShortArrayBuilder_init_$Init$_1(objectCreate(protoOf(UShortArrayBuilder)));
  }
  function UShortArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.g13_1 = bufferWithData;
    this.h13_1 = initialPosition;
  }
  protoOf(UShortArrayBuilder).fx = function () {
    return this.h13_1;
  };
  protoOf(UShortArrayBuilder).px = function (requiredCapacity) {
    if (UShortArray$__get_size__impl__gijssl(this.g13_1) < requiredCapacity) {
      var tmp0 = this.g13_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(UShortArray$__get_size__impl__gijssl(this.g13_1), 2));
      this.g13_1 = UShortArray$__init__impl__g8f5o3(copyOf_4(UShortArray$__get_storage__impl__odbr99(tmp0), newSize));
    }
  };
  protoOf(UShortArrayBuilder).i13 = function (c) {
    this.qx();
    var tmp = this.g13_1;
    var _unary__edvuaz = this.h13_1;
    this.h13_1 = _unary__edvuaz + 1 | 0;
    UShortArray$set_impl_qqk3fn(tmp, _unary__edvuaz, c);
  };
  protoOf(UShortArrayBuilder).n14 = function () {
    var tmp0 = this.g13_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.h13_1;
    return UShortArray$__init__impl__g8f5o3(copyOf_4(UShortArray$__get_storage__impl__odbr99(tmp0), newSize));
  };
  protoOf(UShortArrayBuilder).hx = function () {
    return new UShortArray(this.n14());
  };
  function ByteArrayBuilder$ByteArrayBuilder_init_$Init$(bufferWithData, $this) {
    ByteArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Create$(bufferWithData) {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(ByteArrayBuilder)));
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    ByteArrayBuilder.call($this, new Int8Array(initialCapacity), 0);
    return $this;
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Create$_0(initialCapacity) {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(ByteArrayBuilder)));
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Init$_1($this) {
    ByteArrayBuilder.call($this, new Int8Array(10), 0);
    return $this;
  }
  function ByteArrayBuilder$ByteArrayBuilder_init_$Create$_1() {
    return ByteArrayBuilder$ByteArrayBuilder_init_$Init$_1(objectCreate(protoOf(ByteArrayBuilder)));
  }
  function ByteArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.p13_1 = bufferWithData;
    this.q13_1 = initialPosition;
  }
  protoOf(ByteArrayBuilder).fx = function () {
    return this.q13_1;
  };
  protoOf(ByteArrayBuilder).px = function (requiredCapacity) {
    if (this.p13_1.length < requiredCapacity)
      this.p13_1 = copyOf_5(this.p13_1, coerceAtLeast(requiredCapacity, imul(this.p13_1.length, 2)));
  };
  protoOf(ByteArrayBuilder).r13 = function (c) {
    this.qx();
    var tmp = this.p13_1;
    var _unary__edvuaz = this.q13_1;
    this.q13_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(ByteArrayBuilder).hx = function () {
    return copyOf_5(this.p13_1, this.q13_1);
  };
  function UByteArrayBuilder$UByteArrayBuilder_init_$Init$(bufferWithData, $this) {
    UByteArrayBuilder.call($this, bufferWithData, UByteArray$__get_size__impl__g71o8f(bufferWithData));
    return $this;
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Create$(bufferWithData) {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(UByteArrayBuilder)));
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    UByteArrayBuilder.call($this, UByteArray$__init__impl__r6hmvd_0(initialCapacity), 0);
    return $this;
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Create$_0(initialCapacity) {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(UByteArrayBuilder)));
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Init$_1($this) {
    UByteArrayBuilder.call($this, UByteArray$__init__impl__r6hmvd_0(10), 0);
    return $this;
  }
  function UByteArrayBuilder$UByteArrayBuilder_init_$Create$_1() {
    return UByteArrayBuilder$UByteArrayBuilder_init_$Init$_1(objectCreate(protoOf(UByteArrayBuilder)));
  }
  function UByteArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.y13_1 = bufferWithData;
    this.z13_1 = initialPosition;
  }
  protoOf(UByteArrayBuilder).fx = function () {
    return this.z13_1;
  };
  protoOf(UByteArrayBuilder).px = function (requiredCapacity) {
    if (UByteArray$__get_size__impl__g71o8f(this.y13_1) < requiredCapacity) {
      var tmp0 = this.y13_1;
      // Inline function 'kotlin.collections.copyOf' call
      var newSize = coerceAtLeast(requiredCapacity, imul(UByteArray$__get_size__impl__g71o8f(this.y13_1), 2));
      this.y13_1 = UByteArray$__init__impl__r6hmvd(copyOf_5(UByteArray$__get_storage__impl__n13fgz(tmp0), newSize));
    }
  };
  protoOf(UByteArrayBuilder).a14 = function (c) {
    this.qx();
    var tmp = this.y13_1;
    var _unary__edvuaz = this.z13_1;
    this.z13_1 = _unary__edvuaz + 1 | 0;
    UByteArray$set_impl_eufua5(tmp, _unary__edvuaz, c);
  };
  protoOf(UByteArrayBuilder).o14 = function () {
    var tmp0 = this.y13_1;
    // Inline function 'kotlin.collections.copyOf' call
    var newSize = this.z13_1;
    return UByteArray$__init__impl__r6hmvd(copyOf_5(UByteArray$__get_storage__impl__n13fgz(tmp0), newSize));
  };
  protoOf(UByteArrayBuilder).hx = function () {
    return new UByteArray(this.o14());
  };
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$(bufferWithData, $this) {
    BooleanArrayBuilder.call($this, bufferWithData, bufferWithData.length);
    return $this;
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$(bufferWithData) {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$(bufferWithData, objectCreate(protoOf(BooleanArrayBuilder)));
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_0(initialCapacity, $this) {
    BooleanArrayBuilder.call($this, booleanArray(initialCapacity), 0);
    return $this;
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_0(initialCapacity) {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_0(initialCapacity, objectCreate(protoOf(BooleanArrayBuilder)));
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_1($this) {
    BooleanArrayBuilder.call($this, booleanArray(10), 0);
    return $this;
  }
  function BooleanArrayBuilder$BooleanArrayBuilder_init_$Create$_1() {
    return BooleanArrayBuilder$BooleanArrayBuilder_init_$Init$_1(objectCreate(protoOf(BooleanArrayBuilder)));
  }
  function BooleanArrayBuilder(bufferWithData, initialPosition) {
    PrimitiveArrayBuilder.call(this);
    this.h14_1 = bufferWithData;
    this.i14_1 = initialPosition;
  }
  protoOf(BooleanArrayBuilder).fx = function () {
    return this.i14_1;
  };
  protoOf(BooleanArrayBuilder).px = function (requiredCapacity) {
    if (this.h14_1.length < requiredCapacity)
      this.h14_1 = copyOf_6(this.h14_1, coerceAtLeast(requiredCapacity, imul(this.h14_1.length, 2)));
  };
  protoOf(BooleanArrayBuilder).j14 = function (c) {
    this.qx();
    var tmp = this.h14_1;
    var _unary__edvuaz = this.i14_1;
    this.i14_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = c;
  };
  protoOf(BooleanArrayBuilder).hx = function () {
    return copyOf_6(this.h14_1, this.i14_1);
  };
  function get_BUILTIN_SERIALIZERS() {
    _init_properties_Primitives_kt__k0eto4();
    return BUILTIN_SERIALIZERS;
  }
  var BUILTIN_SERIALIZERS;
  var StringSerializer$instance;
  function StringSerializer$getInstance() {
    if (StringSerializer$instance == null)
      new StringSerializer();
    return StringSerializer$instance;
  }
  function StringSerializer() {
    StringSerializer$instance = this;
    this.p14_1 = new PrimitiveSerialDescriptor_0('kotlin.String', PrimitiveKind$STRING$getInstance());
  }
  protoOf(StringSerializer).to = function () {
    return this.p14_1;
  };
  protoOf(StringSerializer).q14 = function (encoder, value) {
    return encoder.zs(value);
  };
  protoOf(StringSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.q14(encoder, typeof tmp === 'string' ? tmp : THROW_CCE());
  };
  protoOf(StringSerializer).vo = function (decoder) {
    return decoder.qr();
  };
  var BooleanSerializer$instance;
  function BooleanSerializer$getInstance() {
    if (BooleanSerializer$instance == null)
      new BooleanSerializer();
    return BooleanSerializer$instance;
  }
  function BooleanSerializer() {
    BooleanSerializer$instance = this;
    this.r14_1 = new PrimitiveSerialDescriptor_0('kotlin.Boolean', PrimitiveKind$BOOLEAN$getInstance());
  }
  protoOf(BooleanSerializer).to = function () {
    return this.r14_1;
  };
  protoOf(BooleanSerializer).s14 = function (encoder, value) {
    return encoder.rs(value);
  };
  protoOf(BooleanSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.s14(encoder, typeof tmp === 'boolean' ? tmp : THROW_CCE());
  };
  protoOf(BooleanSerializer).vo = function (decoder) {
    return decoder.ir();
  };
  var IntSerializer$instance;
  function IntSerializer$getInstance() {
    if (IntSerializer$instance == null)
      new IntSerializer();
    return IntSerializer$instance;
  }
  function IntSerializer() {
    IntSerializer$instance = this;
    this.t14_1 = new PrimitiveSerialDescriptor_0('kotlin.Int', PrimitiveKind$INT$getInstance());
  }
  protoOf(IntSerializer).to = function () {
    return this.t14_1;
  };
  protoOf(IntSerializer).u14 = function (encoder, value) {
    return encoder.us(value);
  };
  protoOf(IntSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.u14(encoder, typeof tmp === 'number' ? tmp : THROW_CCE());
  };
  protoOf(IntSerializer).vo = function (decoder) {
    return decoder.lr();
  };
  var DoubleSerializer$instance;
  function DoubleSerializer$getInstance() {
    if (DoubleSerializer$instance == null)
      new DoubleSerializer();
    return DoubleSerializer$instance;
  }
  function DoubleSerializer() {
    DoubleSerializer$instance = this;
    this.v14_1 = new PrimitiveSerialDescriptor_0('kotlin.Double', PrimitiveKind$DOUBLE$getInstance());
  }
  protoOf(DoubleSerializer).to = function () {
    return this.v14_1;
  };
  protoOf(DoubleSerializer).w14 = function (encoder, value) {
    return encoder.xs(value);
  };
  protoOf(DoubleSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.w14(encoder, typeof tmp === 'number' ? tmp : THROW_CCE());
  };
  protoOf(DoubleSerializer).vo = function (decoder) {
    return decoder.or();
  };
  var LongSerializer$instance;
  function LongSerializer$getInstance() {
    if (LongSerializer$instance == null)
      new LongSerializer();
    return LongSerializer$instance;
  }
  function LongSerializer() {
    LongSerializer$instance = this;
    this.x14_1 = new PrimitiveSerialDescriptor_0('kotlin.Long', PrimitiveKind$LONG$getInstance());
  }
  protoOf(LongSerializer).to = function () {
    return this.x14_1;
  };
  protoOf(LongSerializer).y14 = function (encoder, value) {
    return encoder.vs(value);
  };
  protoOf(LongSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.y14(encoder, typeof tmp === 'bigint' ? tmp : THROW_CCE());
  };
  protoOf(LongSerializer).vo = function (decoder) {
    return decoder.mr();
  };
  function builtinSerializerOrNull(_this__u8e3s4) {
    _init_properties_Primitives_kt__k0eto4();
    var tmp = get_BUILTIN_SERIALIZERS().s2(_this__u8e3s4);
    return tmp == null || isInterface(tmp, KSerializer) ? tmp : THROW_CCE();
  }
  function PrimitiveDescriptorSafe(serialName, kind) {
    _init_properties_Primitives_kt__k0eto4();
    checkNameIsNotAPrimitive(serialName);
    return new PrimitiveSerialDescriptor_0(serialName, kind);
  }
  function PrimitiveSerialDescriptor$error($this) {
    throw IllegalStateException$IllegalStateException_init_$Create$('Primitive descriptor ' + $this.z14_1 + ' does not have elements');
  }
  function PrimitiveSerialDescriptor_0(serialName, kind) {
    this.z14_1 = serialName;
    this.a15_1 = kind;
  }
  protoOf(PrimitiveSerialDescriptor_0).bq = function () {
    return this.z14_1;
  };
  protoOf(PrimitiveSerialDescriptor_0).cq = function () {
    return this.a15_1;
  };
  protoOf(PrimitiveSerialDescriptor_0).eq = function () {
    return 0;
  };
  protoOf(PrimitiveSerialDescriptor_0).gq = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).hq = function (name) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).kq = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).jq = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).iq = function (index) {
    PrimitiveSerialDescriptor$error(this);
  };
  protoOf(PrimitiveSerialDescriptor_0).toString = function () {
    return 'PrimitiveDescriptor(' + this.z14_1 + ')';
  };
  protoOf(PrimitiveSerialDescriptor_0).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof PrimitiveSerialDescriptor_0))
      return false;
    if (this.z14_1 === other.z14_1 && equals(this.a15_1, other.a15_1))
      return true;
    return false;
  };
  protoOf(PrimitiveSerialDescriptor_0).hashCode = function () {
    return getStringHashCode(this.z14_1) + imul(31, this.a15_1.hashCode()) | 0;
  };
  function checkNameIsNotAPrimitive(serialName) {
    _init_properties_Primitives_kt__k0eto4();
    var values = get_BUILTIN_SERIALIZERS().u2();
    var _iterator__ex2g4s = values.t();
    while (_iterator__ex2g4s.u()) {
      var primitive = _iterator__ex2g4s.v();
      var primitiveName = primitive.to().bq();
      if (serialName === primitiveName) {
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$(trimIndent('\n                The name of serial descriptor should uniquely identify associated serializer.\n                For serial name ' + serialName + ' there already exists ' + getKClassFromExpression(primitive).o() + '.\n                Please refer to SerialDescriptor documentation for additional information.\n            '));
      }
    }
  }
  var ByteSerializer$instance;
  function ByteSerializer$getInstance() {
    if (ByteSerializer$instance == null)
      new ByteSerializer();
    return ByteSerializer$instance;
  }
  function ByteSerializer() {
    ByteSerializer$instance = this;
    this.b15_1 = new PrimitiveSerialDescriptor_0('kotlin.Byte', PrimitiveKind$BYTE$getInstance());
  }
  protoOf(ByteSerializer).to = function () {
    return this.b15_1;
  };
  protoOf(ByteSerializer).c15 = function (encoder, value) {
    return encoder.ss(value);
  };
  protoOf(ByteSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.c15(encoder, typeof tmp === 'number' ? tmp : THROW_CCE());
  };
  protoOf(ByteSerializer).vo = function (decoder) {
    return decoder.jr();
  };
  var ShortSerializer$instance;
  function ShortSerializer$getInstance() {
    if (ShortSerializer$instance == null)
      new ShortSerializer();
    return ShortSerializer$instance;
  }
  function ShortSerializer() {
    ShortSerializer$instance = this;
    this.d15_1 = new PrimitiveSerialDescriptor_0('kotlin.Short', PrimitiveKind$SHORT$getInstance());
  }
  protoOf(ShortSerializer).to = function () {
    return this.d15_1;
  };
  protoOf(ShortSerializer).e15 = function (encoder, value) {
    return encoder.ts(value);
  };
  protoOf(ShortSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.e15(encoder, typeof tmp === 'number' ? tmp : THROW_CCE());
  };
  protoOf(ShortSerializer).vo = function (decoder) {
    return decoder.kr();
  };
  var CharSerializer$instance;
  function CharSerializer$getInstance() {
    if (CharSerializer$instance == null)
      new CharSerializer();
    return CharSerializer$instance;
  }
  function CharSerializer() {
    CharSerializer$instance = this;
    this.f15_1 = new PrimitiveSerialDescriptor_0('kotlin.Char', PrimitiveKind$CHAR$getInstance());
  }
  protoOf(CharSerializer).to = function () {
    return this.f15_1;
  };
  protoOf(CharSerializer).g15 = function (encoder, value) {
    return encoder.ys(value);
  };
  protoOf(CharSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.g15(encoder, tmp instanceof Char ? tmp.w1_1 : THROW_CCE());
  };
  protoOf(CharSerializer).h15 = function (decoder) {
    return decoder.pr();
  };
  protoOf(CharSerializer).vo = function (decoder) {
    return new Char(this.h15(decoder));
  };
  var FloatSerializer$instance;
  function FloatSerializer$getInstance() {
    if (FloatSerializer$instance == null)
      new FloatSerializer();
    return FloatSerializer$instance;
  }
  function FloatSerializer() {
    FloatSerializer$instance = this;
    this.i15_1 = new PrimitiveSerialDescriptor_0('kotlin.Float', PrimitiveKind$FLOAT$getInstance());
  }
  protoOf(FloatSerializer).to = function () {
    return this.i15_1;
  };
  protoOf(FloatSerializer).j15 = function (encoder, value) {
    return encoder.ws(value);
  };
  protoOf(FloatSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.j15(encoder, typeof tmp === 'number' ? tmp : THROW_CCE());
  };
  protoOf(FloatSerializer).vo = function (decoder) {
    return decoder.nr();
  };
  var UnitSerializer$instance;
  function UnitSerializer$getInstance() {
    if (UnitSerializer$instance == null)
      new UnitSerializer();
    return UnitSerializer$instance;
  }
  function UnitSerializer() {
    UnitSerializer$instance = this;
    this.k15_1 = new ObjectSerializer('kotlin.Unit', Unit$instance);
  }
  protoOf(UnitSerializer).to = function () {
    return this.k15_1.to();
  };
  protoOf(UnitSerializer).l15 = function (encoder, value) {
    this.k15_1.jp(encoder, Unit$instance);
  };
  protoOf(UnitSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.l15(encoder, tmp instanceof Unit ? tmp : THROW_CCE());
  };
  protoOf(UnitSerializer).m15 = function (decoder) {
    this.k15_1.vo(decoder);
  };
  protoOf(UnitSerializer).vo = function (decoder) {
    this.m15(decoder);
    return Unit$instance;
  };
  var properties_initialized_Primitives_kt_6dpii6;
  function _init_properties_Primitives_kt__k0eto4() {
    var state = properties_initialized_Primitives_kt_6dpii6;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Primitives_kt_6dpii6 = 0;
    try {
      BUILTIN_SERIALIZERS = initBuiltins();
    } catch ($p) {
      var reason = $p;
      properties_initialized_Primitives_kt_6dpii6 = 2;
      staticInitializationFailure(reason);
    }
  }
  var NamedValueDecoder$static_init_state;
  function NamedValueDecoder$static_init() {
    var state = NamedValueDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(NamedValueDecoder);
    }
    NamedValueDecoder$static_init_state = 0;
    try {
      TaggedDecoder$static_init();
    } catch ($p) {
      var reason = $p;
      NamedValueDecoder$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function NamedValueDecoder() {
    NamedValueDecoder$static_init();
    TaggedDecoder.call(this);
  }
  protoOf(NamedValueDecoder).p15 = function (_this__u8e3s4, index) {
    return this.r15(this.q15(_this__u8e3s4, index));
  };
  protoOf(NamedValueDecoder).r15 = function (nestedName) {
    var tmp0_elvis_lhs = this.u15();
    return this.v15(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs, nestedName);
  };
  protoOf(NamedValueDecoder).q15 = function (descriptor, index) {
    return descriptor.gq(index);
  };
  protoOf(NamedValueDecoder).v15 = function (parentName, childName) {
    var tmp;
    // Inline function 'kotlin.text.isEmpty' call
    if (charSequenceLength(parentName) === 0) {
      tmp = childName;
    } else {
      tmp = parentName + '.' + childName;
    }
    return tmp;
  };
  protoOf(NamedValueDecoder).w15 = function () {
    return this.s15_1.r() ? '$' : joinToString(this.s15_1, '.', '$.');
  };
  var TaggedDecoder$static_init_state;
  function TaggedDecoder$static_init() {
    var state = TaggedDecoder$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(TaggedDecoder);
    }
    TaggedDecoder$static_init_state = 0;
  }
  function TaggedDecoder$tagBlock($this, tag, block) {
    $this.k16(tag);
    var r = block();
    if (!$this.t15_1) {
      $this.l16();
    }
    $this.t15_1 = false;
    return r;
  }
  function TaggedDecoder$TaggedDecoder$decodeSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      return this$0.tr($deserializer, $previousValue);
    };
  }
  function TaggedDecoder$TaggedDecoder$decodeNullableSerializableElement$lambda(this$0, $deserializer, $previousValue) {
    return function () {
      var tmp0 = this$0;
      // Inline function 'kotlinx.serialization.encoding.decodeIfNullable' call
      var isNullabilitySupported = $deserializer.to().up();
      var tmp;
      if (isNullabilitySupported || tmp0.gr()) {
        tmp = this$0.tr($deserializer, $previousValue);
      } else {
        tmp = tmp0.hr();
      }
      return tmp;
    };
  }
  function TaggedDecoder() {
    TaggedDecoder$static_init();
    // Inline function 'kotlin.collections.arrayListOf' call
    this.s15_1 = ArrayList$ArrayList_init_$Create$_0();
    this.t15_1 = false;
  }
  protoOf(TaggedDecoder).ks = function () {
    return EmptySerializersModule_0();
  };
  protoOf(TaggedDecoder).x15 = function (tag) {
    throw SerializationException$SerializationException_init_$Create$_0(toString(getKClassFromExpression(this)) + " can't retrieve untyped values");
  };
  protoOf(TaggedDecoder).y15 = function (tag) {
    return true;
  };
  protoOf(TaggedDecoder).z15 = function (tag) {
    var tmp = this.x15(tag);
    return typeof tmp === 'boolean' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).a16 = function (tag) {
    var tmp = this.x15(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).b16 = function (tag) {
    var tmp = this.x15(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).c16 = function (tag) {
    var tmp = this.x15(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).d16 = function (tag) {
    var tmp = this.x15(tag);
    return typeof tmp === 'bigint' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).e16 = function (tag) {
    var tmp = this.x15(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).f16 = function (tag) {
    var tmp = this.x15(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).g16 = function (tag) {
    var tmp = this.x15(tag);
    return tmp instanceof Char ? tmp.w1_1 : THROW_CCE();
  };
  protoOf(TaggedDecoder).h16 = function (tag) {
    var tmp = this.x15(tag);
    return typeof tmp === 'string' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).i16 = function (tag, enumDescriptor) {
    var tmp = this.x15(tag);
    return typeof tmp === 'number' ? tmp : THROW_CCE();
  };
  protoOf(TaggedDecoder).j16 = function (tag, inlineDescriptor) {
    // Inline function 'kotlin.apply' call
    this.k16(tag);
    return this;
  };
  protoOf(TaggedDecoder).tr = function (deserializer, previousValue) {
    return this.ur(deserializer);
  };
  protoOf(TaggedDecoder).sr = function (descriptor) {
    return this.j16(this.l16(), descriptor);
  };
  protoOf(TaggedDecoder).gr = function () {
    var tmp0_elvis_lhs = this.u15();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var currentTag = tmp;
    return this.y15(currentTag);
  };
  protoOf(TaggedDecoder).hr = function () {
    return null;
  };
  protoOf(TaggedDecoder).ir = function () {
    return this.z15(this.l16());
  };
  protoOf(TaggedDecoder).jr = function () {
    return this.a16(this.l16());
  };
  protoOf(TaggedDecoder).kr = function () {
    return this.b16(this.l16());
  };
  protoOf(TaggedDecoder).lr = function () {
    return this.c16(this.l16());
  };
  protoOf(TaggedDecoder).mr = function () {
    return this.d16(this.l16());
  };
  protoOf(TaggedDecoder).nr = function () {
    return this.e16(this.l16());
  };
  protoOf(TaggedDecoder).or = function () {
    return this.f16(this.l16());
  };
  protoOf(TaggedDecoder).pr = function () {
    return this.g16(this.l16());
  };
  protoOf(TaggedDecoder).qr = function () {
    return this.h16(this.l16());
  };
  protoOf(TaggedDecoder).rr = function (enumDescriptor) {
    return this.i16(this.l16(), enumDescriptor);
  };
  protoOf(TaggedDecoder).vr = function (descriptor) {
    return this;
  };
  protoOf(TaggedDecoder).wr = function (descriptor) {
  };
  protoOf(TaggedDecoder).xr = function (descriptor, index) {
    return this.z15(this.p15(descriptor, index));
  };
  protoOf(TaggedDecoder).yr = function (descriptor, index) {
    return this.a16(this.p15(descriptor, index));
  };
  protoOf(TaggedDecoder).zr = function (descriptor, index) {
    return this.b16(this.p15(descriptor, index));
  };
  protoOf(TaggedDecoder).as = function (descriptor, index) {
    return this.c16(this.p15(descriptor, index));
  };
  protoOf(TaggedDecoder).bs = function (descriptor, index) {
    return this.d16(this.p15(descriptor, index));
  };
  protoOf(TaggedDecoder).cs = function (descriptor, index) {
    return this.e16(this.p15(descriptor, index));
  };
  protoOf(TaggedDecoder).ds = function (descriptor, index) {
    return this.f16(this.p15(descriptor, index));
  };
  protoOf(TaggedDecoder).es = function (descriptor, index) {
    return this.g16(this.p15(descriptor, index));
  };
  protoOf(TaggedDecoder).fs = function (descriptor, index) {
    return this.h16(this.p15(descriptor, index));
  };
  protoOf(TaggedDecoder).gs = function (descriptor, index) {
    return this.j16(this.p15(descriptor, index), descriptor.jq(index));
  };
  protoOf(TaggedDecoder).hs = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.p15(descriptor, index);
    return TaggedDecoder$tagBlock(this, tmp, TaggedDecoder$TaggedDecoder$decodeSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).js = function (descriptor, index, deserializer, previousValue) {
    var tmp = this.p15(descriptor, index);
    return TaggedDecoder$tagBlock(this, tmp, TaggedDecoder$TaggedDecoder$decodeNullableSerializableElement$lambda(this, deserializer, previousValue));
  };
  protoOf(TaggedDecoder).u15 = function () {
    return lastOrNull(this.s15_1);
  };
  protoOf(TaggedDecoder).k16 = function (name) {
    this.s15_1.c1(name);
  };
  protoOf(TaggedDecoder).l16 = function () {
    var r = this.s15_1.y2(get_lastIndex_0(this.s15_1));
    this.t15_1 = true;
    return r;
  };
  function get_NULL() {
    _init_properties_Tuples_kt__dz0qyd();
    return NULL;
  }
  var NULL;
  function MapEntrySerializer$MapEntry(key, value) {
    this.m16_1 = key;
    this.n16_1 = value;
  }
  protoOf(MapEntrySerializer$MapEntry).m1 = function () {
    return this.m16_1;
  };
  protoOf(MapEntrySerializer$MapEntry).n1 = function () {
    return this.n16_1;
  };
  protoOf(MapEntrySerializer$MapEntry).toString = function () {
    return 'MapEntry(' + 'key=' + toString_0(this.m16_1) + ', ' + 'value=' + toString_0(this.n16_1) + ')';
  };
  protoOf(MapEntrySerializer$MapEntry).hashCode = function () {
    var result = this.m16_1 == null ? 0 : hashCode(this.m16_1);
    result = imul(result, 31) + (this.n16_1 == null ? 0 : hashCode(this.n16_1)) | 0;
    return result;
  };
  protoOf(MapEntrySerializer$MapEntry).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MapEntrySerializer$MapEntry))
      return false;
    if (!equals(this.m16_1, other.m16_1))
      return false;
    if (!equals(this.n16_1, other.n16_1))
      return false;
    return true;
  };
  function MapEntrySerializer$MapEntrySerializer$descriptor$lambda($keySerializer, $valueSerializer) {
    return function ($this$buildSerialDescriptor) {
      $this$buildSerialDescriptor.hp('key', $keySerializer.to());
      $this$buildSerialDescriptor.hp('value', $valueSerializer.to());
      return Unit$instance;
    };
  }
  function MapEntrySerializer_0(keySerializer, valueSerializer) {
    KeyValueSerializer.call(this, keySerializer, valueSerializer);
    var tmp = StructureKind$MAP$getInstance();
    this.q16_1 = buildSerialDescriptor('kotlin.collections.Map.Entry', tmp, [], MapEntrySerializer$MapEntrySerializer$descriptor$lambda(keySerializer, valueSerializer));
  }
  protoOf(MapEntrySerializer_0).to = function () {
    return this.q16_1;
  };
  protoOf(MapEntrySerializer_0).r16 = function (_this__u8e3s4) {
    return _this__u8e3s4.m1();
  };
  protoOf(MapEntrySerializer_0).s16 = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.r16(isInterface(tmp, Map$Entry) ? tmp : THROW_CCE());
  };
  protoOf(MapEntrySerializer_0).t16 = function (_this__u8e3s4) {
    return _this__u8e3s4.n1();
  };
  protoOf(MapEntrySerializer_0).u16 = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.t16(isInterface(tmp, Map$Entry) ? tmp : THROW_CCE());
  };
  protoOf(MapEntrySerializer_0).v16 = function (key, value) {
    return new MapEntrySerializer$MapEntry(key, value);
  };
  function PairSerializer$PairSerializer$descriptor$lambda($keySerializer, $valueSerializer) {
    return function ($this$buildClassSerialDescriptor) {
      $this$buildClassSerialDescriptor.hp('first', $keySerializer.to());
      $this$buildClassSerialDescriptor.hp('second', $valueSerializer.to());
      return Unit$instance;
    };
  }
  function PairSerializer_0(keySerializer, valueSerializer) {
    KeyValueSerializer.call(this, keySerializer, valueSerializer);
    this.b17_1 = buildClassSerialDescriptor('kotlin.Pair', [], PairSerializer$PairSerializer$descriptor$lambda(keySerializer, valueSerializer));
  }
  protoOf(PairSerializer_0).to = function () {
    return this.b17_1;
  };
  protoOf(PairSerializer_0).c17 = function (_this__u8e3s4) {
    return _this__u8e3s4.tf_1;
  };
  protoOf(PairSerializer_0).s16 = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.c17(tmp instanceof Pair ? tmp : THROW_CCE());
  };
  protoOf(PairSerializer_0).d17 = function (_this__u8e3s4) {
    return _this__u8e3s4.uf_1;
  };
  protoOf(PairSerializer_0).u16 = function (_this__u8e3s4) {
    var tmp = ensureNotNull(_this__u8e3s4);
    return this.d17(tmp instanceof Pair ? tmp : THROW_CCE());
  };
  protoOf(PairSerializer_0).v16 = function (key, value) {
    return to(key, value);
  };
  function TripleSerializer$decodeSequentially($this, composite) {
    var a = composite.is($this.h17_1, 0, $this.e17_1);
    var b = composite.is($this.h17_1, 1, $this.f17_1);
    var c = composite.is($this.h17_1, 2, $this.g17_1);
    composite.wr($this.h17_1);
    return new Triple(a, b, c);
  }
  function TripleSerializer$decodeStructure($this, composite) {
    var a = get_NULL();
    var b = get_NULL();
    var c = get_NULL();
    mainLoop: while (true) {
      var index = composite.ms($this.h17_1);
      switch (index) {
        case -1:
          break mainLoop;
        case 0:
          a = composite.is($this.h17_1, 0, $this.e17_1);
          break;
        case 1:
          b = composite.is($this.h17_1, 1, $this.f17_1);
          break;
        case 2:
          c = composite.is($this.h17_1, 2, $this.g17_1);
          break;
        default:
          throw SerializationException$SerializationException_init_$Create$_0('Unexpected index ' + index);
      }
    }
    composite.wr($this.h17_1);
    if (a === get_NULL())
      throw SerializationException$SerializationException_init_$Create$_0("Element 'first' is missing");
    if (b === get_NULL())
      throw SerializationException$SerializationException_init_$Create$_0("Element 'second' is missing");
    if (c === get_NULL())
      throw SerializationException$SerializationException_init_$Create$_0("Element 'third' is missing");
    return new Triple(a, b, c);
  }
  function TripleSerializer$TripleSerializer$descriptor$lambda(this$0) {
    return function ($this$buildClassSerialDescriptor) {
      $this$buildClassSerialDescriptor.hp('first', this$0.e17_1.to());
      $this$buildClassSerialDescriptor.hp('second', this$0.f17_1.to());
      $this$buildClassSerialDescriptor.hp('third', this$0.g17_1.to());
      return Unit$instance;
    };
  }
  function TripleSerializer_0(aSerializer, bSerializer, cSerializer) {
    this.e17_1 = aSerializer;
    this.f17_1 = bSerializer;
    this.g17_1 = cSerializer;
    this.h17_1 = buildClassSerialDescriptor('kotlin.Triple', [], TripleSerializer$TripleSerializer$descriptor$lambda(this));
  }
  protoOf(TripleSerializer_0).to = function () {
    return this.h17_1;
  };
  protoOf(TripleSerializer_0).i17 = function (encoder, value) {
    var structuredEncoder = encoder.vr(this.h17_1);
    structuredEncoder.mt(this.h17_1, 0, this.e17_1, value.bn_1);
    structuredEncoder.mt(this.h17_1, 1, this.f17_1, value.cn_1);
    structuredEncoder.mt(this.h17_1, 2, this.g17_1, value.dn_1);
    structuredEncoder.wr(this.h17_1);
  };
  protoOf(TripleSerializer_0).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.i17(encoder, tmp instanceof Triple ? tmp : THROW_CCE());
  };
  protoOf(TripleSerializer_0).vo = function (decoder) {
    var composite = decoder.vr(this.h17_1);
    if (composite.ls()) {
      return TripleSerializer$decodeSequentially(this, composite);
    }
    return TripleSerializer$decodeStructure(this, composite);
  };
  function KeyValueSerializer(keySerializer, valueSerializer) {
    this.w16_1 = keySerializer;
    this.x16_1 = valueSerializer;
  }
  protoOf(KeyValueSerializer).y16 = function (encoder, value) {
    var structuredEncoder = encoder.vr(this.to());
    structuredEncoder.mt(this.to(), 0, this.w16_1, this.s16(value));
    structuredEncoder.mt(this.to(), 1, this.x16_1, this.u16(value));
    structuredEncoder.wr(this.to());
  };
  protoOf(KeyValueSerializer).uo = function (encoder, value) {
    return this.y16(encoder, value);
  };
  protoOf(KeyValueSerializer).vo = function (decoder) {
    // Inline function 'kotlinx.serialization.encoding.decodeStructure' call
    var descriptor = this.to();
    var composite = decoder.vr(descriptor);
    var tmp$ret$1;
    $l$block: {
      if (composite.ls()) {
        var key = composite.is(this.to(), 0, this.w16_1);
        var value = composite.is(this.to(), 1, this.x16_1);
        tmp$ret$1 = this.v16(key, value);
        break $l$block;
      }
      var key_0 = get_NULL();
      var value_0 = get_NULL();
      mainLoop: while (true) {
        var idx = composite.ms(this.to());
        switch (idx) {
          case -1:
            break mainLoop;
          case 0:
            key_0 = composite.is(this.to(), 0, this.w16_1);
            break;
          case 1:
            value_0 = composite.is(this.to(), 1, this.x16_1);
            break;
          default:
            throw SerializationException$SerializationException_init_$Create$_0('Invalid index: ' + idx);
        }
      }
      if (key_0 === get_NULL())
        throw SerializationException$SerializationException_init_$Create$_0("Element 'key' is missing");
      if (value_0 === get_NULL())
        throw SerializationException$SerializationException_init_$Create$_0("Element 'value' is missing");
      tmp$ret$1 = this.v16(key_0, value_0);
    }
    var result = tmp$ret$1;
    composite.wr(descriptor);
    return result;
  };
  var properties_initialized_Tuples_kt_3vs7ar;
  function _init_properties_Tuples_kt__dz0qyd() {
    var state = properties_initialized_Tuples_kt_3vs7ar;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Tuples_kt_3vs7ar = 0;
    try {
      NULL = new Object();
    } catch ($p) {
      var reason = $p;
      properties_initialized_Tuples_kt_3vs7ar = 2;
      staticInitializationFailure(reason);
    }
  }
  var ULongSerializer$instance;
  function ULongSerializer$getInstance() {
    if (ULongSerializer$instance == null)
      new ULongSerializer();
    return ULongSerializer$instance;
  }
  function ULongSerializer() {
    ULongSerializer$instance = this;
    this.j17_1 = InlinePrimitiveDescriptor('kotlin.ULong', serializer_5(Long$Companion$instance));
  }
  protoOf(ULongSerializer).to = function () {
    return this.j17_1;
  };
  protoOf(ULongSerializer).k17 = function (encoder, value) {
    var tmp = encoder.bt(this.j17_1);
    // Inline function 'kotlin.ULong.toLong' call
    var tmp$ret$0 = ULong$__get_data__impl__cmi1vp(value);
    tmp.vs(tmp$ret$0);
  };
  protoOf(ULongSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.k17(encoder, tmp instanceof ULong ? tmp.fo_1 : THROW_CCE());
  };
  protoOf(ULongSerializer).l17 = function (decoder) {
    // Inline function 'kotlin.toULong' call
    var this_0 = decoder.sr(this.j17_1).mr();
    return ULong$__init__impl__fjierw(this_0);
  };
  protoOf(ULongSerializer).vo = function (decoder) {
    return new ULong(this.l17(decoder));
  };
  var UIntSerializer$instance;
  function UIntSerializer$getInstance() {
    if (UIntSerializer$instance == null)
      new UIntSerializer();
    return UIntSerializer$instance;
  }
  function UIntSerializer() {
    UIntSerializer$instance = this;
    this.m17_1 = InlinePrimitiveDescriptor('kotlin.UInt', serializer_6(IntCompanionObject$instance));
  }
  protoOf(UIntSerializer).to = function () {
    return this.m17_1;
  };
  protoOf(UIntSerializer).n17 = function (encoder, value) {
    var tmp = encoder.bt(this.m17_1);
    // Inline function 'kotlin.UInt.toInt' call
    var tmp$ret$0 = UInt$__get_data__impl__yvdep0(value);
    tmp.us(tmp$ret$0);
  };
  protoOf(UIntSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.n17(encoder, tmp instanceof UInt ? tmp.wn_1 : THROW_CCE());
  };
  protoOf(UIntSerializer).o17 = function (decoder) {
    // Inline function 'kotlin.toUInt' call
    var this_0 = decoder.sr(this.m17_1).lr();
    return UInt$__init__impl__unqkj9(this_0);
  };
  protoOf(UIntSerializer).vo = function (decoder) {
    return new UInt(this.o17(decoder));
  };
  var UByteSerializer$instance;
  function UByteSerializer$getInstance() {
    if (UByteSerializer$instance == null)
      new UByteSerializer();
    return UByteSerializer$instance;
  }
  function UByteSerializer() {
    UByteSerializer$instance = this;
    this.p17_1 = InlinePrimitiveDescriptor('kotlin.UByte', serializer_7(ByteCompanionObject$instance));
  }
  protoOf(UByteSerializer).to = function () {
    return this.p17_1;
  };
  protoOf(UByteSerializer).q17 = function (encoder, value) {
    var tmp = encoder.bt(this.p17_1);
    // Inline function 'kotlin.UByte.toByte' call
    var tmp$ret$0 = UByte$__get_data__impl__8eji49(value);
    tmp.ss(tmp$ret$0);
  };
  protoOf(UByteSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.q17(encoder, tmp instanceof UByte ? tmp.nn_1 : THROW_CCE());
  };
  protoOf(UByteSerializer).r17 = function (decoder) {
    // Inline function 'kotlin.toUByte' call
    var this_0 = decoder.sr(this.p17_1).jr();
    return UByte$__init__impl__jlrdug(this_0);
  };
  protoOf(UByteSerializer).vo = function (decoder) {
    return new UByte(this.r17(decoder));
  };
  var UShortSerializer$instance;
  function UShortSerializer$getInstance() {
    if (UShortSerializer$instance == null)
      new UShortSerializer();
    return UShortSerializer$instance;
  }
  function UShortSerializer() {
    UShortSerializer$instance = this;
    this.s17_1 = InlinePrimitiveDescriptor('kotlin.UShort', serializer_8(ShortCompanionObject$instance));
  }
  protoOf(UShortSerializer).to = function () {
    return this.s17_1;
  };
  protoOf(UShortSerializer).t17 = function (encoder, value) {
    var tmp = encoder.bt(this.s17_1);
    // Inline function 'kotlin.UShort.toShort' call
    var tmp$ret$0 = UShort$__get_data__impl__lsr6bz(value);
    tmp.ts(tmp$ret$0);
  };
  protoOf(UShortSerializer).uo = function (encoder, value) {
    var tmp = ensureNotNull(value);
    return this.t17(encoder, tmp instanceof UShort ? tmp.oo_1 : THROW_CCE());
  };
  protoOf(UShortSerializer).u17 = function (decoder) {
    // Inline function 'kotlin.toUShort' call
    var this_0 = decoder.sr(this.s17_1).kr();
    return UShort$__init__impl__7pn4oy(this_0);
  };
  protoOf(UShortSerializer).vo = function (decoder) {
    return new UShort(this.u17(decoder));
  };
  function get_EmptySerializersModuleLegacyJs() {
    _init_properties_SerializersModule_kt__u78ha3();
    return EmptySerializersModule;
  }
  var EmptySerializersModule;
  function SerializersModule() {
  }
  protoOf(SerializersModule).qp = function (kClass, typeArgumentsSerializers, $super) {
    typeArgumentsSerializers = typeArgumentsSerializers === VOID ? emptyList() : typeArgumentsSerializers;
    return $super === VOID ? this.rp(kClass, typeArgumentsSerializers) : $super.rp.call(this, kClass, typeArgumentsSerializers);
  };
  function SerialModuleImpl(class2ContextualFactory, polyBase2Serializers, polyBase2DefaultSerializerProvider, polyBase2NamedSerializers, polyBase2DefaultDeserializerProvider, hasInterfaceContextualSerializers) {
    SerializersModule.call(this);
    this.w17_1 = class2ContextualFactory;
    this.x17_1 = polyBase2Serializers;
    this.y17_1 = polyBase2DefaultSerializerProvider;
    this.z17_1 = polyBase2NamedSerializers;
    this.a18_1 = polyBase2DefaultDeserializerProvider;
    this.b18_1 = hasInterfaceContextualSerializers;
  }
  protoOf(SerialModuleImpl).pp = function () {
    return this.b18_1;
  };
  protoOf(SerialModuleImpl).ut = function (baseClass, value) {
    if (!baseClass.db(value))
      return null;
    var tmp0_safe_receiver = this.x17_1.s2(baseClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.s2(getKClassFromExpression(value));
    var registered = !(tmp == null) && isInterface(tmp, SerializationStrategy) ? tmp : null;
    if (!(registered == null))
      return registered;
    var tmp_0 = this.y17_1.s2(baseClass);
    var tmp1_safe_receiver = !(tmp_0 == null) && typeof tmp_0 === 'function' ? tmp_0 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(value);
  };
  protoOf(SerialModuleImpl).tt = function (baseClass, serializedClassName) {
    var tmp0_safe_receiver = this.z17_1.s2(baseClass);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.get' call
      tmp = (isInterface(tmp0_safe_receiver, KtMap) ? tmp0_safe_receiver : THROW_CCE()).s2(serializedClassName);
    }
    var tmp_0 = tmp;
    var registered = !(tmp_0 == null) && isInterface(tmp_0, KSerializer) ? tmp_0 : null;
    if (!(registered == null))
      return registered;
    var tmp_1 = this.a18_1.s2(baseClass);
    var tmp1_safe_receiver = !(tmp_1 == null) && typeof tmp_1 === 'function' ? tmp_1 : null;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver(serializedClassName);
  };
  protoOf(SerialModuleImpl).rp = function (kClass, typeArgumentsSerializers) {
    var tmp0_safe_receiver = this.w17_1.s2(kClass);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.c18(typeArgumentsSerializers);
    return tmp == null || isInterface(tmp, KSerializer) ? tmp : null;
  };
  protoOf(SerialModuleImpl).v17 = function (collector) {
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = this.w17_1.l1().t();
    while (_iterator__ex2g4s.u()) {
      var element = _iterator__ex2g4s.v();
      // Inline function 'kotlin.collections.component1' call
      var kclass = element.m1();
      // Inline function 'kotlin.collections.component2' call
      var serial = element.n1();
      if (serial instanceof ContextualProvider$Argless) {
        var tmp = isInterface(kclass, KClass) ? kclass : THROW_CCE();
        var tmp_0 = serial.f18_1;
        collector.g18(tmp, isInterface(tmp_0, KSerializer) ? tmp_0 : THROW_CCE());
      } else {
        if (serial instanceof ContextualProvider$WithTypeArguments) {
          collector.e18(kclass, serial.d18_1);
        } else {
          noWhenBranchMatchedException();
        }
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_0 = this.x17_1.l1().t();
    while (_iterator__ex2g4s_0.u()) {
      var element_0 = _iterator__ex2g4s_0.v();
      // Inline function 'kotlin.collections.component1' call
      var baseClass = element_0.m1();
      // Inline function 'kotlin.collections.component2' call
      var classMap = element_0.n1();
      // Inline function 'kotlin.collections.forEach' call
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s_1 = classMap.l1().t();
      while (_iterator__ex2g4s_1.u()) {
        var element_1 = _iterator__ex2g4s_1.v();
        // Inline function 'kotlin.collections.component1' call
        var actualClass = element_1.m1();
        // Inline function 'kotlin.collections.component2' call
        var serializer = element_1.n1();
        var tmp_1 = isInterface(baseClass, KClass) ? baseClass : THROW_CCE();
        var tmp_2 = isInterface(actualClass, KClass) ? actualClass : THROW_CCE();
        // Inline function 'kotlinx.serialization.internal.cast' call
        var tmp$ret$15 = isInterface(serializer, KSerializer) ? serializer : THROW_CCE();
        collector.h18(tmp_1, tmp_2, tmp$ret$15);
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_2 = this.y17_1.l1().t();
    while (_iterator__ex2g4s_2.u()) {
      var element_2 = _iterator__ex2g4s_2.v();
      // Inline function 'kotlin.collections.component1' call
      var baseClass_0 = element_2.m1();
      // Inline function 'kotlin.collections.component2' call
      var provider = element_2.n1();
      var tmp_3 = isInterface(baseClass_0, KClass) ? baseClass_0 : THROW_CCE();
      collector.i18(tmp_3, typeof provider === 'function' ? provider : THROW_CCE());
    }
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_3 = this.a18_1.l1().t();
    while (_iterator__ex2g4s_3.u()) {
      var element_3 = _iterator__ex2g4s_3.v();
      // Inline function 'kotlin.collections.component1' call
      var baseClass_1 = element_3.m1();
      // Inline function 'kotlin.collections.component2' call
      var provider_0 = element_3.n1();
      var tmp_4 = isInterface(baseClass_1, KClass) ? baseClass_1 : THROW_CCE();
      collector.j18(tmp_4, typeof provider_0 === 'function' ? provider_0 : THROW_CCE());
    }
  };
  function ContextualProvider$Argless(serializer) {
    ContextualProvider.call(this);
    this.f18_1 = serializer;
  }
  protoOf(ContextualProvider$Argless).c18 = function (typeArgumentsSerializers) {
    return this.f18_1;
  };
  protoOf(ContextualProvider$Argless).equals = function (other) {
    var tmp;
    if (other instanceof ContextualProvider$Argless) {
      tmp = equals(other.f18_1, this.f18_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(ContextualProvider$Argless).hashCode = function () {
    return hashCode(this.f18_1);
  };
  function ContextualProvider$WithTypeArguments(provider) {
    ContextualProvider.call(this);
    this.d18_1 = provider;
  }
  protoOf(ContextualProvider$WithTypeArguments).c18 = function (typeArgumentsSerializers) {
    return this.d18_1(typeArgumentsSerializers);
  };
  function ContextualProvider() {
  }
  var properties_initialized_SerializersModule_kt_fjigjn;
  function _init_properties_SerializersModule_kt__u78ha3() {
    var state = properties_initialized_SerializersModule_kt_fjigjn;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_SerializersModule_kt_fjigjn = 0;
    try {
      EmptySerializersModule = new SerialModuleImpl(emptyMap(), emptyMap(), emptyMap(), emptyMap(), emptyMap(), false);
    } catch ($p) {
      var reason = $p;
      properties_initialized_SerializersModule_kt_fjigjn = 2;
      staticInitializationFailure(reason);
    }
  }
  function SerializersModuleBuilder() {
    // Inline function 'kotlin.collections.hashMapOf' call
    this.k18_1 = HashMap$HashMap_init_$Create$();
    // Inline function 'kotlin.collections.hashMapOf' call
    this.l18_1 = HashMap$HashMap_init_$Create$();
    // Inline function 'kotlin.collections.hashMapOf' call
    this.m18_1 = HashMap$HashMap_init_$Create$();
    // Inline function 'kotlin.collections.hashMapOf' call
    this.n18_1 = HashMap$HashMap_init_$Create$();
    // Inline function 'kotlin.collections.hashMapOf' call
    this.o18_1 = HashMap$HashMap_init_$Create$();
    this.p18_1 = false;
  }
  protoOf(SerializersModuleBuilder).g18 = function (kClass, serializer) {
    return this.q18(kClass, new ContextualProvider$Argless(serializer));
  };
  protoOf(SerializersModuleBuilder).e18 = function (kClass, provider) {
    return this.q18(kClass, new ContextualProvider$WithTypeArguments(provider));
  };
  protoOf(SerializersModuleBuilder).h18 = function (baseClass, actualClass, actualSerializer) {
    this.r18(baseClass, actualClass, actualSerializer);
  };
  protoOf(SerializersModuleBuilder).i18 = function (baseClass, defaultSerializerProvider) {
    this.s18(baseClass, defaultSerializerProvider, false);
  };
  protoOf(SerializersModuleBuilder).j18 = function (baseClass, defaultDeserializerProvider) {
    this.t18(baseClass, defaultDeserializerProvider, false);
  };
  protoOf(SerializersModuleBuilder).u18 = function (forClass, provider, allowOverwrite) {
    if (!allowOverwrite) {
      var previous = this.k18_1.s2(forClass);
      if (!(previous == null) && !equals(previous, provider)) {
        throw new SerializerAlreadyRegisteredException('Contextual serializer or serializer provider for ' + toString(forClass) + ' already registered in this module');
      }
    }
    // Inline function 'kotlin.collections.set' call
    this.k18_1.z2(forClass, provider);
    if (isInterface_0(forClass))
      this.p18_1 = true;
  };
  protoOf(SerializersModuleBuilder).q18 = function (forClass, provider, allowOverwrite, $super) {
    allowOverwrite = allowOverwrite === VOID ? false : allowOverwrite;
    var tmp;
    if ($super === VOID) {
      this.u18(forClass, provider, allowOverwrite);
      tmp = Unit$instance;
    } else {
      tmp = $super.u18.call(this, forClass, provider, allowOverwrite);
    }
    return tmp;
  };
  protoOf(SerializersModuleBuilder).s18 = function (baseClass, defaultSerializerProvider, allowOverwrite) {
    var previous = this.m18_1.s2(baseClass);
    if (!(previous == null) && !equals(previous, defaultSerializerProvider) && !allowOverwrite) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Default serializers provider for ' + toString(baseClass) + ' is already registered: ' + toString(previous));
    }
    // Inline function 'kotlin.collections.set' call
    this.m18_1.z2(baseClass, defaultSerializerProvider);
  };
  protoOf(SerializersModuleBuilder).t18 = function (baseClass, defaultDeserializerProvider, allowOverwrite) {
    var previous = this.o18_1.s2(baseClass);
    if (!(previous == null) && !equals(previous, defaultDeserializerProvider) && !allowOverwrite) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('Default deserializers provider for ' + toString(baseClass) + ' is already registered: ' + toString(previous));
    }
    // Inline function 'kotlin.collections.set' call
    this.o18_1.z2(baseClass, defaultDeserializerProvider);
  };
  protoOf(SerializersModuleBuilder).v18 = function (baseClass, concreteClass, concreteSerializer, allowOverwrite) {
    var name = concreteSerializer.to().bq();
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = this.l18_1;
    var value = this_0.s2(baseClass);
    var tmp;
    if (value == null) {
      // Inline function 'kotlin.collections.hashMapOf' call
      var answer = HashMap$HashMap_init_$Create$();
      this_0.z2(baseClass, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    var baseClassSerializers = tmp;
    // Inline function 'kotlin.collections.getOrPut' call
    var this_1 = this.n18_1;
    var value_0 = this_1.s2(baseClass);
    var tmp_0;
    if (value_0 == null) {
      // Inline function 'kotlin.collections.hashMapOf' call
      var answer_0 = HashMap$HashMap_init_$Create$();
      this_1.z2(baseClass, answer_0);
      tmp_0 = answer_0;
    } else {
      tmp_0 = value_0;
    }
    var names = tmp_0;
    var previousSerializer = baseClassSerializers.s2(concreteClass);
    if (!(previousSerializer == null) && !equals(previousSerializer, concreteSerializer)) {
      if (allowOverwrite)
        names.a3(previousSerializer.to().bq());
      else
        throw SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Create$(baseClass, concreteClass);
    }
    var previousByName = names.s2(name);
    if (!(previousByName == null) && !equals(previousByName, concreteSerializer)) {
      // Inline function 'kotlin.sequences.find' call
      var tmp0 = asSequence(baseClassSerializers);
      var tmp$ret$7;
      $l$block: {
        // Inline function 'kotlin.sequences.firstOrNull' call
        var _iterator__ex2g4s = tmp0.t();
        while (_iterator__ex2g4s.u()) {
          var element = _iterator__ex2g4s.v();
          if (element.n1() === previousByName) {
            tmp$ret$7 = element;
            break $l$block;
          }
        }
        tmp$ret$7 = null;
      }
      var tmp0_safe_receiver = tmp$ret$7;
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.m1();
      var tmp_1;
      if (tmp1_elvis_lhs == null) {
        // Inline function 'kotlin.error' call
        var message = 'Name ' + name + ' is registered in the module but no Kotlin class is associated with it.';
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      } else {
        tmp_1 = tmp1_elvis_lhs;
      }
      var previousClass = tmp_1;
      if (allowOverwrite)
        baseClassSerializers.a3(previousClass);
      else
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$("Multiple polymorphic serializers in a scope of '" + toString(baseClass) + "' " + ("have the same serial name '" + name + "': " + toString(concreteSerializer) + " for '" + toString(concreteClass) + "' and " + toString(previousByName) + " for '" + toString(previousClass) + "'"));
    }
    // Inline function 'kotlin.collections.set' call
    baseClassSerializers.z2(concreteClass, concreteSerializer);
    // Inline function 'kotlin.collections.set' call
    names.z2(name, concreteSerializer);
  };
  protoOf(SerializersModuleBuilder).r18 = function (baseClass, concreteClass, concreteSerializer, allowOverwrite, $super) {
    allowOverwrite = allowOverwrite === VOID ? false : allowOverwrite;
    var tmp;
    if ($super === VOID) {
      this.v18(baseClass, concreteClass, concreteSerializer, allowOverwrite);
      tmp = Unit$instance;
    } else {
      tmp = $super.v18.call(this, baseClass, concreteClass, concreteSerializer, allowOverwrite);
    }
    return tmp;
  };
  protoOf(SerializersModuleBuilder).hx = function () {
    return new SerialModuleImpl(this.k18_1, this.l18_1, this.m18_1, this.n18_1, this.o18_1, this.p18_1);
  };
  function EmptySerializersModule_0() {
    return get_EmptySerializersModuleLegacyJs();
  }
  function SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Init$(baseClass, concreteClass, $this) {
    SerializerAlreadyRegisteredException.call($this, 'Serializer for ' + toString(concreteClass) + ' already registered in the scope of ' + toString(baseClass));
    return $this;
  }
  function SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Create$(baseClass, concreteClass) {
    var tmp = SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Init$(baseClass, concreteClass, objectCreate(protoOf(SerializerAlreadyRegisteredException)));
    captureStack(tmp, SerializerAlreadyRegisteredException$SerializerAlreadyRegisteredException_init_$Create$);
    return tmp;
  }
  function SerializerAlreadyRegisteredException(msg) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$_0(msg, this);
    captureStack(this, SerializerAlreadyRegisteredException);
  }
  function SerializersModuleCollector$SerializersModuleCollector$contextual$lambda($serializer) {
    return function (it) {
      return $serializer;
    };
  }
  function SerializersModuleCollector() {
  }
  function SerializableWith(serializer) {
    this.w18_1 = serializer;
  }
  protoOf(SerializableWith).equals = function (other) {
    if (!(other instanceof SerializableWith))
      return false;
    var tmp = ensureNotNull(other);
    var tmp0_other_with_cast = tmp instanceof SerializableWith ? tmp : THROW_CCE();
    if (!this.w18_1.equals(tmp0_other_with_cast.w18_1))
      return false;
    return true;
  };
  protoOf(SerializableWith).hashCode = function () {
    return imul(getStringHashCode('serializer'), 127) ^ this.w18_1.hashCode();
  };
  protoOf(SerializableWith).toString = function () {
    return '@kotlinx.serialization.SerializableWith(' + 'serializer=' + toString(this.w18_1) + ')';
  };
  function platformSpecificSerializerNotRegistered(_this__u8e3s4) {
    throw SerializationException$SerializationException_init_$Create$_0(notRegisteredMessage(_this__u8e3s4) + 'To get enum serializer on Kotlin/JS, it should be annotated with @Serializable annotation.');
  }
  function isInterface_0(_this__u8e3s4) {
    return get_isInterfaceHack(_this__u8e3s4);
  }
  function compiledSerializerImpl(_this__u8e3s4) {
    var tmp0_elvis_lhs = constructSerializerForGivenTypeArgs(_this__u8e3s4, []);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var tmp_0;
      if (_this__u8e3s4 === PrimitiveClasses$getInstance().xb()) {
        tmp_0 = NothingSerializer$getInstance();
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var tmp1_safe_receiver = get_js(_this__u8e3s4).Companion;
        tmp_0 = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.serializer();
      }
      var tmp_1 = tmp_0;
      tmp = !(tmp_1 == null) && isInterface(tmp_1, KSerializer) ? tmp_1 : null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function isReferenceArray(rootClass) {
    return rootClass.equals(PrimitiveClasses$getInstance().fc());
  }
  function constructSerializerForGivenTypeArgs(_this__u8e3s4, args) {
    var tmp;
    try {
      // Inline function 'kotlin.reflect.findAssociatedObject' call
      var assocObject = findAssociatedObject(_this__u8e3s4, getKClass(SerializableWith));
      var tmp_0;
      if (!(assocObject == null) && isInterface(assocObject, KSerializer)) {
        tmp_0 = isInterface(assocObject, KSerializer) ? assocObject : THROW_CCE();
      } else {
        if (!(assocObject == null) && isInterface(assocObject, SerializerFactory)) {
          var tmp_1 = assocObject.g10(args.slice());
          tmp_0 = isInterface(tmp_1, KSerializer) ? tmp_1 : THROW_CCE();
        } else {
          tmp_0 = null;
        }
      }
      tmp = tmp_0;
    } catch ($p) {
      var e = $p;
      tmp = null;
    }
    return tmp;
  }
  function createCache(factory) {
    return new createCache$1(factory);
  }
  function createParametrizedCache(factory) {
    return new createParametrizedCache$1(factory);
  }
  function getChecked(_this__u8e3s4, index) {
    if (!(0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false))
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('Index ' + index + ' out of bounds ' + get_indices(_this__u8e3s4).toString());
    return _this__u8e3s4[index];
  }
  function getChecked_0(_this__u8e3s4, index) {
    if (!(0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false))
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('Index ' + index + ' out of bounds ' + get_indices_0(_this__u8e3s4).toString());
    return _this__u8e3s4[index];
  }
  function toNativeArrayImpl(_this__u8e3s4, eClass) {
    // Inline function 'kotlin.collections.toTypedArray' call
    return copyToArray(_this__u8e3s4);
  }
  function estimateCapacityForHashMap(requiredCapacity) {
    return requiredCapacity;
  }
  function initBuiltins() {
    return mapOf([to(PrimitiveClasses$getInstance().gc(), serializer_0(StringCompanionObject$instance)), to(getKClass(Char), serializer_9(Char$Companion$getInstance())), to(PrimitiveClasses$getInstance().jc(), CharArraySerializer()), to(PrimitiveClasses$getInstance().ec(), serializer_10(DoubleCompanionObject$instance)), to(PrimitiveClasses$getInstance().qc(), DoubleArraySerializer()), to(PrimitiveClasses$getInstance().dc(), serializer_11(FloatCompanionObject$instance)), to(PrimitiveClasses$getInstance().pc(), FloatArraySerializer()), to(PrimitiveClasses$getInstance().cc(), serializer_5(Long$Companion$instance)), to(PrimitiveClasses$getInstance().oc(), LongArraySerializer()), to(getKClass(ULong), serializer_1(ULong$Companion$getInstance())), to(getKClass(ULongArray), ULongArraySerializer()), to(PrimitiveClasses$getInstance().bc(), serializer_6(IntCompanionObject$instance)), to(PrimitiveClasses$getInstance().mc(), IntArraySerializer()), to(getKClass(UInt), serializer_2(UInt$Companion$getInstance())), to(getKClass(UIntArray), UIntArraySerializer()), to(PrimitiveClasses$getInstance().ac(), serializer_8(ShortCompanionObject$instance)), to(PrimitiveClasses$getInstance().lc(), ShortArraySerializer()), to(getKClass(UShort), serializer_4(UShort$Companion$getInstance())), to(getKClass(UShortArray), UShortArraySerializer()), to(PrimitiveClasses$getInstance().zb(), serializer_7(ByteCompanionObject$instance)), to(PrimitiveClasses$getInstance().kc(), ByteArraySerializer()), to(getKClass(UByte), serializer_3(UByte$Companion$getInstance())), to(getKClass(UByteArray), UByteArraySerializer()), to(PrimitiveClasses$getInstance().yb(), serializer_12(BooleanCompanionObject$instance)), to(PrimitiveClasses$getInstance().ic(), BooleanArraySerializer()), to(getKClass(Unit), serializer_13(Unit$instance)), to(PrimitiveClasses$getInstance().xb(), NothingSerializer()), to(getKClass(Duration), serializer_14(Duration$Companion$getInstance())), to(getKClass(Instant), serializer_15(Instant$Companion$getInstance())), to(getKClass(Uuid), serializer_16(Uuid$Companion$getInstance()))]);
  }
  function get_isInterfaceHack(_this__u8e3s4) {
    if (_this__u8e3s4 === PrimitiveClasses$getInstance().xb())
      return false;
    // Inline function 'kotlin.js.asDynamic' call
    var tmp0_safe_receiver = get_js(_this__u8e3s4).$metadata$;
    return (tmp0_safe_receiver == null ? null : tmp0_safe_receiver.kind) == 'interface';
  }
  function createCache$1($factory) {
    this.x18_1 = $factory;
  }
  protoOf(createCache$1).sp = function (key) {
    return this.x18_1(key);
  };
  function createParametrizedCache$1($factory) {
    this.y18_1 = $factory;
  }
  protoOf(createParametrizedCache$1).tp = function (key, types) {
    // Inline function 'kotlin.runCatching' call
    var tmp;
    try {
      // Inline function 'kotlin.Result$Companion.success' call
      var value = this.y18_1(key, types);
      tmp = Result$__init__impl__6qmjmw(value);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof Error) {
        var e = $p;
        // Inline function 'kotlin.Result$Companion.failure' call
        tmp_0 = Result$__init__impl__6qmjmw(createFailure(e));
      } else {
        throw $p;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  //region block: post-declaration
  protoOf(SerialDescriptorImpl).up = get_isNullable;
  protoOf(SerialDescriptorImpl).dq = get_isInline;
  protoOf(AbstractDecoder).is = decodeSerializableElement$default;
  protoOf(AbstractDecoder).ur = decodeSerializableValue;
  protoOf(AbstractDecoder).ls = decodeSequentially;
  protoOf(AbstractDecoder).ns = decodeCollectionSize;
  protoOf(AbstractEncoder).qt = encodeNotNullMark;
  protoOf(AbstractEncoder).rt = beginCollection;
  protoOf(AbstractEncoder).nt = encodeSerializableValue;
  protoOf(AbstractEncoder).pt = encodeNullableSerializableValue;
  protoOf(AbstractEncoder).st = shouldEncodeElementDefault;
  protoOf(ListLikeDescriptor).up = get_isNullable;
  protoOf(ListLikeDescriptor).dq = get_isInline;
  protoOf(ListLikeDescriptor).fq = get_annotations;
  protoOf(MapLikeDescriptor).up = get_isNullable;
  protoOf(MapLikeDescriptor).dq = get_isInline;
  protoOf(MapLikeDescriptor).fq = get_annotations;
  protoOf(PluginGeneratedSerialDescriptor).up = get_isNullable;
  protoOf(PluginGeneratedSerialDescriptor).dq = get_isInline;
  protoOf(InlinePrimitiveDescriptor$1).wz = typeParametersSerializers;
  protoOf(NothingSerialDescriptor).up = get_isNullable;
  protoOf(NothingSerialDescriptor).dq = get_isInline;
  protoOf(NothingSerialDescriptor).fq = get_annotations;
  protoOf(PrimitiveSerialDescriptor_0).up = get_isNullable;
  protoOf(PrimitiveSerialDescriptor_0).dq = get_isInline;
  protoOf(PrimitiveSerialDescriptor_0).fq = get_annotations;
  protoOf(TaggedDecoder).is = decodeSerializableElement$default;
  protoOf(TaggedDecoder).ur = decodeSerializableValue;
  protoOf(TaggedDecoder).ls = decodeSequentially;
  protoOf(TaggedDecoder).ns = decodeCollectionSize;
  //endregion
  //region block: init
  properties_initialized_SerializersCache_kt_q8kf25 = 1;
  AbstractDecoder$static_init_state = 1;
  ElementMarker$static_init_state = 1;
  properties_initialized_Platform_common_kt_i7q4ty = 1;
  properties_initialized_PluginHelperInterfaces_kt_ap8in1 = 1;
  properties_initialized_Primitives_kt_6dpii6 = 1;
  NamedValueDecoder$static_init_state = 1;
  TaggedDecoder$static_init_state = 1;
  properties_initialized_Tuples_kt_3vs7ar = 1;
  properties_initialized_SerializersModule_kt_fjigjn = 1;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = PolymorphicKind$SEALED$getInstance;
  _.$_$.b = PrimitiveKind$STRING$getInstance;
  _.$_$.c = SerialKind$CONTEXTUAL$getInstance;
  _.$_$.d = SerialKind$ENUM$getInstance;
  _.$_$.e = StructureKind$CLASS$getInstance;
  _.$_$.f = StructureKind$LIST$getInstance;
  _.$_$.g = StructureKind$MAP$getInstance;
  _.$_$.h = StructureKind$OBJECT$getInstance;
  _.$_$.i = BooleanSerializer$getInstance;
  _.$_$.j = DoubleSerializer$getInstance;
  _.$_$.k = IntSerializer$getInstance;
  _.$_$.l = LongSerializer$getInstance;
  _.$_$.m = StringSerializer$getInstance;
  _.$_$.n = AbstractDecoder$static_init;
  _.$_$.o = NamedValueDecoder$static_init;
  _.$_$.p = PolymorphicSerializer$PolymorphicSerializer_init_$Create$;
  _.$_$.q = SerializationException$SerializationException_init_$Init$_0;
  _.$_$.r = SerializationException$SerializationException_init_$Create$_0;
  _.$_$.s = UnknownFieldException$UnknownFieldException_init_$Create$;
  _.$_$.t = ListSerializer;
  _.$_$.u = MapSerializer;
  _.$_$.v = get_nullable;
  _.$_$.w = serializer_0;
  _.$_$.x = serializer_4;
  _.$_$.y = serializer_2;
  _.$_$.z = serializer_3;
  _.$_$.a1 = serializer_1;
  _.$_$.b1 = PolymorphicKind;
  _.$_$.c1 = PrimitiveKind;
  _.$_$.d1 = PrimitiveSerialDescriptor;
  _.$_$.e1 = get_annotations;
  _.$_$.f1 = get_isInline;
  _.$_$.g1 = get_isNullable;
  _.$_$.h1 = SerialDescriptor;
  _.$_$.i1 = SerialKind$ENUM;
  _.$_$.j1 = buildClassSerialDescriptor;
  _.$_$.k1 = buildSerialDescriptor;
  _.$_$.l1 = getContextualDescriptor;
  _.$_$.m1 = AbstractDecoder;
  _.$_$.n1 = AbstractEncoder;
  _.$_$.o1 = CompositeDecoder;
  _.$_$.p1 = CompositeEncoder;
  _.$_$.q1 = Decoder;
  _.$_$.r1 = Encoder;
  _.$_$.s1 = AbstractPolymorphicSerializer;
  _.$_$.t1 = ElementMarker;
  _.$_$.u1 = typeParametersSerializers;
  _.$_$.v1 = GeneratedSerializer;
  _.$_$.w1 = InlinePrimitiveDescriptor;
  _.$_$.x1 = LinkedHashMapSerializer;
  _.$_$.y1 = NamedValueDecoder;
  _.$_$.z1 = PluginGeneratedSerialDescriptor;
  _.$_$.a2 = ReferenceArraySerializer;
  _.$_$.b2 = SerializerFactory;
  _.$_$.c2 = createAnnotatedEnumSerializer;
  _.$_$.d2 = createSimpleEnumSerializer;
  _.$_$.e2 = jsonCachedSerialNames;
  _.$_$.f2 = missingFieldExceptionWithNewMessage;
  _.$_$.g2 = throwArrayMissingFieldException;
  _.$_$.h2 = throwMissingFieldException;
  _.$_$.i2 = EmptySerializersModule_0;
  _.$_$.j2 = SerializersModuleBuilder;
  _.$_$.k2 = contextual;
  _.$_$.l2 = SerializersModuleCollector;
  _.$_$.m2 = DeserializationStrategy;
  _.$_$.n2 = KSerializer;
  _.$_$.o2 = MissingFieldException;
  _.$_$.p2 = SerializableWith;
  _.$_$.q2 = SerializationException;
  _.$_$.r2 = SerializationStrategy;
  _.$_$.s2 = findPolymorphicSerializer;
  _.$_$.t2 = findPolymorphicSerializer_0;
  _.$_$.u2 = serializer;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-serialization-kotlinx-serialization-core.js.map
