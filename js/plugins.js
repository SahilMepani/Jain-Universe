/*! PhotoSwipe - v4.1.3 - 2019-01-08
* http://photoswipe.com
* Copyright (c) 2019 Dmitry Semenov; */
!function ( a, b ) {"function" == typeof define && define.amd ? define( b ) : "object" == typeof exports ? module.exports = b() : a.PhotoSwipe = b()}( this, function () {"use strict"; var a = function ( a, b, c, d ) {var e = {features: null, bind: function ( a, b, c, d ) {var e = ( d ? "remove" : "add" ) + "EventListener"; b = b.split( " " ); for ( var f = 0; f < b.length; f++ )b[ f ] && a[ e ]( b[ f ], c, !1 )}, isArray: function ( a ) {return a instanceof Array}, createEl: function ( a, b ) {var c = document.createElement( b || "div" ); return a && ( c.className = a ), c}, getScrollY: function () {var a = window.pageYOffset; return void 0 !== a ? a : document.documentElement.scrollTop}, unbind: function ( a, b, c ) {e.bind( a, b, c, !0 )}, removeClass: function ( a, b ) {var c = new RegExp( "(\\s|^)" + b + "(\\s|$)" ); a.className = a.className.replace( c, " " ).replace( /^\s\s*/, "" ).replace( /\s\s*$/, "" )}, addClass: function ( a, b ) {e.hasClass( a, b ) || ( a.className += ( a.className ? " " : "" ) + b )}, hasClass: function ( a, b ) {return a.className && new RegExp( "(^|\\s)" + b + "(\\s|$)" ).test( a.className )}, getChildByClass: function ( a, b ) {for ( var c = a.firstChild; c; ) {if ( e.hasClass( c, b ) ) return c; c = c.nextSibling} }, arraySearch: function ( a, b, c ) {for ( var d = a.length; d--; )if ( a[ d ][ c ] === b ) return d; return -1}, extend: function ( a, b, c ) {for ( var d in b ) if ( b.hasOwnProperty( d ) ) {if ( c && a.hasOwnProperty( d ) ) continue; a[ d ] = b[ d ]} }, easing: {sine: {out: function ( a ) {return Math.sin( a * ( Math.PI / 2 ) )}, inOut: function ( a ) {return -( Math.cos( Math.PI * a ) - 1 ) / 2}}, cubic: {out: function ( a ) {return --a * a * a + 1}}}, detectFeatures: function () {if ( e.features ) return e.features; var a = e.createEl(), b = a.style, c = "", d = {}; if ( d.oldIE = document.all && !document.addEventListener, d.touch = "ontouchstart" in window, window.requestAnimationFrame && ( d.raf = window.requestAnimationFrame, d.caf = window.cancelAnimationFrame ), d.pointerEvent = !!window.PointerEvent || navigator.msPointerEnabled, !d.pointerEvent ) {var f = navigator.userAgent; if ( /iP(hone|od)/.test( navigator.platform ) ) {var g = navigator.appVersion.match( /OS (\d+)_(\d+)_?(\d+)?/ ); g && g.length > 0 && ( g = parseInt( g[ 1 ], 10 ), g >= 1 && g < 8 && ( d.isOldIOSPhone = !0 ) )} var h = f.match( /Android\s([0-9\.]*)/ ), i = h ? h[ 1 ] : 0; i = parseFloat( i ), i >= 1 && ( i < 4.4 && ( d.isOldAndroid = !0 ), d.androidVersion = i ), d.isMobileOpera = /opera mini|opera mobi/i.test( f )} for ( var j, k, l = [ "transform", "perspective", "animationName" ], m = [ "", "webkit", "Moz", "ms", "O" ], n = 0; n < 4; n++ ) {c = m[ n ]; for ( var o = 0; o < 3; o++ )j = l[ o ], k = c + ( c ? j.charAt( 0 ).toUpperCase() + j.slice( 1 ) : j ), !d[ j ] && k in b && ( d[ j ] = k ); c && !d.raf && ( c = c.toLowerCase(), d.raf = window[ c + "RequestAnimationFrame" ], d.raf && ( d.caf = window[ c + "CancelAnimationFrame" ] || window[ c + "CancelRequestAnimationFrame" ] ) )} if ( !d.raf ) {var p = 0; d.raf = function ( a ) {var b = ( new Date ).getTime(), c = Math.max( 0, 16 - ( b - p ) ), d = window.setTimeout( function () {a( b + c )}, c ); return p = b + c, d}, d.caf = function ( a ) {clearTimeout( a )}} return d.svg = !!document.createElementNS && !!document.createElementNS( "http://www.w3.org/2000/svg", "svg" ).createSVGRect, e.features = d, d}}; e.detectFeatures(), e.features.oldIE && ( e.bind = function ( a, b, c, d ) {b = b.split( " " ); for ( var e, f = ( d ? "detach" : "attach" ) + "Event", g = function () {c.handleEvent.call( c )}, h = 0; h < b.length; h++ )if ( e = b[ h ] ) if ( "object" == typeof c && c.handleEvent ) {if ( d ) {if ( !c[ "oldIE" + e ] ) return !1} else c[ "oldIE" + e ] = g; a[ f ]( "on" + e, c[ "oldIE" + e ] )} else a[ f ]( "on" + e, c )} ); var f = this, g = 25, h = 3, i = {allowPanToNext: !0, spacing: .12, bgOpacity: 1, mouseUsed: !1, loop: !0, pinchToClose: !0, closeOnScroll: !0, closeOnVerticalDrag: !0, verticalDragRange: .75, hideAnimationDuration: 333, showAnimationDuration: 333, showHideOpacity: !1, focus: !0, escKey: !0, arrowKeys: !0, mainScrollEndFriction: .35, panEndFriction: .35, isClickableElement: function ( a ) {return "A" === a.tagName}, getDoubleTapZoom: function ( a, b ) {return a ? 1 : b.initialZoomLevel < .7 ? 1 : 1.33}, maxSpreadZoom: 1.33, modal: !0, scaleMode: "fit"}; e.extend( i, d ); var j, k, l, m, n, o, p, q, r, s, t, u, v, w, x, y, z, A, B, C, D, E, F, G, H, I, J, K, L, M, N, O, P, Q, R, S, T, U, V, W, X, Y, Z, $, _, aa, ba, ca, da, ea, fa, ga, ha, ia, ja, ka, la, ma = function () {return {x: 0, y: 0}}, na = ma(), oa = ma(), pa = ma(), qa = {}, ra = 0, sa = {}, ta = ma(), ua = 0, va = !0, wa = [], xa = {}, ya = !1, za = function ( a, b ) {e.extend( f, b.publicMethods ), wa.push( a )}, Aa = function ( a ) {var b = ac(); return a > b - 1 ? a - b : a < 0 ? b + a : a}, Ba = {}, Ca = function ( a, b ) {return Ba[ a ] || ( Ba[ a ] = [] ), Ba[ a ].push( b )}, Da = function ( a ) {var b = Ba[ a ]; if ( b ) {var c = Array.prototype.slice.call( arguments ); c.shift(); for ( var d = 0; d < b.length; d++ )b[ d ].apply( f, c )} }, Ea = function () {return ( new Date ).getTime()}, Fa = function ( a ) {ja = a, f.bg.style.opacity = a * i.bgOpacity}, Ga = function ( a, b, c, d, e ) {( !ya || e && e !== f.currItem ) && ( d /= e ? e.fitRatio : f.currItem.fitRatio ), a[ E ] = u + b + "px, " + c + "px" + v + " scale(" + d + ")"}, Ha = function ( a ) {ea && ( a && ( s > f.currItem.fitRatio ? ya || ( mc( f.currItem, !1, !0 ), ya = !0 ) : ya && ( mc( f.currItem ), ya = !1 ) ), Ga( ea, pa.x, pa.y, s ) )}, Ia = function ( a ) {a.container && Ga( a.container.style, a.initialPosition.x, a.initialPosition.y, a.initialZoomLevel, a )}, Ja = function ( a, b ) {b[ E ] = u + a + "px, 0px" + v}, Ka = function ( a, b ) {if ( !i.loop && b ) {var c = m + ( ta.x * ra - a ) / ta.x, d = Math.round( a - tb.x ); ( c < 0 && d > 0 || c >= ac() - 1 && d < 0 ) && ( a = tb.x + d * i.mainScrollEndFriction )} tb.x = a, Ja( a, n )}, La = function ( a, b ) {var c = ub[ a ] - sa[ a ]; return oa[ a ] + na[ a ] + c - c * ( b / t )}, Ma = function ( a, b ) {a.x = b.x, a.y = b.y, b.id && ( a.id = b.id )}, Na = function ( a ) {a.x = Math.round( a.x ), a.y = Math.round( a.y )}, Oa = null, Pa = function () {Oa && ( e.unbind( document, "mousemove", Pa ), e.addClass( a, "pswp--has_mouse" ), i.mouseUsed = !0, Da( "mouseUsed" ) ), Oa = setTimeout( function () {Oa = null}, 100 )}, Qa = function () {e.bind( document, "keydown", f ), N.transform && e.bind( f.scrollWrap, "click", f ), i.mouseUsed || e.bind( document, "mousemove", Pa ), e.bind( window, "resize scroll orientationchange", f ), Da( "bindEvents" )}, Ra = function () {e.unbind( window, "resize scroll orientationchange", f ), e.unbind( window, "scroll", r.scroll ), e.unbind( document, "keydown", f ), e.unbind( document, "mousemove", Pa ), N.transform && e.unbind( f.scrollWrap, "click", f ), V && e.unbind( window, p, f ), clearTimeout( O ), Da( "unbindEvents" )}, Sa = function ( a, b ) {var c = ic( f.currItem, qa, a ); return b && ( da = c ), c}, Ta = function ( a ) {return a || ( a = f.currItem ), a.initialZoomLevel}, Ua = function ( a ) {return a || ( a = f.currItem ), a.w > 0 ? i.maxSpreadZoom : 1}, Va = function ( a, b, c, d ) {return d === f.currItem.initialZoomLevel ? ( c[ a ] = f.currItem.initialPosition[ a ], !0 ) : ( c[ a ] = La( a, d ), c[ a ] > b.min[ a ] ? ( c[ a ] = b.min[ a ], !0 ) : c[ a ] < b.max[ a ] && ( c[ a ] = b.max[ a ], !0 ) )}, Wa = function () {if ( E ) {var b = N.perspective && !G; return u = "translate" + ( b ? "3d(" : "(" ), void ( v = N.perspective ? ", 0px)" : ")" )} E = "left", e.addClass( a, "pswp--ie" ), Ja = function ( a, b ) {b.left = a + "px"}, Ia = function ( a ) {var b = a.fitRatio > 1 ? 1 : a.fitRatio, c = a.container.style, d = b * a.w, e = b * a.h; c.width = d + "px", c.height = e + "px", c.left = a.initialPosition.x + "px", c.top = a.initialPosition.y + "px"}, Ha = function () {if ( ea ) {var a = ea, b = f.currItem, c = b.fitRatio > 1 ? 1 : b.fitRatio, d = c * b.w, e = c * b.h; a.width = d + "px", a.height = e + "px", a.left = pa.x + "px", a.top = pa.y + "px"} }}, Xa = function ( a ) {var b = ""; i.escKey && 27 === a.keyCode ? b = "close" : i.arrowKeys && ( 37 === a.keyCode ? b = "prev" : 39 === a.keyCode && ( b = "next" ) ), b && ( a.ctrlKey || a.altKey || a.shiftKey || a.metaKey || ( a.preventDefault ? a.preventDefault() : a.returnValue = !1, f[ b ]() ) )}, Ya = function ( a ) {a && ( Y || X || fa || T ) && ( a.preventDefault(), a.stopPropagation() )}, Za = function () {f.setScrollOffset( 0, e.getScrollY() )}, $a = {}, _a = 0, ab = function ( a ) {$a[ a ] && ( $a[ a ].raf && I( $a[ a ].raf ), _a--, delete $a[ a ] )}, bb = function ( a ) {$a[ a ] && ab( a ), $a[ a ] || ( _a++, $a[ a ] = {} )}, cb = function () {for ( var a in $a ) $a.hasOwnProperty( a ) && ab( a )}, db = function ( a, b, c, d, e, f, g ) {var h, i = Ea(); bb( a ); var j = function () {if ( $a[ a ] ) {if ( h = Ea() - i, h >= d ) return ab( a ), f( c ), void ( g && g() ); f( ( c - b ) * e( h / d ) + b ), $a[ a ].raf = H( j )} }; j()}, eb = {shout: Da, listen: Ca, viewportSize: qa, options: i, isMainScrollAnimating: function () {return fa}, getZoomLevel: function () {return s}, getCurrentIndex: function () {return m}, isDragging: function () {return V}, isZooming: function () {return aa}, setScrollOffset: function ( a, b ) {sa.x = a, M = sa.y = b, Da( "updateScrollOffset", sa )}, applyZoomPan: function ( a, b, c, d ) {pa.x = b, pa.y = c, s = a, Ha( d )}, init: function () {if ( !j && !k ) {var c; f.framework = e, f.template = a, f.bg = e.getChildByClass( a, "pswp__bg" ), J = a.className, j = !0, N = e.detectFeatures(), H = N.raf, I = N.caf, E = N.transform, L = N.oldIE, f.scrollWrap = e.getChildByClass( a, "pswp__scroll-wrap" ), f.container = e.getChildByClass( f.scrollWrap, "pswp__container" ), n = f.container.style, f.itemHolders = y = [ {el: f.container.children[ 0 ], wrap: 0, index: -1}, {el: f.container.children[ 1 ], wrap: 0, index: -1}, {el: f.container.children[ 2 ], wrap: 0, index: -1} ], y[ 0 ].el.style.display = y[ 2 ].el.style.display = "none", Wa(), r = {resize: f.updateSize, orientationchange: function () {clearTimeout( O ), O = setTimeout( function () {qa.x !== f.scrollWrap.clientWidth && f.updateSize()}, 500 )}, scroll: Za, keydown: Xa, click: Ya}; var d = N.isOldIOSPhone || N.isOldAndroid || N.isMobileOpera; for ( N.animationName && N.transform && !d || ( i.showAnimationDuration = i.hideAnimationDuration = 0 ), c = 0; c < wa.length; c++ )f[ "init" + wa[ c ] ](); if ( b ) {var g = f.ui = new b( f, e ); g.init()} Da( "firstUpdate" ), m = m || i.index || 0, ( isNaN( m ) || m < 0 || m >= ac() ) && ( m = 0 ), f.currItem = _b( m ), ( N.isOldIOSPhone || N.isOldAndroid ) && ( va = !1 ), a.setAttribute( "aria-hidden", "false" ), i.modal && ( va ? a.style.position = "fixed" : ( a.style.position = "absolute", a.style.top = e.getScrollY() + "px" ) ), void 0 === M && ( Da( "initialLayout" ), M = K = e.getScrollY() ); var l = "pswp--open "; for ( i.mainClass && ( l += i.mainClass + " " ), i.showHideOpacity && ( l += "pswp--animate_opacity " ), l += G ? "pswp--touch" : "pswp--notouch", l += N.animationName ? " pswp--css_animation" : "", l += N.svg ? " pswp--svg" : "", e.addClass( a, l ), f.updateSize(), o = -1, ua = null, c = 0; c < h; c++ )Ja( ( c + o ) * ta.x, y[ c ].el.style ); L || e.bind( f.scrollWrap, q, f ), Ca( "initialZoomInEnd", function () {f.setContent( y[ 0 ], m - 1 ), f.setContent( y[ 2 ], m + 1 ), y[ 0 ].el.style.display = y[ 2 ].el.style.display = "block", i.focus && a.focus(), Qa()} ), f.setContent( y[ 1 ], m ), f.updateCurrItem(), Da( "afterInit" ), va || ( w = setInterval( function () {_a || V || aa || s !== f.currItem.initialZoomLevel || f.updateSize()}, 1e3 ) ), e.addClass( a, "pswp--visible" )} }, close: function () {j && ( j = !1, k = !0, Da( "close" ), Ra(), cc( f.currItem, null, !0, f.destroy ) )}, destroy: function () {Da( "destroy" ), Xb && clearTimeout( Xb ), a.setAttribute( "aria-hidden", "true" ), a.className = J, w && clearInterval( w ), e.unbind( f.scrollWrap, q, f ), e.unbind( window, "scroll", f ), zb(), cb(), Ba = null}, panTo: function ( a, b, c ) {c || ( a > da.min.x ? a = da.min.x : a < da.max.x && ( a = da.max.x ), b > da.min.y ? b = da.min.y : b < da.max.y && ( b = da.max.y ) ), pa.x = a, pa.y = b, Ha()}, handleEvent: function ( a ) {a = a || window.event, r[ a.type ] && r[ a.type ]( a )}, goTo: function ( a ) {a = Aa( a ); var b = a - m; ua = b, m = a, f.currItem = _b( m ), ra -= b, Ka( ta.x * ra ), cb(), fa = !1, f.updateCurrItem()}, next: function () {f.goTo( m + 1 )}, prev: function () {f.goTo( m - 1 )}, updateCurrZoomItem: function ( a ) {if ( a && Da( "beforeChange", 0 ), y[ 1 ].el.children.length ) {var b = y[ 1 ].el.children[ 0 ]; ea = e.hasClass( b, "pswp__zoom-wrap" ) ? b.style : null} else ea = null; da = f.currItem.bounds, t = s = f.currItem.initialZoomLevel, pa.x = da.center.x, pa.y = da.center.y, a && Da( "afterChange" )}, invalidateCurrItems: function () {x = !0; for ( var a = 0; a < h; a++ )y[ a ].item && ( y[ a ].item.needsUpdate = !0 )}, updateCurrItem: function ( a ) {if ( 0 !== ua ) {var b, c = Math.abs( ua ); if ( !( a && c < 2 ) ) {f.currItem = _b( m ), ya = !1, Da( "beforeChange", ua ), c >= h && ( o += ua + ( ua > 0 ? -h : h ), c = h ); for ( var d = 0; d < c; d++ )ua > 0 ? ( b = y.shift(), y[ h - 1 ] = b, o++, Ja( ( o + 2 ) * ta.x, b.el.style ), f.setContent( b, m - c + d + 1 + 1 ) ) : ( b = y.pop(), y.unshift( b ), o--, Ja( o * ta.x, b.el.style ), f.setContent( b, m + c - d - 1 - 1 ) ); if ( ea && 1 === Math.abs( ua ) ) {var e = _b( z ); e.initialZoomLevel !== s && ( ic( e, qa ), mc( e ), Ia( e ) )} ua = 0, f.updateCurrZoomItem(), z = m, Da( "afterChange" )} } }, updateSize: function ( b ) {if ( !va && i.modal ) {var c = e.getScrollY(); if ( M !== c && ( a.style.top = c + "px", M = c ), !b && xa.x === window.innerWidth && xa.y === window.innerHeight ) return; xa.x = window.innerWidth, xa.y = window.innerHeight, a.style.height = xa.y + "px"} if ( qa.x = f.scrollWrap.clientWidth, qa.y = f.scrollWrap.clientHeight, Za(), ta.x = qa.x + Math.round( qa.x * i.spacing ), ta.y = qa.y, Ka( ta.x * ra ), Da( "beforeResize" ), void 0 !== o ) {for ( var d, g, j, k = 0; k < h; k++ )d = y[ k ], Ja( ( k + o ) * ta.x, d.el.style ), j = m + k - 1, i.loop && ac() > 2 && ( j = Aa( j ) ), g = _b( j ), g && ( x || g.needsUpdate || !g.bounds ) ? ( f.cleanSlide( g ), f.setContent( d, j ), 1 === k && ( f.currItem = g, f.updateCurrZoomItem( !0 ) ), g.needsUpdate = !1 ) : d.index === -1 && j >= 0 && f.setContent( d, j ), g && g.container && ( ic( g, qa ), mc( g ), Ia( g ) ); x = !1} t = s = f.currItem.initialZoomLevel, da = f.currItem.bounds, da && ( pa.x = da.center.x, pa.y = da.center.y, Ha( !0 ) ), Da( "resize" )}, zoomTo: function ( a, b, c, d, f ) {b && ( t = s, ub.x = Math.abs( b.x ) - pa.x, ub.y = Math.abs( b.y ) - pa.y, Ma( oa, pa ) ); var g = Sa( a, !1 ), h = {}; Va( "x", g, h, a ), Va( "y", g, h, a ); var i = s, j = {x: pa.x, y: pa.y}; Na( h ); var k = function ( b ) {1 === b ? ( s = a, pa.x = h.x, pa.y = h.y ) : ( s = ( a - i ) * b + i, pa.x = ( h.x - j.x ) * b + j.x, pa.y = ( h.y - j.y ) * b + j.y ), f && f( b ), Ha( 1 === b )}; c ? db( "customZoomTo", 0, 1, c, d || e.easing.sine.inOut, k ) : k( 1 )}}, fb = 30, gb = 10, hb = {}, ib = {}, jb = {}, kb = {}, lb = {}, mb = [], nb = {}, ob = [], pb = {}, qb = 0, rb = ma(), sb = 0, tb = ma(), ub = ma(), vb = ma(), wb = function ( a, b ) {return a.x === b.x && a.y === b.y}, xb = function ( a, b ) {return Math.abs( a.x - b.x ) < g && Math.abs( a.y - b.y ) < g}, yb = function ( a, b ) {return pb.x = Math.abs( a.x - b.x ), pb.y = Math.abs( a.y - b.y ), Math.sqrt( pb.x * pb.x + pb.y * pb.y )}, zb = function () {Z && ( I( Z ), Z = null )}, Ab = function () {V && ( Z = H( Ab ), Qb() )}, Bb = function () {return !( "fit" === i.scaleMode && s === f.currItem.initialZoomLevel )}, Cb = function ( a, b ) {return !( !a || a === document ) && ( !( a.getAttribute( "class" ) && a.getAttribute( "class" ).indexOf( "pswp__scroll-wrap" ) > -1 ) && ( b( a ) ? a : Cb( a.parentNode, b ) ) )}, Db = {}, Eb = function ( a, b ) {return Db.prevent = !Cb( a.target, i.isClickableElement ), Da( "preventDragEvent", a, b, Db ), Db.prevent}, Fb = function ( a, b ) {return b.x = a.pageX, b.y = a.pageY, b.id = a.identifier, b}, Gb = function ( a, b, c ) {c.x = .5 * ( a.x + b.x ), c.y = .5 * ( a.y + b.y )}, Hb = function ( a, b, c ) {if ( a - Q > 50 ) {var d = ob.length > 2 ? ob.shift() : {}; d.x = b, d.y = c, ob.push( d ), Q = a} }, Ib = function () {var a = pa.y - f.currItem.initialPosition.y; return 1 - Math.abs( a / ( qa.y / 2 ) )}, Jb = {}, Kb = {}, Lb = [], Mb = function ( a ) {for ( ; Lb.length > 0; )Lb.pop(); return F ? ( la = 0, mb.forEach( function ( a ) {0 === la ? Lb[ 0 ] = a : 1 === la && ( Lb[ 1 ] = a ), la++} ) ) : a.type.indexOf( "touch" ) > -1 ? a.touches && a.touches.length > 0 && ( Lb[ 0 ] = Fb( a.touches[ 0 ], Jb ), a.touches.length > 1 && ( Lb[ 1 ] = Fb( a.touches[ 1 ], Kb ) ) ) : ( Jb.x = a.pageX, Jb.y = a.pageY, Jb.id = "", Lb[ 0 ] = Jb ), Lb}, Nb = function ( a, b ) {var c, d, e, g, h = 0, j = pa[ a ] + b[ a ], k = b[ a ] > 0, l = tb.x + b.x, m = tb.x - nb.x; return c = j > da.min[ a ] || j < da.max[ a ] ? i.panEndFriction : 1, j = pa[ a ] + b[ a ] * c, !i.allowPanToNext && s !== f.currItem.initialZoomLevel || ( ea ? "h" !== ga || "x" !== a || X || ( k ? ( j > da.min[ a ] && ( c = i.panEndFriction, h = da.min[ a ] - j, d = da.min[ a ] - oa[ a ] ), ( d <= 0 || m < 0 ) && ac() > 1 ? ( g = l, m < 0 && l > nb.x && ( g = nb.x ) ) : da.min.x !== da.max.x && ( e = j ) ) : ( j < da.max[ a ] && ( c = i.panEndFriction, h = j - da.max[ a ], d = oa[ a ] - da.max[ a ] ), ( d <= 0 || m > 0 ) && ac() > 1 ? ( g = l, m > 0 && l < nb.x && ( g = nb.x ) ) : da.min.x !== da.max.x && ( e = j ) ) ) : g = l, "x" !== a ) ? void ( fa || $ || s > f.currItem.fitRatio && ( pa[ a ] += b[ a ] * c ) ) : ( void 0 !== g && ( Ka( g, !0 ), $ = g !== nb.x ), da.min.x !== da.max.x && ( void 0 !== e ? pa.x = e : $ || ( pa.x += b.x * c ) ), void 0 !== g )}, Ob = function ( a ) {if ( !( "mousedown" === a.type && a.button > 0 ) ) {if ( $b ) return void a.preventDefault(); if ( !U || "mousedown" !== a.type ) {if ( Eb( a, !0 ) && a.preventDefault(), Da( "pointerDown" ), F ) {var b = e.arraySearch( mb, a.pointerId, "id" ); b < 0 && ( b = mb.length ), mb[ b ] = {x: a.pageX, y: a.pageY, id: a.pointerId}} var c = Mb( a ), d = c.length; _ = null, cb(), V && 1 !== d || ( V = ha = !0, e.bind( window, p, f ), S = ka = ia = T = $ = Y = W = X = !1, ga = null, Da( "firstTouchStart", c ), Ma( oa, pa ), na.x = na.y = 0, Ma( kb, c[ 0 ] ), Ma( lb, kb ), nb.x = ta.x * ra, ob = [ {x: kb.x, y: kb.y} ], Q = P = Ea(), Sa( s, !0 ), zb(), Ab() ), !aa && d > 1 && !fa && !$ && ( t = s, X = !1, aa = W = !0, na.y = na.x = 0, Ma( oa, pa ), Ma( hb, c[ 0 ] ), Ma( ib, c[ 1 ] ), Gb( hb, ib, vb ), ub.x = Math.abs( vb.x ) - pa.x, ub.y = Math.abs( vb.y ) - pa.y, ba = ca = yb( hb, ib ) )} } }, Pb = function ( a ) {if ( a.preventDefault(), F ) {var b = e.arraySearch( mb, a.pointerId, "id" ); if ( b > -1 ) {var c = mb[ b ]; c.x = a.pageX, c.y = a.pageY} } if ( V ) {var d = Mb( a ); if ( ga || Y || aa ) _ = d; else if ( tb.x !== ta.x * ra ) ga = "h"; else {var f = Math.abs( d[ 0 ].x - kb.x ) - Math.abs( d[ 0 ].y - kb.y ); Math.abs( f ) >= gb && ( ga = f > 0 ? "h" : "v", _ = d )} } }, Qb = function () {if ( _ ) {var a = _.length; if ( 0 !== a ) if ( Ma( hb, _[ 0 ] ), jb.x = hb.x - kb.x, jb.y = hb.y - kb.y, aa && a > 1 ) {if ( kb.x = hb.x, kb.y = hb.y, !jb.x && !jb.y && wb( _[ 1 ], ib ) ) return; Ma( ib, _[ 1 ] ), X || ( X = !0, Da( "zoomGestureStarted" ) ); var b = yb( hb, ib ), c = Vb( b ); c > f.currItem.initialZoomLevel + f.currItem.initialZoomLevel / 15 && ( ka = !0 ); var d = 1, e = Ta(), g = Ua(); if ( c < e ) if ( i.pinchToClose && !ka && t <= f.currItem.initialZoomLevel ) {var h = e - c, j = 1 - h / ( e / 1.2 ); Fa( j ), Da( "onPinchClose", j ), ia = !0} else d = ( e - c ) / e, d > 1 && ( d = 1 ), c = e - d * ( e / 3 ); else c > g && ( d = ( c - g ) / ( 6 * e ), d > 1 && ( d = 1 ), c = g + d * e ); d < 0 && ( d = 0 ), ba = b, Gb( hb, ib, rb ), na.x += rb.x - vb.x, na.y += rb.y - vb.y, Ma( vb, rb ), pa.x = La( "x", c ), pa.y = La( "y", c ), S = c > s, s = c, Ha()} else {if ( !ga ) return; if ( ha && ( ha = !1, Math.abs( jb.x ) >= gb && ( jb.x -= _[ 0 ].x - lb.x ), Math.abs( jb.y ) >= gb && ( jb.y -= _[ 0 ].y - lb.y ) ), kb.x = hb.x, kb.y = hb.y, 0 === jb.x && 0 === jb.y ) return; if ( "v" === ga && i.closeOnVerticalDrag && !Bb() ) {na.y += jb.y, pa.y += jb.y; var k = Ib(); return T = !0, Da( "onVerticalDrag", k ), Fa( k ), void Ha()} Hb( Ea(), hb.x, hb.y ), Y = !0, da = f.currItem.bounds; var l = Nb( "x", jb ); l || ( Nb( "y", jb ), Na( pa ), Ha() )} } }, Rb = function ( a ) {if ( N.isOldAndroid ) {if ( U && "mouseup" === a.type ) return; a.type.indexOf( "touch" ) > -1 && ( clearTimeout( U ), U = setTimeout( function () {U = 0}, 600 ) )} Da( "pointerUp" ), Eb( a, !1 ) && a.preventDefault(); var b; if ( F ) {var c = e.arraySearch( mb, a.pointerId, "id" ); if ( c > -1 ) if ( b = mb.splice( c, 1 )[ 0 ], navigator.msPointerEnabled ) {var d = {4: "mouse", 2: "touch", 3: "pen"}; b.type = d[ a.pointerType ], b.type || ( b.type = a.pointerType || "mouse" )} else b.type = a.pointerType || "mouse"} var g, h = Mb( a ), j = h.length; if ( "mouseup" === a.type && ( j = 0 ), 2 === j ) return _ = null, !0; 1 === j && Ma( lb, h[ 0 ] ), 0 !== j || ga || fa || ( b || ( "mouseup" === a.type ? b = {x: a.pageX, y: a.pageY, type: "mouse"} : a.changedTouches && a.changedTouches[ 0 ] && ( b = {x: a.changedTouches[ 0 ].pageX, y: a.changedTouches[ 0 ].pageY, type: "touch"} ) ), Da( "touchRelease", a, b ) ); var k = -1; if ( 0 === j && ( V = !1, e.unbind( window, p, f ), zb(), aa ? k = 0 : sb !== -1 && ( k = Ea() - sb ) ), sb = 1 === j ? Ea() : -1, g = k !== -1 && k < 150 ? "zoom" : "swipe", aa && j < 2 && ( aa = !1, 1 === j && ( g = "zoomPointerUp" ), Da( "zoomGestureEnded" ) ), _ = null, Y || X || fa || T ) if ( cb(), R || ( R = Sb() ), R.calculateSwipeSpeed( "x" ), T ) {var l = Ib(); if ( l < i.verticalDragRange ) f.close(); else {var m = pa.y, n = ja; db( "verticalDrag", 0, 1, 300, e.easing.cubic.out, function ( a ) {pa.y = ( f.currItem.initialPosition.y - m ) * a + m, Fa( ( 1 - n ) * a + n ), Ha()} ), Da( "onVerticalDrag", 1 )} } else {if ( ( $ || fa ) && 0 === j ) {var o = Ub( g, R ); if ( o ) return; g = "zoomPointerUp"} if ( !fa ) return "swipe" !== g ? void Wb() : void ( !$ && s > f.currItem.fitRatio && Tb( R ) )} }, Sb = function () {var a, b, c = {lastFlickOffset: {}, lastFlickDist: {}, lastFlickSpeed: {}, slowDownRatio: {}, slowDownRatioReverse: {}, speedDecelerationRatio: {}, speedDecelerationRatioAbs: {}, distanceOffset: {}, backAnimDestination: {}, backAnimStarted: {}, calculateSwipeSpeed: function ( d ) {ob.length > 1 ? ( a = Ea() - Q + 50, b = ob[ ob.length - 2 ][ d ] ) : ( a = Ea() - P, b = lb[ d ] ), c.lastFlickOffset[ d ] = kb[ d ] - b, c.lastFlickDist[ d ] = Math.abs( c.lastFlickOffset[ d ] ), c.lastFlickDist[ d ] > 20 ? c.lastFlickSpeed[ d ] = c.lastFlickOffset[ d ] / a : c.lastFlickSpeed[ d ] = 0, Math.abs( c.lastFlickSpeed[ d ] ) < .1 && ( c.lastFlickSpeed[ d ] = 0 ), c.slowDownRatio[ d ] = .95, c.slowDownRatioReverse[ d ] = 1 - c.slowDownRatio[ d ], c.speedDecelerationRatio[ d ] = 1}, calculateOverBoundsAnimOffset: function ( a, b ) {c.backAnimStarted[ a ] || ( pa[ a ] > da.min[ a ] ? c.backAnimDestination[ a ] = da.min[ a ] : pa[ a ] < da.max[ a ] && ( c.backAnimDestination[ a ] = da.max[ a ] ), void 0 !== c.backAnimDestination[ a ] && ( c.slowDownRatio[ a ] = .7, c.slowDownRatioReverse[ a ] = 1 - c.slowDownRatio[ a ], c.speedDecelerationRatioAbs[ a ] < .05 && ( c.lastFlickSpeed[ a ] = 0, c.backAnimStarted[ a ] = !0, db( "bounceZoomPan" + a, pa[ a ], c.backAnimDestination[ a ], b || 300, e.easing.sine.out, function ( b ) {pa[ a ] = b, Ha()} ) ) ) )}, calculateAnimOffset: function ( a ) {c.backAnimStarted[ a ] || ( c.speedDecelerationRatio[ a ] = c.speedDecelerationRatio[ a ] * ( c.slowDownRatio[ a ] + c.slowDownRatioReverse[ a ] - c.slowDownRatioReverse[ a ] * c.timeDiff / 10 ), c.speedDecelerationRatioAbs[ a ] = Math.abs( c.lastFlickSpeed[ a ] * c.speedDecelerationRatio[ a ] ), c.distanceOffset[ a ] = c.lastFlickSpeed[ a ] * c.speedDecelerationRatio[ a ] * c.timeDiff, pa[ a ] += c.distanceOffset[ a ] )}, panAnimLoop: function () {if ( $a.zoomPan && ( $a.zoomPan.raf = H( c.panAnimLoop ), c.now = Ea(), c.timeDiff = c.now - c.lastNow, c.lastNow = c.now, c.calculateAnimOffset( "x" ), c.calculateAnimOffset( "y" ), Ha(), c.calculateOverBoundsAnimOffset( "x" ), c.calculateOverBoundsAnimOffset( "y" ), c.speedDecelerationRatioAbs.x < .05 && c.speedDecelerationRatioAbs.y < .05 ) ) return pa.x = Math.round( pa.x ), pa.y = Math.round( pa.y ), Ha(), void ab( "zoomPan" )}}; return c}, Tb = function ( a ) {return a.calculateSwipeSpeed( "y" ), da = f.currItem.bounds, a.backAnimDestination = {}, a.backAnimStarted = {}, Math.abs( a.lastFlickSpeed.x ) <= .05 && Math.abs( a.lastFlickSpeed.y ) <= .05 ? ( a.speedDecelerationRatioAbs.x = a.speedDecelerationRatioAbs.y = 0, a.calculateOverBoundsAnimOffset( "x" ), a.calculateOverBoundsAnimOffset( "y" ), !0 ) : ( bb( "zoomPan" ), a.lastNow = Ea(), void a.panAnimLoop() )}, Ub = function ( a, b ) {var c; fa || ( qb = m ); var d; if ( "swipe" === a ) {var g = kb.x - lb.x, h = b.lastFlickDist.x < 10; g > fb && ( h || b.lastFlickOffset.x > 20 ) ? d = -1 : g < -fb && ( h || b.lastFlickOffset.x < -20 ) && ( d = 1 )} var j; d && ( m += d, m < 0 ? ( m = i.loop ? ac() - 1 : 0, j = !0 ) : m >= ac() && ( m = i.loop ? 0 : ac() - 1, j = !0 ), j && !i.loop || ( ua += d, ra -= d, c = !0 ) ); var k, l = ta.x * ra, n = Math.abs( l - tb.x ); return c || l > tb.x == b.lastFlickSpeed.x > 0 ? ( k = Math.abs( b.lastFlickSpeed.x ) > 0 ? n / Math.abs( b.lastFlickSpeed.x ) : 333, k = Math.min( k, 400 ), k = Math.max( k, 250 ) ) : k = 333, qb === m && ( c = !1 ), fa = !0, Da( "mainScrollAnimStart" ), db( "mainScroll", tb.x, l, k, e.easing.cubic.out, Ka, function () {cb(), fa = !1, qb = -1, ( c || qb !== m ) && f.updateCurrItem(), Da( "mainScrollAnimComplete" )} ), c && f.updateCurrItem( !0 ), c}, Vb = function ( a ) {return 1 / ca * a * t}, Wb = function () {var a = s, b = Ta(), c = Ua(); s < b ? a = b : s > c && ( a = c ); var d, g = 1, h = ja; return ia && !S && !ka && s < b ? ( f.close(), !0 ) : ( ia && ( d = function ( a ) {Fa( ( g - h ) * a + h )} ), f.zoomTo( a, 0, 200, e.easing.cubic.out, d ), !0 )}; za( "Gestures", {publicMethods: {initGestures: function () {var a = function ( a, b, c, d, e ) {A = a + b, B = a + c, C = a + d, D = e ? a + e : ""}; F = N.pointerEvent, F && N.touch && ( N.touch = !1 ), F ? navigator.msPointerEnabled ? a( "MSPointer", "Down", "Move", "Up", "Cancel" ) : a( "pointer", "down", "move", "up", "cancel" ) : N.touch ? ( a( "touch", "start", "move", "end", "cancel" ), G = !0 ) : a( "mouse", "down", "move", "up" ), p = B + " " + C + " " + D, q = A, F && !G && ( G = navigator.maxTouchPoints > 1 || navigator.msMaxTouchPoints > 1 ), f.likelyTouchDevice = G, r[ A ] = Ob, r[ B ] = Pb, r[ C ] = Rb, D && ( r[ D ] = r[ C ] ), N.touch && ( q += " mousedown", p += " mousemove mouseup", r.mousedown = r[ A ], r.mousemove = r[ B ], r.mouseup = r[ C ] ), G || ( i.allowPanToNext = !1 )}}} ); var Xb, Yb, Zb, $b, _b, ac, bc, cc = function ( b, c, d, g ) {Xb && clearTimeout( Xb ), $b = !0, Zb = !0; var h; b.initialLayout ? ( h = b.initialLayout, b.initialLayout = null ) : h = i.getThumbBoundsFn && i.getThumbBoundsFn( m ); var j = d ? i.hideAnimationDuration : i.showAnimationDuration, k = function () {ab( "initialZoom" ), d ? ( f.template.removeAttribute( "style" ), f.bg.removeAttribute( "style" ) ) : ( Fa( 1 ), c && ( c.style.display = "block" ), e.addClass( a, "pswp--animated-in" ), Da( "initialZoom" + ( d ? "OutEnd" : "InEnd" ) ) ), g && g(), $b = !1}; if ( !j || !h || void 0 === h.x ) return Da( "initialZoom" + ( d ? "Out" : "In" ) ), s = b.initialZoomLevel, Ma( pa, b.initialPosition ), Ha(), a.style.opacity = d ? 0 : 1, Fa( 1 ), void ( j ? setTimeout( function () {k()}, j ) : k() ); var n = function () {var c = l, g = !f.currItem.src || f.currItem.loadError || i.showHideOpacity; b.miniImg && ( b.miniImg.style.webkitBackfaceVisibility = "hidden" ), d || ( s = h.w / b.w, pa.x = h.x, pa.y = h.y - K, f[ g ? "template" : "bg" ].style.opacity = .001, Ha() ), bb( "initialZoom" ), d && !c && e.removeClass( a, "pswp--animated-in" ), g && ( d ? e[ ( c ? "remove" : "add" ) + "Class" ]( a, "pswp--animate_opacity" ) : setTimeout( function () {e.addClass( a, "pswp--animate_opacity" )}, 30 ) ), Xb = setTimeout( function () {if ( Da( "initialZoom" + ( d ? "Out" : "In" ) ), d ) {var f = h.w / b.w, i = {x: pa.x, y: pa.y}, l = s, m = ja, n = function ( b ) {1 === b ? ( s = f, pa.x = h.x, pa.y = h.y - M ) : ( s = ( f - l ) * b + l, pa.x = ( h.x - i.x ) * b + i.x, pa.y = ( h.y - M - i.y ) * b + i.y ), Ha(), g ? a.style.opacity = 1 - b : Fa( m - b * m )}; c ? db( "initialZoom", 0, 1, j, e.easing.cubic.out, n, k ) : ( n( 1 ), Xb = setTimeout( k, j + 20 ) )} else s = b.initialZoomLevel, Ma( pa, b.initialPosition ), Ha(), Fa( 1 ), g ? a.style.opacity = 1 : Fa( 1 ), Xb = setTimeout( k, j + 20 )}, d ? 25 : 90 )}; n()}, dc = {}, ec = [], fc = {index: 0, errorMsg: '<div class="pswp__error-msg"><a href="%url%" target="_blank">The image</a> could not be loaded.</div>', forceProgressiveLoading: !1, preload: [ 1, 1 ], getNumItemsFn: function () {return Yb.length}}, gc = function () {return {center: {x: 0, y: 0}, max: {x: 0, y: 0}, min: {x: 0, y: 0}}}, hc = function ( a, b, c ) {var d = a.bounds; d.center.x = Math.round( ( dc.x - b ) / 2 ), d.center.y = Math.round( ( dc.y - c ) / 2 ) + a.vGap.top, d.max.x = b > dc.x ? Math.round( dc.x - b ) : d.center.x, d.max.y = c > dc.y ? Math.round( dc.y - c ) + a.vGap.top : d.center.y, d.min.x = b > dc.x ? 0 : d.center.x, d.min.y = c > dc.y ? a.vGap.top : d.center.y}, ic = function ( a, b, c ) {if ( a.src && !a.loadError ) {var d = !c; if ( d && ( a.vGap || ( a.vGap = {top: 0, bottom: 0} ), Da( "parseVerticalMargin", a ) ), dc.x = b.x, dc.y = b.y - a.vGap.top - a.vGap.bottom, d ) {var e = dc.x / a.w, f = dc.y / a.h; a.fitRatio = e < f ? e : f; var g = i.scaleMode; "orig" === g ? c = 1 : "fit" === g && ( c = a.fitRatio ), c > 1 && ( c = 1 ), a.initialZoomLevel = c, a.bounds || ( a.bounds = gc() )} if ( !c ) return; return hc( a, a.w * c, a.h * c ), d && c === a.initialZoomLevel && ( a.initialPosition = a.bounds.center ), a.bounds} return a.w = a.h = 0, a.initialZoomLevel = a.fitRatio = 1, a.bounds = gc(), a.initialPosition = a.bounds.center, a.bounds}, jc = function ( a, b, c, d, e, g ) {b.loadError || d && ( b.imageAppended = !0, mc( b, d, b === f.currItem && ya ), c.appendChild( d ), g && setTimeout( function () {b && b.loaded && b.placeholder && ( b.placeholder.style.display = "none", b.placeholder = null )}, 500 ) )}, kc = function ( a ) {a.loading = !0, a.loaded = !1; var b = a.img = e.createEl( "pswp__img", "img" ), c = function () {a.loading = !1, a.loaded = !0, a.loadComplete ? a.loadComplete( a ) : a.img = null, b.onload = b.onerror = null, b = null}; return b.onload = c, b.onerror = function () {a.loadError = !0, c()}, b.src = a.src, b}, lc = function ( a, b ) {if ( a.src && a.loadError && a.container ) return b && ( a.container.innerHTML = "" ), a.container.innerHTML = i.errorMsg.replace( "%url%", a.src ), !0}, mc = function ( a, b, c ) {if ( a.src ) {b || ( b = a.container.lastChild ); var d = c ? a.w : Math.round( a.w * a.fitRatio ), e = c ? a.h : Math.round( a.h * a.fitRatio ); a.placeholder && !a.loaded && ( a.placeholder.style.width = d + "px", a.placeholder.style.height = e + "px" ), b.style.width = d + "px", b.style.height = e + "px"} }, nc = function () {if ( ec.length ) {for ( var a, b = 0; b < ec.length; b++ )a = ec[ b ], a.holder.index === a.index && jc( a.index, a.item, a.baseDiv, a.img, !1, a.clearPlaceholder ); ec = []} }; za( "Controller", {publicMethods: {lazyLoadItem: function ( a ) {a = Aa( a ); var b = _b( a ); b && ( !b.loaded && !b.loading || x ) && ( Da( "gettingData", a, b ), b.src && kc( b ) )}, initController: function () {e.extend( i, fc, !0 ), f.items = Yb = c, _b = f.getItemAt, ac = i.getNumItemsFn, bc = i.loop, ac() < 3 && ( i.loop = !1 ), Ca( "beforeChange", function ( a ) {var b, c = i.preload, d = null === a || a >= 0, e = Math.min( c[ 0 ], ac() ), g = Math.min( c[ 1 ], ac() ); for ( b = 1; b <= ( d ? g : e ); b++ )f.lazyLoadItem( m + b ); for ( b = 1; b <= ( d ? e : g ); b++ )f.lazyLoadItem( m - b )} ), Ca( "initialLayout", function () {f.currItem.initialLayout = i.getThumbBoundsFn && i.getThumbBoundsFn( m )} ), Ca( "mainScrollAnimComplete", nc ), Ca( "initialZoomInEnd", nc ), Ca( "destroy", function () {for ( var a, b = 0; b < Yb.length; b++ )a = Yb[ b ], a.container && ( a.container = null ), a.placeholder && ( a.placeholder = null ), a.img && ( a.img = null ), a.preloader && ( a.preloader = null ), a.loadError && ( a.loaded = a.loadError = !1 ); ec = null} )}, getItemAt: function ( a ) {return a >= 0 && ( void 0 !== Yb[ a ] && Yb[ a ] )}, allowProgressiveImg: function () {return i.forceProgressiveLoading || !G || i.mouseUsed || screen.width > 1200}, setContent: function ( a, b ) {i.loop && ( b = Aa( b ) ); var c = f.getItemAt( a.index ); c && ( c.container = null ); var d, g = f.getItemAt( b ); if ( !g ) return void ( a.el.innerHTML = "" ); Da( "gettingData", b, g ), a.index = b, a.item = g; var h = g.container = e.createEl( "pswp__zoom-wrap" ); if ( !g.src && g.html && ( g.html.tagName ? h.appendChild( g.html ) : h.innerHTML = g.html ), lc( g ), ic( g, qa ), !g.src || g.loadError || g.loaded ) g.src && !g.loadError && ( d = e.createEl( "pswp__img", "img" ), d.style.opacity = 1, d.src = g.src, mc( g, d ), jc( b, g, h, d, !0 ) ); else {if ( g.loadComplete = function ( c ) {if ( j ) {if ( a && a.index === b ) {if ( lc( c, !0 ) ) return c.loadComplete = c.img = null, ic( c, qa ), Ia( c ), void ( a.index === m && f.updateCurrZoomItem() ); c.imageAppended ? !$b && c.placeholder && ( c.placeholder.style.display = "none", c.placeholder = null ) : N.transform && ( fa || $b ) ? ec.push( {item: c, baseDiv: h, img: c.img, index: b, holder: a, clearPlaceholder: !0} ) : jc( b, c, h, c.img, fa || $b, !0 )} c.loadComplete = null, c.img = null, Da( "imageLoadComplete", b, c )} }, e.features.transform ) {var k = "pswp__img pswp__img--placeholder"; k += g.msrc ? "" : " pswp__img--placeholder--blank"; var l = e.createEl( k, g.msrc ? "img" : "" ); g.msrc && ( l.src = g.msrc ), mc( g, l ), h.appendChild( l ), g.placeholder = l} g.loading || kc( g ), f.allowProgressiveImg() && ( !Zb && N.transform ? ec.push( {item: g, baseDiv: h, img: g.img, index: b, holder: a} ) : jc( b, g, h, g.img, !0, !0 ) )} Zb || b !== m ? Ia( g ) : ( ea = h.style, cc( g, d || g.img ) ), a.el.innerHTML = "", a.el.appendChild( h )}, cleanSlide: function ( a ) {a.img && ( a.img.onload = a.img.onerror = null ), a.loaded = a.loading = a.img = a.imageAppended = !1}}} ); var oc, pc = {}, qc = function ( a, b, c ) {var d = document.createEvent( "CustomEvent" ), e = {origEvent: a, target: a.target, releasePoint: b, pointerType: c || "touch"}; d.initCustomEvent( "pswpTap", !0, !0, e ), a.target.dispatchEvent( d )}; za( "Tap", {publicMethods: {initTap: function () {Ca( "firstTouchStart", f.onTapStart ), Ca( "touchRelease", f.onTapRelease ), Ca( "destroy", function () {pc = {}, oc = null} )}, onTapStart: function ( a ) {a.length > 1 && ( clearTimeout( oc ), oc = null )}, onTapRelease: function ( a, b ) {if ( b && !Y && !W && !_a ) {var c = b; if ( oc && ( clearTimeout( oc ), oc = null, xb( c, pc ) ) ) return void Da( "doubleTap", c ); if ( "mouse" === b.type ) return void qc( a, b, "mouse" ); var d = a.target.tagName.toUpperCase(); if ( "BUTTON" === d || e.hasClass( a.target, "pswp__single-tap" ) ) return void qc( a, b ); Ma( pc, c ), oc = setTimeout( function () {qc( a, b ), oc = null}, 300 )} }}} ); var rc; za( "DesktopZoom", {publicMethods: {initDesktopZoom: function () {L || ( G ? Ca( "mouseUsed", function () {f.setupDesktopZoom()} ) : f.setupDesktopZoom( !0 ) )}, setupDesktopZoom: function ( b ) {rc = {}; var c = "wheel mousewheel DOMMouseScroll"; Ca( "bindEvents", function () {e.bind( a, c, f.handleMouseWheel )} ), Ca( "unbindEvents", function () {rc && e.unbind( a, c, f.handleMouseWheel )} ), f.mouseZoomedIn = !1; var d, g = function () {f.mouseZoomedIn && ( e.removeClass( a, "pswp--zoomed-in" ), f.mouseZoomedIn = !1 ), s < 1 ? e.addClass( a, "pswp--zoom-allowed" ) : e.removeClass( a, "pswp--zoom-allowed" ), h()}, h = function () {d && ( e.removeClass( a, "pswp--dragging" ), d = !1 )}; Ca( "resize", g ), Ca( "afterChange", g ), Ca( "pointerDown", function () {f.mouseZoomedIn && ( d = !0, e.addClass( a, "pswp--dragging" ) )} ), Ca( "pointerUp", h ), b || g()}, handleMouseWheel: function ( a ) {if ( s <= f.currItem.fitRatio ) return i.modal && ( !i.closeOnScroll || _a || V ? a.preventDefault() : E && Math.abs( a.deltaY ) > 2 && ( l = !0, f.close() ) ), !0; if ( a.stopPropagation(), rc.x = 0, "deltaX" in a ) 1 === a.deltaMode ? ( rc.x = 18 * a.deltaX, rc.y = 18 * a.deltaY ) : ( rc.x = a.deltaX, rc.y = a.deltaY ); else if ( "wheelDelta" in a ) a.wheelDeltaX && ( rc.x = -.16 * a.wheelDeltaX ), a.wheelDeltaY ? rc.y = -.16 * a.wheelDeltaY : rc.y = -.16 * a.wheelDelta; else {if ( !( "detail" in a ) ) return; rc.y = a.detail} Sa( s, !0 ); var b = pa.x - rc.x, c = pa.y - rc.y; ( i.modal || b <= da.min.x && b >= da.max.x && c <= da.min.y && c >= da.max.y ) && a.preventDefault(), f.panTo( b, c )}, toggleDesktopZoom: function ( b ) {b = b || {x: qa.x / 2 + sa.x, y: qa.y / 2 + sa.y}; var c = i.getDoubleTapZoom( !0, f.currItem ), d = s === c; f.mouseZoomedIn = !d, f.zoomTo( d ? f.currItem.initialZoomLevel : c, b, 333 ), e[ ( d ? "remove" : "add" ) + "Class" ]( a, "pswp--zoomed-in" )}}} ); var sc, tc, uc, vc, wc, xc, yc, zc, Ac, Bc, Cc, Dc, Ec = {history: !0, galleryUID: 1}, Fc = function () {return Cc.hash.substring( 1 )}, Gc = function () {sc && clearTimeout( sc ), uc && clearTimeout( uc )}, Hc = function () {var a = Fc(), b = {}; if ( a.length < 5 ) return b; var c, d = a.split( "&" ); for ( c = 0; c < d.length; c++ )if ( d[ c ] ) {var e = d[ c ].split( "=" ); e.length < 2 || ( b[ e[ 0 ] ] = e[ 1 ] )} if ( i.galleryPIDs ) {var f = b.pid; for ( b.pid = 0, c = 0; c < Yb.length; c++ )if ( Yb[ c ].pid === f ) {b.pid = c; break} } else b.pid = parseInt( b.pid, 10 ) - 1; return b.pid < 0 && ( b.pid = 0 ), b}, Ic = function () {if ( uc && clearTimeout( uc ), _a || V ) return void ( uc = setTimeout( Ic, 500 ) ); vc ? clearTimeout( tc ) : vc = !0; var a = m + 1, b = _b( m ); b.hasOwnProperty( "pid" ) && ( a = b.pid ); var c = yc + "&gid=" + i.galleryUID + "&pid=" + a; zc || Cc.hash.indexOf( c ) === -1 && ( Bc = !0 ); var d = Cc.href.split( "#" )[ 0 ] + "#" + c; Dc ? "#" + c !== window.location.hash && history[ zc ? "replaceState" : "pushState" ]( "", document.title, d ) : zc ? Cc.replace( d ) : Cc.hash = c, zc = !0, tc = setTimeout( function () {vc = !1}, 60 )}; za( "History", {publicMethods: {initHistory: function () {if ( e.extend( i, Ec, !0 ), i.history ) {Cc = window.location, Bc = !1, Ac = !1, zc = !1, yc = Fc(), Dc = "pushState" in history, yc.indexOf( "gid=" ) > -1 && ( yc = yc.split( "&gid=" )[ 0 ], yc = yc.split( "?gid=" )[ 0 ] ), Ca( "afterChange", f.updateURL ), Ca( "unbindEvents", function () {e.unbind( window, "hashchange", f.onHashChange )} ); var a = function () {xc = !0, Ac || ( Bc ? history.back() : yc ? Cc.hash = yc : Dc ? history.pushState( "", document.title, Cc.pathname + Cc.search ) : Cc.hash = "" ), Gc()}; Ca( "unbindEvents", function () {l && a()} ), Ca( "destroy", function () {xc || a()} ), Ca( "firstUpdate", function () {m = Hc().pid} ); var b = yc.indexOf( "pid=" ); b > -1 && ( yc = yc.substring( 0, b ), "&" === yc.slice( -1 ) && ( yc = yc.slice( 0, -1 ) ) ), setTimeout( function () {j && e.bind( window, "hashchange", f.onHashChange )}, 40 )} }, onHashChange: function () {return Fc() === yc ? ( Ac = !0, void f.close() ) : void ( vc || ( wc = !0, f.goTo( Hc().pid ), wc = !1 ) )}, updateURL: function () {Gc(), wc || ( zc ? sc = setTimeout( Ic, 800 ) : Ic() )}}} ), e.extend( f, eb )}; return a} );


