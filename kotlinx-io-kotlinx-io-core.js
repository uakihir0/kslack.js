(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './kotlinx-io-kotlinx-io-bytestring.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./kotlinx-io-kotlinx-io-bytestring.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-io-kotlinx-io-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'kotlinx-io-kotlinx-io-core'.");
    }
    if (typeof globalThis['kotlinx-io-kotlinx-io-bytestring'] === 'undefined') {
      throw new Error("Error loading module 'kotlinx-io-kotlinx-io-core'. Its dependency 'kotlinx-io-kotlinx-io-bytestring' was not found. Please, check whether 'kotlinx-io-kotlinx-io-bytestring' is loaded prior to 'kotlinx-io-kotlinx-io-core'.");
    }
    globalThis['kotlinx-io-kotlinx-io-core'] = factory(typeof globalThis['kotlinx-io-kotlinx-io-core'] === 'undefined' ? {} : globalThis['kotlinx-io-kotlinx-io-core'], globalThis['kotlin-kotlin-stdlib'], globalThis['kotlinx-io-kotlinx-io-bytestring']);
  }
}(function (_, kotlin_kotlin, kotlin_org_jetbrains_kotlinx_kotlinx_io_bytestring) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$ = kotlin_kotlin.$_$.u4;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.n4;
  var subtract = kotlin_kotlin.$_$.ka;
  var Unit$instance = kotlin_kotlin.$_$.d3;
  var staticInitializationFailureWithClassName = kotlin_kotlin.$_$.gc;
  var Char$__init__impl__fq95zl = kotlin_kotlin.$_$.h;
  var charArrayOf = kotlin_kotlin.$_$.ra;
  var staticInitializationFailure = kotlin_kotlin.$_$.r9;
  var protoOf = kotlin_kotlin.$_$.fc;
  var toString = kotlin_kotlin.$_$.jc;
  var toShort = kotlin_kotlin.$_$.ic;
  var add = kotlin_kotlin.$_$.w9;
  var ensureNotNull = kotlin_kotlin.$_$.zg;
  var fromInt = kotlin_kotlin.$_$.ba;
  var convertToInt = kotlin_kotlin.$_$.y9;
  var StringBuilder$StringBuilder_init_$Create$ = kotlin_kotlin.$_$.b4;
  var initMetadataForClass = kotlin_kotlin.$_$.hb;
  var VOID = kotlin_kotlin.$_$.c;
  var IllegalStateException$IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.r4;
  var UnsafeByteStringOperations$instance = kotlin_org_jetbrains_kotlinx_kotlinx_io_bytestring.$_$.a;
  var AutoCloseable = kotlin_kotlin.$_$.qf;
  var objectCreate = kotlin_kotlin.$_$.ec;
  var initMetadataForCompanion = kotlin_kotlin.$_$.ib;
  var arrayCopy = kotlin_kotlin.$_$.y5;
  var toByte = kotlin_kotlin.$_$.hc;
  var IllegalArgumentException$IllegalArgumentException_init_$Create$_0 = kotlin_kotlin.$_$.l4;
  var initMetadataForObject = kotlin_kotlin.$_$.nb;
  var initMetadataForInterface = kotlin_kotlin.$_$.lb;
  var multiply = kotlin_kotlin.$_$.ea;
  var charCodeAt = kotlin_kotlin.$_$.ta;
  var Char$toInt_impl_972ymf = kotlin_kotlin.$_$.n;
  var charArray = kotlin_kotlin.$_$.sa;
  var numberToChar = kotlin_kotlin.$_$.dc;
  var concatToString = kotlin_kotlin.$_$.jd;
  var Exception$Exception_init_$Init$ = kotlin_kotlin.$_$.g4;
  var captureStack = kotlin_kotlin.$_$.qa;
  var Exception$Exception_init_$Init$_0 = kotlin_kotlin.$_$.h4;
  var Exception$Exception_init_$Init$_1 = kotlin_kotlin.$_$.j4;
  var Exception = kotlin_kotlin.$_$.zf;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(Source, 'Source', VOID, VOID, [AutoCloseable]);
  function write$default(source, startIndex, endIndex, $super) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    endIndex = endIndex === VOID ? source.length : endIndex;
    var tmp;
    if ($super === VOID) {
      this.j1n(source, startIndex, endIndex);
      tmp = Unit$instance;
    } else {
      tmp = $super.j1n.call(this, source, startIndex, endIndex);
    }
    return tmp;
  }
  initMetadataForInterface(Sink, 'Sink', VOID, VOID, [AutoCloseable]);
  initMetadataForClass(Buffer, 'Buffer', Buffer, VOID, [Source, Sink]);
  initMetadataForClass(PeekSource, 'PeekSource', VOID, VOID, [AutoCloseable]);
  initMetadataForClass(RealSource, 'RealSource', VOID, VOID, [Source]);
  initMetadataForCompanion(Segment$Companion);
  initMetadataForClass(Segment, 'Segment');
  initMetadataForClass(SegmentCopyTracker, 'SegmentCopyTracker');
  initMetadataForObject(AlwaysSharedCopyTracker, 'AlwaysSharedCopyTracker', VOID, SegmentCopyTracker);
  initMetadataForObject(UnsafeBufferOperations, 'UnsafeBufferOperations');
  initMetadataForClass(SegmentReadContextImpl$1);
  initMetadataForClass(SegmentWriteContextImpl$1);
  initMetadataForClass(BufferIterationContextImpl$1);
  initMetadataForClass(IOException, 'IOException', IOException$IOException_init_$Create$, Exception);
  initMetadataForClass(EOFException, 'EOFException', EOFException$EOFException_init_$Create$, IOException);
  initMetadataForObject(SegmentPool, 'SegmentPool');
  //endregion
  function get_HEX_DIGIT_CHARS() {
    _init_properties__Util_kt__g8tcl9();
    return HEX_DIGIT_CHARS;
  }
  var HEX_DIGIT_CHARS;
  function checkBounds(size, startIndex, endIndex) {
    _init_properties__Util_kt__g8tcl9();
    if (startIndex < 0n || endIndex > size) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('startIndex (' + startIndex.toString() + ') and endIndex (' + endIndex.toString() + ') must be within the range [0..size(' + size.toString() + '))');
    }
    if (startIndex > endIndex) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('startIndex (' + startIndex.toString() + ') > endIndex (' + endIndex.toString() + ')');
    }
  }
  function checkOffsetAndCount(size, offset, byteCount) {
    _init_properties__Util_kt__g8tcl9();
    if (offset < 0n || offset > size || subtract(size, offset) < byteCount || byteCount < 0n) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$('offset (' + offset.toString() + ') and byteCount (' + byteCount.toString() + ') are not within the range [0..size(' + size.toString() + '))');
    }
  }
  var properties_initialized__Util_kt_67kc5b;
  function _init_properties__Util_kt__g8tcl9() {
    var state = properties_initialized__Util_kt_67kc5b;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized__Util_kt_67kc5b = 0;
    try {
      // Inline function 'kotlin.charArrayOf' call
      HEX_DIGIT_CHARS = charArrayOf([Char$__init__impl__fq95zl(48), Char$__init__impl__fq95zl(49), Char$__init__impl__fq95zl(50), Char$__init__impl__fq95zl(51), Char$__init__impl__fq95zl(52), Char$__init__impl__fq95zl(53), Char$__init__impl__fq95zl(54), Char$__init__impl__fq95zl(55), Char$__init__impl__fq95zl(56), Char$__init__impl__fq95zl(57), Char$__init__impl__fq95zl(97), Char$__init__impl__fq95zl(98), Char$__init__impl__fq95zl(99), Char$__init__impl__fq95zl(100), Char$__init__impl__fq95zl(101), Char$__init__impl__fq95zl(102)]);
    } catch ($p) {
      var reason = $p;
      properties_initialized__Util_kt_67kc5b = 2;
      staticInitializationFailure(reason);
    }
  }
  function Buffer$throwEof($this, byteCount) {
    throw EOFException$EOFException_init_$Create$_0("Buffer doesn't contain required number of bytes (size: " + $this.d1().toString() + ', required: ' + byteCount.toString() + ')');
  }
  function Buffer() {
    this.w1l_1 = null;
    this.x1l_1 = null;
    this.y1l_1 = 0n;
  }
  protoOf(Buffer).d1 = function () {
    return this.y1l_1;
  };
  protoOf(Buffer).z1l = function () {
    return this;
  };
  protoOf(Buffer).a1m = function () {
    return this.d1() === 0n;
  };
  protoOf(Buffer).b1m = function (byteCount) {
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message = 'byteCount: ' + byteCount.toString();
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    if (this.d1() < byteCount) {
      throw EOFException$EOFException_init_$Create$_0("Buffer doesn't contain required number of bytes (size: " + this.d1().toString() + ', required: ' + byteCount.toString() + ')');
    }
  };
  protoOf(Buffer).c1m = function (byteCount) {
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message = 'byteCount: ' + byteCount.toString() + ' < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return this.d1() >= byteCount;
  };
  protoOf(Buffer).d1m = function () {
    var tmp0_elvis_lhs = this.w1l_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      Buffer$throwEof(this, 1n);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var segment = tmp;
    var segmentSize = segment.d1();
    if (segmentSize === 0) {
      this.l1m();
      return this.d1m();
    }
    var v = segment.m1m();
    this.y1l_1 = subtract(this.y1l_1, 1n);
    if (segmentSize === 1) {
      this.l1m();
    }
    return v;
  };
  protoOf(Buffer).n1m = function () {
    var tmp0_elvis_lhs = this.w1l_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      Buffer$throwEof(this, 2n);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var segment = tmp;
    var segmentSize = segment.d1();
    if (segmentSize < 2) {
      this.b1m(2n);
      if (segmentSize === 0) {
        this.l1m();
        return this.n1m();
      }
      // Inline function 'kotlinx.io.and' call
      var tmp_0 = (this.d1m() & 255) << 8;
      // Inline function 'kotlinx.io.and' call
      var tmp$ret$1 = this.d1m() & 255;
      return toShort(tmp_0 | tmp$ret$1);
    }
    var v = segment.o1m();
    this.y1l_1 = subtract(this.y1l_1, 2n);
    if (segmentSize === 2) {
      this.l1m();
    }
    return v;
  };
  protoOf(Buffer).p1m = function () {
    return Unit$instance;
  };
  protoOf(Buffer).q1m = function (out, startIndex, endIndex) {
    checkBounds(this.d1(), startIndex, endIndex);
    if (startIndex === endIndex)
      return Unit$instance;
    var currentOffset = startIndex;
    var remainingByteCount = subtract(endIndex, startIndex);
    out.y1l_1 = add(out.y1l_1, remainingByteCount);
    var s = this.w1l_1;
    while (currentOffset >= fromInt(ensureNotNull(s).g1m_1 - s.f1m_1 | 0)) {
      currentOffset = subtract(currentOffset, fromInt(s.g1m_1 - s.f1m_1 | 0));
      s = s.j1m_1;
    }
    while (remainingByteCount > 0n) {
      var copy = ensureNotNull(s).r1m();
      copy.f1m_1 = copy.f1m_1 + convertToInt(currentOffset) | 0;
      var tmp0 = copy.f1m_1 + convertToInt(remainingByteCount) | 0;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = copy.g1m_1;
      copy.g1m_1 = Math.min(tmp0, b);
      // Inline function 'kotlinx.io.Buffer.pushSegment' call
      if (out.w1l_1 == null) {
        out.w1l_1 = copy;
        out.x1l_1 = copy;
      } else if (false) {
        out.x1l_1 = ensureNotNull(out.x1l_1).s1m(copy).t1m();
        if (ensureNotNull(out.x1l_1).k1m_1 == null) {
          out.w1l_1 = out.x1l_1;
        }
      } else {
        out.x1l_1 = ensureNotNull(out.x1l_1).s1m(copy);
      }
      remainingByteCount = subtract(remainingByteCount, fromInt(copy.g1m_1 - copy.f1m_1 | 0));
      currentOffset = 0n;
      s = s.j1m_1;
    }
  };
  protoOf(Buffer).u1m = function () {
    var result = this.d1();
    if (result === 0n)
      return 0n;
    var tail = ensureNotNull(this.x1l_1);
    if (tail.g1m_1 < 8192 && tail.i1m_1) {
      result = subtract(result, fromInt(tail.g1m_1 - tail.f1m_1 | 0));
    }
    return result;
  };
  protoOf(Buffer).v1m = function (position) {
    if (position < 0n || position >= this.d1()) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('position (' + position.toString() + ') is not within the range [0..size(' + this.d1().toString() + '))');
    }
    if (position === 0n) {
      return ensureNotNull(this.w1l_1).w1m(0);
    }
    $l$block_1: {
      // Inline function 'kotlinx.io.seek' call
      if (this.w1l_1 == null) {
        return ensureNotNull(null).w1m(convertToInt(subtract(position, -1n)));
      }
      if (subtract(this.d1(), position) < position) {
        var s = this.x1l_1;
        var offset = this.d1();
        $l$loop: while (!(s == null) && offset > position) {
          offset = subtract(offset, fromInt(s.g1m_1 - s.f1m_1 | 0));
          if (offset <= position)
            break $l$loop;
          s = s.k1m_1;
        }
        var tmp0 = s;
        var offset_0 = offset;
        return ensureNotNull(tmp0).w1m(convertToInt(subtract(position, offset_0)));
      } else {
        var s_0 = this.w1l_1;
        var offset_1 = 0n;
        $l$loop_0: while (!(s_0 == null)) {
          var tmp0_0 = offset_1;
          // Inline function 'kotlin.Long.plus' call
          var other = s_0.g1m_1 - s_0.f1m_1 | 0;
          var nextOffset = add(tmp0_0, fromInt(other));
          if (nextOffset > position)
            break $l$loop_0;
          s_0 = s_0.j1m_1;
          offset_1 = nextOffset;
        }
        var tmp0_1 = s_0;
        var offset_2 = offset_1;
        return ensureNotNull(tmp0_1).w1m(convertToInt(subtract(position, offset_2)));
      }
    }
  };
  protoOf(Buffer).v2 = function () {
    return this.x1m(this.d1());
  };
  protoOf(Buffer).x1m = function (byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var remainingByteCount = byteCount;
    while (remainingByteCount > 0n) {
      var tmp0_elvis_lhs = this.w1l_1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        throw EOFException$EOFException_init_$Create$_0('Buffer exhausted before skipping ' + byteCount.toString() + ' bytes.');
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var head = tmp;
      var tmp0 = remainingByteCount;
      // Inline function 'kotlinx.io.minOf' call
      var b = head.g1m_1 - head.f1m_1 | 0;
      // Inline function 'kotlin.comparisons.minOf' call
      var b_0 = fromInt(b);
      var tmp$ret$3 = tmp0 <= b_0 ? tmp0 : b_0;
      var toSkip = convertToInt(tmp$ret$3);
      this.y1l_1 = subtract(this.y1l_1, fromInt(toSkip));
      remainingByteCount = subtract(remainingByteCount, fromInt(toSkip));
      head.f1m_1 = head.f1m_1 + toSkip | 0;
      if (head.f1m_1 === head.g1m_1) {
        this.l1m();
      }
    }
  };
  protoOf(Buffer).y1m = function (sink, startIndex, endIndex) {
    // Inline function 'kotlinx.io.checkBounds' call
    var size = sink.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    var tmp0_elvis_lhs = this.w1l_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return -1;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    var tmp0 = endIndex - startIndex | 0;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = s.d1();
    var toCopy = Math.min(tmp0, b);
    s.z1m(sink, startIndex, startIndex + toCopy | 0);
    this.y1l_1 = subtract(this.y1l_1, fromInt(toCopy));
    if (isEmpty(s)) {
      this.l1m();
    }
    return toCopy;
  };
  protoOf(Buffer).a1n = function (sink, byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    if (this.d1() === 0n)
      return -1n;
    var bytesWritten = byteCount > this.d1() ? this.d1() : byteCount;
    sink.b1n(this, bytesWritten);
    return bytesWritten;
  };
  protoOf(Buffer).c1n = function (sink, byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    if (this.d1() < byteCount) {
      sink.b1n(this, this.d1());
      throw EOFException$EOFException_init_$Create$_0('Buffer exhausted before writing ' + byteCount.toString() + ' bytes. Only ' + this.d1().toString() + ' bytes were written.');
    }
    sink.b1n(this, byteCount);
  };
  protoOf(Buffer).d1n = function (sink) {
    var byteCount = this.d1();
    if (byteCount > 0n) {
      sink.b1n(this, byteCount);
    }
    return byteCount;
  };
  protoOf(Buffer).e1n = function () {
    return buffered(new PeekSource(this));
  };
  protoOf(Buffer).f1n = function (minimumCapacity) {
    // Inline function 'kotlin.require' call
    if (!(minimumCapacity >= 1 && minimumCapacity <= 8192)) {
      var message = 'unexpected capacity (' + minimumCapacity + '), should be in range [1, ' + 8192 + ']';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    if (this.x1l_1 == null) {
      var result = SegmentPool$instance.i1n();
      this.w1l_1 = result;
      this.x1l_1 = result;
      return result;
    }
    var t = ensureNotNull(this.x1l_1);
    if ((t.g1m_1 + minimumCapacity | 0) > 8192 || !t.i1m_1) {
      var newTail = t.s1m(SegmentPool$instance.i1n());
      this.x1l_1 = newTail;
      return newTail;
    }
    return t;
  };
  protoOf(Buffer).j1n = function (source, startIndex, endIndex) {
    // Inline function 'kotlinx.io.checkBounds' call
    var size = source.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    var currentOffset = startIndex;
    while (currentOffset < endIndex) {
      var tail = this.f1n(1);
      var tmp0 = endIndex - currentOffset | 0;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = tail.k1n();
      var toCopy = Math.min(tmp0, b);
      tail.l1n(source, currentOffset, currentOffset + toCopy | 0);
      currentOffset = currentOffset + toCopy | 0;
    }
    var tmp0_0 = this.y1l_1;
    // Inline function 'kotlin.Long.plus' call
    var other = endIndex - startIndex | 0;
    this.y1l_1 = add(tmp0_0, fromInt(other));
  };
  protoOf(Buffer).n1n = function (source, byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var remainingByteCount = byteCount;
    while (remainingByteCount > 0n) {
      var read = source.a1n(this, remainingByteCount);
      if (read === -1n) {
        throw EOFException$EOFException_init_$Create$_0('Source exhausted before reading ' + byteCount.toString() + ' bytes. ' + ('Only ' + subtract(byteCount, remainingByteCount).toString() + ' were read.'));
      }
      remainingByteCount = subtract(remainingByteCount, read);
    }
  };
  protoOf(Buffer).b1n = function (source, byteCount) {
    // Inline function 'kotlin.require' call
    if (!!(source === this)) {
      var message = 'source == this';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    checkOffsetAndCount(source.y1l_1, 0n, byteCount);
    var remainingByteCount = byteCount;
    while (remainingByteCount > 0n) {
      if (remainingByteCount < fromInt(ensureNotNull(source.w1l_1).d1())) {
        var tail = this.x1l_1;
        var tmp;
        if (!(tail == null) && tail.i1m_1) {
          var tmp0 = remainingByteCount;
          // Inline function 'kotlin.Long.plus' call
          var other = tail.g1m_1;
          var tmp0_0 = add(tmp0, fromInt(other));
          // Inline function 'kotlin.Long.minus' call
          var other_0 = tail.o1n() ? 0 : tail.f1m_1;
          tmp = subtract(tmp0_0, fromInt(other_0)) <= 8192n;
        } else {
          tmp = false;
        }
        if (tmp) {
          ensureNotNull(source.w1l_1).q1n(tail, convertToInt(remainingByteCount));
          source.y1l_1 = subtract(source.y1l_1, remainingByteCount);
          this.y1l_1 = add(this.y1l_1, remainingByteCount);
          return Unit$instance;
        } else {
          source.w1l_1 = ensureNotNull(source.w1l_1).p1n(convertToInt(remainingByteCount));
        }
      }
      var segmentToMove = ensureNotNull(source.w1l_1);
      var movedByteCount = fromInt(segmentToMove.d1());
      source.w1l_1 = segmentToMove.r1n();
      if (source.w1l_1 == null) {
        source.x1l_1 = null;
      }
      // Inline function 'kotlinx.io.Buffer.pushSegment' call
      if (this.w1l_1 == null) {
        this.w1l_1 = segmentToMove;
        this.x1l_1 = segmentToMove;
      } else if (true) {
        this.x1l_1 = ensureNotNull(this.x1l_1).s1m(segmentToMove).t1m();
        if (ensureNotNull(this.x1l_1).k1m_1 == null) {
          this.w1l_1 = this.x1l_1;
        }
      } else {
        this.x1l_1 = ensureNotNull(this.x1l_1).s1m(segmentToMove);
      }
      source.y1l_1 = subtract(source.y1l_1, movedByteCount);
      this.y1l_1 = add(this.y1l_1, movedByteCount);
      remainingByteCount = subtract(remainingByteCount, movedByteCount);
    }
  };
  protoOf(Buffer).s1n = function (source) {
    var totalBytesRead = 0n;
    $l$loop: while (true) {
      var readCount = source.a1n(this, 8192n);
      if (readCount === -1n)
        break $l$loop;
      totalBytesRead = add(totalBytesRead, readCount);
    }
    return totalBytesRead;
  };
  protoOf(Buffer).t1n = function (byte) {
    this.f1n(1).u1n(byte);
    this.y1l_1 = add(this.y1l_1, 1n);
  };
  protoOf(Buffer).v1n = function (short) {
    this.f1n(2).w1n(short);
    this.y1l_1 = add(this.y1l_1, 2n);
  };
  protoOf(Buffer).j4 = function () {
    return Unit$instance;
  };
  protoOf(Buffer).toString = function () {
    if (this.d1() === 0n)
      return 'Buffer(size=0)';
    var maxPrintableBytes = 64;
    // Inline function 'kotlinx.io.minOf' call
    var b = this.d1();
    // Inline function 'kotlin.comparisons.minOf' call
    var a = fromInt(maxPrintableBytes);
    var tmp$ret$0 = a <= b ? a : b;
    var len = convertToInt(tmp$ret$0);
    var builder = StringBuilder$StringBuilder_init_$Create$(imul(len, 2) + (this.d1() > fromInt(maxPrintableBytes) ? 1 : 0) | 0);
    var bytesWritten = 0;
    // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.forEachSegment' call
    var curr = this.w1l_1;
    while (!(curr == null)) {
      var tmp0 = get_SegmentReadContextImpl();
      var segment = curr;
      var idx = 0;
      while (bytesWritten < len && idx < segment.d1()) {
        var _unary__edvuaz = idx;
        idx = _unary__edvuaz + 1 | 0;
        var b_0 = tmp0.x1n(segment, _unary__edvuaz);
        bytesWritten = bytesWritten + 1 | 0;
        var tmp = get_HEX_DIGIT_CHARS();
        // Inline function 'kotlinx.io.shr' call
        var tmp$ret$4 = b_0 >> 4;
        var tmp_0 = builder.s(tmp[tmp$ret$4 & 15]);
        var tmp_1 = get_HEX_DIGIT_CHARS();
        // Inline function 'kotlinx.io.and' call
        var tmp$ret$5 = b_0 & 15;
        tmp_0.s(tmp_1[tmp$ret$5]);
      }
      curr = curr.j1m_1;
    }
    if (this.d1() > fromInt(maxPrintableBytes)) {
      builder.s(Char$__init__impl__fq95zl(8230));
    }
    return 'Buffer(size=' + this.d1().toString() + ' hex=' + builder.toString() + ')';
  };
  protoOf(Buffer).l1m = function () {
    var oldHead = ensureNotNull(this.w1l_1);
    var nextHead = oldHead.j1m_1;
    this.w1l_1 = nextHead;
    if (nextHead == null) {
      this.x1l_1 = null;
    } else {
      nextHead.k1m_1 = null;
    }
    oldHead.j1m_1 = null;
    SegmentPool$instance.y1n(oldHead);
  };
  protoOf(Buffer).z1n = function () {
    var oldTail = ensureNotNull(this.x1l_1);
    var newTail = oldTail.k1m_1;
    this.x1l_1 = newTail;
    if (newTail == null) {
      this.w1l_1 = null;
    } else {
      newTail.j1m_1 = null;
    }
    oldTail.k1m_1 = null;
    SegmentPool$instance.y1n(oldTail);
  };
  function indexOf(_this__u8e3s4, byte, startIndex, endIndex) {
    startIndex = startIndex === VOID ? 0n : startIndex;
    endIndex = endIndex === VOID ? _this__u8e3s4.d1() : endIndex;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = _this__u8e3s4.d1();
    var endOffset = endIndex <= b ? endIndex : b;
    checkBounds(_this__u8e3s4.d1(), startIndex, endOffset);
    if (startIndex === endOffset)
      return -1n;
    $l$block_1: {
      // Inline function 'kotlinx.io.seek' call
      if (_this__u8e3s4.w1l_1 == null) {
        if (-1n === -1n) {
          return -1n;
        }
        var segment = null;
        var offset = -1n;
        do {
          // Inline function 'kotlin.check' call
          if (!(endOffset > offset)) {
            throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
          }
          ensureNotNull(segment);
          var tmp = segment;
          // Inline function 'kotlin.comparisons.maxOf' call
          var a = subtract(startIndex, offset);
          var tmp$ret$4 = a >= 0n ? a : 0n;
          var tmp_0 = convertToInt(tmp$ret$4);
          var tmp0 = fromInt(segment.d1());
          // Inline function 'kotlin.comparisons.minOf' call
          var b_0 = subtract(endOffset, offset);
          var tmp$ret$5 = tmp0 <= b_0 ? tmp0 : b_0;
          var idx = indexOf_0(tmp, byte, tmp_0, convertToInt(tmp$ret$5));
          if (!(idx === -1)) {
            return add(offset, fromInt(idx));
          }
          var tmp0_0 = offset;
          // Inline function 'kotlin.Long.plus' call
          var other = segment.d1();
          offset = add(tmp0_0, fromInt(other));
          segment = segment.j1m_1;
        }
         while (!(segment == null) && offset < endOffset);
        return -1n;
      }
      if (subtract(_this__u8e3s4.d1(), startIndex) < startIndex) {
        var s = _this__u8e3s4.x1l_1;
        var offset_0 = _this__u8e3s4.d1();
        $l$loop: while (!(s == null) && offset_0 > startIndex) {
          offset_0 = subtract(offset_0, fromInt(s.g1m_1 - s.f1m_1 | 0));
          if (offset_0 <= startIndex)
            break $l$loop;
          s = s.k1m_1;
        }
        var tmp0_1 = s;
        var o = offset_0;
        if (o === -1n) {
          return -1n;
        }
        var segment_0 = tmp0_1;
        var offset_1 = o;
        do {
          // Inline function 'kotlin.check' call
          if (!(endOffset > offset_1)) {
            throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
          }
          ensureNotNull(segment_0);
          var tmp_1 = segment_0;
          // Inline function 'kotlin.comparisons.maxOf' call
          var a_0 = subtract(startIndex, offset_1);
          var tmp$ret$9 = a_0 >= 0n ? a_0 : 0n;
          var tmp_2 = convertToInt(tmp$ret$9);
          var tmp0_2 = fromInt(segment_0.d1());
          // Inline function 'kotlin.comparisons.minOf' call
          var b_1 = subtract(endOffset, offset_1);
          var tmp$ret$10 = tmp0_2 <= b_1 ? tmp0_2 : b_1;
          var idx_0 = indexOf_0(tmp_1, byte, tmp_2, convertToInt(tmp$ret$10));
          if (!(idx_0 === -1)) {
            return add(offset_1, fromInt(idx_0));
          }
          var tmp0_3 = offset_1;
          // Inline function 'kotlin.Long.plus' call
          var other_0 = segment_0.d1();
          offset_1 = add(tmp0_3, fromInt(other_0));
          segment_0 = segment_0.j1m_1;
        }
         while (!(segment_0 == null) && offset_1 < endOffset);
        return -1n;
      } else {
        var s_0 = _this__u8e3s4.w1l_1;
        var offset_2 = 0n;
        $l$loop_0: while (!(s_0 == null)) {
          var tmp0_4 = offset_2;
          // Inline function 'kotlin.Long.plus' call
          var other_1 = s_0.g1m_1 - s_0.f1m_1 | 0;
          var nextOffset = add(tmp0_4, fromInt(other_1));
          if (nextOffset > startIndex)
            break $l$loop_0;
          s_0 = s_0.j1m_1;
          offset_2 = nextOffset;
        }
        var tmp0_5 = s_0;
        var o_0 = offset_2;
        if (o_0 === -1n) {
          return -1n;
        }
        var segment_1 = tmp0_5;
        var offset_3 = o_0;
        do {
          // Inline function 'kotlin.check' call
          if (!(endOffset > offset_3)) {
            throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
          }
          ensureNotNull(segment_1);
          var tmp_3 = segment_1;
          // Inline function 'kotlin.comparisons.maxOf' call
          var a_1 = subtract(startIndex, offset_3);
          var tmp$ret$15 = a_1 >= 0n ? a_1 : 0n;
          var tmp_4 = convertToInt(tmp$ret$15);
          var tmp0_6 = fromInt(segment_1.d1());
          // Inline function 'kotlin.comparisons.minOf' call
          var b_2 = subtract(endOffset, offset_3);
          var tmp$ret$16 = tmp0_6 <= b_2 ? tmp0_6 : b_2;
          var idx_1 = indexOf_0(tmp_3, byte, tmp_4, convertToInt(tmp$ret$16));
          if (!(idx_1 === -1)) {
            return add(offset_3, fromInt(idx_1));
          }
          var tmp0_7 = offset_3;
          // Inline function 'kotlin.Long.plus' call
          var other_2 = segment_1.d1();
          offset_3 = add(tmp0_7, fromInt(other_2));
          segment_1 = segment_1.j1m_1;
        }
         while (!(segment_1 == null) && offset_3 < endOffset);
        return -1n;
      }
    }
  }
  function readByteString(_this__u8e3s4, byteCount) {
    return UnsafeByteStringOperations$instance.v1l(readByteArray_0(_this__u8e3s4, byteCount));
  }
  function buffered(_this__u8e3s4) {
    return new RealSource(_this__u8e3s4);
  }
  function PeekSource(upstream) {
    this.a1o_1 = upstream;
    this.b1o_1 = this.a1o_1.z1l();
    this.c1o_1 = this.b1o_1.w1l_1;
    var tmp0_safe_receiver = this.b1o_1.w1l_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.f1m_1;
    this.d1o_1 = tmp1_elvis_lhs == null ? -1 : tmp1_elvis_lhs;
    this.e1o_1 = false;
    this.f1o_1 = 0n;
  }
  protoOf(PeekSource).a1n = function (sink, byteCount) {
    // Inline function 'kotlin.check' call
    if (!!this.e1o_1) {
      var message = 'Source is closed.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    // Inline function 'kotlinx.io.checkByteCount' call
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message_0 = 'byteCount (' + byteCount.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    // Inline function 'kotlin.check' call
    if (!(this.c1o_1 == null || (this.c1o_1 === this.b1o_1.w1l_1 && this.d1o_1 === ensureNotNull(this.b1o_1.w1l_1).f1m_1))) {
      var message_1 = 'Peek source is invalid because upstream source was used';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_1));
    }
    if (byteCount === 0n)
      return 0n;
    // Inline function 'kotlin.Long.plus' call
    var this_0 = this.f1o_1;
    var tmp$ret$7 = add(this_0, fromInt(1));
    if (!this.a1o_1.c1m(tmp$ret$7))
      return -1n;
    if (this.c1o_1 == null && !(this.b1o_1.w1l_1 == null)) {
      this.c1o_1 = this.b1o_1.w1l_1;
      this.d1o_1 = ensureNotNull(this.b1o_1.w1l_1).f1m_1;
    }
    // Inline function 'kotlin.comparisons.minOf' call
    var b = subtract(this.b1o_1.d1(), this.f1o_1);
    var toCopy = byteCount <= b ? byteCount : b;
    this.b1o_1.q1m(sink, this.f1o_1, add(this.f1o_1, toCopy));
    this.f1o_1 = add(this.f1o_1, toCopy);
    return toCopy;
  };
  protoOf(PeekSource).j4 = function () {
    this.e1o_1 = true;
  };
  function RealSource(source) {
    this.g1o_1 = source;
    this.h1o_1 = false;
    this.i1o_1 = new Buffer();
  }
  protoOf(RealSource).z1l = function () {
    return this.i1o_1;
  };
  protoOf(RealSource).a1n = function (sink, byteCount) {
    // Inline function 'kotlinx.io.RealSource.checkNotClosed' call
    // Inline function 'kotlin.check' call
    if (!!this.h1o_1) {
      var message = 'Source is closed.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message_0 = 'byteCount: ' + byteCount.toString();
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    if (this.i1o_1.d1() === 0n) {
      var read = this.g1o_1.a1n(this.i1o_1, 8192n);
      if (read === -1n)
        return -1n;
    }
    // Inline function 'kotlin.comparisons.minOf' call
    var b = this.i1o_1.d1();
    var toRead = byteCount <= b ? byteCount : b;
    return this.i1o_1.a1n(sink, toRead);
  };
  protoOf(RealSource).a1m = function () {
    // Inline function 'kotlinx.io.RealSource.checkNotClosed' call
    // Inline function 'kotlin.check' call
    if (!!this.h1o_1) {
      var message = 'Source is closed.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return this.i1o_1.a1m() && this.g1o_1.a1n(this.i1o_1, 8192n) === -1n;
  };
  protoOf(RealSource).b1m = function (byteCount) {
    if (!this.c1m(byteCount))
      throw EOFException$EOFException_init_$Create$_0("Source doesn't contain required number of bytes (" + byteCount.toString() + ').');
  };
  protoOf(RealSource).c1m = function (byteCount) {
    // Inline function 'kotlinx.io.RealSource.checkNotClosed' call
    // Inline function 'kotlin.check' call
    if (!!this.h1o_1) {
      var message = 'Source is closed.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(byteCount >= 0n)) {
      var message_0 = 'byteCount: ' + byteCount.toString();
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    while (this.i1o_1.d1() < byteCount) {
      if (this.g1o_1.a1n(this.i1o_1, 8192n) === -1n)
        return false;
    }
    return true;
  };
  protoOf(RealSource).d1m = function () {
    this.b1m(1n);
    return this.i1o_1.d1m();
  };
  protoOf(RealSource).y1m = function (sink, startIndex, endIndex) {
    // Inline function 'kotlinx.io.checkBounds' call
    var size = sink.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    if (this.i1o_1.d1() === 0n) {
      var read = this.g1o_1.a1n(this.i1o_1, 8192n);
      if (read === -1n)
        return -1;
    }
    var tmp0 = endIndex - startIndex | 0;
    // Inline function 'kotlinx.io.minOf' call
    var b = this.i1o_1.d1();
    // Inline function 'kotlin.comparisons.minOf' call
    var a = fromInt(tmp0);
    var tmp$ret$1 = a <= b ? a : b;
    var toRead = convertToInt(tmp$ret$1);
    return this.i1o_1.y1m(sink, startIndex, startIndex + toRead | 0);
  };
  protoOf(RealSource).c1n = function (sink, byteCount) {
    try {
      this.b1m(byteCount);
    } catch ($p) {
      if ($p instanceof EOFException) {
        var e = $p;
        sink.b1n(this.i1o_1, this.i1o_1.d1());
        throw e;
      } else {
        throw $p;
      }
    }
    this.i1o_1.c1n(sink, byteCount);
  };
  protoOf(RealSource).d1n = function (sink) {
    var totalBytesWritten = 0n;
    while (!(this.g1o_1.a1n(this.i1o_1, 8192n) === -1n)) {
      var emitByteCount = this.i1o_1.u1m();
      if (emitByteCount > 0n) {
        totalBytesWritten = add(totalBytesWritten, emitByteCount);
        sink.b1n(this.i1o_1, emitByteCount);
      }
    }
    if (this.i1o_1.d1() > 0n) {
      totalBytesWritten = add(totalBytesWritten, this.i1o_1.d1());
      sink.b1n(this.i1o_1, this.i1o_1.d1());
    }
    return totalBytesWritten;
  };
  protoOf(RealSource).n1m = function () {
    this.b1m(2n);
    return this.i1o_1.n1m();
  };
  protoOf(RealSource).e1n = function () {
    // Inline function 'kotlinx.io.RealSource.checkNotClosed' call
    // Inline function 'kotlin.check' call
    if (!!this.h1o_1) {
      var message = 'Source is closed.';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    return buffered(new PeekSource(this));
  };
  protoOf(RealSource).j4 = function () {
    if (this.h1o_1)
      return Unit$instance;
    this.h1o_1 = true;
    this.g1o_1.j4();
    this.i1o_1.v2();
  };
  protoOf(RealSource).toString = function () {
    return 'buffered(' + toString(this.g1o_1) + ')';
  };
  var Segment$Companion$instance;
  function Segment$Segment_init_$Init$($this) {
    Segment.call($this);
    $this.e1m_1 = new Int8Array(8192);
    $this.i1m_1 = true;
    $this.h1m_1 = null;
    return $this;
  }
  function Segment$Segment_init_$Create$() {
    return Segment$Segment_init_$Init$(objectCreate(protoOf(Segment)));
  }
  function Segment$Segment_init_$Init$_0(data, pos, limit, shareToken, owner, $this) {
    Segment.call($this);
    $this.e1m_1 = data;
    $this.f1m_1 = pos;
    $this.g1m_1 = limit;
    $this.h1m_1 = shareToken;
    $this.i1m_1 = owner;
    return $this;
  }
  function Segment$Segment_init_$Create$_0(data, pos, limit, shareToken, owner) {
    return Segment$Segment_init_$Init$_0(data, pos, limit, shareToken, owner, objectCreate(protoOf(Segment)));
  }
  function Segment$Companion() {
    this.j1o_1 = 8192;
    this.k1o_1 = 1024;
  }
  protoOf(Segment$Companion).l1o = function () {
    return Segment$Segment_init_$Create$();
  };
  protoOf(Segment).o1n = function () {
    var tmp0_safe_receiver = this.h1m_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.m1o();
    return tmp1_elvis_lhs == null ? false : tmp1_elvis_lhs;
  };
  protoOf(Segment).r1m = function () {
    var tmp0_elvis_lhs = this.h1m_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = SegmentPool$instance.n1o();
      this.h1m_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var t = tmp;
    var tmp_0 = this.f1m_1;
    var tmp_1 = this.g1m_1;
    // Inline function 'kotlin.also' call
    t.o1o();
    return Segment$Segment_init_$Create$_0(this.e1m_1, tmp_0, tmp_1, t, false);
  };
  protoOf(Segment).r1n = function () {
    var result = this.j1m_1;
    if (!(this.k1m_1 == null)) {
      ensureNotNull(this.k1m_1).j1m_1 = this.j1m_1;
    }
    if (!(this.j1m_1 == null)) {
      ensureNotNull(this.j1m_1).k1m_1 = this.k1m_1;
    }
    this.j1m_1 = null;
    this.k1m_1 = null;
    return result;
  };
  protoOf(Segment).s1m = function (segment) {
    segment.k1m_1 = this;
    segment.j1m_1 = this.j1m_1;
    if (!(this.j1m_1 == null)) {
      ensureNotNull(this.j1m_1).k1m_1 = segment;
    }
    this.j1m_1 = segment;
    return segment;
  };
  protoOf(Segment).p1n = function (byteCount) {
    // Inline function 'kotlin.require' call
    if (!(byteCount > 0 && byteCount <= (this.g1m_1 - this.f1m_1 | 0))) {
      var message = 'byteCount out of range';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    var prefix;
    if (byteCount >= 1024) {
      prefix = this.r1m();
    } else {
      prefix = SegmentPool$instance.i1n();
      var tmp0 = this.e1m_1;
      var tmp2 = prefix.e1m_1;
      var tmp5 = this.f1m_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = this.f1m_1 + byteCount | 0;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp0, tmp2, 0, tmp5, endIndex);
    }
    prefix.g1m_1 = prefix.f1m_1 + byteCount | 0;
    this.f1m_1 = this.f1m_1 + byteCount | 0;
    if (!(this.k1m_1 == null)) {
      ensureNotNull(this.k1m_1).s1m(prefix);
    } else {
      prefix.j1m_1 = this;
      this.k1m_1 = prefix;
    }
    return prefix;
  };
  protoOf(Segment).t1m = function () {
    // Inline function 'kotlin.check' call
    if (!!(this.k1m_1 == null)) {
      var message = 'cannot compact';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    if (!ensureNotNull(this.k1m_1).i1m_1)
      return this;
    var byteCount = this.g1m_1 - this.f1m_1 | 0;
    var availableByteCount = (8192 - ensureNotNull(this.k1m_1).g1m_1 | 0) + (ensureNotNull(this.k1m_1).o1n() ? 0 : ensureNotNull(this.k1m_1).f1m_1) | 0;
    if (byteCount > availableByteCount)
      return this;
    var predecessor = this.k1m_1;
    this.q1n(ensureNotNull(predecessor), byteCount);
    var successor = this.r1n();
    // Inline function 'kotlin.check' call
    if (!(successor == null)) {
      throw IllegalStateException$IllegalStateException_init_$Create$('Check failed.');
    }
    SegmentPool$instance.y1n(this);
    return predecessor;
  };
  protoOf(Segment).u1n = function (byte) {
    var _unary__edvuaz = this.g1m_1;
    this.g1m_1 = _unary__edvuaz + 1 | 0;
    this.e1m_1[_unary__edvuaz] = byte;
  };
  protoOf(Segment).w1n = function (short) {
    var data = this.e1m_1;
    var limit = this.g1m_1;
    var _unary__edvuaz = limit;
    limit = _unary__edvuaz + 1 | 0;
    data[_unary__edvuaz] = toByte((short >>> 8 | 0) & 255);
    var _unary__edvuaz_0 = limit;
    limit = _unary__edvuaz_0 + 1 | 0;
    data[_unary__edvuaz_0] = toByte(short & 255);
    this.g1m_1 = limit;
  };
  protoOf(Segment).m1m = function () {
    var _unary__edvuaz = this.f1m_1;
    this.f1m_1 = _unary__edvuaz + 1 | 0;
    return this.e1m_1[_unary__edvuaz];
  };
  protoOf(Segment).o1m = function () {
    var data = this.e1m_1;
    var pos = this.f1m_1;
    var _unary__edvuaz = pos;
    pos = _unary__edvuaz + 1 | 0;
    // Inline function 'kotlinx.io.and' call
    var tmp = (data[_unary__edvuaz] & 255) << 8;
    var _unary__edvuaz_0 = pos;
    pos = _unary__edvuaz_0 + 1 | 0;
    // Inline function 'kotlinx.io.and' call
    var tmp$ret$1 = data[_unary__edvuaz_0] & 255;
    var s = toShort(tmp | tmp$ret$1);
    this.f1m_1 = pos;
    return s;
  };
  protoOf(Segment).q1n = function (sink, byteCount) {
    // Inline function 'kotlin.check' call
    if (!sink.i1m_1) {
      var message = 'only owner can write';
      throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
    }
    if ((sink.g1m_1 + byteCount | 0) > 8192) {
      if (sink.o1n())
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0();
      if (((sink.g1m_1 + byteCount | 0) - sink.f1m_1 | 0) > 8192)
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0();
      var tmp0 = sink.e1m_1;
      var tmp2 = sink.e1m_1;
      var tmp5 = sink.f1m_1;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = sink.g1m_1;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp0, tmp2, 0, tmp5, endIndex);
      sink.g1m_1 = sink.g1m_1 - sink.f1m_1 | 0;
      sink.f1m_1 = 0;
    }
    var tmp0_0 = this.e1m_1;
    var tmp2_0 = sink.e1m_1;
    var tmp4 = sink.g1m_1;
    var tmp6 = this.f1m_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex_0 = this.f1m_1 + byteCount | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp0_0, tmp2_0, tmp4, tmp6, endIndex_0);
    sink.g1m_1 = sink.g1m_1 + byteCount | 0;
    this.f1m_1 = this.f1m_1 + byteCount | 0;
  };
  protoOf(Segment).z1m = function (dst, dstStartOffset, dstEndOffset) {
    var len = dstEndOffset - dstStartOffset | 0;
    var tmp0 = this.e1m_1;
    var tmp6 = this.f1m_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = this.f1m_1 + len | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp0, dst, dstStartOffset, tmp6, endIndex);
    this.f1m_1 = this.f1m_1 + len | 0;
  };
  protoOf(Segment).l1n = function (src, srcStartOffset, srcEndOffset) {
    var tmp2 = this.e1m_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destinationOffset = this.g1m_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(src, tmp2, destinationOffset, srcStartOffset, srcEndOffset);
    this.g1m_1 = this.g1m_1 + (srcEndOffset - srcStartOffset | 0) | 0;
  };
  protoOf(Segment).d1 = function () {
    return this.g1m_1 - this.f1m_1 | 0;
  };
  protoOf(Segment).k1n = function () {
    return this.e1m_1.length - this.g1m_1 | 0;
  };
  protoOf(Segment).p1o = function (readOnly) {
    return this.e1m_1;
  };
  protoOf(Segment).w1m = function (index) {
    return this.e1m_1[this.f1m_1 + index | 0];
  };
  protoOf(Segment).q1o = function (index, value) {
    this.e1m_1[this.g1m_1 + index | 0] = value;
  };
  protoOf(Segment).r1o = function (index, b0, b1) {
    var d = this.e1m_1;
    var l = this.g1m_1;
    d[l + index | 0] = b0;
    d[(l + index | 0) + 1 | 0] = b1;
  };
  protoOf(Segment).s1o = function (index, b0, b1, b2) {
    var d = this.e1m_1;
    var l = this.g1m_1;
    d[l + index | 0] = b0;
    d[(l + index | 0) + 1 | 0] = b1;
    d[(l + index | 0) + 2 | 0] = b2;
  };
  protoOf(Segment).t1o = function (index, b0, b1, b2, b3) {
    var d = this.e1m_1;
    var l = this.g1m_1;
    d[l + index | 0] = b0;
    d[(l + index | 0) + 1 | 0] = b1;
    d[(l + index | 0) + 2 | 0] = b2;
    d[(l + index | 0) + 3 | 0] = b3;
  };
  function Segment() {
    this.f1m_1 = 0;
    this.g1m_1 = 0;
    this.h1m_1 = null;
    this.i1m_1 = false;
    this.j1m_1 = null;
    this.k1m_1 = null;
  }
  function isEmpty(_this__u8e3s4) {
    return _this__u8e3s4.d1() === 0;
  }
  function SegmentCopyTracker() {
  }
  var AlwaysSharedCopyTracker$instance;
  function AlwaysSharedCopyTracker$getInstance() {
    if (AlwaysSharedCopyTracker$instance == null)
      new AlwaysSharedCopyTracker();
    return AlwaysSharedCopyTracker$instance;
  }
  function AlwaysSharedCopyTracker() {
    AlwaysSharedCopyTracker$instance = this;
    SegmentCopyTracker.call(this);
  }
  protoOf(AlwaysSharedCopyTracker).m1o = function () {
    return true;
  };
  protoOf(AlwaysSharedCopyTracker).o1o = function () {
    return Unit$instance;
  };
  function indexOf_0(_this__u8e3s4, byte, startOffset, endOffset) {
    // Inline function 'kotlin.require' call
    if (!(0 <= startOffset ? startOffset < _this__u8e3s4.d1() : false)) {
      var message = '' + startOffset;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    // Inline function 'kotlin.require' call
    if (!(startOffset <= endOffset ? endOffset <= _this__u8e3s4.d1() : false)) {
      var message_0 = '' + endOffset;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message_0));
    }
    var p = _this__u8e3s4.f1m_1;
    var data = _this__u8e3s4.p1o(true);
    var inductionVariable = startOffset;
    if (inductionVariable < endOffset)
      do {
        var idx = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (data[p + idx | 0] === byte) {
          return idx;
        }
      }
       while (inductionVariable < endOffset);
    return -1;
  }
  function Sink() {
  }
  function Source() {
  }
  function readByteArray(_this__u8e3s4) {
    return readByteArrayImpl(_this__u8e3s4, -1);
  }
  function readByteArray_0(_this__u8e3s4, byteCount) {
    // Inline function 'kotlinx.io.checkByteCount' call
    var byteCount_0 = fromInt(byteCount);
    // Inline function 'kotlin.require' call
    if (!(byteCount_0 >= 0n)) {
      var message = 'byteCount (' + byteCount_0.toString() + ') < 0';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    return readByteArrayImpl(_this__u8e3s4, byteCount);
  }
  function indexOf_1(_this__u8e3s4, byte, startIndex, endIndex) {
    startIndex = startIndex === VOID ? 0n : startIndex;
    endIndex = endIndex === VOID ? 9223372036854775807n : endIndex;
    // Inline function 'kotlin.require' call
    if (!(0n <= startIndex ? startIndex <= endIndex : false)) {
      var tmp;
      if (endIndex < 0n) {
        tmp = 'startIndex (' + startIndex.toString() + ') and endIndex (' + endIndex.toString() + ') should be non negative';
      } else {
        tmp = 'startIndex (' + startIndex.toString() + ') is not within the range [0..endIndex(' + endIndex.toString() + '))';
      }
      var message = tmp;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$(toString(message));
    }
    if (startIndex === endIndex)
      return -1n;
    var offset = startIndex;
    $l$loop: while (true) {
      var tmp_0;
      if (offset < endIndex) {
        // Inline function 'kotlin.Long.plus' call
        var this_0 = offset;
        var tmp$ret$2 = add(this_0, fromInt(1));
        tmp_0 = _this__u8e3s4.c1m(tmp$ret$2);
      } else {
        tmp_0 = false;
      }
      if (!tmp_0) {
        break $l$loop;
      }
      var tmp_1 = _this__u8e3s4.z1l();
      var tmp_2 = offset;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = _this__u8e3s4.z1l().d1();
      var tmp$ret$3 = endIndex <= b ? endIndex : b;
      var idx = indexOf(tmp_1, byte, tmp_2, tmp$ret$3);
      if (!(idx === -1n)) {
        return idx;
      }
      offset = _this__u8e3s4.z1l().d1();
    }
    return -1n;
  }
  function readByteArrayImpl(_this__u8e3s4, size) {
    var arraySize = size;
    if (size === -1) {
      var fetchSize = 2147483647n;
      while (_this__u8e3s4.z1l().d1() < 2147483647n && _this__u8e3s4.c1m(fetchSize)) {
        // Inline function 'kotlin.Long.times' call
        var this_0 = fetchSize;
        fetchSize = multiply(this_0, fromInt(2));
      }
      // Inline function 'kotlin.check' call
      if (!(_this__u8e3s4.z1l().d1() < 2147483647n)) {
        var message = "Can't create an array of size " + _this__u8e3s4.z1l().d1().toString();
        throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
      }
      arraySize = convertToInt(_this__u8e3s4.z1l().d1());
    } else {
      _this__u8e3s4.b1m(fromInt(size));
    }
    var array = new Int8Array(arraySize);
    readTo(_this__u8e3s4.z1l(), array);
    return array;
  }
  function readTo(_this__u8e3s4, sink, startIndex, endIndex) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    endIndex = endIndex === VOID ? sink.length : endIndex;
    // Inline function 'kotlinx.io.checkBounds' call
    var size = sink.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    var offset = startIndex;
    while (offset < endIndex) {
      var bytesRead = _this__u8e3s4.y1m(sink, offset, endIndex);
      if (bytesRead === -1) {
        throw EOFException$EOFException_init_$Create$_0('Source exhausted before reading ' + (endIndex - startIndex | 0) + ' bytes. ' + ('Only ' + bytesRead + ' bytes were read.'));
      }
      offset = offset + bytesRead | 0;
    }
  }
  function readString(_this__u8e3s4, byteCount) {
    _this__u8e3s4.b1m(byteCount);
    return commonReadUtf8(_this__u8e3s4.z1l(), byteCount);
  }
  function readString_0(_this__u8e3s4) {
    return commonReadUtf8(_this__u8e3s4, _this__u8e3s4.d1());
  }
  function readString_1(_this__u8e3s4) {
    _this__u8e3s4.c1m(9223372036854775807n);
    return commonReadUtf8(_this__u8e3s4.z1l(), _this__u8e3s4.z1l().d1());
  }
  function writeString(_this__u8e3s4, string, startIndex, endIndex) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    endIndex = endIndex === VOID ? string.length : endIndex;
    // Inline function 'kotlinx.io.checkBounds' call
    var size = string.length;
    checkBounds(fromInt(size), fromInt(startIndex), fromInt(endIndex));
    // Inline function 'kotlinx.io.writeToInternalBuffer' call
    // Inline function 'kotlinx.io.commonWriteUtf8' call
    var this_0 = _this__u8e3s4.z1l();
    var i = startIndex;
    while (i < endIndex) {
      var p0 = i;
      // Inline function 'kotlin.code' call
      var this_1 = charCodeAt(string, p0);
      var c = Char$toInt_impl_972ymf(this_1);
      if (c < 128) {
        $l$block_0: {
          // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.writeToTail' call
          var tail = this_0.f1n(1);
          var ctx = get_SegmentWriteContextImpl();
          var segmentOffset = -i | 0;
          // Inline function 'kotlin.comparisons.minOf' call
          var b = i + tail.k1n() | 0;
          var runLimit = Math.min(endIndex, b);
          var _unary__edvuaz = i;
          i = _unary__edvuaz + 1 | 0;
          ctx.x1o(tail, segmentOffset + _unary__edvuaz | 0, toByte(c));
          $l$loop: while (i < runLimit) {
            var p0_0 = i;
            // Inline function 'kotlin.code' call
            var this_2 = charCodeAt(string, p0_0);
            c = Char$toInt_impl_972ymf(this_2);
            if (c >= 128)
              break $l$loop;
            var _unary__edvuaz_0 = i;
            i = _unary__edvuaz_0 + 1 | 0;
            ctx.x1o(tail, segmentOffset + _unary__edvuaz_0 | 0, toByte(c));
          }
          var bytesWritten = i + segmentOffset | 0;
          if (bytesWritten === 1) {
            tail.g1m_1 = tail.g1m_1 + bytesWritten | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_3 = this_0.y1l_1;
            this_0.y1l_1 = add(this_3, fromInt(bytesWritten));
            break $l$block_0;
          }
          // Inline function 'kotlin.check' call
          if (!(0 <= bytesWritten ? bytesWritten <= tail.k1n() : false)) {
            var message = 'Invalid number of bytes written: ' + bytesWritten + '. Should be in 0..' + tail.k1n();
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
          }
          if (!(bytesWritten === 0)) {
            tail.g1m_1 = tail.g1m_1 + bytesWritten | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_4 = this_0.y1l_1;
            this_0.y1l_1 = add(this_4, fromInt(bytesWritten));
            break $l$block_0;
          }
          if (isEmpty(tail)) {
            this_0.z1n();
          }
        }
      } else if (c < 2048) {
        $l$block_2: {
          // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.writeToTail' call
          var tail_0 = this_0.f1n(2);
          get_SegmentWriteContextImpl().w1o(tail_0, 0, toByte(c >> 6 | 192), toByte(c & 63 | 128));
          var bytesWritten_0 = 2;
          if (bytesWritten_0 === 2) {
            tail_0.g1m_1 = tail_0.g1m_1 + bytesWritten_0 | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_5 = this_0.y1l_1;
            this_0.y1l_1 = add(this_5, fromInt(bytesWritten_0));
            break $l$block_2;
          }
          // Inline function 'kotlin.check' call
          if (!(0 <= bytesWritten_0 ? bytesWritten_0 <= tail_0.k1n() : false)) {
            var message_0 = 'Invalid number of bytes written: ' + bytesWritten_0 + '. Should be in 0..' + tail_0.k1n();
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_0));
          }
          if (!(bytesWritten_0 === 0)) {
            tail_0.g1m_1 = tail_0.g1m_1 + bytesWritten_0 | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_6 = this_0.y1l_1;
            this_0.y1l_1 = add(this_6, fromInt(bytesWritten_0));
            break $l$block_2;
          }
          if (isEmpty(tail_0)) {
            this_0.z1n();
          }
        }
        i = i + 1 | 0;
      } else if (c < 55296 || c > 57343) {
        $l$block_4: {
          // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.writeToTail' call
          var tail_1 = this_0.f1n(3);
          get_SegmentWriteContextImpl().v1o(tail_1, 0, toByte(c >> 12 | 224), toByte(c >> 6 & 63 | 128), toByte(c & 63 | 128));
          var bytesWritten_1 = 3;
          if (bytesWritten_1 === 3) {
            tail_1.g1m_1 = tail_1.g1m_1 + bytesWritten_1 | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_7 = this_0.y1l_1;
            this_0.y1l_1 = add(this_7, fromInt(bytesWritten_1));
            break $l$block_4;
          }
          // Inline function 'kotlin.check' call
          if (!(0 <= bytesWritten_1 ? bytesWritten_1 <= tail_1.k1n() : false)) {
            var message_1 = 'Invalid number of bytes written: ' + bytesWritten_1 + '. Should be in 0..' + tail_1.k1n();
            throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_1));
          }
          if (!(bytesWritten_1 === 0)) {
            tail_1.g1m_1 = tail_1.g1m_1 + bytesWritten_1 | 0;
            // Inline function 'kotlin.Long.plus' call
            var this_8 = this_0.y1l_1;
            this_0.y1l_1 = add(this_8, fromInt(bytesWritten_1));
            break $l$block_4;
          }
          if (isEmpty(tail_1)) {
            this_0.z1n();
          }
        }
        i = i + 1 | 0;
      } else {
        var tmp;
        if ((i + 1 | 0) < endIndex) {
          var p0_1 = i + 1 | 0;
          // Inline function 'kotlin.code' call
          var this_9 = charCodeAt(string, p0_1);
          tmp = Char$toInt_impl_972ymf(this_9);
        } else {
          tmp = 0;
        }
        var low = tmp;
        if (c > 56319 || !(56320 <= low ? low <= 57343 : false)) {
          // Inline function 'kotlin.code' call
          var this_10 = Char$__init__impl__fq95zl(63);
          var tmp$ret$29 = Char$toInt_impl_972ymf(this_10);
          this_0.t1n(toByte(tmp$ret$29));
          i = i + 1 | 0;
        } else {
          var codePoint = 65536 + ((c & 1023) << 10 | low & 1023) | 0;
          $l$block_6: {
            // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.writeToTail' call
            var tail_2 = this_0.f1n(4);
            get_SegmentWriteContextImpl().u1o(tail_2, 0, toByte(codePoint >> 18 | 240), toByte(codePoint >> 12 & 63 | 128), toByte(codePoint >> 6 & 63 | 128), toByte(codePoint & 63 | 128));
            var bytesWritten_2 = 4;
            if (bytesWritten_2 === 4) {
              tail_2.g1m_1 = tail_2.g1m_1 + bytesWritten_2 | 0;
              // Inline function 'kotlin.Long.plus' call
              var this_11 = this_0.y1l_1;
              this_0.y1l_1 = add(this_11, fromInt(bytesWritten_2));
              break $l$block_6;
            }
            // Inline function 'kotlin.check' call
            if (!(0 <= bytesWritten_2 ? bytesWritten_2 <= tail_2.k1n() : false)) {
              var message_2 = 'Invalid number of bytes written: ' + bytesWritten_2 + '. Should be in 0..' + tail_2.k1n();
              throw IllegalStateException$IllegalStateException_init_$Create$(toString(message_2));
            }
            if (!(bytesWritten_2 === 0)) {
              tail_2.g1m_1 = tail_2.g1m_1 + bytesWritten_2 | 0;
              // Inline function 'kotlin.Long.plus' call
              var this_12 = this_0.y1l_1;
              this_0.y1l_1 = add(this_12, fromInt(bytesWritten_2));
              break $l$block_6;
            }
            if (isEmpty(tail_2)) {
              this_0.z1n();
            }
          }
          i = i + 2 | 0;
        }
      }
    }
    _this__u8e3s4.p1m();
  }
  function commonReadUtf8(_this__u8e3s4, byteCount) {
    if (byteCount === 0n)
      return '';
    // Inline function 'kotlinx.io.unsafe.UnsafeBufferOperations.forEachSegment' call
    var curr = _this__u8e3s4.w1l_1;
    while (!(curr == null)) {
      get_SegmentReadContextImpl();
      if (fromInt(curr.d1()) >= byteCount) {
        var result = '';
        // Inline function 'kotlinx.io.unsafe.withData' call
        var tmp0 = curr.p1o(true);
        var tmp2 = curr.f1m_1;
        var tmp0_0 = curr.g1m_1;
        // Inline function 'kotlin.math.min' call
        var b = tmp2 + convertToInt(byteCount) | 0;
        var tmp$ret$4 = Math.min(tmp0_0, b);
        result = commonToUtf8String(tmp0, tmp2, tmp$ret$4);
        _this__u8e3s4.x1m(byteCount);
        return result;
      }
      return commonToUtf8String(readByteArray_0(_this__u8e3s4, convertToInt(byteCount)));
    }
    // Inline function 'kotlin.error' call
    var message = 'Unreacheable';
    throw IllegalStateException$IllegalStateException_init_$Create$(toString(message));
  }
  function commonToUtf8String(_this__u8e3s4, beginIndex, endIndex) {
    beginIndex = beginIndex === VOID ? 0 : beginIndex;
    endIndex = endIndex === VOID ? _this__u8e3s4.length : endIndex;
    if (beginIndex < 0 || endIndex > _this__u8e3s4.length || beginIndex > endIndex) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$('size=' + _this__u8e3s4.length + ' beginIndex=' + beginIndex + ' endIndex=' + endIndex);
    }
    var chars = charArray(endIndex - beginIndex | 0);
    var length = 0;
    // Inline function 'kotlinx.io.internal.processUtf16Chars' call
    var index = beginIndex;
    while (index < endIndex) {
      var b0 = _this__u8e3s4[index];
      if (b0 >= 0) {
        var c = numberToChar(b0);
        var _unary__edvuaz = length;
        length = _unary__edvuaz + 1 | 0;
        chars[_unary__edvuaz] = c;
        index = index + 1 | 0;
        while (index < endIndex && _this__u8e3s4[index] >= 0) {
          var _unary__edvuaz_0 = index;
          index = _unary__edvuaz_0 + 1 | 0;
          var c_0 = numberToChar(_this__u8e3s4[_unary__edvuaz_0]);
          var _unary__edvuaz_1 = length;
          length = _unary__edvuaz_1 + 1 | 0;
          chars[_unary__edvuaz_1] = c_0;
        }
      } else {
        // Inline function 'kotlinx.io.shr' call
        if (b0 >> 5 === -2) {
          var tmp = index;
          var tmp2 = index;
          var tmp$ret$4;
          $l$block_0: {
            // Inline function 'kotlinx.io.internal.process2Utf8Bytes' call
            if (endIndex <= (tmp2 + 1 | 0)) {
              var c_1 = numberToChar(65533);
              var _unary__edvuaz_2 = length;
              length = _unary__edvuaz_2 + 1 | 0;
              chars[_unary__edvuaz_2] = c_1;
              tmp$ret$4 = 1;
              break $l$block_0;
            }
            var b0_0 = _this__u8e3s4[tmp2];
            var b1 = _this__u8e3s4[tmp2 + 1 | 0];
            // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
            // Inline function 'kotlinx.io.and' call
            if (!((b1 & 192) === 128)) {
              var c_2 = numberToChar(65533);
              var _unary__edvuaz_3 = length;
              length = _unary__edvuaz_3 + 1 | 0;
              chars[_unary__edvuaz_3] = c_2;
              tmp$ret$4 = 1;
              break $l$block_0;
            }
            var codePoint = 3968 ^ b1 ^ b0_0 << 6;
            if (codePoint < 128) {
              var c_3 = numberToChar(65533);
              var _unary__edvuaz_4 = length;
              length = _unary__edvuaz_4 + 1 | 0;
              chars[_unary__edvuaz_4] = c_3;
            } else {
              var c_4 = numberToChar(codePoint);
              var _unary__edvuaz_5 = length;
              length = _unary__edvuaz_5 + 1 | 0;
              chars[_unary__edvuaz_5] = c_4;
            }
            tmp$ret$4 = 2;
          }
          index = tmp + tmp$ret$4 | 0;
        } else {
          // Inline function 'kotlinx.io.shr' call
          if (b0 >> 4 === -2) {
            var tmp_0 = index;
            var tmp2_0 = index;
            var tmp$ret$16;
            $l$block_4: {
              // Inline function 'kotlinx.io.internal.process3Utf8Bytes' call
              if (endIndex <= (tmp2_0 + 2 | 0)) {
                var c_5 = numberToChar(65533);
                var _unary__edvuaz_6 = length;
                length = _unary__edvuaz_6 + 1 | 0;
                chars[_unary__edvuaz_6] = c_5;
                var tmp_1;
                if (endIndex <= (tmp2_0 + 1 | 0)) {
                  tmp_1 = true;
                } else {
                  // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                  // Inline function 'kotlinx.io.and' call
                  tmp_1 = !((_this__u8e3s4[tmp2_0 + 1 | 0] & 192) === 128);
                }
                if (tmp_1) {
                  tmp$ret$16 = 1;
                  break $l$block_4;
                } else {
                  tmp$ret$16 = 2;
                  break $l$block_4;
                }
              }
              var b0_1 = _this__u8e3s4[tmp2_0];
              var b1_0 = _this__u8e3s4[tmp2_0 + 1 | 0];
              // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
              // Inline function 'kotlinx.io.and' call
              if (!((b1_0 & 192) === 128)) {
                var c_6 = numberToChar(65533);
                var _unary__edvuaz_7 = length;
                length = _unary__edvuaz_7 + 1 | 0;
                chars[_unary__edvuaz_7] = c_6;
                tmp$ret$16 = 1;
                break $l$block_4;
              }
              var b2 = _this__u8e3s4[tmp2_0 + 2 | 0];
              // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
              // Inline function 'kotlinx.io.and' call
              if (!((b2 & 192) === 128)) {
                var c_7 = numberToChar(65533);
                var _unary__edvuaz_8 = length;
                length = _unary__edvuaz_8 + 1 | 0;
                chars[_unary__edvuaz_8] = c_7;
                tmp$ret$16 = 2;
                break $l$block_4;
              }
              var codePoint_0 = -123008 ^ b2 ^ b1_0 << 6 ^ b0_1 << 12;
              if (codePoint_0 < 2048) {
                var c_8 = numberToChar(65533);
                var _unary__edvuaz_9 = length;
                length = _unary__edvuaz_9 + 1 | 0;
                chars[_unary__edvuaz_9] = c_8;
              } else if (55296 <= codePoint_0 ? codePoint_0 <= 57343 : false) {
                var c_9 = numberToChar(65533);
                var _unary__edvuaz_10 = length;
                length = _unary__edvuaz_10 + 1 | 0;
                chars[_unary__edvuaz_10] = c_9;
              } else {
                var c_10 = numberToChar(codePoint_0);
                var _unary__edvuaz_11 = length;
                length = _unary__edvuaz_11 + 1 | 0;
                chars[_unary__edvuaz_11] = c_10;
              }
              tmp$ret$16 = 3;
            }
            index = tmp_0 + tmp$ret$16 | 0;
          } else {
            // Inline function 'kotlinx.io.shr' call
            if (b0 >> 3 === -2) {
              var tmp_2 = index;
              var tmp2_1 = index;
              var tmp$ret$36;
              $l$block_10: {
                // Inline function 'kotlinx.io.internal.process4Utf8Bytes' call
                if (endIndex <= (tmp2_1 + 3 | 0)) {
                  if (!(65533 === 65533)) {
                    var c_11 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_12 = length;
                    length = _unary__edvuaz_12 + 1 | 0;
                    chars[_unary__edvuaz_12] = c_11;
                    var c_12 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_13 = length;
                    length = _unary__edvuaz_13 + 1 | 0;
                    chars[_unary__edvuaz_13] = c_12;
                  } else {
                    var c_13 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_14 = length;
                    length = _unary__edvuaz_14 + 1 | 0;
                    chars[_unary__edvuaz_14] = c_13;
                  }
                  var tmp_3;
                  if (endIndex <= (tmp2_1 + 1 | 0)) {
                    tmp_3 = true;
                  } else {
                    // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                    // Inline function 'kotlinx.io.and' call
                    tmp_3 = !((_this__u8e3s4[tmp2_1 + 1 | 0] & 192) === 128);
                  }
                  if (tmp_3) {
                    tmp$ret$36 = 1;
                    break $l$block_10;
                  } else {
                    var tmp_4;
                    if (endIndex <= (tmp2_1 + 2 | 0)) {
                      tmp_4 = true;
                    } else {
                      // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                      // Inline function 'kotlinx.io.and' call
                      tmp_4 = !((_this__u8e3s4[tmp2_1 + 2 | 0] & 192) === 128);
                    }
                    if (tmp_4) {
                      tmp$ret$36 = 2;
                      break $l$block_10;
                    } else {
                      tmp$ret$36 = 3;
                      break $l$block_10;
                    }
                  }
                }
                var b0_2 = _this__u8e3s4[tmp2_1];
                var b1_1 = _this__u8e3s4[tmp2_1 + 1 | 0];
                // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                // Inline function 'kotlinx.io.and' call
                if (!((b1_1 & 192) === 128)) {
                  if (!(65533 === 65533)) {
                    var c_14 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_15 = length;
                    length = _unary__edvuaz_15 + 1 | 0;
                    chars[_unary__edvuaz_15] = c_14;
                    var c_15 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_16 = length;
                    length = _unary__edvuaz_16 + 1 | 0;
                    chars[_unary__edvuaz_16] = c_15;
                  } else {
                    var c_16 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_17 = length;
                    length = _unary__edvuaz_17 + 1 | 0;
                    chars[_unary__edvuaz_17] = c_16;
                  }
                  tmp$ret$36 = 1;
                  break $l$block_10;
                }
                var b2_0 = _this__u8e3s4[tmp2_1 + 2 | 0];
                // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                // Inline function 'kotlinx.io.and' call
                if (!((b2_0 & 192) === 128)) {
                  if (!(65533 === 65533)) {
                    var c_17 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_18 = length;
                    length = _unary__edvuaz_18 + 1 | 0;
                    chars[_unary__edvuaz_18] = c_17;
                    var c_18 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_19 = length;
                    length = _unary__edvuaz_19 + 1 | 0;
                    chars[_unary__edvuaz_19] = c_18;
                  } else {
                    var c_19 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_20 = length;
                    length = _unary__edvuaz_20 + 1 | 0;
                    chars[_unary__edvuaz_20] = c_19;
                  }
                  tmp$ret$36 = 2;
                  break $l$block_10;
                }
                var b3 = _this__u8e3s4[tmp2_1 + 3 | 0];
                // Inline function 'kotlinx.io.internal.isUtf8Continuation' call
                // Inline function 'kotlinx.io.and' call
                if (!((b3 & 192) === 128)) {
                  if (!(65533 === 65533)) {
                    var c_20 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_21 = length;
                    length = _unary__edvuaz_21 + 1 | 0;
                    chars[_unary__edvuaz_21] = c_20;
                    var c_21 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_22 = length;
                    length = _unary__edvuaz_22 + 1 | 0;
                    chars[_unary__edvuaz_22] = c_21;
                  } else {
                    var c_22 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_23 = length;
                    length = _unary__edvuaz_23 + 1 | 0;
                    chars[_unary__edvuaz_23] = c_22;
                  }
                  tmp$ret$36 = 3;
                  break $l$block_10;
                }
                var codePoint_1 = 3678080 ^ b3 ^ b2_0 << 6 ^ b1_1 << 12 ^ b0_2 << 18;
                if (codePoint_1 > 1114111) {
                  if (!(65533 === 65533)) {
                    var c_23 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_24 = length;
                    length = _unary__edvuaz_24 + 1 | 0;
                    chars[_unary__edvuaz_24] = c_23;
                    var c_24 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_25 = length;
                    length = _unary__edvuaz_25 + 1 | 0;
                    chars[_unary__edvuaz_25] = c_24;
                  } else {
                    var c_25 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_26 = length;
                    length = _unary__edvuaz_26 + 1 | 0;
                    chars[_unary__edvuaz_26] = c_25;
                  }
                } else if (55296 <= codePoint_1 ? codePoint_1 <= 57343 : false) {
                  if (!(65533 === 65533)) {
                    var c_26 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_27 = length;
                    length = _unary__edvuaz_27 + 1 | 0;
                    chars[_unary__edvuaz_27] = c_26;
                    var c_27 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_28 = length;
                    length = _unary__edvuaz_28 + 1 | 0;
                    chars[_unary__edvuaz_28] = c_27;
                  } else {
                    var c_28 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_29 = length;
                    length = _unary__edvuaz_29 + 1 | 0;
                    chars[_unary__edvuaz_29] = c_28;
                  }
                } else if (codePoint_1 < 65536) {
                  if (!(65533 === 65533)) {
                    var c_29 = numberToChar((65533 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_30 = length;
                    length = _unary__edvuaz_30 + 1 | 0;
                    chars[_unary__edvuaz_30] = c_29;
                    var c_30 = numberToChar((65533 & 1023) + 56320 | 0);
                    var _unary__edvuaz_31 = length;
                    length = _unary__edvuaz_31 + 1 | 0;
                    chars[_unary__edvuaz_31] = c_30;
                  } else {
                    var c_31 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_32 = length;
                    length = _unary__edvuaz_32 + 1 | 0;
                    chars[_unary__edvuaz_32] = c_31;
                  }
                } else {
                  if (!(codePoint_1 === 65533)) {
                    var c_32 = numberToChar((codePoint_1 >>> 10 | 0) + 55232 | 0);
                    var _unary__edvuaz_33 = length;
                    length = _unary__edvuaz_33 + 1 | 0;
                    chars[_unary__edvuaz_33] = c_32;
                    var c_33 = numberToChar((codePoint_1 & 1023) + 56320 | 0);
                    var _unary__edvuaz_34 = length;
                    length = _unary__edvuaz_34 + 1 | 0;
                    chars[_unary__edvuaz_34] = c_33;
                  } else {
                    var c_34 = Char$__init__impl__fq95zl(65533);
                    var _unary__edvuaz_35 = length;
                    length = _unary__edvuaz_35 + 1 | 0;
                    chars[_unary__edvuaz_35] = c_34;
                  }
                }
                tmp$ret$36 = 4;
              }
              index = tmp_2 + tmp$ret$36 | 0;
            } else {
              var c_35 = Char$__init__impl__fq95zl(65533);
              var _unary__edvuaz_36 = length;
              length = _unary__edvuaz_36 + 1 | 0;
              chars[_unary__edvuaz_36] = c_35;
              index = index + 1 | 0;
            }
          }
        }
      }
    }
    return concatToString(chars, 0, length);
  }
  function get_SegmentReadContextImpl() {
    _init_properties_UnsafeBufferOperations_kt__xw75gy();
    return SegmentReadContextImpl;
  }
  var SegmentReadContextImpl;
  function get_SegmentWriteContextImpl() {
    _init_properties_UnsafeBufferOperations_kt__xw75gy();
    return SegmentWriteContextImpl;
  }
  var SegmentWriteContextImpl;
  var BufferIterationContextImpl;
  var UnsafeBufferOperations$instance;
  function UnsafeBufferOperations() {
  }
  function SegmentReadContextImpl$1() {
  }
  protoOf(SegmentReadContextImpl$1).x1n = function (segment, offset) {
    return segment.w1m(offset);
  };
  function SegmentWriteContextImpl$1() {
  }
  protoOf(SegmentWriteContextImpl$1).x1o = function (segment, offset, value) {
    segment.q1o(offset, value);
  };
  protoOf(SegmentWriteContextImpl$1).w1o = function (segment, offset, b0, b1) {
    segment.r1o(offset, b0, b1);
  };
  protoOf(SegmentWriteContextImpl$1).v1o = function (segment, offset, b0, b1, b2) {
    segment.s1o(offset, b0, b1, b2);
  };
  protoOf(SegmentWriteContextImpl$1).u1o = function (segment, offset, b0, b1, b2, b3) {
    segment.t1o(offset, b0, b1, b2, b3);
  };
  function BufferIterationContextImpl$1() {
  }
  protoOf(BufferIterationContextImpl$1).x1n = function (segment, offset) {
    return get_SegmentReadContextImpl().x1n(segment, offset);
  };
  var properties_initialized_UnsafeBufferOperations_kt_2xfgoc;
  function _init_properties_UnsafeBufferOperations_kt__xw75gy() {
    var state = properties_initialized_UnsafeBufferOperations_kt_2xfgoc;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_UnsafeBufferOperations_kt_2xfgoc = 0;
    try {
      SegmentReadContextImpl = new SegmentReadContextImpl$1();
      SegmentWriteContextImpl = new SegmentWriteContextImpl$1();
      BufferIterationContextImpl = new BufferIterationContextImpl$1();
    } catch ($p) {
      var reason = $p;
      properties_initialized_UnsafeBufferOperations_kt_2xfgoc = 2;
      staticInitializationFailure(reason);
    }
  }
  function IOException$IOException_init_$Init$($this) {
    Exception$Exception_init_$Init$($this);
    IOException.call($this);
    return $this;
  }
  function IOException$IOException_init_$Create$() {
    var tmp = IOException$IOException_init_$Init$(objectCreate(protoOf(IOException)));
    captureStack(tmp, IOException$IOException_init_$Create$);
    return tmp;
  }
  function IOException$IOException_init_$Init$_0(message, $this) {
    Exception$Exception_init_$Init$_0(message, $this);
    IOException.call($this);
    return $this;
  }
  function IOException$IOException_init_$Create$_0(message) {
    var tmp = IOException$IOException_init_$Init$_0(message, objectCreate(protoOf(IOException)));
    captureStack(tmp, IOException$IOException_init_$Create$_0);
    return tmp;
  }
  function IOException$IOException_init_$Init$_1(message, cause, $this) {
    Exception$Exception_init_$Init$_1(message, cause, $this);
    IOException.call($this);
    return $this;
  }
  function IOException$IOException_init_$Create$_1(message, cause) {
    var tmp = IOException$IOException_init_$Init$_1(message, cause, objectCreate(protoOf(IOException)));
    captureStack(tmp, IOException$IOException_init_$Create$_1);
    return tmp;
  }
  function IOException() {
    captureStack(this, IOException);
  }
  function EOFException$EOFException_init_$Init$($this) {
    IOException$IOException_init_$Init$($this);
    EOFException.call($this);
    return $this;
  }
  function EOFException$EOFException_init_$Create$() {
    var tmp = EOFException$EOFException_init_$Init$(objectCreate(protoOf(EOFException)));
    captureStack(tmp, EOFException$EOFException_init_$Create$);
    return tmp;
  }
  function EOFException$EOFException_init_$Init$_0(message, $this) {
    IOException$IOException_init_$Init$_0(message, $this);
    EOFException.call($this);
    return $this;
  }
  function EOFException$EOFException_init_$Create$_0(message) {
    var tmp = EOFException$EOFException_init_$Init$_0(message, objectCreate(protoOf(EOFException)));
    captureStack(tmp, EOFException$EOFException_init_$Create$_0);
    return tmp;
  }
  function EOFException() {
    captureStack(this, EOFException);
  }
  var SegmentPool$instance;
  function SegmentPool() {
    this.g1n_1 = 0;
    this.h1n_1 = 0;
  }
  protoOf(SegmentPool).i1n = function () {
    return Segment$Companion$instance.l1o();
  };
  protoOf(SegmentPool).y1n = function (segment) {
  };
  protoOf(SegmentPool).n1o = function () {
    return AlwaysSharedCopyTracker$getInstance();
  };
  //region block: post-declaration
  protoOf(Buffer).m1n = write$default;
  //endregion
  //region block: init
  properties_initialized__Util_kt_67kc5b = 1;
  Segment$Companion$instance = new Segment$Companion();
  UnsafeBufferOperations$instance = new UnsafeBufferOperations();
  properties_initialized_UnsafeBufferOperations_kt_2xfgoc = 1;
  SegmentPool$instance = new SegmentPool();
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = EOFException$EOFException_init_$Create$_0;
  _.$_$.b = IOException$IOException_init_$Init$_0;
  _.$_$.c = IOException$IOException_init_$Create$_0;
  _.$_$.d = IOException$IOException_init_$Init$_1;
  _.$_$.e = IOException$IOException_init_$Create$_1;
  _.$_$.f = Buffer;
  _.$_$.g = IOException;
  _.$_$.h = Source;
  _.$_$.i = indexOf_1;
  _.$_$.j = readByteArray_0;
  _.$_$.k = readByteArray;
  _.$_$.l = readByteString;
  _.$_$.m = readString_1;
  _.$_$.n = readString;
  _.$_$.o = readString_0;
  _.$_$.p = writeString;
  //endregion
  return _;
}));

//# sourceMappingURL=kotlinx-io-kotlinx-io-core.js.map
