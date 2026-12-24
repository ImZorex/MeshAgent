/*
Copyright 2021-2022 Intel Corporation
@author Bryan Roe

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

const ptrsize = require('_GenericMarshal').PointerSize;const HALFTONE = 4;
const SmoothingModeAntiAlias = 5;
const InterpolationModeBicubic = 8;

const WM_SETFONT = 0x0030;
const WM_CTLCOLORSTATIC = 0x0138;
const WM_CTLCOLOREDIT = 0x0135;
const WM_CLOSE = 0x0010;
const WM_SETFOCUS = 0x0007;
const COLOR_WINDOWTEXT = 8;
const COLOR_BTNFACE = 15;

const WM_CREATE = 0x0001;
const WS_TABSTOP = 0x00010000;
const WS_VISIBLE = 0x10000000;
const WS_CHILD = 0x40000000;
const WM_LBUTTONDOWN = 0x0201;

const SWP_NOZORDER = 0x0004;
const SWP_SHOWWINDOW = 0x0040;
const SWP_NOCOPYBITS = 0x0100;



const BS_DEFPUSHBUTTON = 0x00000001;
const BS_CHECKBOX = 0x00000002;
const WM_ERASEBKGND = 0x0014;
const WM_USER = 0x0400;
const EM_SETBKGNDCOLOR = (WM_USER + 67);
const EM_SETCHARFORMAT = (WM_USER + 68);
const SCF_SELECTION = 0x0001;
const SCF_ALL = 0x0004;
const CFM_STRIKEOUT = 0x00000008;
const CFE_STRIKEOUT = 0x00000008;

const MONITOR_DEFAULTTOPRIMARY = 0x00000001;
const WM_NCLBUTTONDOWN = 0x00A1;
const HT_CAPTION = 2;
const WM_WINDOWPOSCHANGING = 70;
const WM_WINDOWPOSCHANGED = 0x0047;
const WM_SIZE = 0x0005;
const IDC_ARROW = 32512;
const IDC_HAND = 32649;
const GCLP_HCURSOR = -12;

const WM_NCCALCSIZE = 0x0083;
const WM_MOUSEMOVE = 0x0200;
const WVR_REDRAW = 0x0300;

const WM_COMMAND = 0x0111;
const WS_VSCROLL = 0x00200000;
const WS_HSCROLL = 0x00100000;
const CFM_COLOR = 0x40000000;

const SPI_GETWORKAREA = 0x0030;

const BS_MULTILINE = 0x00002000;
const BST_UNCHECKED = 0x0000;
const BST_CHECKED = 0x0001;
const SS_BLACKRECT = 0x00000004;
const SS_GRAYRECT = 0x00000005;

const SS_LEFT = 0x00000000;
const SS_CENTER = 0x00000001;
const SS_RIGHT = 0x00000002;
const SS_REALSIZECONTROL = 0x00000040;
const WM_NCHITTEST = 0x0084;
const HTCAPTION = 2;
const DS_CENTER = 0x0800;
const SS_CENTERIMAGE = 0x00000200;


const FW_DONTCARE = 0;
const FW_THIN = 100;
const FW_EXTRALIGHT = 200;
const FW_LIGHT = 300;
const FW_NORMAL = 400;
const FW_MEDIUM = 500;
const FW_SEMIBOLD = 600;
const FW_BOLD = 700;
const FW_EXTRABOLD = 800;
const FW_HEAVY = 900;

const DEFAULT_CHARSET = 1;

const OUT_DEFAULT_PRECIS = 0;
const OUT_STRING_PRECIS = 1;
const OUT_CHARACTER_PRECIS = 2;
const OUT_STROKE_PRECIS = 3;
const OUT_TT_PRECIS = 4;
const OUT_DEVICE_PRECIS = 5;
const OUT_RASTER_PRECIS = 6;
const OUT_TT_ONLY_PRECIS = 7;
const OUT_OUTLINE_PRECIS = 8;
const OUT_SCREEN_OUTLINE_PRECIS = 9;
const OUT_PS_ONLY_PRECIS = 10;

const CLIP_DEFAULT_PRECIS = 0;
const CLIP_CHARACTER_PRECIS = 1;
const CLIP_STROKE_PRECIS = 2;
const CLIP_MASK = 0xf;
const CLIP_LH_ANGLES = (1 << 4);
const CLIP_TT_ALWAYS = (2 << 4);

const DEFAULT_QUALITY = 0;
const DRAFT_QUALITY = 1;
const PROOF_QUALITY = 2;

const DEFAULT_PITCH = 0;
const FIXED_PITCH = 1;
const VARIABLE_PITCH = 2;

const FF_DONTCARE = (0 << 4);  /* Don't care or don't know. */
const FF_ROMAN = (1 << 4);  /* Variable stroke width, serifed. */
const FF_SWISS = (2 << 4);  /* Variable stroke width, sans-serifed. */
const FF_MODERN = (3 << 4);  /* Constant stroke width, serifed or sans-serifed. */
const FF_SCRIPT = (4 << 4);  /* Cursive, etc. */
const FF_DECORATIVE = (5 << 4);  /* Old English, etc. */