/*! PhotoSwipe Default UI - 4.1.3 - 2019-01-08
* http://photoswipe.com
* Copyright (c) 2019 Dmitry Semenov; */
!function ( a, b ) {"function" == typeof define && define.amd ? define( b ) : "object" == typeof exports ? module.exports = b() : a.PhotoSwipeUI_Default = b()}( this, function () {"use strict"; var a = function ( a, b ) {var c, d, e, f, g, h, i, j, k, l, m, n, o, p, q, r, s, t, u, v = this, w = !1, x = !0, y = !0, z = {barsSize: {top: 44, bottom: "auto"}, closeElClasses: [ "item", "caption", "zoom-wrap", "ui", "top-bar" ], timeToIdle: 4e3, timeToIdleOutside: 1e3, loadingIndicatorDelay: 1e3, addCaptionHTMLFn: function ( a, b ) {return a.title ? ( b.children[ 0 ].innerHTML = a.title, !0 ) : ( b.children[ 0 ].innerHTML = "", !1 )}, closeEl: !0, captionEl: !0, fullscreenEl: !0, zoomEl: !0, shareEl: !0, counterEl: !0, arrowEl: !0, preloaderEl: !0, tapToClose: !1, tapToToggleControls: !0, clickToCloseNonZoomable: !0, shareButtons: [ {id: "facebook", label: "Share on Facebook", url: "https://www.facebook.com/sharer/sharer.php?u={{url}}"}, {id: "twitter", label: "Tweet", url: "https://twitter.com/intent/tweet?text={{text}}&url={{url}}"}, {id: "pinterest", label: "Pin it", url: "http://www.pinterest.com/pin/create/button/?url={{url}}&media={{image_url}}&description={{text}}"}, {id: "download", label: "Download image", url: "{{raw_image_url}}", download: !0} ], getImageURLForShare: function () {return a.currItem.src || ""}, getPageURLForShare: function () {return window.location.href}, getTextForShare: function () {return a.currItem.title || ""}, indexIndicatorSep: " / ", fitControlsWidth: 1200}, A = function ( a ) {if ( r ) return !0; a = a || window.event, q.timeToIdle && q.mouseUsed && !k && K(); for ( var c, d, e = a.target || a.srcElement, f = e.getAttribute( "class" ) || "", g = 0; g < S.length; g++ )c = S[ g ], c.onTap && f.indexOf( "pswp__" + c.name ) > -1 && ( c.onTap(), d = !0 ); if ( d ) {a.stopPropagation && a.stopPropagation(), r = !0; var h = b.features.isOldAndroid ? 600 : 30; s = setTimeout( function () {r = !1}, h )} }, B = function () {return !a.likelyTouchDevice || q.mouseUsed || screen.width > q.fitControlsWidth}, C = function ( a, c, d ) {b[ ( d ? "add" : "remove" ) + "Class" ]( a, "pswp__" + c )}, D = function () {var a = 1 === q.getNumItemsFn(); a !== p && ( C( d, "ui--one-slide", a ), p = a )}, E = function () {C( i, "share-modal--hidden", y )}, F = function () {return y = !y, y ? ( b.removeClass( i, "pswp__share-modal--fade-in" ), setTimeout( function () {y && E()}, 300 ) ) : ( E(), setTimeout( function () {y || b.addClass( i, "pswp__share-modal--fade-in" )}, 30 ) ), y || H(), !1}, G = function ( b ) {b = b || window.event; var c = b.target || b.srcElement; return a.shout( "shareLinkClick", b, c ), !!c.href && ( !!c.hasAttribute( "download" ) || ( window.open( c.href, "pswp_share", "scrollbars=yes,resizable=yes,toolbar=no,location=yes,width=550,height=420,top=100,left=" + ( window.screen ? Math.round( screen.width / 2 - 275 ) : 100 ) ), y || F(), !1 ) )}, H = function () {for ( var a, b, c, d, e, f = "", g = 0; g < q.shareButtons.length; g++ )a = q.shareButtons[ g ], c = q.getImageURLForShare( a ), d = q.getPageURLForShare( a ), e = q.getTextForShare( a ), b = a.url.replace( "{{url}}", encodeURIComponent( d ) ).replace( "{{image_url}}", encodeURIComponent( c ) ).replace( "{{raw_image_url}}", c ).replace( "{{text}}", encodeURIComponent( e ) ), f += '<a href="' + b + '" target="_blank" class="pswp__share--' + a.id + '"' + ( a.download ? "download" : "" ) + ">" + a.label + "</a>", q.parseShareButtonOut && ( f = q.parseShareButtonOut( a, f ) ); i.children[ 0 ].innerHTML = f, i.children[ 0 ].onclick = G}, I = function ( a ) {for ( var c = 0; c < q.closeElClasses.length; c++ )if ( b.hasClass( a, "pswp__" + q.closeElClasses[ c ] ) ) return !0}, J = 0, K = function () {clearTimeout( u ), J = 0, k && v.setIdle( !1 )}, L = function ( a ) {a = a ? a : window.event; var b = a.relatedTarget || a.toElement; b && "HTML" !== b.nodeName || ( clearTimeout( u ), u = setTimeout( function () {v.setIdle( !0 )}, q.timeToIdleOutside ) )}, M = function () {q.fullscreenEl && !b.features.isOldAndroid && ( c || ( c = v.getFullscreenAPI() ), c ? ( b.bind( document, c.eventK, v.updateFullscreen ), v.updateFullscreen(), b.addClass( a.template, "pswp--supports-fs" ) ) : b.removeClass( a.template, "pswp--supports-fs" ) )}, N = function () {q.preloaderEl && ( O( !0 ), l( "beforeChange", function () {clearTimeout( o ), o = setTimeout( function () {a.currItem && a.currItem.loading ? ( !a.allowProgressiveImg() || a.currItem.img && !a.currItem.img.naturalWidth ) && O( !1 ) : O( !0 )}, q.loadingIndicatorDelay )} ), l( "imageLoadComplete", function ( b, c ) {a.currItem === c && O( !0 )} ) )}, O = function ( a ) {n !== a && ( C( m, "preloader--active", !a ), n = a )}, P = function ( a ) {var c = a.vGap; if ( B() ) {var g = q.barsSize; if ( q.captionEl && "auto" === g.bottom ) if ( f || ( f = b.createEl( "pswp__caption pswp__caption--fake" ), f.appendChild( b.createEl( "pswp__caption__center" ) ), d.insertBefore( f, e ), b.addClass( d, "pswp__ui--fit" ) ), q.addCaptionHTMLFn( a, f, !0 ) ) {var h = f.clientHeight; c.bottom = parseInt( h, 10 ) || 44} else c.bottom = g.top; else c.bottom = "auto" === g.bottom ? 0 : g.bottom; c.top = g.top} else c.top = c.bottom = 0}, Q = function () {q.timeToIdle && l( "mouseUsed", function () {b.bind( document, "mousemove", K ), b.bind( document, "mouseout", L ), t = setInterval( function () {J++, 2 === J && v.setIdle( !0 )}, q.timeToIdle / 2 )} )}, R = function () {l( "onVerticalDrag", function ( a ) {x && a < .95 ? v.hideControls() : !x && a >= .95 && v.showControls()} ); var a; l( "onPinchClose", function ( b ) {x && b < .9 ? ( v.hideControls(), a = !0 ) : a && !x && b > .9 && v.showControls()} ), l( "zoomGestureEnded", function () {a = !1, a && !x && v.showControls()} )}, S = [ {name: "caption", option: "captionEl", onInit: function ( a ) {e = a}}, {name: "share-modal", option: "shareEl", onInit: function ( a ) {i = a}, onTap: function () {F()}}, {name: "button--share", option: "shareEl", onInit: function ( a ) {h = a}, onTap: function () {F()}}, {name: "button--zoom", option: "zoomEl", onTap: a.toggleDesktopZoom}, {name: "counter", option: "counterEl", onInit: function ( a ) {g = a}}, {name: "button--close", option: "closeEl", onTap: a.close}, {name: "button--arrow--left", option: "arrowEl", onTap: a.prev}, {name: "button--arrow--right", option: "arrowEl", onTap: a.next}, {name: "button--fs", option: "fullscreenEl", onTap: function () {c.isFullscreen() ? c.exit() : c.enter()}}, {name: "preloader", option: "preloaderEl", onInit: function ( a ) {m = a}} ], T = function () {var a, c, e, f = function ( d ) {if ( d ) for ( var f = d.length, g = 0; g < f; g++ ) {a = d[ g ], c = a.className; for ( var h = 0; h < S.length; h++ )e = S[ h ], c.indexOf( "pswp__" + e.name ) > -1 && ( q[ e.option ] ? ( b.removeClass( a, "pswp__element--disabled" ), e.onInit && e.onInit( a ) ) : b.addClass( a, "pswp__element--disabled" ) )} }; f( d.children ); var g = b.getChildByClass( d, "pswp__top-bar" ); g && f( g.children )}; v.init = function () {b.extend( a.options, z, !0 ), q = a.options, d = b.getChildByClass( a.scrollWrap, "pswp__ui" ), l = a.listen, R(), l( "beforeChange", v.update ), l( "doubleTap", function ( b ) {var c = a.currItem.initialZoomLevel; a.getZoomLevel() !== c ? a.zoomTo( c, b, 333 ) : a.zoomTo( q.getDoubleTapZoom( !1, a.currItem ), b, 333 )} ), l( "preventDragEvent", function ( a, b, c ) {var d = a.target || a.srcElement; d && d.getAttribute( "class" ) && a.type.indexOf( "mouse" ) > -1 && ( d.getAttribute( "class" ).indexOf( "__caption" ) > 0 || /(SMALL|STRONG|EM)/i.test( d.tagName ) ) && ( c.prevent = !1 )} ), l( "bindEvents", function () {b.bind( d, "pswpTap click", A ), b.bind( a.scrollWrap, "pswpTap", v.onGlobalTap ), a.likelyTouchDevice || b.bind( a.scrollWrap, "mouseover", v.onMouseOver )} ), l( "unbindEvents", function () {y || F(), t && clearInterval( t ), b.unbind( document, "mouseout", L ), b.unbind( document, "mousemove", K ), b.unbind( d, "pswpTap click", A ), b.unbind( a.scrollWrap, "pswpTap", v.onGlobalTap ), b.unbind( a.scrollWrap, "mouseover", v.onMouseOver ), c && ( b.unbind( document, c.eventK, v.updateFullscreen ), c.isFullscreen() && ( q.hideAnimationDuration = 0, c.exit() ), c = null )} ), l( "destroy", function () {q.captionEl && ( f && d.removeChild( f ), b.removeClass( e, "pswp__caption--empty" ) ), i && ( i.children[ 0 ].onclick = null ), b.removeClass( d, "pswp__ui--over-close" ), b.addClass( d, "pswp__ui--hidden" ), v.setIdle( !1 )} ), q.showAnimationDuration || b.removeClass( d, "pswp__ui--hidden" ), l( "initialZoomIn", function () {q.showAnimationDuration && b.removeClass( d, "pswp__ui--hidden" )} ), l( "initialZoomOut", function () {b.addClass( d, "pswp__ui--hidden" )} ), l( "parseVerticalMargin", P ), T(), q.shareEl && h && i && ( y = !0 ), D(), Q(), M(), N()}, v.setIdle = function ( a ) {k = a, C( d, "ui--idle", a )}, v.update = function () {x && a.currItem ? ( v.updateIndexIndicator(), q.captionEl && ( q.addCaptionHTMLFn( a.currItem, e ), C( e, "caption--empty", !a.currItem.title ) ), w = !0 ) : w = !1, y || F(), D()}, v.updateFullscreen = function ( d ) {d && setTimeout( function () {a.setScrollOffset( 0, b.getScrollY() )}, 50 ), b[ ( c.isFullscreen() ? "add" : "remove" ) + "Class" ]( a.template, "pswp--fs" )}, v.updateIndexIndicator = function () {q.counterEl && ( g.innerHTML = a.getCurrentIndex() + 1 + q.indexIndicatorSep + q.getNumItemsFn() )}, v.onGlobalTap = function ( c ) {c = c || window.event; var d = c.target || c.srcElement; if ( !r ) if ( c.detail && "mouse" === c.detail.pointerType ) {if ( I( d ) ) return void a.close(); b.hasClass( d, "pswp__img" ) && ( 1 === a.getZoomLevel() && a.getZoomLevel() <= a.currItem.fitRatio ? q.clickToCloseNonZoomable && a.close() : a.toggleDesktopZoom( c.detail.releasePoint ) )} else if ( q.tapToToggleControls && ( x ? v.hideControls() : v.showControls() ), q.tapToClose && ( b.hasClass( d, "pswp__img" ) || I( d ) ) ) return void a.close()}, v.onMouseOver = function ( a ) {a = a || window.event; var b = a.target || a.srcElement; C( d, "ui--over-close", I( b ) )}, v.hideControls = function () {b.addClass( d, "pswp__ui--hidden" ), x = !1}, v.showControls = function () {x = !0, w || v.update(), b.removeClass( d, "pswp__ui--hidden" )}, v.supportsFullscreen = function () {var a = document; return !!( a.exitFullscreen || a.mozCancelFullScreen || a.webkitExitFullscreen || a.msExitFullscreen )}, v.getFullscreenAPI = function () {var b, c = document.documentElement, d = "fullscreenchange"; return c.requestFullscreen ? b = {enterK: "requestFullscreen", exitK: "exitFullscreen", elementK: "fullscreenElement", eventK: d} : c.mozRequestFullScreen ? b = {enterK: "mozRequestFullScreen", exitK: "mozCancelFullScreen", elementK: "mozFullScreenElement", eventK: "moz" + d} : c.webkitRequestFullscreen ? b = {enterK: "webkitRequestFullscreen", exitK: "webkitExitFullscreen", elementK: "webkitFullscreenElement", eventK: "webkit" + d} : c.msRequestFullscreen && ( b = {enterK: "msRequestFullscreen", exitK: "msExitFullscreen", elementK: "msFullscreenElement", eventK: "MSFullscreenChange"} ), b && ( b.enter = function () {return j = q.closeOnScroll, q.closeOnScroll = !1, "webkitRequestFullscreen" !== this.enterK ? a.template[ this.enterK ]() : void a.template[ this.enterK ]( Element.ALLOW_KEYBOARD_INPUT )}, b.exit = function () {return q.closeOnScroll = j, document[ this.exitK ]()}, b.isFullscreen = function () {return document[ this.elementK ]} ), b}}; return a} );;
!function ( e, t ) {"object" == typeof exports && "undefined" != typeof module ? module.exports = t() : "function" == typeof define && define.amd ? define( t ) : e.AOS = t()}( this, function () {"use strict"; var e = "undefined" != typeof window ? window : "undefined" != typeof global ? global : "undefined" != typeof self ? self : {}, t = "Expected a function", n = NaN, o = "[object Symbol]", i = /^\s+|\s+$/g, a = /^[-+]0x[0-9a-f]+$/i, r = /^0b[01]+$/i, c = /^0o[0-7]+$/i, s = parseInt, u = "object" == typeof e && e && e.Object === Object && e, d = "object" == typeof self && self && self.Object === Object && self, l = u || d || Function( "return this" )(), f = Object.prototype.toString, m = Math.max, p = Math.min, b = function () {return l.Date.now()}; function v( e, n, o ) {var i, a, r, c, s, u, d = 0, l = !1, f = !1, v = !0; if ( "function" != typeof e ) throw new TypeError( t ); function y( t ) {var n = i, o = a; return i = a = void 0, d = t, c = e.apply( o, n )} function h( e ) {var t = e - u; return void 0 === u || t >= n || t < 0 || f && e - d >= r} function k() {var e = b(); if ( h( e ) ) return x( e ); s = setTimeout( k, function ( e ) {var t = n - ( e - u ); return f ? p( t, r - ( e - d ) ) : t}( e ) )} function x( e ) {return s = void 0, v && i ? y( e ) : ( i = a = void 0, c )} function O() {var e = b(), t = h( e ); if ( i = arguments, a = this, u = e, t ) {if ( void 0 === s ) return function ( e ) {return d = e, s = setTimeout( k, n ), l ? y( e ) : c}( u ); if ( f ) return s = setTimeout( k, n ), y( u )} return void 0 === s && ( s = setTimeout( k, n ) ), c} return n = w( n ) || 0, g( o ) && ( l = !!o.leading, r = ( f = "maxWait" in o ) ? m( w( o.maxWait ) || 0, n ) : r, v = "trailing" in o ? !!o.trailing : v ), O.cancel = function () {void 0 !== s && clearTimeout( s ), d = 0, i = u = a = s = void 0}, O.flush = function () {return void 0 === s ? c : x( b() )}, O} function g( e ) {var t = typeof e; return !!e && ( "object" == t || "function" == t )} function w( e ) {if ( "number" == typeof e ) return e; if ( function ( e ) {return "symbol" == typeof e || function ( e ) {return !!e && "object" == typeof e}( e ) && f.call( e ) == o}( e ) ) return n; if ( g( e ) ) {var t = "function" == typeof e.valueOf ? e.valueOf() : e; e = g( t ) ? t + "" : t} if ( "string" != typeof e ) return 0 === e ? e : +e; e = e.replace( i, "" ); var u = r.test( e ); return u || c.test( e ) ? s( e.slice( 2 ), u ? 2 : 8 ) : a.test( e ) ? n : +e} var y = function ( e, n, o ) {var i = !0, a = !0; if ( "function" != typeof e ) throw new TypeError( t ); return g( o ) && ( i = "leading" in o ? !!o.leading : i, a = "trailing" in o ? !!o.trailing : a ), v( e, n, {leading: i, maxWait: n, trailing: a} )}, h = "Expected a function", k = NaN, x = "[object Symbol]", O = /^\s+|\s+$/g, j = /^[-+]0x[0-9a-f]+$/i, E = /^0b[01]+$/i, N = /^0o[0-7]+$/i, z = parseInt, C = "object" == typeof e && e && e.Object === Object && e, A = "object" == typeof self && self && self.Object === Object && self, q = C || A || Function( "return this" )(), L = Object.prototype.toString, T = Math.max, M = Math.min, S = function () {return q.Date.now()}; function D( e ) {var t = typeof e; return !!e && ( "object" == t || "function" == t )} function H( e ) {if ( "number" == typeof e ) return e; if ( function ( e ) {return "symbol" == typeof e || function ( e ) {return !!e && "object" == typeof e}( e ) && L.call( e ) == x}( e ) ) return k; if ( D( e ) ) {var t = "function" == typeof e.valueOf ? e.valueOf() : e; e = D( t ) ? t + "" : t} if ( "string" != typeof e ) return 0 === e ? e : +e; e = e.replace( O, "" ); var n = E.test( e ); return n || N.test( e ) ? z( e.slice( 2 ), n ? 2 : 8 ) : j.test( e ) ? k : +e} var $ = function ( e, t, n ) {var o, i, a, r, c, s, u = 0, d = !1, l = !1, f = !0; if ( "function" != typeof e ) throw new TypeError( h ); function m( t ) {var n = o, a = i; return o = i = void 0, u = t, r = e.apply( a, n )} function p( e ) {var n = e - s; return void 0 === s || n >= t || n < 0 || l && e - u >= a} function b() {var e = S(); if ( p( e ) ) return v( e ); c = setTimeout( b, function ( e ) {var n = t - ( e - s ); return l ? M( n, a - ( e - u ) ) : n}( e ) )} function v( e ) {return c = void 0, f && o ? m( e ) : ( o = i = void 0, r )} function g() {var e = S(), n = p( e ); if ( o = arguments, i = this, s = e, n ) {if ( void 0 === c ) return function ( e ) {return u = e, c = setTimeout( b, t ), d ? m( e ) : r}( s ); if ( l ) return c = setTimeout( b, t ), m( s )} return void 0 === c && ( c = setTimeout( b, t ) ), r} return t = H( t ) || 0, D( n ) && ( d = !!n.leading, a = ( l = "maxWait" in n ) ? T( H( n.maxWait ) || 0, t ) : a, f = "trailing" in n ? !!n.trailing : f ), g.cancel = function () {void 0 !== c && clearTimeout( c ), u = 0, o = s = i = c = void 0}, g.flush = function () {return void 0 === c ? r : v( S() )}, g}, W = function () {}; function P( e ) {e && e.forEach( function ( e ) {var t = Array.prototype.slice.call( e.addedNodes ), n = Array.prototype.slice.call( e.removedNodes ); if ( function e( t ) {var n = void 0, o = void 0; for ( n = 0; n < t.length; n += 1 ) {if ( ( o = t[ n ] ).dataset && o.dataset.aos ) return !0; if ( o.children && e( o.children ) ) return !0} return !1}( t.concat( n ) ) ) return W()} )} function Y() {return window.MutationObserver || window.WebKitMutationObserver || window.MozMutationObserver} var _ = {isSupported: function () {return !!Y()}, ready: function ( e, t ) {var n = window.document, o = new ( Y() )( P ); W = t, o.observe( n.documentElement, {childList: !0, subtree: !0, removedNodes: !0} )}}, B = function ( e, t ) {if ( !( e instanceof t ) ) throw new TypeError( "Cannot call a class as a function" )}, F = function () {function e( e, t ) {for ( var n = 0; n < t.length; n++ ) {var o = t[ n ]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && ( o.writable = !0 ), Object.defineProperty( e, o.key, o )} } return function ( t, n, o ) {return n && e( t.prototype, n ), o && e( t, o ), t}}(), I = Object.assign || function ( e ) {for ( var t = 1; t < arguments.length; t++ ) {var n = arguments[ t ]; for ( var o in n ) Object.prototype.hasOwnProperty.call( n, o ) && ( e[ o ] = n[ o ] )} return e}, K = /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i, G = /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i, J = /(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino|android|ipad|playbook|silk/i, Q = /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i; function R() {return navigator.userAgent || navigator.vendor || window.opera || ""} var U = new ( function () {function e() {B( this, e )} return F( e, [ {key: "phone", value: function () {var e = R(); return !( !K.test( e ) && !G.test( e.substr( 0, 4 ) ) )}}, {key: "mobile", value: function () {var e = R(); return !( !J.test( e ) && !Q.test( e.substr( 0, 4 ) ) )}}, {key: "tablet", value: function () {return this.mobile() && !this.phone()}}, {key: "ie11", value: function () {return "-ms-scroll-limit" in document.documentElement.style && "-ms-ime-align" in document.documentElement.style}} ] ), e}() ), V = function ( e, t ) {var n = void 0; return U.ie11() ? ( n = document.createEvent( "CustomEvent" ) ).initCustomEvent( e, !0, !0, {detail: t} ) : n = new CustomEvent( e, {detail: t} ), document.dispatchEvent( n )}, X = function ( e ) {return e.forEach( function ( e, t ) {return function ( e, t ) {var n = e.options, o = e.position, i = e.node, a = ( e.data, function () {e.animated && ( function ( e, t ) {t && t.forEach( function ( t ) {return e.classList.remove( t )} )}( i, n.animatedClassNames ), V( "aos:out", i ), e.options.id && V( "aos:in:" + e.options.id, i ), e.animated = !1 )} ); n.mirror && t >= o.out && !n.once ? a() : t >= o.in ? e.animated || ( function ( e, t ) {t && t.forEach( function ( t ) {return e.classList.add( t )} )}( i, n.animatedClassNames ), V( "aos:in", i ), e.options.id && V( "aos:in:" + e.options.id, i ), e.animated = !0 ) : e.animated && !n.once && a()}( e, window.pageYOffset )} )}, Z = function ( e ) {for ( var t = 0, n = 0; e && !isNaN( e.offsetLeft ) && !isNaN( e.offsetTop ); )t += e.offsetLeft - ( "BODY" != e.tagName ? e.scrollLeft : 0 ), n += e.offsetTop - ( "BODY" != e.tagName ? e.scrollTop : 0 ), e = e.offsetParent; return {top: n, left: t}}, ee = function ( e, t, n ) {var o = e.getAttribute( "data-aos-" + t ); if ( void 0 !== o ) {if ( "true" === o ) return !0; if ( "false" === o ) return !1} return o || n}, te = function ( e, t ) {return e.forEach( function ( e, n ) {var o = ee( e.node, "mirror", t.mirror ), i = ee( e.node, "once", t.once ), a = ee( e.node, "id" ), r = t.useClassNames && e.node.getAttribute( "data-aos" ), c = [ t.animatedClassName ].concat( r ? r.split( " " ) : [] ).filter( function ( e ) {return "string" == typeof e} ); t.initClassName && e.node.classList.add( t.initClassName ), e.position = {in: function ( e, t, n ) {var o = window.innerHeight, i = ee( e, "anchor" ), a = ee( e, "anchor-placement" ), r = Number( ee( e, "offset", a ? 0 : t ) ), c = a || n, s = e; i && document.querySelectorAll( i ) && ( s = document.querySelectorAll( i )[ 0 ] ); var u = Z( s ).top - o; switch ( c ) {case "top-bottom": break; case "center-bottom": u += s.offsetHeight / 2; break; case "bottom-bottom": u += s.offsetHeight; break; case "top-center": u += o / 2; break; case "center-center": u += o / 2 + s.offsetHeight / 2; break; case "bottom-center": u += o / 2 + s.offsetHeight; break; case "top-top": u += o; break; case "bottom-top": u += o + s.offsetHeight; break; case "center-top": u += o + s.offsetHeight / 2}return u + r}( e.node, t.offset, t.anchorPlacement ), out: o && function ( e, t ) {window.innerHeight; var n = ee( e, "anchor" ), o = ee( e, "offset", t ), i = e; return n && document.querySelectorAll( n ) && ( i = document.querySelectorAll( n )[ 0 ] ), Z( i ).top + i.offsetHeight - o}( e.node, t.offset )}, e.options = {once: i, mirror: o, animatedClassNames: c, id: a}} ), e}, ne = function () {var e = document.querySelectorAll( "[data-aos]" ); return Array.prototype.map.call( e, function ( e ) {return {node: e}} )}, oe = [], ie = !1, ae = {offset: 120, delay: 0, easing: "ease", duration: 400, disable: !1, once: !1, mirror: !1, anchorPlacement: "top-bottom", startEvent: "DOMContentLoaded", animatedClassName: "aos-animate", initClassName: "aos-init", useClassNames: !1, disableMutationObserver: !1, throttleDelay: 99, debounceDelay: 50}, re = function () {return document.all && !window.atob}, ce = function () {arguments.length > 0 && void 0 !== arguments[ 0 ] && arguments[ 0 ] && ( ie = !0 ), ie && ( oe = te( oe, ae ), X( oe ), window.addEventListener( "scroll", y( function () {X( oe, ae.once )}, ae.throttleDelay ) ) )}, se = function () {if ( oe = ne(), de( ae.disable ) || re() ) return ue(); ce()}, ue = function () {oe.forEach( function ( e, t ) {e.node.removeAttribute( "data-aos" ), e.node.removeAttribute( "data-aos-easing" ), e.node.removeAttribute( "data-aos-duration" ), e.node.removeAttribute( "data-aos-delay" ), ae.initClassName && e.node.classList.remove( ae.initClassName ), ae.animatedClassName && e.node.classList.remove( ae.animatedClassName )} )}, de = function ( e ) {return !0 === e || "mobile" === e && U.mobile() || "phone" === e && U.phone() || "tablet" === e && U.tablet() || "function" == typeof e && !0 === e()}; return {init: function ( e ) {return ae = I( ae, e ), oe = ne(), ae.disableMutationObserver || _.isSupported() || ( console.info( '\n      aos: MutationObserver is not supported on this browser,\n      code mutations observing has been disabled.\n      You may have to call "refreshHard()" by yourself.\n    ' ), ae.disableMutationObserver = !0 ), ae.disableMutationObserver || _.ready( "[data-aos]", se ), de( ae.disable ) || re() ? ue() : ( document.querySelector( "body" ).setAttribute( "data-aos-easing", ae.easing ), document.querySelector( "body" ).setAttribute( "data-aos-duration", ae.duration ), document.querySelector( "body" ).setAttribute( "data-aos-delay", ae.delay ), -1 === [ "DOMContentLoaded", "load" ].indexOf( ae.startEvent ) ? document.addEventListener( ae.startEvent, function () {ce( !0 )} ) : window.addEventListener( "load", function () {ce( !0 )} ), "DOMContentLoaded" === ae.startEvent && [ "complete", "interactive" ].indexOf( document.readyState ) > -1 && ce( !0 ), window.addEventListener( "resize", $( ce, ae.debounceDelay, !0 ) ), window.addEventListener( "orientationchange", $( ce, ae.debounceDelay, !0 ) ), oe )}, refresh: ce, refreshHard: se}} );;
//
// SmoothScroll for websites v1.4.9 (Balazs Galambosi)
// http://www.smoothscroll.net/
//
// Licensed under the terms of the MIT license.
//
// You may use it in your theme if you credit me.
// It is also free to use on any individual website.
//
// Exception:
// The only restriction is to not publish any
// extension for browsers or native application
// without getting a written permission first.
//

(function () {

// Scroll Variables (tweakable)
var defaultOptions = {

    // Scrolling Core
    frameRate        : 150, // [Hz]
    animationTime    : 400, // [ms]
    stepSize         : 100, // [px]

    // Pulse (less tweakable)
    // ratio of "tail" to "acceleration"
    pulseAlgorithm   : true,
    pulseScale       : 4,
    pulseNormalize   : 1,

    // Acceleration
    accelerationDelta : 50,  // 50
    accelerationMax   : 3,   // 3

    // Keyboard Settings
    keyboardSupport   : true,  // option
    arrowScroll       : 50,    // [px]

    // Other
    fixedBackground   : true,
    excluded          : ''
};

var options = defaultOptions;


// Other Variables
var isExcluded = false;
var isFrame = false;
var direction = { x: 0, y: 0 };
var initDone  = false;
var root = document.documentElement;
var activeElement;
var observer;
var refreshSize;
var deltaBuffer = [];
var deltaBufferTimer;
var isMac = /^Mac/.test(navigator.platform);

var key = { left: 37, up: 38, right: 39, down: 40, spacebar: 32,
            pageup: 33, pagedown: 34, end: 35, home: 36 };
var arrowKeys = { 37: 1, 38: 1, 39: 1, 40: 1 };

/***********************************************
 * INITIALIZE
 ***********************************************/

/**
 * Tests if smooth scrolling is allowed. Shuts down everything if not.
 */
function initTest() {
    if (options.keyboardSupport) {
        addEvent('keydown', keydown);
    }
}

/**
 * Sets up scrolls array, determines if frames are involved.
 */
function init() {

    if (initDone || !document.body) return;

    initDone = true;

    var body = document.body;
    var html = document.documentElement;
    var windowHeight = window.innerHeight;
    var scrollHeight = body.scrollHeight;

    // check compat mode for root element
    root = (document.compatMode.indexOf('CSS') >= 0) ? html : body;
    activeElement = body;

    initTest();

    // Checks if this script is running in a frame
    if (top != self) {
        isFrame = true;
    }

    /**
     * Safari 10 fixed it, Chrome fixed it in v45:
     * This fixes a bug where the areas left and right to
     * the content does not trigger the onmousewheel event
     * on some pages. e.g.: html, body { height: 100% }
     */
    else if (isOldSafari &&
             scrollHeight > windowHeight &&
            (body.offsetHeight <= windowHeight ||
             html.offsetHeight <= windowHeight)) {

        var fullPageElem = document.createElement('div');
        fullPageElem.style.cssText = 'position:absolute; z-index:-10000; ' +
                                     'top:0; left:0; right:0; height:' +
                                      root.scrollHeight + 'px';
        document.body.appendChild(fullPageElem);

        // DOM changed (throttled) to fix height
        var pendingRefresh;
        refreshSize = function () {
            if (pendingRefresh) return; // could also be: clearTimeout(pendingRefresh);
            pendingRefresh = setTimeout(function () {
                if (isExcluded) return; // could be running after cleanup
                fullPageElem.style.height = '0';
                fullPageElem.style.height = root.scrollHeight + 'px';
                pendingRefresh = null;
            }, 500); // act rarely to stay fast
        };

        setTimeout(refreshSize, 10);

        addEvent('resize', refreshSize);

        // TODO: attributeFilter?
        var config = {
            attributes: true,
            childList: true,
            characterData: false
            // subtree: true
        };

        observer = new MutationObserver(refreshSize);
        observer.observe(body, config);

        if (root.offsetHeight <= windowHeight) {
            var clearfix = document.createElement('div');
            clearfix.style.clear = 'both';
            body.appendChild(clearfix);
        }
    }

    // disable fixed background
    if (!options.fixedBackground && !isExcluded) {
        body.style.backgroundAttachment = 'scroll';
        html.style.backgroundAttachment = 'scroll';
    }
}

/**
 * Removes event listeners and other traces left on the page.
 */
function cleanup() {
    observer && observer.disconnect();
    removeEvent(wheelEvent, wheel);
    removeEvent('mousedown', mousedown);
    removeEvent('keydown', keydown);
    removeEvent('resize', refreshSize);
    removeEvent('load', init);
}


/************************************************
 * SCROLLING
 ************************************************/

var que = [];
var pending = false;
var lastScroll = Date.now();

/**
 * Pushes scroll actions to the scrolling queue.
 */
function scrollArray(elem, left, top) {

    directionCheck(left, top);

    if (options.accelerationMax != 1) {
        var now = Date.now();
        var elapsed = now - lastScroll;
        if (elapsed < options.accelerationDelta) {
            var factor = (1 + (50 / elapsed)) / 2;
            if (factor > 1) {
                factor = Math.min(factor, options.accelerationMax);
                left *= factor;
                top  *= factor;
            }
        }
        lastScroll = Date.now();
    }

    // push a scroll command
    que.push({
        x: left,
        y: top,
        lastX: (left < 0) ? 0.99 : -0.99,
        lastY: (top  < 0) ? 0.99 : -0.99,
        start: Date.now()
    });

    // don't act if there's a pending queue
    if (pending) {
        return;
    }

    var scrollRoot = getScrollRoot();
    var isWindowScroll = (elem === scrollRoot || elem === document.body);

    // if we haven't already fixed the behavior,
    // and it needs fixing for this sesh
    if (elem.$scrollBehavior == null && isScrollBehaviorSmooth(elem)) {
        elem.$scrollBehavior = elem.style.scrollBehavior;
        elem.style.scrollBehavior = 'auto';
    }

    var step = function (time) {

        var now = Date.now();
        var scrollX = 0;
        var scrollY = 0;

        for (var i = 0; i < que.length; i++) {

            var item = que[i];
            var elapsed  = now - item.start;
            var finished = (elapsed >= options.animationTime);

            // scroll position: [0, 1]
            var position = (finished) ? 1 : elapsed / options.animationTime;

            // easing [optional]
            if (options.pulseAlgorithm) {
                position = pulse(position);
            }

            // only need the difference
            var x = (item.x * position - item.lastX) >> 0;
            var y = (item.y * position - item.lastY) >> 0;

            // add this to the total scrolling
            scrollX += x;
            scrollY += y;

            // update last values
            item.lastX += x;
            item.lastY += y;

            // delete and step back if it's over
            if (finished) {
                que.splice(i, 1); i--;
            }
        }

        // scroll left and top
        if (isWindowScroll) {
            window.scrollBy(scrollX, scrollY);
        }
        else {
            if (scrollX) elem.scrollLeft += scrollX;
            if (scrollY) elem.scrollTop  += scrollY;
        }

        // clean up if there's nothing left to do
        if (!left && !top) {
            que = [];
        }

        if (que.length) {
            requestFrame(step, elem, (1000 / options.frameRate + 1));
        } else {
            pending = false;
            // restore default behavior at the end of scrolling sesh
            if (elem.$scrollBehavior != null) {
                elem.style.scrollBehavior = elem.$scrollBehavior;
                elem.$scrollBehavior = null;
            }
        }
    };

    // start a new queue of actions
    requestFrame(step, elem, 0);
    pending = true;
}


/***********************************************
 * EVENTS
 ***********************************************/

/**
 * Mouse wheel handler.
 * @param {Object} event
 */
function wheel(event) {

    if (!initDone) {
        init();
    }

    var target = event.target;

    // leave early if default action is prevented
    // or it's a zooming event with CTRL
    if (event.defaultPrevented || event.ctrlKey) {
        return true;
    }

    // leave embedded content alone (flash & pdf)
    if (isNodeName(activeElement, 'embed') ||
       (isNodeName(target, 'embed') && /\.pdf/i.test(target.src)) ||
        isNodeName(activeElement, 'object') ||
        target.shadowRoot) {
        return true;
    }

    var deltaX = -event.wheelDeltaX || event.deltaX || 0;
    var deltaY = -event.wheelDeltaY || event.deltaY || 0;

    if (isMac) {
        if (event.wheelDeltaX && isDivisible(event.wheelDeltaX, 120)) {
            deltaX = -120 * (event.wheelDeltaX / Math.abs(event.wheelDeltaX));
        }
        if (event.wheelDeltaY && isDivisible(event.wheelDeltaY, 120)) {
            deltaY = -120 * (event.wheelDeltaY / Math.abs(event.wheelDeltaY));
        }
    }

    // use wheelDelta if deltaX/Y is not available
    if (!deltaX && !deltaY) {
        deltaY = -event.wheelDelta || 0;
    }

    // line based scrolling (Firefox mostly)
    if (event.deltaMode === 1) {
        deltaX *= 40;
        deltaY *= 40;
    }

    var overflowing = overflowingAncestor(target);

    // nothing to do if there's no element that's scrollable
    if (!overflowing) {
        // except Chrome iframes seem to eat wheel events, which we need to
        // propagate up, if the iframe has nothing overflowing to scroll
        if (isFrame && isChrome)  {
            // change target to iframe element itself for the parent frame
            Object.defineProperty(event, "target", {value: window.frameElement});
            return parent.wheel(event);
        }
        return true;
    }

    // check if it's a touchpad scroll that should be ignored
    if (isTouchpad(deltaY)) {
        return true;
    }

    // scale by step size
    // delta is 120 most of the time
    // synaptics seems to send 1 sometimes
    if (Math.abs(deltaX) > 1.2) {
        deltaX *= options.stepSize / 120;
    }
    if (Math.abs(deltaY) > 1.2) {
        deltaY *= options.stepSize / 120;
    }

    scrollArray(overflowing, deltaX, deltaY);
    event.preventDefault();
    scheduleClearCache();
}

/**
 * Keydown event handler.
 * @param {Object} event
 */
function keydown(event) {

    var target   = event.target;
    var modifier = event.ctrlKey || event.altKey || event.metaKey ||
                  (event.shiftKey && event.keyCode !== key.spacebar);

    // our own tracked active element could've been removed from the DOM
    if (!document.body.contains(activeElement)) {
        activeElement = document.activeElement;
    }

    // do nothing if user is editing text
    // or using a modifier key (except shift)
    // or in a dropdown
    // or inside interactive elements
    var inputNodeNames = /^(textarea|select|embed|object)$/i;
    var buttonTypes = /^(button|submit|radio|checkbox|file|color|image)$/i;
    if ( event.defaultPrevented ||
         inputNodeNames.test(target.nodeName) ||
         isNodeName(target, 'input') && !buttonTypes.test(target.type) ||
         isNodeName(activeElement, 'video') ||
         isInsideYoutubeVideo(event) ||
         target.isContentEditable ||
         modifier ) {
      return true;
    }

    // [spacebar] should trigger button press, leave it alone
    if ((isNodeName(target, 'button') ||
         isNodeName(target, 'input') && buttonTypes.test(target.type)) &&
        event.keyCode === key.spacebar) {
      return true;
    }

    // [arrwow keys] on radio buttons should be left alone
    if (isNodeName(target, 'input') && target.type == 'radio' &&
        arrowKeys[event.keyCode])  {
      return true;
    }

    var shift, x = 0, y = 0;
    var overflowing = overflowingAncestor(activeElement);

    if (!overflowing) {
        // Chrome iframes seem to eat key events, which we need to
        // propagate up, if the iframe has nothing overflowing to scroll
        return (isFrame && isChrome) ? parent.keydown(event) : true;
    }

    var clientHeight = overflowing.clientHeight;

    if (overflowing == document.body) {
        clientHeight = window.innerHeight;
    }

    switch (event.keyCode) {
        case key.up:
            y = -options.arrowScroll;
            break;
        case key.down:
            y = options.arrowScroll;
            break;
        case key.spacebar: // (+ shift)
            shift = event.shiftKey ? 1 : -1;
            y = -shift * clientHeight * 0.9;
            break;
        case key.pageup:
            y = -clientHeight * 0.9;
            break;
        case key.pagedown:
            y = clientHeight * 0.9;
            break;
        case key.home:
            if (overflowing == document.body && document.scrollingElement)
                overflowing = document.scrollingElement;
            y = -overflowing.scrollTop;
            break;
        case key.end:
            var scroll = overflowing.scrollHeight - overflowing.scrollTop;
            var scrollRemaining = scroll - clientHeight;
            y = (scrollRemaining > 0) ? scrollRemaining + 10 : 0;
            break;
        case key.left:
            x = -options.arrowScroll;
            break;
        case key.right:
            x = options.arrowScroll;
            break;
        default:
            return true; // a key we don't care about
    }

    scrollArray(overflowing, x, y);
    event.preventDefault();
    scheduleClearCache();
}

/**
 * Mousedown event only for updating activeElement
 */
function mousedown(event) {
    activeElement = event.target;
}


/***********************************************
 * OVERFLOW
 ***********************************************/

var uniqueID = (function () {
    var i = 0;
    return function (el) {
        return el.uniqueID || (el.uniqueID = i++);
    };
})();

var cacheX = {}; // cleared out after a scrolling session
var cacheY = {}; // cleared out after a scrolling session
var clearCacheTimer;
var smoothBehaviorForElement = {};

//setInterval(function () { cache = {}; }, 10 * 1000);

function scheduleClearCache() {
    clearTimeout(clearCacheTimer);
    clearCacheTimer = setInterval(function () {
        cacheX = cacheY = smoothBehaviorForElement = {};
    }, 1*1000);
}

function setCache(elems, overflowing, x) {
    var cache = x ? cacheX : cacheY;
    for (var i = elems.length; i--;)
        cache[uniqueID(elems[i])] = overflowing;
    return overflowing;
}

function getCache(el, x) {
    return (x ? cacheX : cacheY)[uniqueID(el)];
}

//  (body)                (root)
//         | hidden | visible | scroll |  auto  |
// hidden  |   no   |    no   |   YES  |   YES  |
// visible |   no   |   YES   |   YES  |   YES  |
// scroll  |   no   |   YES   |   YES  |   YES  |
// auto    |   no   |   YES   |   YES  |   YES  |

function overflowingAncestor(el) {
    var elems = [];
    var body = document.body;
    var rootScrollHeight = root.scrollHeight;
    do {
        var cached = getCache(el, false);
        if (cached) {
            return setCache(elems, cached);
        }
        elems.push(el);
        if (rootScrollHeight === el.scrollHeight) {
            var topOverflowsNotHidden = overflowNotHidden(root) && overflowNotHidden(body);
            var isOverflowCSS = topOverflowsNotHidden || overflowAutoOrScroll(root);
            if (isFrame && isContentOverflowing(root) ||
               !isFrame && isOverflowCSS) {
                return setCache(elems, getScrollRoot());
            }
        } else if (isContentOverflowing(el) && overflowAutoOrScroll(el)) {
            return setCache(elems, el);
        }
    } while ((el = el.parentElement));
}

function isContentOverflowing(el) {
    return (el.clientHeight + 10 < el.scrollHeight);
}

// typically for <body> and <html>
function overflowNotHidden(el) {
    var overflow = getComputedStyle(el, '').getPropertyValue('overflow-y');
    return (overflow !== 'hidden');
}

// for all other elements
function overflowAutoOrScroll(el) {
    var overflow = getComputedStyle(el, '').getPropertyValue('overflow-y');
    return (overflow === 'scroll' || overflow === 'auto');
}

// for all other elements
function isScrollBehaviorSmooth(el) {
    var id = uniqueID(el);
    if (smoothBehaviorForElement[id] == null) {
        var scrollBehavior = getComputedStyle(el, '')['scroll-behavior'];
        smoothBehaviorForElement[id] = ('smooth' == scrollBehavior);
    }
    return smoothBehaviorForElement[id];
}


/***********************************************
 * HELPERS
 ***********************************************/

function addEvent(type, fn, arg) {
    window.addEventListener(type, fn, arg || false);
}

function removeEvent(type, fn, arg) {
    window.removeEventListener(type, fn, arg || false);
}

function isNodeName(el, tag) {
    return el && (el.nodeName||'').toLowerCase() === tag.toLowerCase();
}

function directionCheck(x, y) {
    x = (x > 0) ? 1 : -1;
    y = (y > 0) ? 1 : -1;
    if (direction.x !== x || direction.y !== y) {
        direction.x = x;
        direction.y = y;
        que = [];
        lastScroll = 0;
    }
}

if (window.localStorage && localStorage.SS_deltaBuffer) {
    try { // #46 Safari throws in private browsing for localStorage
        deltaBuffer = localStorage.SS_deltaBuffer.split(',');
    } catch (e) { }
}

function isTouchpad(deltaY) {
    if (!deltaY) return;
    if (!deltaBuffer.length) {
        deltaBuffer = [deltaY, deltaY, deltaY];
    }
    deltaY = Math.abs(deltaY);
    deltaBuffer.push(deltaY);
    deltaBuffer.shift();
    clearTimeout(deltaBufferTimer);
    deltaBufferTimer = setTimeout(function () {
        try { // #46 Safari throws in private browsing for localStorage
            localStorage.SS_deltaBuffer = deltaBuffer.join(',');
        } catch (e) { }
    }, 1000);
    var dpiScaledWheelDelta = deltaY > 120 && allDeltasDivisableBy(deltaY); // win64
    return !allDeltasDivisableBy(120) && !allDeltasDivisableBy(100) && !dpiScaledWheelDelta;
}

function isDivisible(n, divisor) {
    return (Math.floor(n / divisor) == n / divisor);
}

function allDeltasDivisableBy(divisor) {
    return (isDivisible(deltaBuffer[0], divisor) &&
            isDivisible(deltaBuffer[1], divisor) &&
            isDivisible(deltaBuffer[2], divisor));
}

function isInsideYoutubeVideo(event) {
    var elem = event.target;
    var isControl = false;
    if (document.URL.indexOf ('www.youtube.com/watch') != -1) {
        do {
            isControl = (elem.classList &&
                         elem.classList.contains('html5-video-controls'));
            if (isControl) break;
        } while ((elem = elem.parentNode));
    }
    return isControl;
}

var requestFrame = (function () {
      return (window.requestAnimationFrame       ||
              window.webkitRequestAnimationFrame ||
              window.mozRequestAnimationFrame    ||
              function (callback, element, delay) {
                 window.setTimeout(callback, delay || (1000/60));
             });
})();

var MutationObserver = (window.MutationObserver ||
                        window.WebKitMutationObserver ||
                        window.MozMutationObserver);

var getScrollRoot = (function() {
  var SCROLL_ROOT = document.scrollingElement;
  return function() {
    if (!SCROLL_ROOT) {
      var dummy = document.createElement('div');
      dummy.style.cssText = 'height:10000px;width:1px;';
      document.body.appendChild(dummy);
      var bodyScrollTop  = document.body.scrollTop;
      var docElScrollTop = document.documentElement.scrollTop;
      window.scrollBy(0, 3);
      if (document.body.scrollTop != bodyScrollTop)
        (SCROLL_ROOT = document.body);
      else
        (SCROLL_ROOT = document.documentElement);
      window.scrollBy(0, -3);
      document.body.removeChild(dummy);
    }
    return SCROLL_ROOT;
  };
})();


/***********************************************
 * PULSE (by Michael Herf)
 ***********************************************/

/**
 * Viscous fluid with a pulse for part and decay for the rest.
 * - Applies a fixed force over an interval (a damped acceleration), and
 * - Lets the exponential bleed away the velocity over a longer interval
 * - Michael Herf, http://stereopsis.com/stopping/
 */
function pulse_(x) {
    var val, start, expx;
    // test
    x = x * options.pulseScale;
    if (x < 1) { // acceleartion
        val = x - (1 - Math.exp(-x));
    } else {     // tail
        // the previous animation ended here:
        start = Math.exp(-1);
        // simple viscous drag
        x -= 1;
        expx = 1 - Math.exp(-x);
        val = start + (expx * (1 - start));
    }
    return val * options.pulseNormalize;
}

function pulse(x) {
    if (x >= 1) return 1;
    if (x <= 0) return 0;

    if (options.pulseNormalize == 1) {
        options.pulseNormalize /= pulse_(1);
    }
    return pulse_(x);
}


/***********************************************
 * FIRST RUN
 ***********************************************/

var userAgent = window.navigator.userAgent;
var isEdge    = /Edge/.test(userAgent); // thank you MS
var isChrome  = /chrome/i.test(userAgent) && !isEdge;
var isSafari  = /safari/i.test(userAgent) && !isEdge;
var isMobile  = /mobile/i.test(userAgent);
var isIEWin7  = /Windows NT 6.1/i.test(userAgent) && /rv:11/i.test(userAgent);
var isOldSafari = isSafari && (/Version\/8/i.test(userAgent) || /Version\/9/i.test(userAgent));
var isEnabledForBrowser = (isChrome || isSafari || isIEWin7) && !isMobile;

var supportsPassive = false;
try {
  window.addEventListener("test", null, Object.defineProperty({}, 'passive', {
    get: function () {
            supportsPassive = true;
        }
    }));
} catch(e) {}

var wheelOpt = supportsPassive ? { passive: false } : false;
var wheelEvent = 'onwheel' in document.createElement('div') ? 'wheel' : 'mousewheel';

if (wheelEvent && isEnabledForBrowser) {
    addEvent(wheelEvent, wheel, wheelOpt);
    addEvent('mousedown', mousedown);
    addEvent('load', init);
}


/***********************************************
 * PUBLIC INTERFACE
 ***********************************************/

function SmoothScroll(optionsToSet) {
    for (var key in optionsToSet)
        if (defaultOptions.hasOwnProperty(key))
            options[key] = optionsToSet[key];
}
SmoothScroll.destroy = cleanup;

if (window.SmoothScrollOptions) // async API
    SmoothScroll(window.SmoothScrollOptions);

if (typeof define === 'function' && define.amd)
    define(function() {
        return SmoothScroll;
    });
else if ('object' == typeof exports)
    module.exports = SmoothScroll;
else
    window.SmoothScroll = SmoothScroll;

})();;
//https://davidwalsh.name/javascript-debounce-function
// Returns a function, that, as long as it continues to be invoked, will not
// be triggered. The function will be called after it stops being called for
// N milliseconds. If `immediate` is passed, trigger the function on the
// leading edge, instead of the trailing.
function debounce(n,t,u){var e;return function(){var i=this,o=arguments,a=function(){e=null,u||n.apply(i,o)},c=u&&!e;clearTimeout(e),e=setTimeout(a,t),c&&n.apply(i,o)}};
/*!
 * Flickity PACKAGED v2.2.1
 * Touch, responsive, flickable carousels
 *
 * Licensed GPLv3 for open source use
 * or Flickity Commercial License for commercial use
 *
 * https://flickity.metafizzy.co
 * Copyright 2015-2019 Metafizzy
 */

!function ( e, i ) {"function" == typeof define && define.amd ? define( "jquery-bridget/jquery-bridget", [ "jquery" ], function ( t ) {return i( e, t )} ) : "object" == typeof module && module.exports ? module.exports = i( e, require( "jquery" ) ) : e.jQueryBridget = i( e, e.jQuery )}( window, function ( t, e ) {"use strict"; var i = Array.prototype.slice, n = t.console, d = void 0 === n ? function () {} : function ( t ) {n.error( t )}; function s( h, s, c ) {( c = c || e || t.jQuery ) && ( s.prototype.option || ( s.prototype.option = function ( t ) {c.isPlainObject( t ) && ( this.options = c.extend( !0, this.options, t ) )} ), c.fn[ h ] = function ( t ) {return "string" == typeof t ? function ( t, o, r ) {var a, l = "$()." + h + '("' + o + '")'; return t.each( function ( t, e ) {var i = c.data( e, h ); if ( i ) {var n = i[ o ]; if ( n && "_" != o.charAt( 0 ) ) {var s = n.apply( i, r ); a = void 0 === a ? s : a} else d( l + " is not a valid method" )} else d( h + " not initialized. Cannot call methods, i.e. " + l )} ), void 0 !== a ? a : t}( this, t, i.call( arguments, 1 ) ) : ( function ( t, n ) {t.each( function ( t, e ) {var i = c.data( e, h ); i ? ( i.option( n ), i._init() ) : ( i = new s( e, n ), c.data( e, h, i ) )} )}( this, t ), this )}, o( c ) )} function o( t ) {!t || t && t.bridget || ( t.bridget = s )} return o( e || t.jQuery ), s} ), function ( t, e ) {"function" == typeof define && define.amd ? define( "ev-emitter/ev-emitter", e ) : "object" == typeof module && module.exports ? module.exports = e() : t.EvEmitter = e()}( "undefined" != typeof window ? window : this, function () {function t() {} var e = t.prototype; return e.on = function ( t, e ) {if ( t && e ) {var i = this._events = this._events || {}, n = i[ t ] = i[ t ] || []; return -1 == n.indexOf( e ) && n.push( e ), this} }, e.once = function ( t, e ) {if ( t && e ) {this.on( t, e ); var i = this._onceEvents = this._onceEvents || {}; return ( i[ t ] = i[ t ] || {} )[ e ] = !0, this} }, e.off = function ( t, e ) {var i = this._events && this._events[ t ]; if ( i && i.length ) {var n = i.indexOf( e ); return -1 != n && i.splice( n, 1 ), this} }, e.emitEvent = function ( t, e ) {var i = this._events && this._events[ t ]; if ( i && i.length ) {i = i.slice( 0 ), e = e || []; for ( var n = this._onceEvents && this._onceEvents[ t ], s = 0; s < i.length; s++ ) {var o = i[ s ]; n && n[ o ] && ( this.off( t, o ), delete n[ o ] ), o.apply( this, e )} return this} }, e.allOff = function () {delete this._events, delete this._onceEvents}, t} ), function ( t, e ) {"function" == typeof define && define.amd ? define( "get-size/get-size", e ) : "object" == typeof module && module.exports ? module.exports = e() : t.getSize = e()}( window, function () {"use strict"; function m( t ) {var e = parseFloat( t ); return -1 == t.indexOf( "%" ) && !isNaN( e ) && e} var i = "undefined" == typeof console ? function () {} : function ( t ) {console.error( t )}, y = [ "paddingLeft", "paddingRight", "paddingTop", "paddingBottom", "marginLeft", "marginRight", "marginTop", "marginBottom", "borderLeftWidth", "borderRightWidth", "borderTopWidth", "borderBottomWidth" ], b = y.length; function E( t ) {var e = getComputedStyle( t ); return e || i( "Style returned " + e + ". Are you running this code in a hidden iframe on Firefox? See https://bit.ly/getsizebug1" ), e} var S, C = !1; function x( t ) {if ( function () {if ( !C ) {C = !0; var t = document.createElement( "div" ); t.style.width = "200px", t.style.padding = "1px 2px 3px 4px", t.style.borderStyle = "solid", t.style.borderWidth = "1px 2px 3px 4px", t.style.boxSizing = "border-box"; var e = document.body || document.documentElement; e.appendChild( t ); var i = E( t ); S = 200 == Math.round( m( i.width ) ), x.isBoxSizeOuter = S, e.removeChild( t )} }(), "string" == typeof t && ( t = document.querySelector( t ) ), t && "object" == typeof t && t.nodeType ) {var e = E( t ); if ( "none" == e.display ) return function () {for ( var t = {width: 0, height: 0, innerWidth: 0, innerHeight: 0, outerWidth: 0, outerHeight: 0}, e = 0; e < b; e++ ) {t[ y[ e ] ] = 0} return t}(); var i = {}; i.width = t.offsetWidth, i.height = t.offsetHeight; for ( var n = i.isBorderBox = "border-box" == e.boxSizing, s = 0; s < b; s++ ) {var o = y[ s ], r = e[ o ], a = parseFloat( r ); i[ o ] = isNaN( a ) ? 0 : a} var l = i.paddingLeft + i.paddingRight, h = i.paddingTop + i.paddingBottom, c = i.marginLeft + i.marginRight, d = i.marginTop + i.marginBottom, u = i.borderLeftWidth + i.borderRightWidth, f = i.borderTopWidth + i.borderBottomWidth, p = n && S, g = m( e.width ); !1 !== g && ( i.width = g + ( p ? 0 : l + u ) ); var v = m( e.height ); return !1 !== v && ( i.height = v + ( p ? 0 : h + f ) ), i.innerWidth = i.width - ( l + u ), i.innerHeight = i.height - ( h + f ), i.outerWidth = i.width + c, i.outerHeight = i.height + d, i} } return x} ), function ( t, e ) {"use strict"; "function" == typeof define && define.amd ? define( "desandro-matches-selector/matches-selector", e ) : "object" == typeof module && module.exports ? module.exports = e() : t.matchesSelector = e()}( window, function () {"use strict"; var i = function () {var t = window.Element.prototype; if ( t.matches ) return "matches"; if ( t.matchesSelector ) return "matchesSelector"; for ( var e = [ "webkit", "moz", "ms", "o" ], i = 0; i < e.length; i++ ) {var n = e[ i ] + "MatchesSelector"; if ( t[ n ] ) return n} }(); return function ( t, e ) {return t[ i ]( e )}} ), function ( e, i ) {"function" == typeof define && define.amd ? define( "fizzy-ui-utils/utils", [ "desandro-matches-selector/matches-selector" ], function ( t ) {return i( e, t )} ) : "object" == typeof module && module.exports ? module.exports = i( e, require( "desandro-matches-selector" ) ) : e.fizzyUIUtils = i( e, e.matchesSelector )}( window, function ( h, o ) {var c = {extend: function ( t, e ) {for ( var i in e ) t[ i ] = e[ i ]; return t}, modulo: function ( t, e ) {return ( t % e + e ) % e}}, e = Array.prototype.slice; c.makeArray = function ( t ) {return Array.isArray( t ) ? t : null == t ? [] : "object" == typeof t && "number" == typeof t.length ? e.call( t ) : [ t ]}, c.removeFrom = function ( t, e ) {var i = t.indexOf( e ); -1 != i && t.splice( i, 1 )}, c.getParent = function ( t, e ) {for ( ; t.parentNode && t != document.body; )if ( t = t.parentNode, o( t, e ) ) return t}, c.getQueryElement = function ( t ) {return "string" == typeof t ? document.querySelector( t ) : t}, c.handleEvent = function ( t ) {var e = "on" + t.type; this[ e ] && this[ e ]( t )}, c.filterFindElements = function ( t, n ) {t = c.makeArray( t ); var s = []; return t.forEach( function ( t ) {if ( t instanceof HTMLElement ) if ( n ) {o( t, n ) && s.push( t ); for ( var e = t.querySelectorAll( n ), i = 0; i < e.length; i++ )s.push( e[ i ] )} else s.push( t )} ), s}, c.debounceMethod = function ( t, e, n ) {n = n || 100; var s = t.prototype[ e ], o = e + "Timeout"; t.prototype[ e ] = function () {var t = this[ o ]; clearTimeout( t ); var e = arguments, i = this; this[ o ] = setTimeout( function () {s.apply( i, e ), delete i[ o ]}, n )}}, c.docReady = function ( t ) {var e = document.readyState; "complete" == e || "interactive" == e ? setTimeout( t ) : document.addEventListener( "DOMContentLoaded", t )}, c.toDashed = function ( t ) {return t.replace( /(.)([A-Z])/g, function ( t, e, i ) {return e + "-" + i} ).toLowerCase()}; var d = h.console; return c.htmlInit = function ( a, l ) {c.docReady( function () {var t = c.toDashed( l ), s = "data-" + t, e = document.querySelectorAll( "[" + s + "]" ), i = document.querySelectorAll( ".js-" + t ), n = c.makeArray( e ).concat( c.makeArray( i ) ), o = s + "-options", r = h.jQuery; n.forEach( function ( e ) {var t, i = e.getAttribute( s ) || e.getAttribute( o ); try {t = i && JSON.parse( i )} catch ( t ) {return void ( d && d.error( "Error parsing " + s + " on " + e.className + ": " + t ) )} var n = new a( e, t ); r && r.data( e, l, n )} )} )}, c} ), function ( e, i ) {"function" == typeof define && define.amd ? define( "flickity/js/cell", [ "get-size/get-size" ], function ( t ) {return i( e, t )} ) : "object" == typeof module && module.exports ? module.exports = i( e, require( "get-size" ) ) : ( e.Flickity = e.Flickity || {}, e.Flickity.Cell = i( e, e.getSize ) )}( window, function ( t, e ) {function i( t, e ) {this.element = t, this.parent = e, this.create()} var n = i.prototype; return n.create = function () {this.element.style.position = "absolute", this.element.setAttribute( "aria-hidden", "true" ), this.x = 0, this.shift = 0}, n.destroy = function () {this.unselect(), this.element.style.position = ""; var t = this.parent.originSide; this.element.style[ t ] = ""}, n.getSize = function () {this.size = e( this.element )}, n.setPosition = function ( t ) {this.x = t, this.updateTarget(), this.renderPosition( t )}, n.updateTarget = n.setDefaultTarget = function () {var t = "left" == this.parent.originSide ? "marginLeft" : "marginRight"; this.target = this.x + this.size[ t ] + this.size.width * this.parent.cellAlign}, n.renderPosition = function ( t ) {var e = this.parent.originSide; this.element.style[ e ] = this.parent.getPositionValue( t )}, n.select = function () {this.element.classList.add( "is-selected" ), this.element.removeAttribute( "aria-hidden" )}, n.unselect = function () {this.element.classList.remove( "is-selected" ), this.element.setAttribute( "aria-hidden", "true" )}, n.wrapShift = function ( t ) {this.shift = t, this.renderPosition( this.x + this.parent.slideableWidth * t )}, n.remove = function () {this.element.parentNode.removeChild( this.element )}, i} ), function ( t, e ) {"function" == typeof define && define.amd ? define( "flickity/js/slide", e ) : "object" == typeof module && module.exports ? module.exports = e() : ( t.Flickity = t.Flickity || {}, t.Flickity.Slide = e() )}( window, function () {"use strict"; function t( t ) {this.parent = t, this.isOriginLeft = "left" == t.originSide, this.cells = [], this.outerWidth = 0, this.height = 0} var e = t.prototype; return e.addCell = function ( t ) {if ( this.cells.push( t ), this.outerWidth += t.size.outerWidth, this.height = Math.max( t.size.outerHeight, this.height ), 1 == this.cells.length ) {this.x = t.x; var e = this.isOriginLeft ? "marginLeft" : "marginRight"; this.firstMargin = t.size[ e ]} }, e.updateTarget = function () {var t = this.isOriginLeft ? "marginRight" : "marginLeft", e = this.getLastCell(), i = e ? e.size[ t ] : 0, n = this.outerWidth - ( this.firstMargin + i ); this.target = this.x + this.firstMargin + n * this.parent.cellAlign}, e.getLastCell = function () {return this.cells[ this.cells.length - 1 ]}, e.select = function () {this.cells.forEach( function ( t ) {t.select()} )}, e.unselect = function () {this.cells.forEach( function ( t ) {t.unselect()} )}, e.getCellElements = function () {return this.cells.map( function ( t ) {return t.element} )}, t} ), function ( e, i ) {"function" == typeof define && define.amd ? define( "flickity/js/animate", [ "fizzy-ui-utils/utils" ], function ( t ) {return i( e, t )} ) : "object" == typeof module && module.exports ? module.exports = i( e, require( "fizzy-ui-utils" ) ) : ( e.Flickity = e.Flickity || {}, e.Flickity.animatePrototype = i( e, e.fizzyUIUtils ) )}( window, function ( t, e ) {var i = {startAnimation: function () {this.isAnimating || ( this.isAnimating = !0, this.restingFrames = 0, this.animate() )}, animate: function () {this.applyDragForce(), this.applySelectedAttraction(); var t = this.x; if ( this.integratePhysics(), this.positionSlider(), this.settle( t ), this.isAnimating ) {var e = this; requestAnimationFrame( function () {e.animate()} )} }, positionSlider: function () {var t = this.x; this.options.wrapAround && 1 < this.cells.length && ( t = e.modulo( t, this.slideableWidth ), t -= this.slideableWidth, this.shiftWrapCells( t ) ), this.setTranslateX( t, this.isAnimating ), this.dispatchScrollEvent()}, setTranslateX: function ( t, e ) {t += this.cursorPosition, t = this.options.rightToLeft ? -t : t; var i = this.getPositionValue( t ); this.slider.style.transform = e ? "translate3d(" + i + ",0,0)" : "translateX(" + i + ")"}, dispatchScrollEvent: function () {var t = this.slides[ 0 ]; if ( t ) {var e = -this.x - t.target, i = e / this.slidesWidth; this.dispatchEvent( "scroll", null, [ i, e ] )} }, positionSliderAtSelected: function () {this.cells.length && ( this.x = -this.selectedSlide.target, this.velocity = 0, this.positionSlider() )}, getPositionValue: function ( t ) {return this.options.percentPosition ? .01 * Math.round( t / this.size.innerWidth * 1e4 ) + "%" : Math.round( t ) + "px"}, settle: function ( t ) {this.isPointerDown || Math.round( 100 * this.x ) != Math.round( 100 * t ) || this.restingFrames++, 2 < this.restingFrames && ( this.isAnimating = !1, delete this.isFreeScrolling, this.positionSlider(), this.dispatchEvent( "settle", null, [ this.selectedIndex ] ) )}, shiftWrapCells: function ( t ) {var e = this.cursorPosition + t; this._shiftCells( this.beforeShiftCells, e, -1 ); var i = this.size.innerWidth - ( t + this.slideableWidth + this.cursorPosition ); this._shiftCells( this.afterShiftCells, i, 1 )}, _shiftCells: function ( t, e, i ) {for ( var n = 0; n < t.length; n++ ) {var s = t[ n ], o = 0 < e ? i : 0; s.wrapShift( o ), e -= s.size.outerWidth} }, _unshiftCells: function ( t ) {if ( t && t.length ) for ( var e = 0; e < t.length; e++ )t[ e ].wrapShift( 0 )}, integratePhysics: function () {this.x += this.velocity, this.velocity *= this.getFrictionFactor()}, applyForce: function ( t ) {this.velocity += t}, getFrictionFactor: function () {return 1 - this.options[ this.isFreeScrolling ? "freeScrollFriction" : "friction" ]}, getRestingPosition: function () {return this.x + this.velocity / ( 1 - this.getFrictionFactor() )}, applyDragForce: function () {if ( this.isDraggable && this.isPointerDown ) {var t = this.dragX - this.x - this.velocity; this.applyForce( t )} }, applySelectedAttraction: function () {if ( !( this.isDraggable && this.isPointerDown ) && !this.isFreeScrolling && this.slides.length ) {var t = ( -1 * this.selectedSlide.target - this.x ) * this.options.selectedAttraction; this.applyForce( t )} }}; return i} ), function ( r, a ) {if ( "function" == typeof define && define.amd ) define( "flickity/js/flickity", [ "ev-emitter/ev-emitter", "get-size/get-size", "fizzy-ui-utils/utils", "./cell", "./slide", "./animate" ], function ( t, e, i, n, s, o ) {return a( r, t, e, i, n, s, o )} ); else if ( "object" == typeof module && module.exports ) module.exports = a( r, require( "ev-emitter" ), require( "get-size" ), require( "fizzy-ui-utils" ), require( "./cell" ), require( "./slide" ), require( "./animate" ) ); else {var t = r.Flickity; r.Flickity = a( r, r.EvEmitter, r.getSize, r.fizzyUIUtils, t.Cell, t.Slide, t.animatePrototype )} }( window, function ( n, t, e, a, i, r, s ) {var l = n.jQuery, o = n.getComputedStyle, h = n.console; function c( t, e ) {for ( t = a.makeArray( t ); t.length; )e.appendChild( t.shift() )} var d = 0, u = {}; function f( t, e ) {var i = a.getQueryElement( t ); if ( i ) {if ( this.element = i, this.element.flickityGUID ) {var n = u[ this.element.flickityGUID ]; return n.option( e ), n} l && ( this.$element = l( this.element ) ), this.options = a.extend( {}, this.constructor.defaults ), this.option( e ), this._create()} else h && h.error( "Bad element for Flickity: " + ( i || t ) )} f.defaults = {accessibility: !0, cellAlign: "center", freeScrollFriction: .075, friction: .28, namespaceJQueryEvents: !0, percentPosition: !0, resize: !0, selectedAttraction: .025, setGallerySize: !0}, f.createMethods = []; var p = f.prototype; a.extend( p, t.prototype ), p._create = function () {var t = this.guid = ++d; for ( var e in this.element.flickityGUID = t, ( u[ t ] = this ).selectedIndex = 0, this.restingFrames = 0, this.x = 0, this.velocity = 0, this.originSide = this.options.rightToLeft ? "right" : "left", this.viewport = document.createElement( "div" ), this.viewport.className = "flickity-viewport", this._createSlider(), ( this.options.resize || this.options.watchCSS ) && n.addEventListener( "resize", this ), this.options.on ) {var i = this.options.on[ e ]; this.on( e, i )} f.createMethods.forEach( function ( t ) {this[ t ]()}, this ), this.options.watchCSS ? this.watchCSS() : this.activate()}, p.option = function ( t ) {a.extend( this.options, t )}, p.activate = function () {this.isActive || ( this.isActive = !0, this.element.classList.add( "flickity-enabled" ), this.options.rightToLeft && this.element.classList.add( "flickity-rtl" ), this.getSize(), c( this._filterFindCellElements( this.element.children ), this.slider ), this.viewport.appendChild( this.slider ), this.element.appendChild( this.viewport ), this.reloadCells(), this.options.accessibility && ( this.element.tabIndex = 0, this.element.addEventListener( "keydown", this ) ), this.emitEvent( "activate" ), this.selectInitialIndex(), this.isInitActivated = !0, this.dispatchEvent( "ready" ) )}, p._createSlider = function () {var t = document.createElement( "div" ); t.className = "flickity-slider", t.style[ this.originSide ] = 0, this.slider = t}, p._filterFindCellElements = function ( t ) {return a.filterFindElements( t, this.options.cellSelector )}, p.reloadCells = function () {this.cells = this._makeCells( this.slider.children ), this.positionCells(), this._getWrapShiftCells(), this.setGallerySize()}, p._makeCells = function ( t ) {return this._filterFindCellElements( t ).map( function ( t ) {return new i( t, this )}, this )}, p.getLastCell = function () {return this.cells[ this.cells.length - 1 ]}, p.getLastSlide = function () {return this.slides[ this.slides.length - 1 ]}, p.positionCells = function () {this._sizeCells( this.cells ), this._positionCells( 0 )}, p._positionCells = function ( t ) {t = t || 0, this.maxCellHeight = t && this.maxCellHeight || 0; var e = 0; if ( 0 < t ) {var i = this.cells[ t - 1 ]; e = i.x + i.size.outerWidth} for ( var n = this.cells.length, s = t; s < n; s++ ) {var o = this.cells[ s ]; o.setPosition( e ), e += o.size.outerWidth, this.maxCellHeight = Math.max( o.size.outerHeight, this.maxCellHeight )} this.slideableWidth = e, this.updateSlides(), this._containSlides(), this.slidesWidth = n ? this.getLastSlide().target - this.slides[ 0 ].target : 0}, p._sizeCells = function ( t ) {t.forEach( function ( t ) {t.getSize()} )}, p.updateSlides = function () {if ( this.slides = [], this.cells.length ) {var n = new r( this ); this.slides.push( n ); var s = "left" == this.originSide ? "marginRight" : "marginLeft", o = this._getCanCellFit(); this.cells.forEach( function ( t, e ) {if ( n.cells.length ) {var i = n.outerWidth - n.firstMargin + ( t.size.outerWidth - t.size[ s ] ); o.call( this, e, i ) || ( n.updateTarget(), n = new r( this ), this.slides.push( n ) ), n.addCell( t )} else n.addCell( t )}, this ), n.updateTarget(), this.updateSelectedSlide()} }, p._getCanCellFit = function () {var t = this.options.groupCells; if ( !t ) return function () {return !1}; if ( "number" == typeof t ) {var e = parseInt( t, 10 ); return function ( t ) {return t % e != 0}} var i = "string" == typeof t && t.match( /^(\d+)%$/ ), n = i ? parseInt( i[ 1 ], 10 ) / 100 : 1; return function ( t, e ) {return e <= ( this.size.innerWidth + 1 ) * n}}, p._init = p.reposition = function () {this.positionCells(), this.positionSliderAtSelected()}, p.getSize = function () {this.size = e( this.element ), this.setCellAlign(), this.cursorPosition = this.size.innerWidth * this.cellAlign}; var g = {center: {left: .5, right: .5}, left: {left: 0, right: 1}, right: {right: 0, left: 1}}; return p.setCellAlign = function () {var t = g[ this.options.cellAlign ]; this.cellAlign = t ? t[ this.originSide ] : this.options.cellAlign}, p.setGallerySize = function () {if ( this.options.setGallerySize ) {var t = this.options.adaptiveHeight && this.selectedSlide ? this.selectedSlide.height : this.maxCellHeight; this.viewport.style.height = t + "px"} }, p._getWrapShiftCells = function () {if ( this.options.wrapAround ) {this._unshiftCells( this.beforeShiftCells ), this._unshiftCells( this.afterShiftCells ); var t = this.cursorPosition, e = this.cells.length - 1; this.beforeShiftCells = this._getGapCells( t, e, -1 ), t = this.size.innerWidth - this.cursorPosition, this.afterShiftCells = this._getGapCells( t, 0, 1 )} }, p._getGapCells = function ( t, e, i ) {for ( var n = []; 0 < t; ) {var s = this.cells[ e ]; if ( !s ) break; n.push( s ), e += i, t -= s.size.outerWidth} return n}, p._containSlides = function () {if ( this.options.contain && !this.options.wrapAround && this.cells.length ) {var t = this.options.rightToLeft, e = t ? "marginRight" : "marginLeft", i = t ? "marginLeft" : "marginRight", n = this.slideableWidth - this.getLastCell().size[ i ], s = n < this.size.innerWidth, o = this.cursorPosition + this.cells[ 0 ].size[ e ], r = n - this.size.innerWidth * ( 1 - this.cellAlign ); this.slides.forEach( function ( t ) {s ? t.target = n * this.cellAlign : ( t.target = Math.max( t.target, o ), t.target = Math.min( t.target, r ) )}, this )} }, p.dispatchEvent = function ( t, e, i ) {var n = e ? [ e ].concat( i ) : i; if ( this.emitEvent( t, n ), l && this.$element ) {var s = t += this.options.namespaceJQueryEvents ? ".flickity" : ""; if ( e ) {var o = l.Event( e ); o.type = t, s = o} this.$element.trigger( s, i )} }, p.select = function ( t, e, i ) {if ( this.isActive && ( t = parseInt( t, 10 ), this._wrapSelect( t ), ( this.options.wrapAround || e ) && ( t = a.modulo( t, this.slides.length ) ), this.slides[ t ] ) ) {var n = this.selectedIndex; this.selectedIndex = t, this.updateSelectedSlide(), i ? this.positionSliderAtSelected() : this.startAnimation(), this.options.adaptiveHeight && this.setGallerySize(), this.dispatchEvent( "select", null, [ t ] ), t != n && this.dispatchEvent( "change", null, [ t ] ), this.dispatchEvent( "cellSelect" )} }, p._wrapSelect = function ( t ) {var e = this.slides.length; if ( !( this.options.wrapAround && 1 < e ) ) return t; var i = a.modulo( t, e ), n = Math.abs( i - this.selectedIndex ), s = Math.abs( i + e - this.selectedIndex ), o = Math.abs( i - e - this.selectedIndex ); !this.isDragSelect && s < n ? t += e : !this.isDragSelect && o < n && ( t -= e ), t < 0 ? this.x -= this.slideableWidth : e <= t && ( this.x += this.slideableWidth )}, p.previous = function ( t, e ) {this.select( this.selectedIndex - 1, t, e )}, p.next = function ( t, e ) {this.select( this.selectedIndex + 1, t, e )}, p.updateSelectedSlide = function () {var t = this.slides[ this.selectedIndex ]; t && ( this.unselectSelectedSlide(), ( this.selectedSlide = t ).select(), this.selectedCells = t.cells, this.selectedElements = t.getCellElements(), this.selectedCell = t.cells[ 0 ], this.selectedElement = this.selectedElements[ 0 ] )}, p.unselectSelectedSlide = function () {this.selectedSlide && this.selectedSlide.unselect()}, p.selectInitialIndex = function () {var t = this.options.initialIndex; if ( this.isInitActivated ) this.select( this.selectedIndex, !1, !0 ); else {if ( t && "string" == typeof t ) if ( this.queryCell( t ) ) return void this.selectCell( t, !1, !0 ); var e = 0; t && this.slides[ t ] && ( e = t ), this.select( e, !1, !0 )} }, p.selectCell = function ( t, e, i ) {var n = this.queryCell( t ); if ( n ) {var s = this.getCellSlideIndex( n ); this.select( s, e, i )} }, p.getCellSlideIndex = function ( t ) {for ( var e = 0; e < this.slides.length; e++ ) {if ( -1 != this.slides[ e ].cells.indexOf( t ) ) return e} }, p.getCell = function ( t ) {for ( var e = 0; e < this.cells.length; e++ ) {var i = this.cells[ e ]; if ( i.element == t ) return i} }, p.getCells = function ( t ) {t = a.makeArray( t ); var i = []; return t.forEach( function ( t ) {var e = this.getCell( t ); e && i.push( e )}, this ), i}, p.getCellElements = function () {return this.cells.map( function ( t ) {return t.element} )}, p.getParentCell = function ( t ) {var e = this.getCell( t ); return e || ( t = a.getParent( t, ".flickity-slider > *" ), this.getCell( t ) )}, p.getAdjacentCellElements = function ( t, e ) {if ( !t ) return this.selectedSlide.getCellElements(); e = void 0 === e ? this.selectedIndex : e; var i = this.slides.length; if ( i <= 1 + 2 * t ) return this.getCellElements(); for ( var n = [], s = e - t; s <= e + t; s++ ) {var o = this.options.wrapAround ? a.modulo( s, i ) : s, r = this.slides[ o ]; r && ( n = n.concat( r.getCellElements() ) )} return n}, p.queryCell = function ( t ) {if ( "number" == typeof t ) return this.cells[ t ]; if ( "string" == typeof t ) {if ( t.match( /^[#\.]?[\d\/]/ ) ) return; t = this.element.querySelector( t )} return this.getCell( t )}, p.uiChange = function () {this.emitEvent( "uiChange" )}, p.childUIPointerDown = function ( t ) {"touchstart" != t.type && t.preventDefault(), this.focus()}, p.onresize = function () {this.watchCSS(), this.resize()}, a.debounceMethod( f, "onresize", 150 ), p.resize = function () {if ( this.isActive ) {this.getSize(), this.options.wrapAround && ( this.x = a.modulo( this.x, this.slideableWidth ) ), this.positionCells(), this._getWrapShiftCells(), this.setGallerySize(), this.emitEvent( "resize" ); var t = this.selectedElements && this.selectedElements[ 0 ]; this.selectCell( t, !1, !0 )} }, p.watchCSS = function () {this.options.watchCSS && ( -1 != o( this.element, ":after" ).content.indexOf( "flickity" ) ? this.activate() : this.deactivate() )}, p.onkeydown = function ( t ) {var e = document.activeElement && document.activeElement != this.element; if ( this.options.accessibility && !e ) {var i = f.keyboardHandlers[ t.keyCode ]; i && i.call( this )} }, f.keyboardHandlers = {37: function () {var t = this.options.rightToLeft ? "next" : "previous"; this.uiChange(), this[ t ]()}, 39: function () {var t = this.options.rightToLeft ? "previous" : "next"; this.uiChange(), this[ t ]()}}, p.focus = function () {var t = n.pageYOffset; this.element.focus( {preventScroll: !0} ), n.pageYOffset != t && n.scrollTo( n.pageXOffset, t )}, p.deactivate = function () {this.isActive && ( this.element.classList.remove( "flickity-enabled" ), this.element.classList.remove( "flickity-rtl" ), this.unselectSelectedSlide(), this.cells.forEach( function ( t ) {t.destroy()} ), this.element.removeChild( this.viewport ), c( this.slider.children, this.element ), this.options.accessibility && ( this.element.removeAttribute( "tabIndex" ), this.element.removeEventListener( "keydown", this ) ), this.isActive = !1, this.emitEvent( "deactivate" ) )}, p.destroy = function () {this.deactivate(), n.removeEventListener( "resize", this ), this.allOff(), this.emitEvent( "destroy" ), l && this.$element && l.removeData( this.element, "flickity" ), delete this.element.flickityGUID, delete u[ this.guid ]}, a.extend( p, s ), f.data = function ( t ) {var e = ( t = a.getQueryElement( t ) ) && t.flickityGUID; return e && u[ e ]}, a.htmlInit( f, "flickity" ), l && l.bridget && l.bridget( "flickity", f ), f.setJQuery = function ( t ) {l = t}, f.Cell = i, f.Slide = r, f} ), function ( e, i ) {"function" == typeof define && define.amd ? define( "unipointer/unipointer", [ "ev-emitter/ev-emitter" ], function ( t ) {return i( e, t )} ) : "object" == typeof module && module.exports ? module.exports = i( e, require( "ev-emitter" ) ) : e.Unipointer = i( e, e.EvEmitter )}( window, function ( s, t ) {function e() {} var i = e.prototype = Object.create( t.prototype ); i.bindStartEvent = function ( t ) {this._bindStartEvent( t, !0 )}, i.unbindStartEvent = function ( t ) {this._bindStartEvent( t, !1 )}, i._bindStartEvent = function ( t, e ) {var i = ( e = void 0 === e || e ) ? "addEventListener" : "removeEventListener", n = "mousedown"; s.PointerEvent ? n = "pointerdown" : "ontouchstart" in s && ( n = "touchstart" ), t[ i ]( n, this )}, i.handleEvent = function ( t ) {var e = "on" + t.type; this[ e ] && this[ e ]( t )}, i.getTouch = function ( t ) {for ( var e = 0; e < t.length; e++ ) {var i = t[ e ]; if ( i.identifier == this.pointerIdentifier ) return i} }, i.onmousedown = function ( t ) {var e = t.button; e && 0 !== e && 1 !== e || this._pointerDown( t, t )}, i.ontouchstart = function ( t ) {this._pointerDown( t, t.changedTouches[ 0 ] )}, i.onpointerdown = function ( t ) {this._pointerDown( t, t )}, i._pointerDown = function ( t, e ) {t.button || this.isPointerDown || ( this.isPointerDown = !0, this.pointerIdentifier = void 0 !== e.pointerId ? e.pointerId : e.identifier, this.pointerDown( t, e ) )}, i.pointerDown = function ( t, e ) {this._bindPostStartEvents( t ), this.emitEvent( "pointerDown", [ t, e ] )}; var n = {mousedown: [ "mousemove", "mouseup" ], touchstart: [ "touchmove", "touchend", "touchcancel" ], pointerdown: [ "pointermove", "pointerup", "pointercancel" ]}; return i._bindPostStartEvents = function ( t ) {if ( t ) {var e = n[ t.type ]; e.forEach( function ( t ) {s.addEventListener( t, this )}, this ), this._boundPointerEvents = e} }, i._unbindPostStartEvents = function () {this._boundPointerEvents && ( this._boundPointerEvents.forEach( function ( t ) {s.removeEventListener( t, this )}, this ), delete this._boundPointerEvents )}, i.onmousemove = function ( t ) {this._pointerMove( t, t )}, i.onpointermove = function ( t ) {t.pointerId == this.pointerIdentifier && this._pointerMove( t, t )}, i.ontouchmove = function ( t ) {var e = this.getTouch( t.changedTouches ); e && this._pointerMove( t, e )}, i._pointerMove = function ( t, e ) {this.pointerMove( t, e )}, i.pointerMove = function ( t, e ) {this.emitEvent( "pointerMove", [ t, e ] )}, i.onmouseup = function ( t ) {this._pointerUp( t, t )}, i.onpointerup = function ( t ) {t.pointerId == this.pointerIdentifier && this._pointerUp( t, t )}, i.ontouchend = function ( t ) {var e = this.getTouch( t.changedTouches ); e && this._pointerUp( t, e )}, i._pointerUp = function ( t, e ) {this._pointerDone(), this.pointerUp( t, e )}, i.pointerUp = function ( t, e ) {this.emitEvent( "pointerUp", [ t, e ] )}, i._pointerDone = function () {this._pointerReset(), this._unbindPostStartEvents(), this.pointerDone()}, i._pointerReset = function () {this.isPointerDown = !1, delete this.pointerIdentifier}, i.pointerDone = function () {}, i.onpointercancel = function ( t ) {t.pointerId == this.pointerIdentifier && this._pointerCancel( t, t )}, i.ontouchcancel = function ( t ) {var e = this.getTouch( t.changedTouches ); e && this._pointerCancel( t, e )}, i._pointerCancel = function ( t, e ) {this._pointerDone(), this.pointerCancel( t, e )}, i.pointerCancel = function ( t, e ) {this.emitEvent( "pointerCancel", [ t, e ] )}, e.getPointerPoint = function ( t ) {return {x: t.pageX, y: t.pageY}}, e} ), function ( e, i ) {"function" == typeof define && define.amd ? define( "unidragger/unidragger", [ "unipointer/unipointer" ], function ( t ) {return i( e, t )} ) : "object" == typeof module && module.exports ? module.exports = i( e, require( "unipointer" ) ) : e.Unidragger = i( e, e.Unipointer )}( window, function ( o, t ) {function e() {} var i = e.prototype = Object.create( t.prototype ); i.bindHandles = function () {this._bindHandles( !0 )}, i.unbindHandles = function () {this._bindHandles( !1 )}, i._bindHandles = function ( t ) {for ( var e = ( t = void 0 === t || t ) ? "addEventListener" : "removeEventListener", i = t ? this._touchActionValue : "", n = 0; n < this.handles.length; n++ ) {var s = this.handles[ n ]; this._bindStartEvent( s, t ), s[ e ]( "click", this ), o.PointerEvent && ( s.style.touchAction = i )} }, i._touchActionValue = "none", i.pointerDown = function ( t, e ) {this.okayPointerDown( t ) && ( this.pointerDownPointer = e, t.preventDefault(), this.pointerDownBlur(), this._bindPostStartEvents( t ), this.emitEvent( "pointerDown", [ t, e ] ) )}; var s = {TEXTAREA: !0, INPUT: !0, SELECT: !0, OPTION: !0}, r = {radio: !0, checkbox: !0, button: !0, submit: !0, image: !0, file: !0}; return i.okayPointerDown = function ( t ) {var e = s[ t.target.nodeName ], i = r[ t.target.type ], n = !e || i; return n || this._pointerReset(), n}, i.pointerDownBlur = function () {var t = document.activeElement; t && t.blur && t != document.body && t.blur()}, i.pointerMove = function ( t, e ) {var i = this._dragPointerMove( t, e ); this.emitEvent( "pointerMove", [ t, e, i ] ), this._dragMove( t, e, i )}, i._dragPointerMove = function ( t, e ) {var i = {x: e.pageX - this.pointerDownPointer.pageX, y: e.pageY - this.pointerDownPointer.pageY}; return !this.isDragging && this.hasDragStarted( i ) && this._dragStart( t, e ), i}, i.hasDragStarted = function ( t ) {return 3 < Math.abs( t.x ) || 3 < Math.abs( t.y )}, i.pointerUp = function ( t, e ) {this.emitEvent( "pointerUp", [ t, e ] ), this._dragPointerUp( t, e )}, i._dragPointerUp = function ( t, e ) {this.isDragging ? this._dragEnd( t, e ) : this._staticClick( t, e )}, i._dragStart = function ( t, e ) {this.isDragging = !0, this.isPreventingClicks = !0, this.dragStart( t, e )}, i.dragStart = function ( t, e ) {this.emitEvent( "dragStart", [ t, e ] )}, i._dragMove = function ( t, e, i ) {this.isDragging && this.dragMove( t, e, i )}, i.dragMove = function ( t, e, i ) {t.preventDefault(), this.emitEvent( "dragMove", [ t, e, i ] )}, i._dragEnd = function ( t, e ) {this.isDragging = !1, setTimeout( function () {delete this.isPreventingClicks}.bind( this ) ), this.dragEnd( t, e )}, i.dragEnd = function ( t, e ) {this.emitEvent( "dragEnd", [ t, e ] )}, i.onclick = function ( t ) {this.isPreventingClicks && t.preventDefault()}, i._staticClick = function ( t, e ) {this.isIgnoringMouseUp && "mouseup" == t.type || ( this.staticClick( t, e ), "mouseup" != t.type && ( this.isIgnoringMouseUp = !0, setTimeout( function () {delete this.isIgnoringMouseUp}.bind( this ), 400 ) ) )}, i.staticClick = function ( t, e ) {this.emitEvent( "staticClick", [ t, e ] )}, e.getPointerPoint = t.getPointerPoint, e} ), function ( n, s ) {"function" == typeof define && define.amd ? define( "flickity/js/drag", [ "./flickity", "unidragger/unidragger", "fizzy-ui-utils/utils" ], function ( t, e, i ) {return s( n, t, e, i )} ) : "object" == typeof module && module.exports ? module.exports = s( n, require( "./flickity" ), require( "unidragger" ), require( "fizzy-ui-utils" ) ) : n.Flickity = s( n, n.Flickity, n.Unidragger, n.fizzyUIUtils )}( window, function ( i, t, e, a ) {a.extend( t.defaults, {draggable: ">1", dragThreshold: 3} ), t.createMethods.push( "_createDrag" ); var n = t.prototype; a.extend( n, e.prototype ), n._touchActionValue = "pan-y"; var s = "createTouch" in document, o = !1; n._createDrag = function () {this.on( "activate", this.onActivateDrag ), this.on( "uiChange", this._uiChangeDrag ), this.on( "deactivate", this.onDeactivateDrag ), this.on( "cellChange", this.updateDraggable ), s && !o && ( i.addEventListener( "touchmove", function () {} ), o = !0 )}, n.onActivateDrag = function () {this.handles = [ this.viewport ], this.bindHandles(), this.updateDraggable()}, n.onDeactivateDrag = function () {this.unbindHandles(), this.element.classList.remove( "is-draggable" )}, n.updateDraggable = function () {">1" == this.options.draggable ? this.isDraggable = 1 < this.slides.length : this.isDraggable = this.options.draggable, this.isDraggable ? this.element.classList.add( "is-draggable" ) : this.element.classList.remove( "is-draggable" )}, n.bindDrag = function () {this.options.draggable = !0, this.updateDraggable()}, n.unbindDrag = function () {this.options.draggable = !1, this.updateDraggable()}, n._uiChangeDrag = function () {delete this.isFreeScrolling}, n.pointerDown = function ( t, e ) {this.isDraggable ? this.okayPointerDown( t ) && ( this._pointerDownPreventDefault( t ), this.pointerDownFocus( t ), document.activeElement != this.element && this.pointerDownBlur(), this.dragX = this.x, this.viewport.classList.add( "is-pointer-down" ), this.pointerDownScroll = l(), i.addEventListener( "scroll", this ), this._pointerDownDefault( t, e ) ) : this._pointerDownDefault( t, e )}, n._pointerDownDefault = function ( t, e ) {this.pointerDownPointer = {pageX: e.pageX, pageY: e.pageY}, this._bindPostStartEvents( t ), this.dispatchEvent( "pointerDown", t, [ e ] )}; var r = {INPUT: !0, TEXTAREA: !0, SELECT: !0}; function l() {return {x: i.pageXOffset, y: i.pageYOffset}} return n.pointerDownFocus = function ( t ) {r[ t.target.nodeName ] || this.focus()}, n._pointerDownPreventDefault = function ( t ) {var e = "touchstart" == t.type, i = "touch" == t.pointerType, n = r[ t.target.nodeName ]; e || i || n || t.preventDefault()}, n.hasDragStarted = function ( t ) {return Math.abs( t.x ) > this.options.dragThreshold}, n.pointerUp = function ( t, e ) {delete this.isTouchScrolling, this.viewport.classList.remove( "is-pointer-down" ), this.dispatchEvent( "pointerUp", t, [ e ] ), this._dragPointerUp( t, e )}, n.pointerDone = function () {i.removeEventListener( "scroll", this ), delete this.pointerDownScroll}, n.dragStart = function ( t, e ) {this.isDraggable && ( this.dragStartPosition = this.x, this.startAnimation(), i.removeEventListener( "scroll", this ), this.dispatchEvent( "dragStart", t, [ e ] ) )}, n.pointerMove = function ( t, e ) {var i = this._dragPointerMove( t, e ); this.dispatchEvent( "pointerMove", t, [ e, i ] ), this._dragMove( t, e, i )}, n.dragMove = function ( t, e, i ) {if ( this.isDraggable ) {t.preventDefault(), this.previousDragX = this.dragX; var n = this.options.rightToLeft ? -1 : 1; this.options.wrapAround && ( i.x = i.x % this.slideableWidth ); var s = this.dragStartPosition + i.x * n; if ( !this.options.wrapAround && this.slides.length ) {var o = Math.max( -this.slides[ 0 ].target, this.dragStartPosition ); s = o < s ? .5 * ( s + o ) : s; var r = Math.min( -this.getLastSlide().target, this.dragStartPosition ); s = s < r ? .5 * ( s + r ) : s} this.dragX = s, this.dragMoveTime = new Date, this.dispatchEvent( "dragMove", t, [ e, i ] )} }, n.dragEnd = function ( t, e ) {if ( this.isDraggable ) {this.options.freeScroll && ( this.isFreeScrolling = !0 ); var i = this.dragEndRestingSelect(); if ( this.options.freeScroll && !this.options.wrapAround ) {var n = this.getRestingPosition(); this.isFreeScrolling = -n > this.slides[ 0 ].target && -n < this.getLastSlide().target} else this.options.freeScroll || i != this.selectedIndex || ( i += this.dragEndBoostSelect() ); delete this.previousDragX, this.isDragSelect = this.options.wrapAround, this.select( i ), delete this.isDragSelect, this.dispatchEvent( "dragEnd", t, [ e ] )} }, n.dragEndRestingSelect = function () {var t = this.getRestingPosition(), e = Math.abs( this.getSlideDistance( -t, this.selectedIndex ) ), i = this._getClosestResting( t, e, 1 ), n = this._getClosestResting( t, e, -1 ); return i.distance < n.distance ? i.index : n.index}, n._getClosestResting = function ( t, e, i ) {for ( var n = this.selectedIndex, s = 1 / 0, o = this.options.contain && !this.options.wrapAround ? function ( t, e ) {return t <= e} : function ( t, e ) {return t < e}; o( e, s ) && ( n += i, s = e, null !== ( e = this.getSlideDistance( -t, n ) ) ); )e = Math.abs( e ); return {distance: s, index: n - i}}, n.getSlideDistance = function ( t, e ) {var i = this.slides.length, n = this.options.wrapAround && 1 < i, s = n ? a.modulo( e, i ) : e, o = this.slides[ s ]; if ( !o ) return null; var r = n ? this.slideableWidth * Math.floor( e / i ) : 0; return t - ( o.target + r )}, n.dragEndBoostSelect = function () {if ( void 0 === this.previousDragX || !this.dragMoveTime || 100 < new Date - this.dragMoveTime ) return 0; var t = this.getSlideDistance( -this.dragX, this.selectedIndex ), e = this.previousDragX - this.dragX; return 0 < t && 0 < e ? 1 : t < 0 && e < 0 ? -1 : 0}, n.staticClick = function ( t, e ) {var i = this.getParentCell( t.target ), n = i && i.element, s = i && this.cells.indexOf( i ); this.dispatchEvent( "staticClick", t, [ e, n, s ] )}, n.onscroll = function () {var t = l(), e = this.pointerDownScroll.x - t.x, i = this.pointerDownScroll.y - t.y; ( 3 < Math.abs( e ) || 3 < Math.abs( i ) ) && this._pointerDone()}, t} ), function ( n, s ) {"function" == typeof define && define.amd ? define( "flickity/js/prev-next-button", [ "./flickity", "unipointer/unipointer", "fizzy-ui-utils/utils" ], function ( t, e, i ) {return s( n, t, e, i )} ) : "object" == typeof module && module.exports ? module.exports = s( n, require( "./flickity" ), require( "unipointer" ), require( "fizzy-ui-utils" ) ) : s( n, n.Flickity, n.Unipointer, n.fizzyUIUtils )}( window, function ( t, e, i, n ) {"use strict"; var s = "http://www.w3.org/2000/svg"; function o( t, e ) {this.direction = t, this.parent = e, this._create()} ( o.prototype = Object.create( i.prototype ) )._create = function () {this.isEnabled = !0, this.isPrevious = -1 == this.direction; var t = this.parent.options.rightToLeft ? 1 : -1; this.isLeft = this.direction == t; var e = this.element = document.createElement( "button" ); e.className = "flickity-button flickity-prev-next-button", e.className += this.isPrevious ? " previous" : " next", e.setAttribute( "type", "button" ), this.disable(), e.setAttribute( "aria-label", this.isPrevious ? "Previous" : "Next" ); var i = this.createSVG(); e.appendChild( i ), this.parent.on( "select", this.update.bind( this ) ), this.on( "pointerDown", this.parent.childUIPointerDown.bind( this.parent ) )}, o.prototype.activate = function () {this.bindStartEvent( this.element ), this.element.addEventListener( "click", this ), this.parent.element.appendChild( this.element )}, o.prototype.deactivate = function () {this.parent.element.removeChild( this.element ), this.unbindStartEvent( this.element ), this.element.removeEventListener( "click", this )}, o.prototype.createSVG = function () {var t = document.createElementNS( s, "svg" ); t.setAttribute( "class", "flickity-button-icon" ), t.setAttribute( "viewBox", "0 0 100 100" ); var e = document.createElementNS( s, "path" ), i = function ( t ) {return "string" != typeof t ? "M " + t.x0 + ",50 L " + t.x1 + "," + ( t.y1 + 50 ) + " L " + t.x2 + "," + ( t.y2 + 50 ) + " L " + t.x3 + ",50  L " + t.x2 + "," + ( 50 - t.y2 ) + " L " + t.x1 + "," + ( 50 - t.y1 ) + " Z" : t}( this.parent.options.arrowShape ); return e.setAttribute( "d", i ), e.setAttribute( "class", "arrow" ), this.isLeft || e.setAttribute( "transform", "translate(100, 100) rotate(180) " ), t.appendChild( e ), t}, o.prototype.handleEvent = n.handleEvent, o.prototype.onclick = function () {if ( this.isEnabled ) {this.parent.uiChange(); var t = this.isPrevious ? "previous" : "next"; this.parent[ t ]()} }, o.prototype.enable = function () {this.isEnabled || ( this.element.disabled = !1, this.isEnabled = !0 )}, o.prototype.disable = function () {this.isEnabled && ( this.element.disabled = !0, this.isEnabled = !1 )}, o.prototype.update = function () {var t = this.parent.slides; if ( this.parent.options.wrapAround && 1 < t.length ) this.enable(); else {var e = t.length ? t.length - 1 : 0, i = this.isPrevious ? 0 : e; this[ this.parent.selectedIndex == i ? "disable" : "enable" ]()} }, o.prototype.destroy = function () {this.deactivate(), this.allOff()}, n.extend( e.defaults, {prevNextButtons: !0, arrowShape: {x0: 10, x1: 60, y1: 50, x2: 70, y2: 40, x3: 30}} ), e.createMethods.push( "_createPrevNextButtons" ); var r = e.prototype; return r._createPrevNextButtons = function () {this.options.prevNextButtons && ( this.prevButton = new o( -1, this ), this.nextButton = new o( 1, this ), this.on( "activate", this.activatePrevNextButtons ) )}, r.activatePrevNextButtons = function () {this.prevButton.activate(), this.nextButton.activate(), this.on( "deactivate", this.deactivatePrevNextButtons )}, r.deactivatePrevNextButtons = function () {this.prevButton.deactivate(), this.nextButton.deactivate(), this.off( "deactivate", this.deactivatePrevNextButtons )}, e.PrevNextButton = o, e} ), function ( n, s ) {"function" == typeof define && define.amd ? define( "flickity/js/page-dots", [ "./flickity", "unipointer/unipointer", "fizzy-ui-utils/utils" ], function ( t, e, i ) {return s( n, t, e, i )} ) : "object" == typeof module && module.exports ? module.exports = s( n, require( "./flickity" ), require( "unipointer" ), require( "fizzy-ui-utils" ) ) : s( n, n.Flickity, n.Unipointer, n.fizzyUIUtils )}( window, function ( t, e, i, n ) {function s( t ) {this.parent = t, this._create()} ( s.prototype = Object.create( i.prototype ) )._create = function () {this.holder = document.createElement( "ol" ), this.holder.className = "flickity-page-dots", this.dots = [], this.handleClick = this.onClick.bind( this ), this.on( "pointerDown", this.parent.childUIPointerDown.bind( this.parent ) )}, s.prototype.activate = function () {this.setDots(), this.holder.addEventListener( "click", this.handleClick ), this.bindStartEvent( this.holder ), this.parent.element.appendChild( this.holder )}, s.prototype.deactivate = function () {this.holder.removeEventListener( "click", this.handleClick ), this.unbindStartEvent( this.holder ), this.parent.element.removeChild( this.holder )}, s.prototype.setDots = function () {var t = this.parent.slides.length - this.dots.length; 0 < t ? this.addDots( t ) : t < 0 && this.removeDots( -t )}, s.prototype.addDots = function ( t ) {for ( var e = document.createDocumentFragment(), i = [], n = this.dots.length, s = n + t, o = n; o < s; o++ ) {var r = document.createElement( "li" ); r.className = "dot", r.setAttribute( "aria-label", "Page dot " + ( o + 1 ) ), e.appendChild( r ), i.push( r )} this.holder.appendChild( e ), this.dots = this.dots.concat( i )}, s.prototype.removeDots = function ( t ) {this.dots.splice( this.dots.length - t, t ).forEach( function ( t ) {this.holder.removeChild( t )}, this )}, s.prototype.updateSelected = function () {this.selectedDot && ( this.selectedDot.className = "dot", this.selectedDot.removeAttribute( "aria-current" ) ), this.dots.length && ( this.selectedDot = this.dots[ this.parent.selectedIndex ], this.selectedDot.className = "dot is-selected", this.selectedDot.setAttribute( "aria-current", "step" ) )}, s.prototype.onTap = s.prototype.onClick = function ( t ) {var e = t.target; if ( "LI" == e.nodeName ) {this.parent.uiChange(); var i = this.dots.indexOf( e ); this.parent.select( i )} }, s.prototype.destroy = function () {this.deactivate(), this.allOff()}, e.PageDots = s, n.extend( e.defaults, {pageDots: !0} ), e.createMethods.push( "_createPageDots" ); var o = e.prototype; return o._createPageDots = function () {this.options.pageDots && ( this.pageDots = new s( this ), this.on( "activate", this.activatePageDots ), this.on( "select", this.updateSelectedPageDots ), this.on( "cellChange", this.updatePageDots ), this.on( "resize", this.updatePageDots ), this.on( "deactivate", this.deactivatePageDots ) )}, o.activatePageDots = function () {this.pageDots.activate()}, o.updateSelectedPageDots = function () {this.pageDots.updateSelected()}, o.updatePageDots = function () {this.pageDots.setDots()}, o.deactivatePageDots = function () {this.pageDots.deactivate()}, e.PageDots = s, e} ), function ( t, n ) {"function" == typeof define && define.amd ? define( "flickity/js/player", [ "ev-emitter/ev-emitter", "fizzy-ui-utils/utils", "./flickity" ], function ( t, e, i ) {return n( t, e, i )} ) : "object" == typeof module && module.exports ? module.exports = n( require( "ev-emitter" ), require( "fizzy-ui-utils" ), require( "./flickity" ) ) : n( t.EvEmitter, t.fizzyUIUtils, t.Flickity )}( window, function ( t, e, i ) {function n( t ) {this.parent = t, this.state = "stopped", this.onVisibilityChange = this.visibilityChange.bind( this ), this.onVisibilityPlay = this.visibilityPlay.bind( this )} ( n.prototype = Object.create( t.prototype ) ).play = function () {"playing" != this.state && ( document.hidden ? document.addEventListener( "visibilitychange", this.onVisibilityPlay ) : ( this.state = "playing", document.addEventListener( "visibilitychange", this.onVisibilityChange ), this.tick() ) )}, n.prototype.tick = function () {if ( "playing" == this.state ) {var t = this.parent.options.autoPlay; t = "number" == typeof t ? t : 3e3; var e = this; this.clear(), this.timeout = setTimeout( function () {e.parent.next( !0 ), e.tick()}, t )} }, n.prototype.stop = function () {this.state = "stopped", this.clear(), document.removeEventListener( "visibilitychange", this.onVisibilityChange )}, n.prototype.clear = function () {clearTimeout( this.timeout )}, n.prototype.pause = function () {"playing" == this.state && ( this.state = "paused", this.clear() )}, n.prototype.unpause = function () {"paused" == this.state && this.play()}, n.prototype.visibilityChange = function () {this[ document.hidden ? "pause" : "unpause" ]()}, n.prototype.visibilityPlay = function () {this.play(), document.removeEventListener( "visibilitychange", this.onVisibilityPlay )}, e.extend( i.defaults, {pauseAutoPlayOnHover: !0} ), i.createMethods.push( "_createPlayer" ); var s = i.prototype; return s._createPlayer = function () {this.player = new n( this ), this.on( "activate", this.activatePlayer ), this.on( "uiChange", this.stopPlayer ), this.on( "pointerDown", this.stopPlayer ), this.on( "deactivate", this.deactivatePlayer )}, s.activatePlayer = function () {this.options.autoPlay && ( this.player.play(), this.element.addEventListener( "mouseenter", this ) )}, s.playPlayer = function () {this.player.play()}, s.stopPlayer = function () {this.player.stop()}, s.pausePlayer = function () {this.player.pause()}, s.unpausePlayer = function () {this.player.unpause()}, s.deactivatePlayer = function () {this.player.stop(), this.element.removeEventListener( "mouseenter", this )}, s.onmouseenter = function () {this.options.pauseAutoPlayOnHover && ( this.player.pause(), this.element.addEventListener( "mouseleave", this ) )}, s.onmouseleave = function () {this.player.unpause(), this.element.removeEventListener( "mouseleave", this )}, i.Player = n, i} ), function ( i, n ) {"function" == typeof define && define.amd ? define( "flickity/js/add-remove-cell", [ "./flickity", "fizzy-ui-utils/utils" ], function ( t, e ) {return n( i, t, e )} ) : "object" == typeof module && module.exports ? module.exports = n( i, require( "./flickity" ), require( "fizzy-ui-utils" ) ) : n( i, i.Flickity, i.fizzyUIUtils )}( window, function ( t, e, n ) {var i = e.prototype; return i.insert = function ( t, e ) {var i = this._makeCells( t ); if ( i && i.length ) {var n = this.cells.length; e = void 0 === e ? n : e; var s = function ( t ) {var e = document.createDocumentFragment(); return t.forEach( function ( t ) {e.appendChild( t.element )} ), e}( i ), o = e == n; if ( o ) this.slider.appendChild( s ); else {var r = this.cells[ e ].element; this.slider.insertBefore( s, r )} if ( 0 === e ) this.cells = i.concat( this.cells ); else if ( o ) this.cells = this.cells.concat( i ); else {var a = this.cells.splice( e, n - e ); this.cells = this.cells.concat( i ).concat( a )} this._sizeCells( i ), this.cellChange( e, !0 )} }, i.append = function ( t ) {this.insert( t, this.cells.length )}, i.prepend = function ( t ) {this.insert( t, 0 )}, i.remove = function ( t ) {var e = this.getCells( t ); if ( e && e.length ) {var i = this.cells.length - 1; e.forEach( function ( t ) {t.remove(); var e = this.cells.indexOf( t ); i = Math.min( e, i ), n.removeFrom( this.cells, t )}, this ), this.cellChange( i, !0 )} }, i.cellSizeChange = function ( t ) {var e = this.getCell( t ); if ( e ) {e.getSize(); var i = this.cells.indexOf( e ); this.cellChange( i )} }, i.cellChange = function ( t, e ) {var i = this.selectedElement; this._positionCells( t ), this._getWrapShiftCells(), this.setGallerySize(); var n = this.getCell( i ); n && ( this.selectedIndex = this.getCellSlideIndex( n ) ), this.selectedIndex = Math.min( this.slides.length - 1, this.selectedIndex ), this.emitEvent( "cellChange", [ t ] ), this.select( this.selectedIndex ), e && this.positionSliderAtSelected()}, e} ), function ( i, n ) {"function" == typeof define && define.amd ? define( "flickity/js/lazyload", [ "./flickity", "fizzy-ui-utils/utils" ], function ( t, e ) {return n( i, t, e )} ) : "object" == typeof module && module.exports ? module.exports = n( i, require( "./flickity" ), require( "fizzy-ui-utils" ) ) : n( i, i.Flickity, i.fizzyUIUtils )}( window, function ( t, e, o ) {"use strict"; e.createMethods.push( "_createLazyload" ); var i = e.prototype; function s( t, e ) {this.img = t, this.flickity = e, this.load()} return i._createLazyload = function () {this.on( "select", this.lazyLoad )}, i.lazyLoad = function () {var t = this.options.lazyLoad; if ( t ) {var e = "number" == typeof t ? t : 0, i = this.getAdjacentCellElements( e ), n = []; i.forEach( function ( t ) {var e = function ( t ) {if ( "IMG" == t.nodeName ) {var e = t.getAttribute( "data-flickity-lazyload" ), i = t.getAttribute( "data-flickity-lazyload-src" ), n = t.getAttribute( "data-flickity-lazyload-srcset" ); if ( e || i || n ) return [ t ]} var s = t.querySelectorAll( "img[data-flickity-lazyload], img[data-flickity-lazyload-src], img[data-flickity-lazyload-srcset]" ); return o.makeArray( s )}( t ); n = n.concat( e )} ), n.forEach( function ( t ) {new s( t, this )}, this )} }, s.prototype.handleEvent = o.handleEvent, s.prototype.load = function () {this.img.addEventListener( "load", this ), this.img.addEventListener( "error", this ); var t = this.img.getAttribute( "data-flickity-lazyload" ) || this.img.getAttribute( "data-flickity-lazyload-src" ), e = this.img.getAttribute( "data-flickity-lazyload-srcset" ); this.img.src = t, e && this.img.setAttribute( "srcset", e ), this.img.removeAttribute( "data-flickity-lazyload" ), this.img.removeAttribute( "data-flickity-lazyload-src" ), this.img.removeAttribute( "data-flickity-lazyload-srcset" )}, s.prototype.onload = function ( t ) {this.complete( t, "flickity-lazyloaded" )}, s.prototype.onerror = function ( t ) {this.complete( t, "flickity-lazyerror" )}, s.prototype.complete = function ( t, e ) {this.img.removeEventListener( "load", this ), this.img.removeEventListener( "error", this ); var i = this.flickity.getParentCell( this.img ), n = i && i.element; this.flickity.cellSizeChange( n ), this.img.classList.add( e ), this.flickity.dispatchEvent( "lazyLoad", t, n )}, e.LazyLoader = s, e} ), function ( t, e ) {"function" == typeof define && define.amd ? define( "flickity/js/index", [ "./flickity", "./drag", "./prev-next-button", "./page-dots", "./player", "./add-remove-cell", "./lazyload" ], e ) : "object" == typeof module && module.exports && ( module.exports = e( require( "./flickity" ), require( "./drag" ), require( "./prev-next-button" ), require( "./page-dots" ), require( "./player" ), require( "./add-remove-cell" ), require( "./lazyload" ) ) )}( window, function ( t ) {return t} ), function ( t, e ) {"function" == typeof define && define.amd ? define( "flickity-as-nav-for/as-nav-for", [ "flickity/js/index", "fizzy-ui-utils/utils" ], e ) : "object" == typeof module && module.exports ? module.exports = e( require( "flickity" ), require( "fizzy-ui-utils" ) ) : t.Flickity = e( t.Flickity, t.fizzyUIUtils )}( window, function ( n, s ) {n.createMethods.push( "_createAsNavFor" ); var t = n.prototype; return t._createAsNavFor = function () {this.on( "activate", this.activateAsNavFor ), this.on( "deactivate", this.deactivateAsNavFor ), this.on( "destroy", this.destroyAsNavFor ); var t = this.options.asNavFor; if ( t ) {var e = this; setTimeout( function () {e.setNavCompanion( t )} )} }, t.setNavCompanion = function ( t ) {t = s.getQueryElement( t ); var e = n.data( t ); if ( e && e != this ) {this.navCompanion = e; var i = this; this.onNavCompanionSelect = function () {i.navCompanionSelect()}, e.on( "select", this.onNavCompanionSelect ), this.on( "staticClick", this.onNavStaticClick ), this.navCompanionSelect( !0 )} }, t.navCompanionSelect = function ( t ) {var e = this.navCompanion && this.navCompanion.selectedCells; if ( e ) {var i = e[ 0 ], n = this.navCompanion.cells.indexOf( i ), s = n + e.length - 1, o = Math.floor( function ( t, e, i ) {return ( e - t ) * i + t}( n, s, this.navCompanion.cellAlign ) ); if ( this.selectCell( o, !1, t ), this.removeNavSelectedElements(), !( o >= this.cells.length ) ) {var r = this.cells.slice( n, 1 + s ); this.navSelectedElements = r.map( function ( t ) {return t.element} ), this.changeNavSelectedClass( "add" )} } }, t.changeNavSelectedClass = function ( e ) {this.navSelectedElements.forEach( function ( t ) {t.classList[ e ]( "is-nav-selected" )} )}, t.activateAsNavFor = function () {this.navCompanionSelect( !0 )}, t.removeNavSelectedElements = function () {this.navSelectedElements && ( this.changeNavSelectedClass( "remove" ), delete this.navSelectedElements )}, t.onNavStaticClick = function ( t, e, i, n ) {"number" == typeof n && this.navCompanion.selectCell( n )}, t.deactivateAsNavFor = function () {this.removeNavSelectedElements()}, t.destroyAsNavFor = function () {this.navCompanion && ( this.navCompanion.off( "select", this.onNavCompanionSelect ), this.off( "staticClick", this.onNavStaticClick ), delete this.navCompanion )}, n} ), function ( e, i ) {"use strict"; "function" == typeof define && define.amd ? define( "imagesloaded/imagesloaded", [ "ev-emitter/ev-emitter" ], function ( t ) {return i( e, t )} ) : "object" == typeof module && module.exports ? module.exports = i( e, require( "ev-emitter" ) ) : e.imagesLoaded = i( e, e.EvEmitter )}( "undefined" != typeof window ? window : this, function ( e, t ) {var s = e.jQuery, o = e.console; function r( t, e ) {for ( var i in e ) t[ i ] = e[ i ]; return t} var a = Array.prototype.slice; function l( t, e, i ) {if ( !( this instanceof l ) ) return new l( t, e, i ); var n = t; "string" == typeof t && ( n = document.querySelectorAll( t ) ), n ? ( this.elements = function ( t ) {return Array.isArray( t ) ? t : "object" == typeof t && "number" == typeof t.length ? a.call( t ) : [ t ]}( n ), this.options = r( {}, this.options ), "function" == typeof e ? i = e : r( this.options, e ), i && this.on( "always", i ), this.getImages(), s && ( this.jqDeferred = new s.Deferred ), setTimeout( this.check.bind( this ) ) ) : o.error( "Bad element for imagesLoaded " + ( n || t ) )} ( l.prototype = Object.create( t.prototype ) ).options = {}, l.prototype.getImages = function () {this.images = [], this.elements.forEach( this.addElementImages, this )}, l.prototype.addElementImages = function ( t ) {"IMG" == t.nodeName && this.addImage( t ), !0 === this.options.background && this.addElementBackgroundImages( t ); var e = t.nodeType; if ( e && h[ e ] ) {for ( var i = t.querySelectorAll( "img" ), n = 0; n < i.length; n++ ) {var s = i[ n ]; this.addImage( s )} if ( "string" == typeof this.options.background ) {var o = t.querySelectorAll( this.options.background ); for ( n = 0; n < o.length; n++ ) {var r = o[ n ]; this.addElementBackgroundImages( r )} } } }; var h = {1: !0, 9: !0, 11: !0}; function i( t ) {this.img = t} function n( t, e ) {this.url = t, this.element = e, this.img = new Image} return l.prototype.addElementBackgroundImages = function ( t ) {var e = getComputedStyle( t ); if ( e ) for ( var i = /url\((['"])?(.*?)\1\)/gi, n = i.exec( e.backgroundImage ); null !== n; ) {var s = n && n[ 2 ]; s && this.addBackground( s, t ), n = i.exec( e.backgroundImage )} }, l.prototype.addImage = function ( t ) {var e = new i( t ); this.images.push( e )}, l.prototype.addBackground = function ( t, e ) {var i = new n( t, e ); this.images.push( i )}, l.prototype.check = function () {var n = this; function e( t, e, i ) {setTimeout( function () {n.progress( t, e, i )} )} this.progressedCount = 0, this.hasAnyBroken = !1, this.images.length ? this.images.forEach( function ( t ) {t.once( "progress", e ), t.check()} ) : this.complete()}, l.prototype.progress = function ( t, e, i ) {this.progressedCount++, this.hasAnyBroken = this.hasAnyBroken || !t.isLoaded, this.emitEvent( "progress", [ this, t, e ] ), this.jqDeferred && this.jqDeferred.notify && this.jqDeferred.notify( this, t ), this.progressedCount == this.images.length && this.complete(), this.options.debug && o && o.log( "progress: " + i, t, e )}, l.prototype.complete = function () {var t = this.hasAnyBroken ? "fail" : "done"; if ( this.isComplete = !0, this.emitEvent( t, [ this ] ), this.emitEvent( "always", [ this ] ), this.jqDeferred ) {var e = this.hasAnyBroken ? "reject" : "resolve"; this.jqDeferred[ e ]( this )} }, ( i.prototype = Object.create( t.prototype ) ).check = function () {this.getIsImageComplete() ? this.confirm( 0 !== this.img.naturalWidth, "naturalWidth" ) : ( this.proxyImage = new Image, this.proxyImage.addEventListener( "load", this ), this.proxyImage.addEventListener( "error", this ), this.img.addEventListener( "load", this ), this.img.addEventListener( "error", this ), this.proxyImage.src = this.img.src )}, i.prototype.getIsImageComplete = function () {return this.img.complete && this.img.naturalWidth}, i.prototype.confirm = function ( t, e ) {this.isLoaded = t, this.emitEvent( "progress", [ this, this.img, e ] )}, i.prototype.handleEvent = function ( t ) {var e = "on" + t.type; this[ e ] && this[ e ]( t )}, i.prototype.onload = function () {this.confirm( !0, "onload" ), this.unbindEvents()}, i.prototype.onerror = function () {this.confirm( !1, "onerror" ), this.unbindEvents()}, i.prototype.unbindEvents = function () {this.proxyImage.removeEventListener( "load", this ), this.proxyImage.removeEventListener( "error", this ), this.img.removeEventListener( "load", this ), this.img.removeEventListener( "error", this )}, ( n.prototype = Object.create( i.prototype ) ).check = function () {this.img.addEventListener( "load", this ), this.img.addEventListener( "error", this ), this.img.src = this.url, this.getIsImageComplete() && ( this.confirm( 0 !== this.img.naturalWidth, "naturalWidth" ), this.unbindEvents() )}, n.prototype.unbindEvents = function () {this.img.removeEventListener( "load", this ), this.img.removeEventListener( "error", this )}, n.prototype.confirm = function ( t, e ) {this.isLoaded = t, this.emitEvent( "progress", [ this, this.element, e ] )}, l.makeJQueryPlugin = function ( t ) {( t = t || e.jQuery ) && ( ( s = t ).fn.imagesLoaded = function ( t, e ) {return new l( this, t, e ).jqDeferred.promise( s( this ) )} )}, l.makeJQueryPlugin(), l} ), function ( i, n ) {"function" == typeof define && define.amd ? define( [ "flickity/js/index", "imagesloaded/imagesloaded" ], function ( t, e ) {return n( i, t, e )} ) : "object" == typeof module && module.exports ? module.exports = n( i, require( "flickity" ), require( "imagesloaded" ) ) : i.Flickity = n( i, i.Flickity, i.imagesLoaded )}( window, function ( t, e, i ) {"use strict"; e.createMethods.push( "_createImagesLoaded" ); var n = e.prototype; return n._createImagesLoaded = function () {this.on( "activate", this.imagesLoaded )}, n.imagesLoaded = function () {if ( this.options.imagesLoaded ) {var n = this; i( this.slider ).on( "progress", function ( t, e ) {var i = n.getParentCell( e.img ); n.cellSizeChange( i && i.element ), n.options.freeScroll || n.positionSliderAtSelected()} )} }, e} );;
// Magnific Popup v1.1.0 by Dmitry Semenov
// http://bit.ly/magnific-popup#build=inline+image+ajax+iframe
(function(a){typeof define=="function"&&define.amd?define(["jquery"],a):typeof exports=="object"?a(require("jquery")):a(window.jQuery||window.Zepto)})(function(a){var b="Close",c="BeforeClose",d="AfterClose",e="BeforeAppend",f="MarkupParse",g="Open",h="Change",i="mfp",j="."+i,k="mfp-ready",l="mfp-removing",m="mfp-prevent-close",n,o=function(){},p=!!window.jQuery,q,r=a(window),s,t,u,v,w=function(a,b){n.ev.on(i+a+j,b)},x=function(b,c,d,e){var f=document.createElement("div");return f.className="mfp-"+b,d&&(f.innerHTML=d),e?c&&c.appendChild(f):(f=a(f),c&&f.appendTo(c)),f},y=function(b,c){n.ev.triggerHandler(i+b,c),n.st.callbacks&&(b=b.charAt(0).toLowerCase()+b.slice(1),n.st.callbacks[b]&&n.st.callbacks[b].apply(n,a.isArray(c)?c:[c]))},z=function(b){if(b!==v||!n.currTemplate.closeBtn)n.currTemplate.closeBtn=a(n.st.closeMarkup.replace("%title%",n.st.tClose)),v=b;return n.currTemplate.closeBtn},A=function(){a.magnificPopup.instance||(n=new o,n.init(),a.magnificPopup.instance=n)},B=function(){var a=document.createElement("p").style,b=["ms","O","Moz","Webkit"];if(a.transition!==undefined)return!0;while(b.length)if(b.pop()+"Transition"in a)return!0;return!1};o.prototype={constructor:o,init:function(){var b=navigator.appVersion;n.isLowIE=n.isIE8=document.all&&!document.addEventListener,n.isAndroid=/android/gi.test(b),n.isIOS=/iphone|ipad|ipod/gi.test(b),n.supportsTransition=B(),n.probablyMobile=n.isAndroid||n.isIOS||/(Opera Mini)|Kindle|webOS|BlackBerry|(Opera Mobi)|(Windows Phone)|IEMobile/i.test(navigator.userAgent),s=a(document),n.popupsCache={}},open:function(b){var c;if(b.isObj===!1){n.items=b.items.toArray(),n.index=0;var d=b.items,e;for(c=0;c<d.length;c++){e=d[c],e.parsed&&(e=e.el[0]);if(e===b.el[0]){n.index=c;break}}}else n.items=a.isArray(b.items)?b.items:[b.items],n.index=b.index||0;if(n.isOpen){n.updateItemHTML();return}n.types=[],u="",b.mainEl&&b.mainEl.length?n.ev=b.mainEl.eq(0):n.ev=s,b.key?(n.popupsCache[b.key]||(n.popupsCache[b.key]={}),n.currTemplate=n.popupsCache[b.key]):n.currTemplate={},n.st=a.extend(!0,{},a.magnificPopup.defaults,b),n.fixedContentPos=n.st.fixedContentPos==="auto"?!n.probablyMobile:n.st.fixedContentPos,n.st.modal&&(n.st.closeOnContentClick=!1,n.st.closeOnBgClick=!1,n.st.showCloseBtn=!1,n.st.enableEscapeKey=!1),n.bgOverlay||(n.bgOverlay=x("bg").on("click"+j,function(){n.close()}),n.wrap=x("wrap").attr("tabindex",-1).on("click"+j,function(a){n._checkIfClose(a.target)&&n.close()}),n.container=x("container",n.wrap)),n.contentContainer=x("content"),n.st.preloader&&(n.preloader=x("preloader",n.container,n.st.tLoading));var h=a.magnificPopup.modules;for(c=0;c<h.length;c++){var i=h[c];i=i.charAt(0).toUpperCase()+i.slice(1),n["init"+i].call(n)}y("BeforeOpen"),n.st.showCloseBtn&&(n.st.closeBtnInside?(w(f,function(a,b,c,d){c.close_replaceWith=z(d.type)}),u+=" mfp-close-btn-in"):n.wrap.append(z())),n.st.alignTop&&(u+=" mfp-align-top"),n.fixedContentPos?n.wrap.css({overflow:n.st.overflowY,overflowX:"hidden",overflowY:n.st.overflowY}):n.wrap.css({top:r.scrollTop(),position:"absolute"}),(n.st.fixedBgPos===!1||n.st.fixedBgPos==="auto"&&!n.fixedContentPos)&&n.bgOverlay.css({height:s.height(),position:"absolute"}),n.st.enableEscapeKey&&s.on("keyup"+j,function(a){a.keyCode===27&&n.close()}),r.on("resize"+j,function(){n.updateSize()}),n.st.closeOnContentClick||(u+=" mfp-auto-cursor"),u&&n.wrap.addClass(u);var l=n.wH=r.height(),m={};if(n.fixedContentPos&&n._hasScrollBar(l)){var o=n._getScrollbarSize();o&&(m.marginRight=o)}n.fixedContentPos&&(n.isIE7?a("body, html").css("overflow","hidden"):m.overflow="hidden");var p=n.st.mainClass;return n.isIE7&&(p+=" mfp-ie7"),p&&n._addClassToMFP(p),n.updateItemHTML(),y("BuildControls"),a("html").css(m),n.bgOverlay.add(n.wrap).prependTo(n.st.prependTo||a(document.body)),n._lastFocusedEl=document.activeElement,setTimeout(function(){n.content?(n._addClassToMFP(k),n._setFocus()):n.bgOverlay.addClass(k),s.on("focusin"+j,n._onFocusIn)},16),n.isOpen=!0,n.updateSize(l),y(g),b},close:function(){if(!n.isOpen)return;y(c),n.isOpen=!1,n.st.removalDelay&&!n.isLowIE&&n.supportsTransition?(n._addClassToMFP(l),setTimeout(function(){n._close()},n.st.removalDelay)):n._close()},_close:function(){y(b);var c=l+" "+k+" ";n.bgOverlay.detach(),n.wrap.detach(),n.container.empty(),n.st.mainClass&&(c+=n.st.mainClass+" "),n._removeClassFromMFP(c);if(n.fixedContentPos){var e={marginRight:""};n.isIE7?a("body, html").css("overflow",""):e.overflow="",a("html").css(e)}s.off("keyup"+j+" focusin"+j),n.ev.off(j),n.wrap.attr("class","mfp-wrap").removeAttr("style"),n.bgOverlay.attr("class","mfp-bg"),n.container.attr("class","mfp-container"),n.st.showCloseBtn&&(!n.st.closeBtnInside||n.currTemplate[n.currItem.type]===!0)&&n.currTemplate.closeBtn&&n.currTemplate.closeBtn.detach(),n.st.autoFocusLast&&n._lastFocusedEl&&a(n._lastFocusedEl).focus(),n.currItem=null,n.content=null,n.currTemplate=null,n.prevHeight=0,y(d)},updateSize:function(a){if(n.isIOS){var b=document.documentElement.clientWidth/window.innerWidth,c=window.innerHeight*b;n.wrap.css("height",c),n.wH=c}else n.wH=a||r.height();n.fixedContentPos||n.wrap.css("height",n.wH),y("Resize")},updateItemHTML:function(){var b=n.items[n.index];n.contentContainer.detach(),n.content&&n.content.detach(),b.parsed||(b=n.parseEl(n.index));var c=b.type;y("BeforeChange",[n.currItem?n.currItem.type:"",c]),n.currItem=b;if(!n.currTemplate[c]){var d=n.st[c]?n.st[c].markup:!1;y("FirstMarkupParse",d),d?n.currTemplate[c]=a(d):n.currTemplate[c]=!0}t&&t!==b.type&&n.container.removeClass("mfp-"+t+"-holder");var e=n["get"+c.charAt(0).toUpperCase()+c.slice(1)](b,n.currTemplate[c]);n.appendContent(e,c),b.preloaded=!0,y(h,b),t=b.type,n.container.prepend(n.contentContainer),y("AfterChange")},appendContent:function(a,b){n.content=a,a?n.st.showCloseBtn&&n.st.closeBtnInside&&n.currTemplate[b]===!0?n.content.find(".mfp-close").length||n.content.append(z()):n.content=a:n.content="",y(e),n.container.addClass("mfp-"+b+"-holder"),n.contentContainer.append(n.content)},parseEl:function(b){var c=n.items[b],d;c.tagName?c={el:a(c)}:(d=c.type,c={data:c,src:c.src});if(c.el){var e=n.types;for(var f=0;f<e.length;f++)if(c.el.hasClass("mfp-"+e[f])){d=e[f];break}c.src=c.el.attr("data-mfp-src"),c.src||(c.src=c.el.attr("href"))}return c.type=d||n.st.type||"inline",c.index=b,c.parsed=!0,n.items[b]=c,y("ElementParse",c),n.items[b]},addGroup:function(a,b){var c=function(c){c.mfpEl=this,n._openClick(c,a,b)};b||(b={});var d="click.magnificPopup";b.mainEl=a,b.items?(b.isObj=!0,a.off(d).on(d,c)):(b.isObj=!1,b.delegate?a.off(d).on(d,b.delegate,c):(b.items=a,a.off(d).on(d,c)))},_openClick:function(b,c,d){var e=d.midClick!==undefined?d.midClick:a.magnificPopup.defaults.midClick;if(!e&&(b.which===2||b.ctrlKey||b.metaKey||b.altKey||b.shiftKey))return;var f=d.disableOn!==undefined?d.disableOn:a.magnificPopup.defaults.disableOn;if(f)if(a.isFunction(f)){if(!f.call(n))return!0}else if(r.width()<f)return!0;b.type&&(b.preventDefault(),n.isOpen&&b.stopPropagation()),d.el=a(b.mfpEl),d.delegate&&(d.items=c.find(d.delegate)),n.open(d)},updateStatus:function(a,b){if(n.preloader){q!==a&&n.container.removeClass("mfp-s-"+q),!b&&a==="loading"&&(b=n.st.tLoading);var c={status:a,text:b};y("UpdateStatus",c),a=c.status,b=c.text,n.preloader.html(b),n.preloader.find("a").on("click",function(a){a.stopImmediatePropagation()}),n.container.addClass("mfp-s-"+a),q=a}},_checkIfClose:function(b){if(a(b).hasClass(m))return;var c=n.st.closeOnContentClick,d=n.st.closeOnBgClick;if(c&&d)return!0;if(!n.content||a(b).hasClass("mfp-close")||n.preloader&&b===n.preloader[0])return!0;if(b!==n.content[0]&&!a.contains(n.content[0],b)){if(d&&a.contains(document,b))return!0}else if(c)return!0;return!1},_addClassToMFP:function(a){n.bgOverlay.addClass(a),n.wrap.addClass(a)},_removeClassFromMFP:function(a){this.bgOverlay.removeClass(a),n.wrap.removeClass(a)},_hasScrollBar:function(a){return(n.isIE7?s.height():document.body.scrollHeight)>(a||r.height())},_setFocus:function(){(n.st.focus?n.content.find(n.st.focus).eq(0):n.wrap).focus()},_onFocusIn:function(b){if(b.target!==n.wrap[0]&&!a.contains(n.wrap[0],b.target))return n._setFocus(),!1},_parseMarkup:function(b,c,d){var e;d.data&&(c=a.extend(d.data,c)),y(f,[b,c,d]),a.each(c,function(c,d){if(d===undefined||d===!1)return!0;e=c.split("_");if(e.length>1){var f=b.find(j+"-"+e[0]);if(f.length>0){var g=e[1];g==="replaceWith"?f[0]!==d[0]&&f.replaceWith(d):g==="img"?f.is("img")?f.attr("src",d):f.replaceWith(a("<img>").attr("src",d).attr("class",f.attr("class"))):f.attr(e[1],d)}}else b.find(j+"-"+c).html(d)})},_getScrollbarSize:function(){if(n.scrollbarSize===undefined){var a=document.createElement("div");a.style.cssText="width: 99px; height: 99px; overflow: scroll; position: absolute; top: -9999px;",document.body.appendChild(a),n.scrollbarSize=a.offsetWidth-a.clientWidth,document.body.removeChild(a)}return n.scrollbarSize}},a.magnificPopup={instance:null,proto:o.prototype,modules:[],open:function(b,c){return A(),b?b=a.extend(!0,{},b):b={},b.isObj=!0,b.index=c||0,this.instance.open(b)},close:function(){return a.magnificPopup.instance&&a.magnificPopup.instance.close()},registerModule:function(b,c){c.options&&(a.magnificPopup.defaults[b]=c.options),a.extend(this.proto,c.proto),this.modules.push(b)},defaults:{disableOn:0,key:null,midClick:!1,mainClass:"",preloader:!0,focus:"",closeOnContentClick:!1,closeOnBgClick:!0,closeBtnInside:!0,showCloseBtn:!0,enableEscapeKey:!0,modal:!1,alignTop:!1,removalDelay:0,prependTo:null,fixedContentPos:"auto",fixedBgPos:"auto",overflowY:"auto",closeMarkup:'<button title="%title%" type="button" class="mfp-close">&#215;</button>',tClose:"Close (Esc)",tLoading:"Loading...",autoFocusLast:!0}},a.fn.magnificPopup=function(b){A();var c=a(this);if(typeof b=="string")if(b==="open"){var d,e=p?c.data("magnificPopup"):c[0].magnificPopup,f=parseInt(arguments[1],10)||0;e.items?d=e.items[f]:(d=c,e.delegate&&(d=d.find(e.delegate)),d=d.eq(f)),n._openClick({mfpEl:d},c,e)}else n.isOpen&&n[b].apply(n,Array.prototype.slice.call(arguments,1));else b=a.extend(!0,{},b),p?c.data("magnificPopup",b):c[0].magnificPopup=b,n.addGroup(c,b);return c};var C="inline",D,E,F,G=function(){F&&(E.after(F.addClass(D)).detach(),F=null)};a.magnificPopup.registerModule(C,{options:{hiddenClass:"hide",markup:"",tNotFound:"Content not found"},proto:{initInline:function(){n.types.push(C),w(b+"."+C,function(){G()})},getInline:function(b,c){G();if(b.src){var d=n.st.inline,e=a(b.src);if(e.length){var f=e[0].parentNode;f&&f.tagName&&(E||(D=d.hiddenClass,E=x(D),D="mfp-"+D),F=e.after(E).detach().removeClass(D)),n.updateStatus("ready")}else n.updateStatus("error",d.tNotFound),e=a("<div>");return b.inlineElement=e,e}return n.updateStatus("ready"),n._parseMarkup(c,{},b),c}}});var H="ajax",I,J=function(){I&&a(document.body).removeClass(I)},K=function(){J(),n.req&&n.req.abort()};a.magnificPopup.registerModule(H,{options:{settings:null,cursor:"mfp-ajax-cur",tError:'<a href="%url%">The content</a> could not be loaded.'},proto:{initAjax:function(){n.types.push(H),I=n.st.ajax.cursor,w(b+"."+H,K),w("BeforeChange."+H,K)},getAjax:function(b){I&&a(document.body).addClass(I),n.updateStatus("loading");var c=a.extend({url:b.src,success:function(c,d,e){var f={data:c,xhr:e};y("ParseAjax",f),n.appendContent(a(f.data),H),b.finished=!0,J(),n._setFocus(),setTimeout(function(){n.wrap.addClass(k)},16),n.updateStatus("ready"),y("AjaxContentAdded")},error:function(){J(),b.finished=b.loadError=!0,n.updateStatus("error",n.st.ajax.tError.replace("%url%",b.src))}},n.st.ajax.settings);return n.req=a.ajax(c),""}}});var L,M=function(b){if(b.data&&b.data.title!==undefined)return b.data.title;var c=n.st.image.titleSrc;if(c){if(a.isFunction(c))return c.call(n,b);if(b.el)return b.el.attr(c)||""}return""};a.magnificPopup.registerModule("image",{options:{markup:'<div class="mfp-figure"><div class="mfp-close"></div><figure><div class="mfp-img"></div><figcaption><div class="mfp-bottom-bar"><div class="mfp-title"></div><div class="mfp-counter"></div></div></figcaption></figure></div>',cursor:"mfp-zoom-out-cur",titleSrc:"title",verticalFit:!0,tError:'<a href="%url%">The image</a> could not be loaded.'},proto:{initImage:function(){var c=n.st.image,d=".image";n.types.push("image"),w(g+d,function(){n.currItem.type==="image"&&c.cursor&&a(document.body).addClass(c.cursor)}),w(b+d,function(){c.cursor&&a(document.body).removeClass(c.cursor),r.off("resize"+j)}),w("Resize"+d,n.resizeImage),n.isLowIE&&w("AfterChange",n.resizeImage)},resizeImage:function(){var a=n.currItem;if(!a||!a.img)return;if(n.st.image.verticalFit){var b=0;n.isLowIE&&(b=parseInt(a.img.css("padding-top"),10)+parseInt(a.img.css("padding-bottom"),10)),a.img.css("max-height",n.wH-b)}},_onImageHasSize:function(a){a.img&&(a.hasSize=!0,L&&clearInterval(L),a.isCheckingImgSize=!1,y("ImageHasSize",a),a.imgHidden&&(n.content&&n.content.removeClass("mfp-loading"),a.imgHidden=!1))},findImageSize:function(a){var b=0,c=a.img[0],d=function(e){L&&clearInterval(L),L=setInterval(function(){if(c.naturalWidth>0){n._onImageHasSize(a);return}b>200&&clearInterval(L),b++,b===3?d(10):b===40?d(50):b===100&&d(500)},e)};d(1)},getImage:function(b,c){var d=0,e=function(){b&&(b.img[0].complete?(b.img.off(".mfploader"),b===n.currItem&&(n._onImageHasSize(b),n.updateStatus("ready")),b.hasSize=!0,b.loaded=!0,y("ImageLoadComplete")):(d++,d<200?setTimeout(e,100):f()))},f=function(){b&&(b.img.off(".mfploader"),b===n.currItem&&(n._onImageHasSize(b),n.updateStatus("error",g.tError.replace("%url%",b.src))),b.hasSize=!0,b.loaded=!0,b.loadError=!0)},g=n.st.image,h=c.find(".mfp-img");if(h.length){var i=document.createElement("img");i.className="mfp-img",b.el&&b.el.find("img").length&&(i.alt=b.el.find("img").attr("alt")),b.img=a(i).on("load.mfploader",e).on("error.mfploader",f),i.src=b.src,h.is("img")&&(b.img=b.img.clone()),i=b.img[0],i.naturalWidth>0?b.hasSize=!0:i.width||(b.hasSize=!1)}return n._parseMarkup(c,{title:M(b),img_replaceWith:b.img},b),n.resizeImage(),b.hasSize?(L&&clearInterval(L),b.loadError?(c.addClass("mfp-loading"),n.updateStatus("error",g.tError.replace("%url%",b.src))):(c.removeClass("mfp-loading"),n.updateStatus("ready")),c):(n.updateStatus("loading"),b.loading=!0,b.hasSize||(b.imgHidden=!0,c.addClass("mfp-loading"),n.findImageSize(b)),c)}}});var N,O=function(){return N===undefined&&(N=document.createElement("p").style.MozTransform!==undefined),N};a.magnificPopup.registerModule("zoom",{options:{enabled:!1,easing:"ease-in-out",duration:300,opener:function(a){return a.is("img")?a:a.find("img")}},proto:{initZoom:function(){var a=n.st.zoom,d=".zoom",e;if(!a.enabled||!n.supportsTransition)return;var f=a.duration,g=function(b){var c=b.clone().removeAttr("style").removeAttr("class").addClass("mfp-animated-image"),d="all "+a.duration/1e3+"s "+a.easing,e={position:"fixed",zIndex:9999,left:0,top:0,"-webkit-backface-visibility":"hidden"},f="transition";return e["-webkit-"+f]=e["-moz-"+f]=e["-o-"+f]=e[f]=d,c.css(e),c},h=function(){n.content.css("visibility","visible")},i,j;w("BuildControls"+d,function(){if(n._allowZoom()){clearTimeout(i),n.content.css("visibility","hidden"),e=n._getItemToZoom();if(!e){h();return}j=g(e),j.css(n._getOffset()),n.wrap.append(j),i=setTimeout(function(){j.css(n._getOffset(!0)),i=setTimeout(function(){h(),setTimeout(function(){j.remove(),e=j=null,y("ZoomAnimationEnded")},16)},f)},16)}}),w(c+d,function(){if(n._allowZoom()){clearTimeout(i),n.st.removalDelay=f;if(!e){e=n._getItemToZoom();if(!e)return;j=g(e)}j.css(n._getOffset(!0)),n.wrap.append(j),n.content.css("visibility","hidden"),setTimeout(function(){j.css(n._getOffset())},16)}}),w(b+d,function(){n._allowZoom()&&(h(),j&&j.remove(),e=null)})},_allowZoom:function(){return n.currItem.type==="image"},_getItemToZoom:function(){return n.currItem.hasSize?n.currItem.img:!1},_getOffset:function(b){var c;b?c=n.currItem.img:c=n.st.zoom.opener(n.currItem.el||n.currItem);var d=c.offset(),e=parseInt(c.css("padding-top"),10),f=parseInt(c.css("padding-bottom"),10);d.top-=a(window).scrollTop()-e;var g={width:c.width(),height:(p?c.innerHeight():c[0].offsetHeight)-f-e};return O()?g["-moz-transform"]=g.transform="translate("+d.left+"px,"+d.top+"px)":(g.left=d.left,g.top=d.top),g}}});var P="iframe",Q="//about:blank",R=function(a){if(n.currTemplate[P]){var b=n.currTemplate[P].find("iframe");b.length&&(a||(b[0].src=Q),n.isIE8&&b.css("display",a?"block":"none"))}};a.magnificPopup.registerModule(P,{options:{markup:'<div class="mfp-iframe-scaler"><div class="mfp-close"></div><iframe class="mfp-iframe" src="//about:blank" frameborder="0" allowfullscreen></iframe></div>',srcAction:"iframe_src",patterns:{youtube:{index:"youtube.com",id:"v=",src:"//www.youtube.com/embed/%id%?autoplay=1"},vimeo:{index:"vimeo.com/",id:"/",src:"//player.vimeo.com/video/%id%?autoplay=1"},gmaps:{index:"//maps.google.",src:"%id%&output=embed"}}},proto:{initIframe:function(){n.types.push(P),w("BeforeChange",function(a,b,c){b!==c&&(b===P?R():c===P&&R(!0))}),w(b+"."+P,function(){R()})},getIframe:function(b,c){var d=b.src,e=n.st.iframe;a.each(e.patterns,function(){if(d.indexOf(this.index)>-1)return this.id&&(typeof this.id=="string"?d=d.substr(d.lastIndexOf(this.id)+this.id.length,d.length):d=this.id.call(this,d)),d=this.src.replace("%id%",d),!1});var f={};return e.srcAction&&(f[e.srcAction]=d),n._parseMarkup(c,f,b),n.updateStatus("ready"),c}}}),A()});
/*!
 * viewport-units-buggyfill.hacks v0.6.2
 * @web: https://github.com/rodneyrehm/viewport-units-buggyfill/
 * @author: Zoltan Hawryluk - http://www.useragentman.com/
 */
!function(){!function(i,e){"use strict";"function"==typeof define&&define.amd?define([],e):"object"==typeof exports?module.exports=e():i.viewportUnitsBuggyfillHacks=e()}(this,function(){"use strict";function i(i,n,r,o){var a="content"===r&&o.indexOf("viewport-units-buggyfill")>-1;if(a){var f=o.replace(t,"");f.split(";").forEach(function(t){var r=t.split(":");if(2===r.length){var o=r[0].trim();if("viewport-units-buggyfill"!==o){var a=r[1].trim();if(i.push([n,o,a]),e.test(a)){var f=a.replace(e,"-webkit-calc(");i.push([n,o,f])}}}})}}var e=/calc\(/g,t=/["']/g,n=window.navigator.userAgent,r=/MSIE [0-9]\./i.test(n);return r||(r=!!navigator.userAgent.match(/MSIE 10\.|Trident.*rv[ :]*1[01]\.| Edge\/1\d\./)),{required:function(i){return i.isMobileSafari||r},initialize:function(){},initializeEvents:function(i,e,t){i.force||r&&!i._listeningToResize&&(window.addEventListener("resize",t,!0),i._listeningToResize=!0)},findDeclarations:function(e,t,n,r){null!==n&&i(e,t,n,r)},overwriteDeclaration:function(i,e,t){return r&&"filter"===e&&(t=t.replace(/px/g,"")),t}}})}();;
/*!
 * viewport-units-buggyfill v0.6.2
 * @web: https://github.com/rodneyrehm/viewport-units-buggyfill/
 * @author: Rodney Rehm - http://rodneyrehm.de/en/
 */

!function(){!function(e,t){"use strict";"function"==typeof define&&define.amd?define([],t):"object"==typeof exports?module.exports=t():e.viewportUnitsBuggyfill=t()}(this,function(){"use strict";function e(e,t){var n;return function(){var i=this,r=arguments,o=function(){e.apply(i,r)};clearTimeout(n),n=setTimeout(o,t)}}function t(){try{return window.self!==window.top}catch(e){return!0}}function n(n){if(!b){if(n===!0&&(n={force:!0}),w=n||{},w.isMobileSafari=S,w.isBadStockAndroid=A,!w.ignoreVmax||w.force||C||(R=!1),C||!w.force&&!S&&!R&&!A&&!M&&(!w.hacks||!w.hacks.required(w)))return window.console&&C&&console.info("viewport-units-buggyfill requires a proper CSSOM and basic viewport unit support, which are not available in IE8 and below"),{init:function(){}};window.dispatchEvent(new I("viewport-units-buggyfill-init")),w.hacks&&w.hacks.initialize(w),b=!0,y=document.createElement("style"),y.id="patched-viewport",document[w.appendToBody?"body":"head"].appendChild(y),f(function(){var n=e(r,w.refreshDebounceWait||100);window.addEventListener("orientationchange",n,!0),window.addEventListener("pageshow",n,!0),(w.force||R||t())&&(window.addEventListener("resize",n,!0),w._listeningToResize=!0),w.hacks&&w.hacks.initializeEvents(w,r,n),r()})}}function i(){y.textContent=u(),y.parentNode.appendChild(y),window.dispatchEvent(new I("viewport-units-buggyfill-style"))}function r(){b&&(a(),setTimeout(function(){i()},1))}function o(e){try{if(!e.cssRules)return}catch(t){if("SecurityError"!==t.name)throw t;return}for(var n=[],i=0;i<e.cssRules.length;i++){var r=e.cssRules[i];n.push(r)}return n}function a(){return g=[],k.call(document.styleSheets,function(e){var t=o(e);t&&"patched-viewport"!==e.ownerNode.id&&"ignore"!==e.ownerNode.getAttribute("data-viewport-units-buggyfill")&&(e.media&&e.media.mediaText&&window.matchMedia&&!window.matchMedia(e.media.mediaText).matches||k.call(t,s))}),g}function s(e){if(7===e.type){var t;try{t=e.cssText}catch(n){return}return E.lastIndex=0,void(E.test(t)&&!T.test(t)&&(g.push([e,null,t]),w.hacks&&w.hacks.findDeclarations(g,e,null,t)))}if(!e.style){if(!e.cssRules)return;return void k.call(e.cssRules,function(e){s(e)})}k.call(e.style,function(t){var n=e.style.getPropertyValue(t);e.style.getPropertyPriority(t)&&(n+=" !important"),E.lastIndex=0,E.test(n)&&(g.push([e,t,n]),w.hacks&&w.hacks.findDeclarations(g,e,t,n))})}function u(){m=l();var e,t,n=[],i=[];return g.forEach(function(r){var o=c.apply(null,r),a=o.selector.length?o.selector.join(" {\n")+" {\n":"",s=new Array(o.selector.length+1).join("\n}");return a&&a===e?(a&&!e&&(e=a,t=s),void i.push(o.content)):(i.length&&(n.push(e+i.join("\n")+t),i.length=0),void(a?(e=a,t=s,i.push(o.content)):(n.push(o.content),e=null,t=null)))}),i.length&&n.push(e+i.join("\n")+t),M&&n.push("* { content: normal !important; }"),n.join("\n\n")}function c(e,t,n){var i,r=[];i=n.replace(E,d),w.hacks&&(i=w.hacks.overwriteDeclaration(e,t,i)),t&&(r.push(e.selectorText),i=t+": "+i+";");for(var o=e.parentRule;o;)o.media?r.unshift("@media "+o.media.mediaText):o.conditionText&&r.unshift("@supports "+o.conditionText),o=o.parentRule;return{selector:r,content:i}}function d(e,t,n){var i=m[n],r=parseFloat(t)/100;return r*i+"px"}function l(){var e=window.innerHeight,t=window.innerWidth;return{vh:e,vw:t,vmax:Math.max(t,e),vmin:Math.min(t,e)}}function f(e){var t=0,n=function(){t--,t||e()};k.call(document.styleSheets,function(e){e.href&&h(e.href)!==h(location.href)&&"ignore"!==e.ownerNode.getAttribute("data-viewport-units-buggyfill")&&(t++,p(e.ownerNode,n))}),t||e()}function h(e){return e.slice(0,e.indexOf("/",e.indexOf("://")+3))}function p(e,t){v(e.href,function(){var n=document.createElement("style");n.media=e.media,n.setAttribute("data-href",e.href),n.textContent=this.responseText,e.parentNode.replaceChild(n,e),t()},t)}function v(e,t,n){var i=new XMLHttpRequest;if("withCredentials"in i)i.open("GET",e,!0);else{if("undefined"==typeof XDomainRequest)throw new Error("cross-domain XHR not supported");i=new XDomainRequest,i.open("GET",e)}return i.onload=t,i.onerror=n,i.send(),i}var w,m,g,y,b=!1,x=window.navigator.userAgent,E=/([+-]?[0-9.]+)(vh|vw|vmin|vmax)/g,T=/(https?:)?\/\//,k=[].forEach,R=/MSIE [0-9]\./i.test(x),C=/MSIE [0-8]\./i.test(x),M=x.indexOf("Opera Mini")>-1,S=/(iPhone|iPod|iPad).+AppleWebKit/i.test(x)&&function(){var e=x.match(/OS (\d+)/);return e&&e.length>1&&parseInt(e[1])<10}(),A=function(){var e=x.indexOf(" Android ")>-1;if(!e)return!1;var t=x.indexOf("Version/")>-1;if(!t)return!1;var n=parseFloat((x.match("Android ([0-9.]+)")||[])[1]);return 4.4>=n}();R||(R=!!navigator.userAgent.match(/MSIE 10\.|Trident.*rv[ :]*1[01]\.| Edge\/1\d\./));try{new I("test")}catch(O){var I=function(e,t){var n;return t=t||{bubbles:!1,cancelable:!1,detail:void 0},n=document.createEvent("CustomEvent"),n.initCustomEvent(e,t.bubbles,t.cancelable,t.detail),n};I.prototype=window.Event.prototype,window.CustomEvent=I}return{version:"0.6.1",findProperties:a,getCss:u,init:n,refresh:r}})}();;
/**
 * what-input - A global utility for tracking the current input method (mouse, keyboard or touch).
 * @version v5.2.7
 * @link https://github.com/ten1seven/what-input
 * @license MIT
 */
!function ( e, t ) {"object" == typeof exports && "object" == typeof module ? module.exports = t() : "function" == typeof define && define.amd ? define( "whatInput", [], t ) : "object" == typeof exports ? exports.whatInput = t() : e.whatInput = t()}( this, function () {return i = {}, n.m = o = [ function ( e, t ) {"use strict"; e.exports = function () {if ( "undefined" == typeof document || "undefined" == typeof window ) return {ask: function () {return "initial"}, element: function () {return null}, ignoreKeys: function () {}, specificKeys: function () {}, registerOnChange: function () {}, unRegisterOnChange: function () {}}; var t = document.documentElement, n = null, s = "initial", u = s, o = Date.now(), i = "false", d = [ "button", "input", "select", "textarea" ], r = [], c = [ 16, 17, 18, 91, 93 ], w = [], p = {keydown: "keyboard", keyup: "keyboard", mousedown: "mouse", mousemove: "mouse", MSPointerDown: "pointer", MSPointerMove: "pointer", pointerdown: "pointer", pointermove: "pointer", touchstart: "touch", touchend: "touch"}, a = !1, f = {x: null, y: null}, l = {2: "touch", 3: "touch", 4: "mouse"}, m = !1; try {var e = Object.defineProperty( {}, "passive", {get: function () {m = !0}} ); window.addEventListener( "test", null, e )} catch ( e ) {} var h = function () {var e = !!m && {passive: !0}; document.addEventListener( "DOMContentLoaded", v ), window.PointerEvent ? ( window.addEventListener( "pointerdown", y ), window.addEventListener( "pointermove", E ) ) : window.MSPointerEvent ? ( window.addEventListener( "MSPointerDown", y ), window.addEventListener( "MSPointerMove", E ) ) : ( window.addEventListener( "mousedown", y ), window.addEventListener( "mousemove", E ), "ontouchstart" in window && ( window.addEventListener( "touchstart", y, e ), window.addEventListener( "touchend", y ) ) ), window.addEventListener( O(), E, e ), window.addEventListener( "keydown", y ), window.addEventListener( "keyup", y ), window.addEventListener( "focusin", L ), window.addEventListener( "focusout", b )}, v = function () {if ( i = !( t.getAttribute( "data-whatpersist" ) || "false" === document.body.getAttribute( "data-whatpersist" ) ) ) try {window.sessionStorage.getItem( "what-input" ) && ( s = window.sessionStorage.getItem( "what-input" ) ), window.sessionStorage.getItem( "what-intent" ) && ( u = window.sessionStorage.getItem( "what-intent" ) )} catch ( e ) {} g( "input" ), g( "intent" )}, y = function ( e ) {var t = e.which, n = p[ e.type ]; "pointer" === n && ( n = S( e ) ); var o = !w.length && -1 === c.indexOf( t ), i = w.length && -1 !== w.indexOf( t ), r = "keyboard" === n && t && ( o || i ) || "mouse" === n || "touch" === n; if ( M( n ) && ( r = !1 ), r && s !== n && ( x( "input", s = n ), g( "input" ) ), r && u !== n ) {var a = document.activeElement; a && a.nodeName && ( -1 === d.indexOf( a.nodeName.toLowerCase() ) || "button" === a.nodeName.toLowerCase() && !C( a, "form" ) ) && ( x( "intent", u = n ), g( "intent" ) )} }, g = function ( e ) {t.setAttribute( "data-what" + e, "input" === e ? s : u ), k( e )}, E = function ( e ) {var t = p[ e.type ]; "pointer" === t && ( t = S( e ) ), A( e ), ( !a && !M( t ) || a && "wheel" === e.type || "mousewheel" === e.type || "DOMMouseScroll" === e.type ) && u !== t && ( x( "intent", u = t ), g( "intent" ) )}, L = function ( e ) {e.target.nodeName ? ( n = e.target.nodeName.toLowerCase(), t.setAttribute( "data-whatelement", n ), e.target.classList && e.target.classList.length && t.setAttribute( "data-whatclasses", e.target.classList.toString().replace( " ", "," ) ) ) : b()}, b = function () {n = null, t.removeAttribute( "data-whatelement" ), t.removeAttribute( "data-whatclasses" )}, x = function ( e, t ) {if ( i ) try {window.sessionStorage.setItem( "what-" + e, t )} catch ( e ) {} }, S = function ( e ) {return "number" == typeof e.pointerType ? l[ e.pointerType ] : "pen" === e.pointerType ? "touch" : e.pointerType}, M = function ( e ) {var t = Date.now(), n = "mouse" === e && "touch" === s && t - o < 200; return o = t, n}, O = function () {return "onwheel" in document.createElement( "div" ) ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll"}, k = function ( e ) {for ( var t = 0, n = r.length; t < n; t++ )r[ t ].type === e && r[ t ].fn.call( void 0, "input" === e ? s : u )}, A = function ( e ) {f.x !== e.screenX || f.y !== e.screenY ? ( a = !1, f.x = e.screenX, f.y = e.screenY ) : a = !0}, C = function ( e, t ) {var n = window.Element.prototype; if ( n.matches || ( n.matches = n.msMatchesSelector || n.webkitMatchesSelector ), n.closest ) return e.closest( t ); do {if ( e.matches( t ) ) return e; e = e.parentElement || e.parentNode} while ( null !== e && 1 === e.nodeType ); return null}; return "addEventListener" in window && Array.prototype.indexOf && ( p[ O() ] = "mouse", h() ), {ask: function ( e ) {return "intent" === e ? u : s}, element: function () {return n}, ignoreKeys: function ( e ) {c = e}, specificKeys: function ( e ) {w = e}, registerOnChange: function ( e, t ) {r.push( {fn: e, type: t || "input"} )}, unRegisterOnChange: function ( e ) {var t = function ( e ) {for ( var t = 0, n = r.length; t < n; t++ )if ( r[ t ].fn === e ) return t}( e ); !t && 0 !== t || r.splice( t, 1 )}, clearStorage: function () {window.sessionStorage.clear()}}}()} ], n.c = i, n.p = "", n( 0 ); function n( e ) {if ( i[ e ] ) return i[ e ].exports; var t = i[ e ] = {exports: {}, id: e, loaded: !1}; return o[ e ].call( t.exports, t, t.exports, n ), t.loaded = !0, t.exports} var o, i} );
//# sourceMappingURL=what-input.min.js.map;
jQuery( document ).ready( function( $ ) {;
// Stories
/* ================================================= */
$( '.list-accordion-stories .content-block' ).css( {'display': 'none'} );
$( 'body' ).on( 'click', '.list-accordion-stories .heading', function ( e ) {
	$( '.list-accordion-stories .heading' ).removeClass( 'js-active' );
	$( '.list-accordion-stories .content-block' ).slideUp( 'fast' );
	if ( $( this ).next().is( ':hidden' ) == true ) {
		$( this ).addClass( 'js-active' );
		$( this ).next().slideDown( 'fast' );
	}
} );;
AOS.init( {
  offset: 50,
  duration: 1000,
  useClassNames: true,
  initClassName: false,
  animatedClassName: 'animated',
  once: true,
} );;
/*!
 * Flickity fullscreen v1.1.1
 * Enable fullscreen view for Flickity
 */

/*jshint browser: true, undef: true, unused: true, strict: true*/

( function ( window, factory ) {
  // universal module definition
  /*jshint strict: false */ /*globals define, module, require */
  if ( typeof define == 'function' && define.amd ) {
    // AMD
    define( [
      'flickity/js/index',
    ], factory );
  } else if ( typeof module == 'object' && module.exports ) {
    // CommonJS
    module.exports = factory(
      require( 'flickity' )
    );
  } else {
    // browser global
    factory(
      window.Flickity
    );
  }

}( window, function factory( Flickity ) {

  'use strict';

  Flickity.createMethods.push( '_createFullscreen' );
  var proto = Flickity.prototype;


  proto._createFullscreen = function () {
    this.isFullscreen = false;

    if ( !this.options.fullscreen ) {
      return;
    }
    // buttons
    this.viewFullscreenButton = new FullscreenButton( 'view', this );
    this.exitFullscreenButton = new FullscreenButton( 'exit', this );

    this.on( 'activate', this._changeFullscreenActive );
    this.on( 'deactivate', this._changeFullscreenActive );
  };

  // ----- activation ----- //

  proto._changeFullscreenActive = function () {
    var childMethod = this.isActive ? 'appendChild' : 'removeChild';
    this.element[ childMethod ]( this.viewFullscreenButton.element );
    this.element[ childMethod ]( this.exitFullscreenButton.element );
    // activate or deactivate buttons
    var activeMethod = this.isActive ? 'activate' : 'deactivate';
    this.viewFullscreenButton[ activeMethod ]();
    this.exitFullscreenButton[ activeMethod ]();
  };

  // ----- view, exit, toggle ----- //

  proto.viewFullscreen = function () {
    this._changeFullscreen( true );
    this.focus();
  };

  proto.exitFullscreen = function () {
    this._changeFullscreen( false );
  };

  proto._changeFullscreen = function ( isView ) {
    if ( this.isFullscreen == isView ) {
      return;
    }
    this.isFullscreen = isView;
    var classMethod = isView ? 'add' : 'remove';
    document.documentElement.classList[ classMethod ]( 'is-flickity-fullscreen' );
    this.element.classList[ classMethod ]( 'is-fullscreen' );
    this.resize();
    // HACK extra reposition on fullscreen for images
    if ( this.isFullscreen ) {
      this.reposition();
    }
    this.dispatchEvent( 'fullscreenChange', null, [ isView ] );
  };

  proto.toggleFullscreen = function () {
    this._changeFullscreen( !this.isFullscreen );
  };

  // ----- setGallerySize ----- //

  // overwrite so fullscreen cells are full height
  var setGallerySize = proto.setGallerySize;
  proto.setGallerySize = function () {
    if ( !this.options.setGallerySize ) {
      return;
    }
    if ( this.isFullscreen ) {
      // remove height style on fullscreen
      this.viewport.style.height = '';
    } else {
      // otherwise, do normal
      setGallerySize.call( this );
    }
  };

  // ----- keyboard ----- //

  // ESC key closes full screen
  Flickity.keyboardHandlers[ 27 ] = function () {
    this.exitFullscreen();
  };

  // ----- FullscreenButton ----- //

  function FullscreenButton( name, flickity ) {
    this.name = name;
    this.createButton();
    this.createIcon();
    // events
    // trigger viewFullscreen or exitFullscreen on click
    this.onClick = function () {
      flickity[ name + 'Fullscreen' ]();
    };
    this.clickHandler = this.onClick.bind( this );
  }

  FullscreenButton.prototype.createButton = function () {
    var element = this.element = document.createElement( 'button' );
    element.className = 'flickity-button flickity-fullscreen-button ' +
      'flickity-fullscreen-button-' + this.name;
    // prevent button from submitting form
    element.setAttribute( 'type', 'button' );
    // set label
    var label = capitalize( this.name + ' full-screen' );
    element.setAttribute( 'aria-label', label );
    element.title = label;
  };

  function capitalize( text ) {
    return text[ 0 ].toUpperCase() + text.slice( 1 );
  }

  var svgURI = 'http://www.w3.org/2000/svg';

  var pathDirections = {
    view: 'M15,20,7,28h5v4H0V20H4v5l8-8Zm5-5,8-8v5h4V0H20V4h5l-8,8Z',
    exit: 'M32,3l-7,7h5v4H18V2h4V7l7-7ZM3,32l7-7v5h4V18H2v4H7L0,29Z',
  };

  FullscreenButton.prototype.createIcon = function () {
    var svg = document.createElementNS( svgURI, 'svg' );
    svg.setAttribute( 'class', 'flickity-button-icon' );
    svg.setAttribute( 'viewBox', '0 0 32 32' );
    // path & direction
    var path = document.createElementNS( svgURI, 'path' );
    var direction = pathDirections[ this.name ];
    path.setAttribute( 'd', direction );
    // put it together
    svg.appendChild( path );
    this.element.appendChild( svg );
  };

  FullscreenButton.prototype.activate = function () {
    this.element.addEventListener( 'click', this.clickHandler );
  };

  FullscreenButton.prototype.deactivate = function () {
    this.element.removeEventListener( 'click', this.clickHandler );
  };

  Flickity.FullscreenButton = FullscreenButton;

  // ----- fin ----- //

  return Flickity;

} ) );;
// Template gallery slider
/* ------------------------------------------------- */
function templeGallerySlider() {
  $( '.temple-gallery-slider' ).each( function() {

    var $gallery = $( this );

    var $galleryFlickityInstance = $( this ).flickity( {
      setGallerySize: false,
      freeScroll: true,
      freeScrollFriction: 0.03,
      prevNextButtons: false,
      pageDots: false,
      wrapAround: true,
      lazyLoad: 10,
      cellAlign: 'left',
      fullscreen: false
    } );

    $galleryFlickityInstance.on( 'staticClick.flickity', function ( event, pointer, cellElement, cellIndex ) {

      if ( ! cellElement ) {
        return;
      }

      getItems = function () {
        var items = [];
        $gallery.find( 'a' ).each( function () {

          var $href = $( this ).attr( 'href' ),
            $size = $( this ).data( 'size' ).split( 'x' ),
            $width = $size[ 0 ],
            $height = $size[ 1 ];

          var item = {
            src: $href,
            w: $width,
            h: $height,
            msrc: $( this ).data( 'thumb' ),
            title: $( this ).data( 'description' ),
          }

          items.push( item );
        } );
        return items;
      }
      var items = getItems();

      var $pswp = $( '.pswp' )[ 0 ];

      var options = {
        index: cellIndex,
        closeOnScroll: false,

        // Add small to big animation
        // getThumbBoundsFn: function ( index ) {

        //   // find thumbnail element
        //   var thumbnail = document.querySelectorAll( '.temple-gallery-slider .slide' )[ index ];

        //   // get window scroll Y
        //   var pageYScroll = window.pageYOffset || document.documentElement.scrollTop;
        //   // optionally get horizontal scroll

        //   // get position of element relative to viewport
        //   var rect = thumbnail.getBoundingClientRect();

        //   // w = width
        //   return {
        //     x: rect.left,
        //     y: rect.top + pageYScroll,
        //     w: rect.width
        //   };

        //   // Good guide on how to get element coordinates:
        //   // http://javascript.info/tutorial/coordinates
        // },
        // bgOpacity: 0.7,

        showHideOpacity: true,
        history: false,
      }

      // Initialize PhotoSwipe
      var gallery = new PhotoSwipe( $pswp, PhotoSwipeUI_Default, items, options );
      gallery.init();

    } ); // staticClick

  }); // each

}
templeGallerySlider();

$( '.temple-gallery-slider a' ).click( function(e) {
  e.preventDefault();
});

// $( '.temple-gallery-slider' ).on( 'click', '.slide', function () {
//   $( '.temple-gallery-slider' ).flickity( 'viewFullscreen' );
// } );


// Template content slider
/* ------------------------------------------------- */
function templeContentSlider() {
  $( '.temple-content-slider' ).each( function () {

    $( this ).flickity( {
      prevNextButtons: false,
      pageDots: false,
      dragThreshold: 20,
      adaptiveHeight: true,
      watchCSS: true,
    } );

  } );
}
templeContentSlider();


// Temple content slider change
/* ------------------------------------------------- */
$( '.temple-content-slider' ).on( 'change.flickity', function ( event, index ) {
  $( '.temple-content-slider-nav button' ).removeClass( 'js-active' );
  $( '.temple-content-slider-nav button[data-slide-index="' + index  + '"]' ).addClass( 'js-active' );
} );


// Temple content slider navigation
/* ------------------------------------------------- */
$( '.temple-content-slider-nav' ).on( 'click', '.btn', function () {
  // go to slide
  var slideIndex = $( this ).data( 'slide-index' );
  $( '.temple-content-slider' ).flickity( 'select', slideIndex );
} );;
$( '.header-nav-toggle' ).click( function( e ) {
  $( this ).toggleClass( 'js-active' );
  $( '.header-nav' ).toggleClass( 'js-active' );
  e.preventDefault();
} );

$( '.header-nav-close' ).click( function( e ) {
  $( '.header-nav-toggle' ).toggleClass( 'js-active' );
  $( '.header-nav' ).toggleClass( 'js-active' );
  e.preventDefault();
} );

/* Add dropdown arrow for mobile parent menu */
$( '.header-nav-parent-menu > li.menu-item-has-children > a' ).append( '<span></span>' );
$( '.header-nav-parent-menu > li.menu-item-has-children > a span' ).on( 'click', function( e ) {
  e.preventDefault();
  $( this ).parent( 'a' ).siblings( '.sub-menu' ).toggleClass( 'js-active' );
} );;
;
/*==============================================
=            Magnific Popup - Basic            =
==============================================*/
// $( '.popup-link' ).magnificPopup( {
// 	mainClass: 'mfp-fade'
// } );


/*====================================================
=            Manually Open Magnific Popup            =
====================================================*/
// $( '.trigger-form' ).on( 'click', function() {
// 	$.magnificPopup.open({
//     items: {
//       src: '.popup-block'
//     },
//     type: 'inline',
//     mainClass: 'mfp-zoom-in', // add class for animation
//     removalDelay: 500, // delay removal by X to allow out-animation
//   });
// } );



/*=======================================================
=            Open gallery from external link            =
=======================================================*/
// $( '.view-gallery' ).on( 'click', function() {
// 	$( '.gallery' ).magnificPopup( 'open' );
// 	// $(this).next().magnificPopup('open');
// } );


/*================================================
=            Magnific Popup - Gallery            =
================================================*/
// $( '.gallery-grid' ).magnificPopup( {
// 	delegate: 'a', // child items selector, by clicking on it popup will open
// 	type: 'image',
// 	gallery: {
// 		enabled: true,
// 		preload: [ 0, 1 ]
// 	},
// 	mainClass: 'mfp-zoom-in mfp-fade', // add class for animation
// 	removalDelay: 300, // delay removal by X to allow out-animation
// 	titleSrc: 'title', // custom function will nest inside image: {}
// 	callbacks: {
// 		imageLoadComplete: function() {
// 			var self = this;
// 			setTimeout( function() {
// 				self.wrap.addClass( 'mfp-image-loaded' );
// 			}, 16 );
// 		},
// 		close: function() {
// 			this.wrap.removeClass( 'mfp-image-loaded' );
// 		}
// 	}
// } );


/*==============================================
=            Magnific Popup - Video            =
==============================================*/
$( '.popup-video' ).magnificPopup( {
	type: 'iframe',
	removalDelay: 300,
	mainClass: 'mfp-fade',
	fixedContentPos: false, // disable scrollbar
  iframe: {
    patterns: {
      youtube: {
        index: 'youtube.com/', // String that detects type of video (in this case YouTube). Simply via url.indexOf(index).
        id: 'v=', // String that splits URL in a two parts, second part should be %id%
        // Or null - full URL will be returned
        // Or a function that should return %id%, for example:
        // id: function(url) { return 'parsed id'; }
        src: '//www.youtube.com/embed/%id%?autoplay=1&rel=0' // URL that will be set as a source for iframe.
      }
      ,
      vimeo: {
        index: 'vimeo.com/',
        id: '/',
        src: '//player.vimeo.com/video/%id%?autoplay=1'
      }
    }
  }
} );


/*====================================================
=            Magnific Popup - Members Bio            =
====================================================*/
// all the popup should have a same class
/*$( '.list-members' ).magnificPopup( {
  delegate: 'a',
  mainClass: 'mfp-move-from-top',
  removalDelay: 500, // delay removal by X to allow out-animation
  midClick: true,
  gallery: {
    enabled: true
  }
} );*/


/*====================================================
=            Open a popup after 2 seconds            =
====================================================*/
// setTimeout( function() {
// 	$.magnificPopup.open( {
// 		items: {
// 			src: '#subscribe-modal'
// 		},
// 		removalDelay: 300,
// 		mainClass: 'mfp-fade',
// 	} );
// }, 2000 );


/*====================================
=            Custom Title            =
====================================*/
// $( '.list-members' ).magnificPopup( {
// 	image: {
// 		titleSrc: function( item ) {
// 			return item.el.attr( 'title' ) + ' - <a href="' + item.el.parents( 'li' ).find( '.download-link' ).attr( 'href' ) + '">Download</a>';
// 		}
// 	}
// } );


/*=======================================================================
=            Next/Previous Arrows for gallery inside content            =
=======================================================================*/
// $( '.element' ).magnificPopup( {
// 	callbacks: {
// 		buildControls: function() {
// 			// re-appends controls inside the main container
// 			this.content.append( this.arrowLeft.add( this.arrowRight ) ); //content is predefined property. Check API
// 		}
// 	}
// } )


/*==============================================================================================
=            Open on load and custom close with cookie set - REQUIRES cookie plugin            =
==============================================================================================*/
// if ( $( 'body' ).hasClass( 'page-template-literature' ) ) {
// 	if ( Cookies.get( '2022' ) != '1' ) {
// 		$.magnificPopup.open( {
// 			items: {
// 				src: '#terms-modal'
// 			},
// 			removalDelay: 300,
// 			mainClass: 'mfp-fade terms-modal',
// 			closeOnBgClick: false,
// 			showCloseBtn: false,
// 			enableEscapeKey: false
// 		} );

// 		$( '.terms-modal .btn-accept' ).click( function( e ) {
// 			$.magnificPopup.close();
// 			Cookies.set( '2022', '1', {
// 				expires: 1
// 			} );
// 		} );
// 	}
// };
// Toggle share
/* ------------------------------------------------- */
$( '#toggle-share' ).click( function () {
  $( this ).toggleClass( 'js-active' );
  $( '.header-share-section' ).toggleClass( 'js-active' );
} )


// Ripple effect on buttons
/* ------------------------------------------------- */
$( document ).ready( function () {
  $( '.ripple-light, .ripple-dark' ).rkmd_rippleEffect();
} );

( function ( $ ) {
  $.fn.rkmd_rippleEffect = function () {
    var btn, self, ripple, size, rippleX, rippleY, eWidth, eHeight;

    btn = $( this ).not( '[disabled], .disabled' );

    btn.on( 'mousedown', function ( e ) {
      self = $( this );

      // Disable right click
      if ( e.button === 2 ) {
        return false;
      }

      if ( self.find( '.ripple' ).length === 0 ) {
        self.prepend( '<b class="ripple"></b>' );
      }
      ripple = self.find( '.ripple' );
      ripple.removeClass( 'animated' );

      eWidth = self.outerWidth();
      eHeight = self.outerHeight();
      size = Math.max( eWidth, eHeight );
      ripple.css( {'width': size, 'height': size} );

      rippleX = parseInt( e.pageX - self.offset().left ) - ( size / 2 );
      rippleY = parseInt( e.pageY - self.offset().top ) - ( size / 2 );

      ripple.css( {'top': rippleY + 'px', 'left': rippleX + 'px'} ).addClass( 'animated' );

      setTimeout( function () {
        ripple.remove();
      }, 800 );

    } );
  };
}( jQuery ) );;
} ); // Document Ready


/*=================================
=            Buggyfill            =
=================================*/
/* Polyfill for vh,vw units on iphone4,5 */
window.viewportUnitsBuggyfill.init( {
  refreshDebounceWait: 50,
  hacks: window.viewportUnitsBuggyfillHacks
} );