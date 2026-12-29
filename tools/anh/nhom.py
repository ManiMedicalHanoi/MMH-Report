# Ảnh tượng trưng theo nhóm sản phẩm cho thẻ sự kiện (Report Hub). Dựng từ kho 3D của skill mmh-product-film (bao bì MMG mới, dụng cụ MANI).
# MMH_FILM=<thư mục skill> python nhom.py <nhóm> ra/<nhóm>.png 1040 96, rồi python nen.py <nhóm> <ra.webp> (cần bpy, opencv-python-headless, numpy, pillow)
import sys, os, math, json
P = os.environ['MMH_FILM']   # thư mục skills/mmh-product-film (có scripts/kit, assets/san-pham)
sys.path.insert(0, P + '/scripts/kit'); H = os.path.dirname(os.path.abspath(__file__))
import numpy as np, bpy
from vat import *
from chung import *
g, ra = sys.argv[1], sys.argv[2]; W = int(sys.argv[3]) if len(sys.argv) > 3 else 520; MAU = int(sys.argv[4]) if len(sys.argv) > 4 else 32
class DD:
    d = os.path.join(H, 'tam_' + g); L_canh = {'ba_d': {'ve_thep': 0}}; sp = {}
    def tep(s, *a): return os.path.join(s.d, *a)
    def tim(s, p): return tep_skill(p[6:]) if p.startswith('skill:') else p if os.path.isabs(p) else s.tep(p)
D = DD(); os.makedirs(D.d, exist_ok=True); KHO = kho()
TL = 1. if g.endswith('_v') else 2.6   # khung vuông cho ảnh nhỏ của CRM, khung ngang cho thẻ sự kiện
s = moi(W, int(W / TL), MAU, 0, (8, 4, 5, 6, 0)); s.cycles.use_adaptive_sampling = True; s.render.film_transparent = True
s.view_settings.view_transform = 'Standard'; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'; s.render.image_settings.color_depth = '8'
VAT = []
def dat(ten, x=0, y=0, z=None, xoay=(0, 0, 0), k=1., q=None):
    """đặt một món; z trống: chạm sàn"""
    D.sp = mo_kho({ten: q or 'kho:' + ten}); sp = SanPham(D, ten, k); M = TRS((0, 0, 0), xoay); lo = np.full(3, 1e9); hi = -lo
    for _, o in sp.phan:
        bien_doi(o, M); n = len(o.data.vertices); v = np.empty(n * 3, np.float32); o.data.vertices.foreach_get('co', v); v = v.reshape(-1, 3); lo = np.minimum(lo, v.min(0)); hi = np.maximum(hi, v.max(0))
    T = TRS((x, y, z if z is not None else -lo[2])); [bien_doi(o, T) for _, o in sp.phan]; VAT.extend(o for _, o in sp.phan); return lo + T[:3, 3], hi + T[:3, 3]
CAM = dict(cao=9, phuong=0, lens=95, le=.90, dx=0, dz=0)
def composite():
    h = 30.4; w = 147
    dat('hop-nano', -w / 2, 0); dat('hop-flow', w / 2, 0); dat('hop-micro', -w / 2 + 30, 1.5, h + 15, (0, 0, .8)); dat('hop-bulk', w / 2 + 16, 1.5, h + 15, (0, 0, -1)); dat('hop-ease', 38, 2, 2 * h + 15.4, (0, 0, .6))
def bond():
    dat('hop-bond', 16, 8, None, (0, 0, -14)); dat('lo-bond', -30, -14, None, (0, 0, 10)); dat('lo-bond', 58, -20, None, (90, 0, 62))
def bleach():
    dat('hop-shine', 18, 20, None, (0, 0, -6)); dat('ong-shine-trang', -52, -34, None, (0, 0, -9)); dat('ong-shine-loi', 36, -42, None, (0, 0, 7)); dat('ong-shine-khoang', 116, -30, None, (0, 0, -12))
def jizai():
    CAM.update(cao=26)
    for i, n in enumerate(('jizai-glider', 'jizai-020', 'jizai-1')): dat(n, (i - 1) * 7.5, (1 - i) * 7.2, None, (0, 0, 13))