const ES_LEFT = 0x0000;
const ES_CENTER = 0x0001;
const ES_RIGHT = 0x0002;
const ES_MULTILINE = 0x0004;
const ES_UPPERCASE = 0x0008;
const ES_LOWERCASE = 0x0010;
const ES_PASSWORD = 0x0020;
const ES_AUTOVSCROLL = 0x0040;
const ES_AUTOHSCROLL = 0x0080;
const ES_NOHIDESEL = 0x0100;
const ES_OEMCONVERT = 0x0400;
const ES_READONLY = 0x0800;
const ES_WANTRETURN = 0x1000;

const STM_SETIMAGE = 0x0172;
const STM_GETIMAGE = 0x0173;
const IMAGE_BITMAP = 0;

// MeshCentral mesh mark (favicon geometry), rendered in the site brand blue (--intel-blue #0068B5), palette PNG, 192x192.
var logoImage = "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";
const SS_BITMAP = 0x0000000E;
const SS_NOTIFY = 0x00000100;
const SS_NOPREFIX = 0x00000080;



const TRANSPARENT = 1;
const OPAQUE = 2;
const COLOR_BACKGROUND = 1;

var promise = require('promise');var GM = require('_GenericMarshal');var MessagePump = require('win-message-pump');
var rich = GM.CreateNativeProxy('Msftedit.dll');
var SHM = GM.CreateNativeProxy('Shlwapi.dll');SHM.CreateMethod('SHCreateMemStream');
var gdip = GM.CreateNativeProxy('Gdiplus.dll');
gdip.CreateMethod('GdipBitmapSetResolution');
gdip.CreateMethod('GdipCreateBitmapFromStream');
gdip.CreateMethod('GdipCreateBitmapFromScan0');
gdip.CreateMethod('GdipCreateHBITMAPFromBitmap');
gdip.CreateMethod('GdipDisposeImage');
gdip.CreateMethod('GdipDrawImageRectI');
gdip.CreateMethod('GdipFree');
gdip.CreateMethod('GdipLoadImageFromStream');
gdip.CreateMethod('GdipGetImageGraphicsContext');
gdip.CreateMethod('GdipGetImageHorizontalResolution');
gdip.CreateMethod('GdipGetImagePixelFormat');
gdip.CreateMethod('GdipGetImageVerticalResolution');
gdip.CreateMethod('GdipSetInterpolationMode');
gdip.CreateMethod('GdipSetSmoothingMode');
gdip.CreateMethod('GdiplusStartup');
gdip.CreateMethod('GdiplusShutdown');


