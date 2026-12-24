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

const ptrsize = require('_GenericMarshal').PointerSize;
const HALFTONE = 4;
const SmoothingModeAntiAlias = 5;
const InterpolationModeBicubic = 8;

const WM_SETFONT = 0x0030;
const WM_CTLCOLORSTATIC = 0x0138;
const WM_CTLCOLOREDIT = 0x0135;
const WM_CLOSE = 0x0010;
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
const SS_BITMAP = 0x0000000E;
const SS_NOTIFY = 0x00000100;



const TRANSPARENT = 1;
const OPAQUE = 2;
const COLOR_BACKGROUND = 1;

var promise = require('promise');
var GM = require('_GenericMarshal');
var MessagePump = require('win-message-pump');

var rich = GM.CreateNativeProxy('Msftedit.dll');

var SHM = GM.CreateNativeProxy('Shlwapi.dll');
SHM.CreateMethod('SHCreateMemStream');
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
        case WM_CLOSE:
            if (this.timeout != null) { clearTimeout(this.timeout); this.timeout = null; }
            this.promise.resolve();
            this.close();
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
                    var xdpi = GM.CreateVariable(4);
                    var ydpi = GM.CreateVariable(4);
                    sh.GetDpiForMonitor(hmon, 0, xdpi, ydpi);

                    this.dpi = xdpi.toBuffer().readUInt32LE();
                    msg.lparam_raw.Deref(ptrsize == 4 ? 16 : 24, 4).toBuffer().writeInt32LE(SCALE(580, this.dpi));
                    msg.lparam_raw.Deref(ptrsize == 4 ? 20 : 28, 4).toBuffer().writeInt32LE(SCALE(295, this.dpi));

                    var ret = GM.CreatePointer();
                    ret.increment(0, true);
                    return (ret);
                }
            }
            break;
        case WM_WINDOWPOSCHANGED:
            {
                // Lay children out inside the true client area (DPI aware). Use the main window's client
                // rect (not the message struct) since child windows fire this message too, and only mark
                // the layout done when it actually applied.
                if (this._HANDLE == null) break;
                var sh2 = require('monitor-info')._shcore;
                var dpi = this.dpi;
                if (sh2 != null)
                {
                    var hmon2 = require('monitor-info')._user32.MonitorFromWindow(this._HANDLE, MONITOR_DEFAULTTOPRIMARY);
                    var xdpi2 = GM.CreateVariable(4);
                    var ydpi2 = GM.CreateVariable(4);
                    sh2.GetDpiForMonitor(hmon2, 0, xdpi2, ydpi2);
                    dpi = xdpi2.toBuffer().readUInt32LE();
                }
                var crect = GM.CreateVariable(16);
                this._user32.GetClientRect(this._HANDLE, crect);
                var cw = crect.toBuffer().readInt32LE(8);
                var ch = crect.toBuffer().readInt32LE(12);
                if (cw <= 0) cw = SCALE(564, dpi);   // Client rect not available yet (creation order), use nominal size
                if (ch <= 0) ch = SCALE(256, dpi);
                if (this.layoutCw == cw && this.layoutCh == ch && this.fontDpi == dpi) break; // Already laid out (filters child-window events too)
                this.dpi = dpi;
                if (this.font == null || this.fontDpi != dpi)
                {
                    this.font = this._gdi32.CreateFontW(SCALE(16, dpi), 0, 0, 0, FW_DONTCARE, 0, 0, 0, DEFAULT_CHARSET, OUT_DEFAULT_PRECIS, CLIP_DEFAULT_PRECIS, DEFAULT_QUALITY, DEFAULT_PITCH | FF_SWISS, GM.CreateVariable(this.options.font, { wide: true }));
                    this.buttonfont = this._gdi32.CreateFontW(SCALE(15, dpi), 0, 0, 0, FW_DONTCARE, 0, 0, 0, DEFAULT_CHARSET, OUT_DEFAULT_PRECIS, CLIP_DEFAULT_PRECIS, DEFAULT_QUALITY, DEFAULT_PITCH | FF_SWISS, GM.CreateVariable(this.options.font, { wide: true }));
                    this.fontDpi = dpi;
                }
                this.cw = cw; this.ch = ch;
                this._addAsyncMethodCall(this._user32.BeginDeferWindowPos.async, [3]).then(function (HDWP)
                {
                    this.pump._user32.DeferWindowPos(HDWP, this.pump._captionHwnd, 0, SCALE(15, this.pump.dpi), SCALE(12, this.pump.dpi), this.cw - SCALE(30, this.pump.dpi), this.ch - SCALE(62, this.pump.dpi), SWP_NOZORDER | SWP_SHOWWINDOW);
                    this.pump._user32.DeferWindowPos(HDWP, this.pump._username, 0, SCALE(15, this.pump.dpi), this.ch - SCALE(36, this.pump.dpi), SCALE(335, this.pump.dpi), SCALE(24, this.pump.dpi), SWP_NOZORDER | SWP_SHOWWINDOW);
                    this.pump._user32.DeferWindowPos(HDWP, this.pump._button, 0, this.cw - SCALE(103, this.pump.dpi), this.ch - SCALE(39, this.pump.dpi), SCALE(88, this.pump.dpi), SCALE(26, this.pump.dpi), SWP_NOZORDER | SWP_SHOWWINDOW);
                    this.pump._addAsyncMethodCall(this.pump._user32.InvalidateRect.async, [this.pump._HANDLE, 0, 0]);
                    this.pump._addAsyncMethodCall(this.pump._user32.EndDeferWindowPos.async, [HDWP]).then(function (r)
                    {
                        if (r != null && r.Val != null && r.Val == 0) return; // Layout failed, retry on the next position change
                        this.pump.layoutCw = this.pump.cw; this.pump.layoutCh = this.pump.ch;
                        this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [this.pump._button, WM_SETFONT, this.pump.buttonfont, 1]);
                        this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [this.pump._username, WM_SETFONT, this.pump.font, 1]);
                        this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [this.pump._captionHwnd, WM_SETFONT, this.pump.font, 1]);

                        var fmt = GM.CreateVariable(92);
                        fmt.toBuffer().writeUInt32LE(92);
                        fmt.toBuffer().writeUInt32LE(CFM_COLOR, 4);
                        fmt.toBuffer().writeUInt32LE(this.pump.options.foreground, 20);
                        this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [this.pump._captionHwnd, EM_SETCHARFORMAT, SCF_ALL, fmt]);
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

    this._addCreateWindowEx(0, GM.CreateVariable('BUTTON', { wide: true }), GM.CreateVariable(this.translations.OK, { wide: true }), WS_TABSTOP | WS_VISIBLE | WS_CHILD | BS_DEFPUSHBUTTON,
        SCALE(461, this.dpi),        // x position 
        SCALE(213, this.dpi),        // y position 
        SCALE(88, this.dpi),         // Button width
        SCALE(26, this.dpi),         // Button height
        // (geometry is initial; WM_WINDOWPOSCHANGED re-lays out against the real client rect)
        h,          // Parent window
        0xFFF3,     // Child ID
        0,
        0).then(function (h)
        {
            this.pump._button = h;
            this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [h, WM_SETFONT, this.pump.buttonfont, 1]);
        }).parentPromise.pump = this;
    this._addCreateWindowEx(0, GM.CreateVariable('STATIC', { wide: true }), GM.CreateVariable(this.username, { wide: true }), WS_TABSTOP | WS_VISIBLE | WS_CHILD | SS_LEFT,
        SCALE(15, this.dpi),         // x position 
        SCALE(216, this.dpi),        // y position 
        SCALE(335, this.dpi),        // width
        SCALE(24, this.dpi),         // height
        h,          // Parent window
        0xFFF2,     // Child ID
        0,
        0).then(function (h)
        {
            this.pump._username = h;
            this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [h, WM_SETFONT, this.pump.font, 1]);
        }).parentPromise.pump = this;

    this._addCreateWindowEx(0, GM.CreateVariable('RICHEDIT50W', { wide: true }), GM.CreateVariable(this.translations.Caption, { wide: true }), ES_READONLY | WS_TABSTOP | WS_VISIBLE | WS_CHILD | SS_LEFT | ES_MULTILINE | WS_VSCROLL,
        SCALE(15, this.dpi),         // x position 
        SCALE(12, this.dpi),         // y position 
        SCALE(534, this.dpi),        // width
        SCALE(190, this.dpi),        // height
        h,          // Parent window
        0xFFF4,     // Child ID
        0,
        0).then(function (h)
        {
            this.pump._captionHwnd = h;
            this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [h, WM_SETFONT, this.pump.font, 1]);
            this.pump._addAsyncMethodCall(this.pump._user32.SendMessageW.async, [h, EM_SETBKGNDCOLOR, 0, this.pump.options.background]).then(function ()
            {
                var fmt = GM.CreateVariable(92);
                fmt.toBuffer().writeUInt32LE(92);
                fmt.toBuffer().writeUInt32LE(CFM_COLOR, 4);
                fmt.toBuffer().writeUInt32LE(this._vars.pump.options.foreground, 20);
                this._vars.pump._addAsyncMethodCall(this._vars.pump._user32.SendMessageW.async, [this._vars.hwnd, EM_SETCHARFORMAT, SCF_ALL, fmt]);
                if(this._vars.pump.messages.length>1)
                {
                    // A new message was added before we finished setting up
                    this._vars.pump._addAsyncMethodCall(this._vars.pump._user32.SetWindowTextW.async, [this._vars.pump._captionHwnd, GM.CreateVariable(this._vars.pump.messages.join('\r\n'), { wide: true })]);
                }
            }).parentPromise._vars = { hwnd: h, pump: this.pump };

        }).parentPromise.pump = this;
}
function createLocal(title, caption, username, options)
{
    if (options == null) { options = {}; }
    if (!options.translations)
    {
        options.translations =
            {
                OK: 'OK',
                Caption: caption
            };
    }
    if (!options.translations.Title) { options.translations.Title = title; }
    if (!options.font) { options.font = 'Segoe UI'; }
    if (!options.background || !options.foreground)
    {
        var _sysu32 = GM.CreateNativeProxy('user32.dll');
        _sysu32.CreateMethod('GetSysColor');
        if (!options.background) { options.background = _sysu32.GetSysColor(COLOR_BTNFACE).Val; }
        if (!options.foreground) { options.foreground = _sysu32.GetSysColor(COLOR_WINDOWTEXT).Val; }
    }
    var ret = new promise(promise.defaultInit);
    ret.messages = [options.translations.Caption];
    ret.opt =
    {
        window:
        {
            winstyles: MessagePump.WindowStyles.WS_VISIBLE | MessagePump.WindowStyles.WS_CAPTION | MessagePump.WindowStyles.WS_SYSMENU,
            x: 300, y: 300, left: 0, right: 300, width: 580, height: 295, title: title, background: options.background
        },
    };
    //winstyles: MessagePump.WindowStyles.WS_VISIBLE | MessagePump.WindowStyles.WS_BORDER | MessagePump.WindowStyles.WS_CAPTION | MessagePump.WindowStyles.WS_SYSMENU,

    ret.opt.window.dpi = 96;
    var sh = require('monitor-info')._shcore;
    if (sh != null)
    {
        var primary = require('monitor-info')._user32.MonitorFromWindow(0, MONITOR_DEFAULTTOPRIMARY);
        var xdpi = require('_GenericMarshal').CreateVariable(4);
        var ydpi = require('_GenericMarshal').CreateVariable(4);

        sh.GetDpiForMonitor(primary, 0, xdpi, ydpi);
        ret.opt.window.dpi = xdpi.toBuffer().readUInt32LE();
        console.info1('DPI of Primary Display is: ' + ret.opt.window.dpi);
    }
    //ret.opt.window.dpi = 216;
    ret.opt.window.width = SCALE(580,ret.opt.window.dpi);
    ret.opt.window.height = SCALE(295, ret.opt.window.dpi);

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
    ret.pump.font = ret.pump._gdi32.CreateFontW(SCALE(20, ret.pump.dpi), 0, 0, 0, FW_DONTCARE, 0, 0, 0, DEFAULT_CHARSET, OUT_DEFAULT_PRECIS, CLIP_DEFAULT_PRECIS, DEFAULT_QUALITY, DEFAULT_PITCH | FF_SWISS, GM.CreateVariable(options.font, { wide: true }));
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