def file():
    CAM.update(cao=30, dx=.16)
    for i, c in enumerate((15, 20, 25, 30, 35, 40)): dat(f'k-file-{c}', (i - 2.5) * 10, 0, None, (0, 0, 62))
def bur():
    CAM.update(cao=30)
    for i, n in enumerate(('dia-do', 'dia-xanh', 'dia-la', 'dia-den')): dat(n, (i - 1.5) * 11, 0, None, (0, 0, 52))
def dao():
    CAM.update(cao=38)
    for i, n in enumerate(('dao-mst', 'dao-msl', 'dao-mcu', 'dao-mvr', 'dao-mrs')): dat(n, (i - 2) * 16, (2 - i) * 13, None, (0, 0, 9))
def manipler(): CAM.update(cao=8); dat('manipler-az', 0, 0, 60)
def dental():
    CAM.update(cao=11); h = 30.4
    dat('hop-shine', 118, 46, None, (0, 0, -9)); dat('hop-flow', -88, 14, None, (0, 0, 3)); dat('hop-ease', -78, 15, h + 15, (0, 0, 1)); dat('hop-bond', 26, 20, None, (0, 0, -7), 1.12)
    dat('jizai-1', -84, -34, None, (0, 0, 6), 3.4); dat('jizai-020', -52, -54, None, (0, 0, 6), 3.4)
    for i, n in enumerate(('dia-do', 'dia-xanh', 'dia-la')): dat(n, 124 + i * 20, -34 + (i % 2) * 5, None, (0, 0, 40), 2.7)
    for i, c in enumerate((20, 25, 30)): dat(f'k-file-{c}', 190 + i * 17, -28 + (i % 2) * 5, None, (0, 0, 62), 1.9)
def chi():
    """kim khâu và chỉ: kim cong nằm trên mặt bàn, chỉ uốn theo sau"""
    CAM.update(cao=40); cb = R(0)
    for i, (mau, cong, dai, huong, x, y) in enumerate((('#1f1f24', .5, 17, 8, 34, 15), ('#2b6fc0', .375, 19, 4, 48, 0), ('#7a4a9e', .5, 17, -2, 30, -16))):
        r = dai / (cong * 2 * math.pi); n = 200; a = np.linspace(0, cong * 2 * math.pi, n); t0 = R(huong) - .55; P = np.zeros((n, 3)); hd = t0 + a; ds = dai / n; P[:, 0] = np.cumsum(np.cos(hd)) * ds; P[:, 1] = np.cumsum(np.sin(hd)) * ds
        d = .42; ss = np.linspace(0, dai, n); mui = dai * .24; rr = d * np.where(ss < dai - mui, 1, np.clip((dai - ss) / mui, .02, 1) ** .72); V, F = quet_ong(P + np.array((x, y, d)), rr, 28); VAT.append(luoi('kim', V, F, None, True, thep('kim', nham=.13)))
        m = 900; Lc = 88; q = np.linspace(0, Lc, m); h2 = t0 + math.pi + .62 * np.sin(q / 9.5 + i * 1.3) * np.clip(q / 10, 0, 1) + (R(huong) - t0) * np.clip(q / 16, 0, 1); Q = np.zeros((m, 3)); dq = Lc / m; Q[:, 0] = np.cumsum(np.cos(h2)) * dq; Q[:, 1] = np.cumsum(np.sin(h2)) * dq
        V, F = quet_ong(Q + np.array((x, y, d)) - np.array((0, 0, .1)) * np.clip(q / 6, 0, 1)[:, None], np.full(m, .27), 16); VAT.append(luoi('chi', V, F, None, True, vl('chi', lin(mau), .38, .5, phu=.3)))
def composite_v():
    CAM.update(cao=10, phuong=-14, le=.95)
    for i, n in enumerate(('hop-nano', 'hop-micro', 'hop-ease', 'hop-flow', 'hop-bulk')): dat(n, (i - 2) * 31.4, 0, None, (0, 90, 0))