function SCALE(val, dpi)
{
    var factor = val / 96;
    return (dpi * factor);
}
function string_RGB(s)
{
    var ret = RGB(0, 0, 0);
    try
    {
        var t = s.split(',');
        ret = RGB(parseInt(t[0]), parseInt(t[1]), parseInt(t[2]));
    }
    catch (z)
    {
    }
    return (ret);
}
function RGB(r, g, b)
{
    return (r | (g << 8) | (b << 16));
}
function gdip_RGB(r, g, b)
{
    if (g != null && b != null)
    {
        return (b | (g << 8) | (r << 16));
    }
    else
    {
        var _r = (r & 0xFF);
        var _g = ((r >> 8) & 0xFF);
        var _b = ((r >> 16) & 0xFF);
        return (RGB(_b, _g, _r));
    }
}

function CENTER(w, cx, cw)
{
    var a = cw / 2;
    var b = w / 2;
    return (Math.floor(cx + (a - b)));
}
function pump_onTimeout(pump)
{
    pump.promise.resolve();
    pump.close();
}
function pump_onExit()
{
    console.info1('message pump exited');
    this.promise.resolve();
}
function pump_onMessage(msg)
{
    switch (msg.message)
    {
        case WM_COMMAND:
            switch(msg.wparam)
            {
                case 0xFFF3: // OK
                    if (this.timeout != null) { clearTimeout(this.timeout); this.timeout = null; }
                    this.promise.resolve();
                    this.close();
                    break;
            }
            break;
        case WM_CTLCOLORSTATIC:
        case WM_CTLCOLOREDIT:
            {
                var hdcStatic = msg.wparam;
                this._gdi32.SetTextColor(hdcStatic, this.options.foreground);
                this._gdi32.SetBkColor(hdcStatic, this.options.background);
                return (this.brush);
            }
        case WM_CREATE:
            break;
        case WM_WINDOWPOSCHANGING:
            if (this._HANDLE)
            {
                var sh = require('monitor-info')._shcore;
                if (sh != null)
                {
                    var hmon = require('monitor-info')._user32.MonitorFromWindow(this._HANDLE, MONITOR_DEFAULTTOPRIMARY);
                    if (hmon && hmon.Val == 0) break; // No physical monitor (virtual WinDisc surface): keep current DPI
                    var xdpi = GM.CreateVariable(4);
                    var ydpi = GM.CreateVariable(4);
                    sh.GetDpiForMonitor(hmon, 0, xdpi, ydpi);

                    this.dpi = xdpi.toBuffer().readUInt32LE();
                    msg.lparam_raw.Deref(ptrsize == 4 ? 16 : 24, 4).toBuffer().writeInt32LE(SCALE(440, this.dpi));
                    msg.lparam_raw.Deref(ptrsize == 4 ? 20 : 28, 4).toBuffer().writeInt32LE(SCALE(260, this.dpi));

                    var ret = GM.CreatePointer();
                    ret.increment(0, true);
                    return (ret);
                }
            }
            break;
        case WM_SIZE:
            {
                // Layout children on genuine size changes only (WM_SIZE never fires on window MOVES,
                // WM_WINDOWPOSCHANGED did and corrupted the layout while dragging). Client rect from
                // GetClientRect is authoritative inside WM_SIZE.
                if (this._HANDLE == null) break;
                var crect = GM.CreateVariable(16);
                this._user32.GetClientRect(this._HANDLE, crect);
                var cw = crect.toBuffer().readInt32LE(8);
                var ch = crect.toBuffer().readInt32LE(12);
                var dpi = this.dpi;
                if (cw != (cw | 0) || cw < SCALE(100, dpi) || cw > SCALE(4000, dpi)) cw = SCALE(424, dpi);
                if (ch != (ch | 0) || ch < SCALE(100, dpi) || ch > SCALE(4000, dpi)) ch = SCALE(248, dpi);
                if (this.layoutCw == cw && this.layoutCh == ch) break; // Already laid out at this size
                this.cw = cw; this.ch = ch;
                this._addAsyncMethodCall(this._user32.BeginDeferWindowPos.async, [3]).then(function (HDWP)
                {
                    this.pump._user32.DeferWindowPos(HDWP, this.pump._avatar, 0, SCALE(12, this.pump.dpi), SCALE(12, this.pump.dpi), SCALE(96, this.pump.dpi), SCALE(96, this.pump.dpi), SWP_NOZORDER | SWP_SHOWWINDOW);
                    this.pump._user32.DeferWindowPos(HDWP, this.pump._captionHwnd, 0, SCALE(120, this.pump.dpi), SCALE(12, this.pump.dpi), this.cw - SCALE(135, this.pump.dpi), this.ch - SCALE(75, this.pump.dpi), SWP_NOZORDER | SWP_SHOWWINDOW);
                    this.pump._user32.DeferWindowPos(HDWP, this.pump._button, 0, this.cw - SCALE(102, this.pump.dpi), this.ch - SCALE(37, this.pump.dpi), SCALE(90, this.pump.dpi), SCALE(27, this.pump.dpi), SWP_NOZORDER | SWP_SHOWWINDOW);
                    this.pump._addAsyncMethodCall(this.pump._user32.InvalidateRect.async, [this.pump._HANDLE, 0, 1]);
                    this.pump._addAsyncMethodCall(this.pump._user32.EndDeferWindowPos.async, [HDWP]).then(function (r)
                    {
                        if (r != null && r.Val != null && r.Val == 0) return;
                        this.pump.layoutCw = this.pump.cw; this.pump.layoutCh = this.pump.ch;
                    }).parentPromise.pump = this.pump;
                }).parentPromise.pump = this;
            }
            break;
        default:
            break;
    }
}
function pump_onHwnd(h)
{
    this._HANDLE = h;
    this._ARROW = this._user32.LoadCursorA(0, IDC_ARROW);

    this._addAsyncMethodCall(this._user32.SetClassLongPtrA.async, [h, GCLP_HCURSOR, this._ARROW]);

    this._addCreateWindowEx(0, GM.CreateVariable('STATIC', { wide: true }), GM.CreateVariable('NONE', { wide: true }), WS_VISIBLE | WS_CHILD | SS_BITMAP | SS_REALSIZECONTROL,
        SCALE(12, this.dpi), SCALE(12, this.dpi), SCALE(96, this.dpi), SCALE(96, this.dpi), h, 0xFFF1, 0, 0).then(function (h)
        {
            this.pump._avatar = h;
            if (this.pump.options != null && this.pump.options.bitmap != null)
            {
                this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [h, STM_SETIMAGE, IMAGE_BITMAP, this.pump.options.bitmap.Deref()]);
            }
        }).parentPromise.pump = this;
    this._addCreateWindowEx(0, GM.CreateVariable('STATIC', { wide: true }), GM.CreateVariable(this.translations.Caption, { wide: true }), WS_VISIBLE | WS_CHILD | SS_LEFT,
        SCALE(120, this.dpi), SCALE(12, this.dpi), SCALE(305, this.dpi), SCALE(150, this.dpi), h, 0xFFF4, 0, 0).then(function (h)
        {
            this.pump._captionHwnd = h;
            this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [h, WM_SETFONT, this.pump.font, 1]);
            if (this.pump.messages.length > 1)
            {
                this.pump._addAsyncMethodCall(this.pump._user32.SetWindowTextW.async, [h, GM.CreateVariable(this.pump.messages.join('\r\n'), { wide: true })]);
            }
        }).parentPromise.pump = this;
        this._addCreateWindowEx(0, GM.CreateVariable('BUTTON', { wide: true }), GM.CreateVariable(this.translations.OK, { wide: true }), WS_TABSTOP | WS_VISIBLE | WS_CHILD | BS_DEFPUSHBUTTON,
        SCALE(338, this.dpi), SCALE(193, this.dpi), SCALE(90, this.dpi), SCALE(27, this.dpi), h, 0xFFF3, 0, 0).then(function (h)
        {
            this.pump._button = h;
            this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [h, WM_SETFONT, this.pump.buttonfont, 1]);
        }).parentPromise.pump = this;
}
function createLocal(title, caption, username, options)
{
    if (options == null) { options = {}; }
    options.b64Image = logoImage; // MeshCentral mark; dynamic user photos would slot in here
    if (!options.translations)
    {
        options.translations =
            {
                OK: 'OK',
                Caption: caption
            };
    }
    if (!options.translations.Title) { options.translations.Title = title; }
    // LAB-DIAG3: ensure numeric colors regardless of what arrived over IPC
    if (typeof options.background != 'number') { options.background = 0x00F0F0F0; }
    if (typeof options.foreground != 'number') { options.foreground = 0x00000000; }
    if (!options.font) { options.font = 'Segoe UI'; }
    var _sysu32 = GM.CreateNativeProxy('user32.dll');
    _sysu32.CreateMethod('GetSysColor');
    options.background = _sysu32.GetSysColor(COLOR_BTNFACE).Val;
    options.foreground = _sysu32.GetSysColor(COLOR_WINDOWTEXT).Val;

    var ret = new promise(promise.defaultInit);
    ret.messages = [options.translations.Caption];
    ret.opt =
    {
        window:
        {
            winstyles: MessagePump.WindowStyles.WS_VISIBLE | MessagePump.WindowStyles.WS_CAPTION | MessagePump.WindowStyles.WS_SYSMENU,
            x: 300, y: 300, left: 0, right: 300, width: 580, height: 295, title: title + ((username != null && username != '') ? (' - ' + username) : ''), background: options.background
        },
    };
    //winstyles: MessagePump.WindowStyles.WS_VISIBLE | MessagePump.WindowStyles.WS_BORDER | MessagePump.WindowStyles.WS_CAPTION | MessagePump.WindowStyles.WS_SYSMENU,

    ret.opt.window.dpi = 96;
    var sh = require('monitor-info')._shcore;
    if (sh != null)
    {
        var primary = require('monitor-info')._user32.MonitorFromWindow(0, MONITOR_DEFAULTTOPRIMARY);
        if (primary && primary.Val != 0)
        {
            var xdpi = require('_GenericMarshal').CreateVariable(4);
            var ydpi = require('_GenericMarshal').CreateVariable(4);

            sh.GetDpiForMonitor(primary, 0, xdpi, ydpi);
            ret.opt.window.dpi = xdpi.toBuffer().readUInt32LE();
        }
        console.info1('DPI of Primary Display is: ' + ret.opt.window.dpi);
    }
    //ret.opt.window.dpi = 216;
    ret.opt.window.width = SCALE(440,ret.opt.window.dpi);
    ret.opt.window.height = SCALE(260, ret.opt.window.dpi);

    var rect = GM.CreateVariable(16);
    var startupinput = require('_GenericMarshal').CreateVariable(24);
    ret.gdipToken = require('_GenericMarshal').CreatePointer();
    ret.pump = new MessagePump(ret.opt);
    ret.pump.dpi = ret.opt.window.dpi;
    ret.pump.messages = ret.messages;

    if (ret.pump._user32.SystemParametersInfoA(SPI_GETWORKAREA, 0, rect, 0).Val != 0)
    {
        var r = { x: rect.toBuffer().readInt32LE(0), y: rect.toBuffer().readInt32LE(4), w: rect.toBuffer().readInt32LE(8), h: rect.toBuffer().readInt32LE(12) };
        r.w = r.w - r.x;
        r.h = r.h - r.y;
        ret.opt.window.x = CENTER(ret.opt.window.width, r.x, r.w);
        ret.opt.window.y = CENTER(ret.opt.window.height, r.y, r.h);
        console.info1('Primary Display: ' + JSON.stringify(r));
        console.info1('   => x: ' + ret.opt.window.x + ', y: ' + ret.opt.window.y);
    }

    ret.pump.autoAccept = false;
    ret.pump.promise = ret;
    ret.pump.brush = ret.pump._gdi32.CreateSolidBrush(options.background);
    ret.pump.translations = options.translations;
    ret.pump.username = username;
    ret.pump.options = options;
    ret.pump.font = ret.pump._gdi32.CreateFontW(SCALE(16, ret.pump.dpi), 0, 0, 0, FW_DONTCARE, 0, 0, 0, DEFAULT_CHARSET, OUT_DEFAULT_PRECIS, CLIP_DEFAULT_PRECIS, DEFAULT_QUALITY, DEFAULT_PITCH | FF_SWISS, GM.CreateVariable(options.font, { wide: true }));
    ret.pump.buttonfont = ret.pump._gdi32.CreateFontW(SCALE(15, ret.pump.dpi), 0, 0, 0, FW_DONTCARE, 0, 0, 0, DEFAULT_CHARSET, OUT_DEFAULT_PRECIS, CLIP_DEFAULT_PRECIS, DEFAULT_QUALITY, DEFAULT_PITCH | FF_SWISS, GM.CreateVariable(options.font, { wide: true }));

    if (options.b64Image)
    {
        startupinput.toBuffer().writeUInt32LE(1);
        gdip.GdiplusStartup(ret.gdipToken, startupinput, 0);

        var raw = Buffer.from(options.b64Image, 'base64');

        var nbuff = require('_GenericMarshal').CreateVariable(raw.length);
        raw.copy(nbuff.toBuffer());
        var istream = SHM.SHCreateMemStream(nbuff, raw.length);

        var pimage = require('_GenericMarshal').CreatePointer();
        var hbitmap = require('_GenericMarshal').CreatePointer();
        var status = gdip.GdipCreateBitmapFromStream(istream, pimage);
        status = gdip.GdipCreateHBITMAPFromBitmap(pimage.Deref(), hbitmap, options.background); // RGB(0, 54, 105);
        if (status.Val == 0)
        {
            options.bitmap = hbitmap;
            var format = GM.CreateVariable(4);
            console.info1('PixelFormatStatus: ' + gdip.GdipGetImagePixelFormat(pimage.Deref(), format).Val);
            console.info1('PixelFormat: ' + format.toBuffer().readInt32LE());
            var nb = GM.CreatePointer();

            console.info1('FromScan0: ' + gdip.GdipCreateBitmapFromScan0(SCALE(192, ret.pump.dpi), SCALE(192, ret.pump.dpi), 0, format.toBuffer().readInt32LE(), 0, nb).Val);

            var REAL_h = GM.CreateVariable(4);
            var REAL_w = GM.CreateVariable(4);
            console.info1('GetRes_W: ' + gdip.GdipGetImageHorizontalResolution(pimage.Deref(), REAL_w).Val);
            console.info1('GetRes_H: ' + gdip.GdipGetImageVerticalResolution(pimage.Deref(), REAL_h).Val);
            console.info1('Source DPI: ' + REAL_w.toBuffer().readFloatLE() + ' X ' + REAL_h.toBuffer().readFloatLE());
            console.info1('SetRes: ' + gdip.GdipBitmapSetResolution(nb.Deref(), REAL_w.toBuffer().readFloatLE(), REAL_h.toBuffer().readFloatLE()).Val);

            var graphics = GM.CreatePointer();
            console.info1('GdipGetImageGraphicsContext: ' + gdip.GdipGetImageGraphicsContext(nb.Deref(), graphics).Val);
            console.info1('GdipSetSmoothingMode: ' + gdip.GdipSetSmoothingMode(graphics.Deref(), SmoothingModeAntiAlias).Val);
            console.info1('InterpolationModeBicubic: ' + gdip.GdipSetInterpolationMode(graphics.Deref(), InterpolationModeBicubic).Val);
            console.info1('DrawImage: ' + gdip.GdipDrawImageRectI(graphics.Deref(), pimage.Deref(), 0, 0, SCALE(192, ret.pump.dpi), SCALE(192, ret.pump.dpi)).Val);

            var scaledhbitmap = GM.CreatePointer();
            console.info1('GetScaledHBITMAP: ' + gdip.GdipCreateHBITMAPFromBitmap(nb.Deref(), scaledhbitmap, gdip_RGB(options.background)).Val);
            options.bitmap = scaledhbitmap;

            console.info1('ImageDispose: ' + gdip.GdipDisposeImage(pimage.Deref()).Val);
        }
    }

    ret.pump.on('message', pump_onMessage);
    ret.pump.on('hwnd', pump_onHwnd);
    ret.pump.on('exit', pump_onExit);

    if (options.timeout != null)
    {
        ret.pump.timeout = setTimeout(pump_onTimeout, options.timeout, ret.pump);
    }
    ret.close = function close()
    {
        this.pump.close();
    }
    ret.addMessage = function addMessage(msg)
    {
        this.messages.push(msg);
        if (this.pump._HANDLE && this.pump._captionHwnd)
        {
            if (this.pump.timeout != null)
            {
                clearTimeout(this.pump.timeout);
                this.pump.timeout = setTimeout(pump_onTimeout, this.pump.options.timeout, this.pump);
            }
            this.pump._addAsyncMethodCall(this.pump._user32.SetWindowTextW.async, [this.pump._captionHwnd, GM.CreateVariable(this.messages.join('\r\n'), { wide: true })]);
            this.pump._user32.PostMessageA(this.pump._HANDLE, WM_USER, 0, 0);
        }
    }
    return (ret);
}

