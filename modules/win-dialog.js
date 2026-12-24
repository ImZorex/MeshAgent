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
                    this.pump._user32.DeferWindowPos(HDWP, this.pump._avatar, 0, SCALE(12, this.pump.dpi), ((this.ch - SCALE(96, this.pump.dpi)) / 2) - SCALE(60, this.pump.dpi), SCALE(96, this.pump.dpi), SCALE(96, this.pump.dpi), SWP_NOZORDER | SWP_SHOWWINDOW);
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
        SCALE(12, this.dpi), SCALE(2, this.dpi), SCALE(96, this.dpi), SCALE(96, this.dpi), h, 0xFFF1, 0, 0).then(function (h)
        {
            this.pump._avatar = h;
            if (this.pump.options != null && this.pump.options.bitmap != null)
            {
                this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [h, STM_SETIMAGE, IMAGE_BITMAP, this.pump.options.bitmap.Deref()]);
            }
        }).parentPromise.pump = this;
    this._addCreateWindowEx(0, GM.CreateVariable('STATIC', { wide: true }), GM.CreateVariable(this.translations.Caption, { wide: true }), WS_VISIBLE | WS_CHILD | SS_LEFT,
        SCALE(120, this.dpi), SCALE(12, this.dpi), SCALE(289, this.dpi), SCALE(150, this.dpi), h, 0xFFF4, 0, 0).then(function (h)
        {
            this.pump._captionHwnd = h;
            this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [h, WM_SETFONT, this.pump.font, 1]);
            if (this.pump.messages.length > 1)
            {
                this.pump._addAsyncMethodCall(this.pump._user32.SetWindowTextW.async, [h, GM.CreateVariable(this.pump.messages.join('\r\n'), { wide: true })]);
            }
        }).parentPromise.pump = this;
        this._addCreateWindowEx(0, GM.CreateVariable('BUTTON', { wide: true }), GM.CreateVariable(this.translations.OK, { wide: true }), WS_TABSTOP | WS_VISIBLE | WS_CHILD | BS_DEFPUSHBUTTON,
        SCALE(322, this.dpi), SCALE(184, this.dpi), SCALE(88, this.dpi), SCALE(27, this.dpi), h, 0xFFF3, 0, 0).then(function (h)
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