def flow_v():
    CAM.update(cao=10, phuong=-10, le=.95); dat('hop-flow', -36, 6, None, (0, 90, 0)); dat('hop-bulk', -3, 6, None, (0, 90, 0)); dat('ong-flow', 29, -4, None, (0, 90, 0), 1.22); dat('ong-bulk', 54, -4, None, (0, 90, 0), 1.22)
def bond_v():
    CAM.update(cao=10, le=.95); dat('hop-bond', 14, 8, None, (0, 0, -14)); dat('lo-bond', -32, -14, None, (0, 0, 10))
def bleach_v():
    CAM.update(cao=12, le=.97); dat('hop-shine', 0, 20, None, (0, 0, -8)); dat('ong-shine-trang', -4, -62, None, (0, 0, -8)); dat('ong-shine-loi', 12, -84, None, (0, 0, 7))
BO = {k: v for k, v in globals().items() if callable(v) and getattr(v, '__module__', '') == '__main__' and k not in ('dat', 'DD', 'u')}
BO[g]()
# ánh sáng phòng chụp: trời xám sáng, hai hộp đèn lớn, đèn viền sau
bpy.context.view_layer.update(); A = np.concatenate([np.array([o.matrix_world @ v.co for v in o.data.vertices]) for o in VAT]); lo, hi = A.min(0), A.max(0); C = (lo + hi) / 2; L = float(np.linalg.norm(hi - lo)); e = L * L
w = s.world; w.use_nodes = True; b = w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground'); b.inputs[0].default_value = (.93, .96, 1, 1); b.inputs[1].default_value = .62
u = lambda x, y, z: tuple(C + np.array((x, y, z)) * L)
den('chinh', u(-.8, -1.1, 1.3), tuple(C), L * .9, 7.5 * e, (1, .985, .96)); den('phu', u(1.2, -.8, .6), tuple(C), L * .8, 2.6 * e, (.93, .96, 1)); den('vien', u(.3, 1.3, 1.1), tuple(C), L * .7, 4.2 * e, (1, 1, 1)); den('truoc', u(0, -1.6, .25), tuple(C), L * .7, 1.2 * e)
# sàn chỉ nhận bóng
z = float(lo[2]); f = luoi('san', [(-L * 6, -L * 6, z), (L * 6, -L * 6, z), (L * 6, L * 6, z), (-L * 6, L * 6, z)], [(0, 1, 2, 3)], vl=vl('san', (.9, .92, .94), .8, .1), tron_=False)
if g != 'manipler': f.is_shadow_catcher = True
else: bpy.data.objects.remove(f)
cam = bpy.data.cameras.new('c'); cam.lens = CAM['lens']; cam.clip_end = L * 60; o = bpy.data.objects.new('c', cam); bpy.context.collection.objects.link(o); s.camera = o; ca, ph = R(CAM['cao']), R(CAM['phuong']); d = np.array((math.sin(ph) * math.cos(ca), -math.cos(ph) * math.cos(ca), math.sin(ca)))
# lùi máy tới khi mọi thứ vừa khung
f_ = np.array(-d); r_ = np.cross(f_, (0, 0, 1)); r_ /= np.linalg.norm(r_); u_ = np.cross(r_, f_); tx = 18. / CAM['lens'] * CAM['le']; ty = tx / TL * .97
xa = L * 3; nh = C.copy()
for _ in range(60):
    p = A - (nh + d * xa); zc = p @ f_; X, Y = p @ r_ / zc, p @ u_ / zc; nh = nh + r_ * (X.max() + X.min()) / 2 * xa + u_ * (Y.max() + Y.min()) / 2 * xa; m = max((X.max() - X.min()) / 2 / tx, (Y.max() - Y.min()) / 2 / ty); xa *= m if .5 < m < 2 else (.5 if m <= .5 else 2)
nh = nh - r_ * CAM['dx'] * 18. / CAM['lens'] * xa; o.location = tuple(nh + d * xa); o.rotation_euler = Vector(tuple(-d)).to_track_quat('-Z', 'Y').to_euler()
s.render.filepath = ra; bpy.ops.render.render(write_still=True); print('xong', g, W)