function create(title, caption, username, options)
{
    if (username == null) { username = ''; }
    if (options == null) { options = {}; }
    if (options.uid == null) { options.uid = require('user-sessions').consoleUid(); }
    if (options.background != null && typeof (options.background == 'string')) { options.background = string_RGB(options.background); }
    if (options.foreground != null && typeof (options.foreground == 'string')) { options.foreground = string_RGB(options.foreground); }

    var self = require('user-sessions').getProcessOwnerName(process.pid).tsid;
    if (self != 0)
    {
        if(options.uid == self)
        {
            // No need to dispatch, we can do this locally
            return (createLocal(title, caption, username, options));
        }
        else
        {
            // Need to dispatch, but we don't have enough permissions to do that
            var ret = new promise(promise.defaultInit);
            ret.reject('Insufficient permission to dispatch to different user session');
            return (ret);
        }
    }
    if (options.uid == 0)
    {
        // TSID 0 doesn't have access to draw on the desktop
        var ret = new promise(promise.defaultInit);
        ret.reject('Cannot create dialog on this session');
        return (ret);
    }

    // Need to dispatch to user session to display dialog
    var ret = new promise(promise.defaultInit);
    ret._qmsg = [];
    ret._childready = false;
    ret.options = { launch: { module: 'win-dialog', method: '_child', args: [] }, uid: options.uid };
    // Pushed-module dispatch fix: forward the CURRENT module source to the child under a fresh name; embedded binaries only.
    if (typeof getJSModule == 'function') { try { ret.options.modules = [{ name: 'win-dialog-dispatch', script: getJSModule('win-dialog') }]; ret.options.launch.module = 'win-dialog-dispatch'; } catch (exgm) { } }

    ret._ipc = require('child-container').create(ret.options);
    ret._ipc.master = ret;
    ret._ipc.once('exit', function () { console.info1('dialog child exited'); });
    ret._ipc.on('ready', function ()
    {
        this.master._childready = true;
        this.descriptorMetadata = 'win-dialog';
        this.message({ command: 'dialog', title: title, caption: caption, username: username, options: options });
        while(this.master._qmsg.length>0)
        {
            this.message({ command: 'appendMessage', message: this.master._qmsg.shift() });
        }
    });
    ret._ipc.on('message', function (msg)
    {
        try
        {
            switch (msg.command)
            {
                case 'ok':
                    this.master.resolve(msg.always);
                    break;
                case 'log':
                    console.log(msg.text);
                    break;
                default:
                    break;
            }
        }
        catch (ff)
        {
        }
    });
    ret.close = function close()
    {
        this._ipc.exit();
    }
    ret.addMessage = function addMessage(msg)
    {
        if(this._childready)
        {
            this._ipc.message({ command: 'appendMessage', message: msg });
        }
        else
        {
            this._qmsg.push(msg);
        }
    }
    return (ret);
}

function getScaledImage(b64, width, height, background)
{
    var startupinput = require('_GenericMarshal').CreateVariable(24);
    var gdipToken = require('_GenericMarshal').CreatePointer();

    startupinput.toBuffer().writeUInt32LE(1);
    gdip.GdiplusStartup(gdipToken, startupinput, 0);

    var raw = Buffer.from(b64, 'base64');
    var nbuff = require('_GenericMarshal').CreateVariable(raw.length);
    raw.copy(nbuff.toBuffer());
    var istream = SHM.SHCreateMemStream(nbuff, raw.length);

    var pimage = require('_GenericMarshal').CreatePointer();
    var hbitmap = require('_GenericMarshal').CreatePointer();
    var status = gdip.GdipCreateBitmapFromStream(istream, pimage);
    status = gdip.GdipCreateHBITMAPFromBitmap(pimage.Deref(), hbitmap, RGB(0, 54, 105));
    if (status.Val == 0)
    {
        var format = GM.CreateVariable(4);
        console.info1('PixelFormatStatus: ' + gdip.GdipGetImagePixelFormat(pimage.Deref(), format).Val);
        console.info1('PixelFormat: ' + format.toBuffer().readInt32LE());
        var nb = GM.CreatePointer();

        console.info1('FromScan0: ' + gdip.GdipCreateBitmapFromScan0(width, height, 0, format.toBuffer().readInt32LE(), 0, nb).Val);

        var REAL_h = GM.CreateVariable(4);
        var REAL_w = GM.CreateVariable(4);
        console.info1('GetRes_W: ' + gdip.GdipGetImageHorizontalResolution(pimage.Deref(), REAL_w).Val);
        console.info1('GetRes_H: ' + gdip.GdipGetImageVerticalResolution(pimage.Deref(), REAL_h).Val);
        console.info1('Source DPI: ' + REAL_w.toBuffer().readFloatLE() + ' X ' + REAL_h.toBuffer().readFloatLE());
        console.info1('SetRes: ' + gdip.GdipBitmapSetResolution(nb.Deref(), REAL_w.toBuffer().readFloatLE(), REAL_h.toBuffer().readFloatLE()).Val);

        var graphics = GM.CreatePointer();
        console.info1('GdipGetImageGraphicsContext: ' + gdip.GdipGetImageGraphicsContext(nb.Deref(), graphics).Val);
        console.info1('GdipSetSmoothingMode: ' + gdip.GdipSetSmoothingMode(graphics.Deref(), SmoothingModeAntiAlias).Val);
        console.info1('InterpolationModeBicubic: ' + gdip.GdipSetInterpolationMode(graphics.Deref(), InterpolationModeBicubic).Val);
        console.info1('DrawImage: ' + gdip.GdipDrawImageRectI(graphics.Deref(), pimage.Deref(), 0, 0, width, height).Val);

        var scaledhbitmap = GM.CreatePointer();
        console.info1('GetScaledHBITMAP: ' + gdip.GdipCreateHBITMAPFromBitmap(nb.Deref(), scaledhbitmap, gdip_RGB(background)).Val);
        console.info1('ImageDispose: ' + gdip.GdipDisposeImage(pimage.Deref()).Val);
        scaledhbitmap._token = gdipToken;
        return (scaledhbitmap);
    }

    return (null);
}
function _child()
{
    global.master = require('child-container');
    global.master.on('message', function (msg)
    {
        switch (msg.command)
        {
            case 'dialog':
                global.dialogPromise = createLocal(msg.title, msg.caption, msg.username, msg.options);
                global.dialogPromise.then(function (always)
                {
                    global.master.message({ command: 'ok' });
                }, function (msg)
                {
                    global.master.message({ command: 'ok' });
                }).finally(function (msg)
                {
                    process._exit();
                });
                break;
            case 'appendMessage':
                if (global.dialogPromise)
                {
                    global.dialogPromise.addMessage(msg.message);
                }
                break;
        }
    });
}

module.exports =
    {
        create: create, _child: _child
    };    
