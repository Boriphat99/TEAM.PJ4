/* 01_logo_favicon.js — หัวไฟล์เดิม + โลโก้ (base64) และตั้ง favicon
   (แยกมาจาก script.js บรรทัด 1-4; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
/* T&T Mansion — โค้ดการทำงานทั้งหมด (เชื่อมกับ index.html ด้วย <script src="script.js">)
   ตั้งค่า Supabase: แก้ SB_CFG ด้านล่าง หรือกำหนด window.TTM_SB ในแท็กสคริปต์ก่อนหน้า */
const LG =
  'data:image/webp;base64,UklGRgQhAABXRUJQVlA4WAoAAAAQAAAAvwAAvwAAQUxQSI0CAAABoKNtk2K3+rurMynHBRjjo0eZeRtj3IIUStswMzsWGPOzArMdUXrM7qr6kwNzHJTx3hMRE4A2RQBMLa2c7D5mCB93T64sTQEQwQ8pCVhobr9whtJf3G4WgCTjywk4dKlHkqrmMXBTJcnepUNAymMS4OBdkqrGYJoqybsHARlHTti9Tpo6Q+pq5PpupNyaAGvfaMrAqvHbGiAtFcxtksrgKrk5h9JKQecNqzO8Xvmmg9JCwdEeK0Nc2TuKMlLBCdIYZCNPoIxQ0FCNYTZlgzJURueTGQNt9qmDPEROM+9pDLXx/UzKgyTdZWWwK+8mGSBYZWW4K1chfTK2fTePl9v3bcj9tqgMuHKrj2APlSFX7oEAGY/i9ggZgr00Bt24F1JwnTVqlddRMPPRPWruH2eAhsqwKxvgTuzuYPo1PW7O19OL6gy86+IyNXLK5bPRO9ulRc7YfUyPnPMxJ/6f+H/i/4n/J/6f+P8vwcf0yDkfd2mRM3bPUiOnPLscveVF9ci5Lk6/psfN+Xoad6hxU94Bmtg1wMxH96i5f5xBwXXWqFVeRxHspUXNuBeCjEfUmCkfIQOCPXHbAwGQsUWNmHILGX22fTePl9v3bf0gWGWNV+UqBP0l3WWNVuXdJBiY08x7WqyM72dSHoSMziezSJl96iBj2IKGanEyZYOC4QtOkBYlI0+gYNSCoz3WGFX2jqJg9ILOG1aPj1e+6aCgzYK5TVKjo+TmHAraFWDtG00jo8Zva4Cg7Zywe5009Zi4Grm+GyljjAIcvEtS1aJhqiTvHgQE480JOHSpR5Kq5jFwUyXJ3qVDQMoYuyRgobn9whlKf3G7WQCS4IcUATC1tHKy+zgGj7snV5amAIigTQBWUDggUB4AAJBnAJ0BKsAAwAA+PRqKQ6IhoRPI93AgA8SxNmf4XZwiHeA6HoR1Lno/Y+fBdv79/XP1VymZd+3/+J9zPzY/zf/B/rXu5/tP9v/4vuB/rX+qX9R9tT1j+YX+Z/1z/kf5/3e/+X+zvuT/uf+d9gD+5/3D0x/ZV9BP9qvTH/a74Wv6//yP3B9p3/y56f+uHb9/gftC9L/x753++/kt+8PPu69/1vob/IvuX+Z/vn7P/lN93P6L/OeIfxt/s/UI/JP5n/bvy3/tf7r+6L/G93Hsf+N/0f5JfAX6s/OP8t/dP8T/xv8L+5ftp/3/5Ye532N/yv49fQB+o/99/Kf/Af//3yfGH+4/7n/JflV9AX8q/pv+u/uv+C/YX49P+H/Jf6r9l/dn+ff4f/k/5b/Pf9P/B///8EP5P/TP91/gP3c/yn///+n3n+wr9v///7mn7Nf/kPeKkt6mDH6mfropaJM1yKnHGbmldRE54kKq/2tZu1zBqid31udKJyrhTCFS5YPj+eXDbW+9b0UR7sL8bCrKMJL8ixEIGqrul764s/OKuUXIL6cHK45HfFOtUe7tw5a+P2ld6eqnjB2k4lfyFYUyPw85n4y0YkAwTNO5i8ffEb02ZQPpNv6tC1Pk4ZBQpmlv1kzbHtu/j0hjl35GN4DD5IH3obmzoV7CGvMtMPooshslvzvNJmAvHq/Gbr/pxfr+H86Gv4kH7KUTJyLuFu6dJ0QgCG1duS1v2TRPTX5DS3pM+gNlCWaSf1fXl4FxVzP08hJMW/vHzguJzVuPEBJYD5e9+bM+u/2YvK0Ht+v8kfiebzwIsmDD7I5VbriVz4hoyCcpqlTa1ni8KU+VCWa/WMQgCrkJvb19akQedcjF8kC1erUO42+R5UVYYjjYGXH2H1+XjsBcEnrViCpaS0qsJxfZ5lD7Re4J3B00TcuNA5F9Bxs8rSdyIddF/WHwa/PnfN6QHiZoITGV11ohvGl6RJ3TpAHHXNUG7eCFEWJQAuOpdb1U9Bze8WyGgZjMGMlXxD3EAkaXXvW/kuGGs6cDdosUVDFQEKrQEcRHz5Mu6vrU5cCRYV2J51Hx5+Wn1MZbYO+4Oi9sdDqwTmOHBkDvF0J/E3WwAAD+/fuGzjhnMTmISRjvpJwbCPHOqW7ti0YI+qXp/exCdxK9/q+89e/X0qvpEL0tEoMS0kaNu9YbEc3A7pACAvKSJNkiICravVgiqqzqoHXURhSgmgFcUXRhP55SwsTuGlhPuvoxJmQ8zNN7VMrWlRZx4EFVtJSJCNteQaLlXOcGSpR11OSd65SkeD9fQlF8EEQgvObM8c1tZmh+L3DVE/cCDr3JVeXj1nl0fr6D4VVe7qqfTdXfyvk5D14sJimdKk45+VQsNpGCOv0dBI0gl/GFa+9n38t30ck5A0oFRMSLO1Q/vAtZaqPBkiDQCcvlcSl3zg+IIVmHMGCliHeoAN0RO5yJBX74vm8D8APiG50YH3KixwUSjdFayO0MHYbs6hcIOlGrMhNHI5RlukOCsUEb5OS/wjPIAkfQU5h5YWanrhYcKWO1JS79OftKd6ALaW/wCgJAl9a/UORhoq2qi21pvqSzzSykxYh2yKmth6hr06qHircWydqnAUzWGfZhgZby9bwnzWj/Si6P9iDHxKcHepzgI3AdzgVsVIK43rZkx43WFt8aTsoMPpH93eeaIv6iYzLmoG1R6TX/m0hjpRPRUtUAM+anAxf2DaX7SSfR35X4FkV46cMVkHXOal0A2Bb/z94ijn4ro+o1C7E93q4GOH0WHg3fMruHIKYeirRMXUgC6qEwAYvbeuHwIN/7yE6hgw7FUWp2gAq53q6uofJI14vhXVghtS7X9jU+P5Plxv8HTwH+eJRgnxpwpZ7PYnhl9hCm2arjfwNPCWN+Lnd87iP4kfgnivk3zIPlYqe+YHp0rmjde0yaTi+L5pCDE5XzyUOraXwF5qcvwyZ2ZflArIwAAKDVXBwCEP+32yPN8X5+w0+iVn03xUTitNeLWor+oLQkAGWou2essYi/kB1cRV1I1NA0nTK3LrTZjI/h48W76yRisHvLJPl3KafqRtRko5yREO7CN4Aapfz7XcOt/yvcS28jpl/FJcXbc7D9xWgUt/Y8Z6zb/FGgrIqaD52KUu/MJoJVyRTVS+aBljcsnAYaFAAE43xnvMR2QMrxT9jiXSsVPtuS3DLlPgUJdNpdI5xhk+5b2JE/RmrLUy94pPbJiKxkAebgqIh9HwO6S3Z9REBSULdZKVZ+DYIN4k3RfQJNSwzKGUXseDvRSsgq5lXeFlRBnpeSq6MBXNB7dUGOqZiOObDzhwV+ZP8WXUkJNRtRXq/N6iIM1q+QldvsVQRHxMdYqYOaE7Qapi8sQRM2sa8R4H7WqVpPwz5DQW0hWZXJDJE5SVrLxmSm75bLvjAx3mM5qtLyomky2DLQeyh9g19gNMnUXz81siMdhdzWpuUJqmT525a2et+tosZp2pUftbC6wtsnwbma4bxvCyNlwgVM+fHhyKdNYIwFGDQRjmQRwtmDqL9shOOqRFZZy7/xbdZmpSswuF0PiN/Ddsavkb+/XdJBf1vCcjNaBQb/fKGcQIAcB1aIufZJVXdTKR0IJFreB6w5X4Ei9ZtjZzfAqmJlAuBNyp7+qj60IEGP+aeNElehzSa2heiwOS+jAtdQeVMakX0Jv/JEF25EMpUK/W/ijkZiA7bgzB0faV1/UeSOETcCzbpW+A7VxjrKI+sITEjVH+XN7/M1EVJiJBLMwRdEY7zEXAuTP1ss95kmcB64vD0nqvGgLNSHXuxSiA5ITF4/zonYnW1G8KN7cXiKMTdnWG/9G9RHW2jD+Y6+z0usaLjggLs+YckaSTpS9qRnXv8yPgfx9YLdHizxi1fmfw4g8nZzeXXYVuFX188nrAm6X6y/zHEI0KVg3d0sW0yjocQmHJVBw4Mx1UxT6t4QePGkewY6P+9CRlwe4rmGWedL6USbjMlVmBJ9B0iJ5tv9KfRhYjGSu20mU370SoHBB0j8oNvLh+pL8rxeYSWNbWvGf+5AAdLovbWBo2mtBzlygVIdVsfRdYj9N9Whgq57Wsov3+z3AlsiDrqZMvmnJFLLwETS1HsM4HOo2VK0lhwqcvRS77qoYioDMNbFnhUhiKDPjWL9XHUaud4C+/RK/l6H3m44WTzyhSzTcSA0XV4DgywROXlQXxtgLHDA/rJMVYhwwKY7ZCrHTGhd3gu27QyDbfDPziIEZXlgJXtMMIgLnt66d1KGkbFeKV938MNWcCrBjVG9GfCRbLRo4JRKFGf6vVfOR7modyiXHqHfXDETbmxDSdiBF4SJumqsHxDvSfZqC9yBWIgPqzLIXitAerCTOpTxkIOYOjv8eEPKP9Oh6my74YlVGIeyhGmAJUD/P3P/DOcRC6/8IQi47r8mXQPbuCe+lA4tsGG1f1H63/8iFppH8piRAoXOLXlRn4BbcZ2HOOMRPKBESdeWf+pOLnes/CNLaru4wX+LDqnJjMyVa/ggEb4bjcrPUA3g/2+/IIcW6MdbHPpsE7CDp+1+jML0BmHshv/54S+LqgbcwgW8Ue3PzMXszuIiDE3MYWoaSVA1XgOxZiZnyAaeAP+ScggRLgItD7rUeaI5tvW4ZfbYaJEMJPrpPJ+JX+Z+fAkcfjzGJl68T8+yOzGt6pnIZ3x7oXdKfy7qbZwcLGLYI3QB8bnbmKf4WqqfNoIgTGH3udBNX0F1p7QwBABNbRne+kx0xVJLMV8wQmXcWM+TdU2jj50XSySiuwdwZ/Wl+CWN1iOgkKB85Wc7ySiEaPVJ6QaLh6TtCeJKYV7pzpJ+i0d4770rls9sDcCRXsukUr6Dd2uKhEbaJeETrwKU/MSKa9XejPVYEzvNvV8m/FIQ81PJwrw17Hvun+oH9MncGhs89ORIUllxY/FhqlJt0o5zvIdVu6xoONM1kzJwu48LiJ+eK7X1WXGIT5/JQYoPcLxy/YWUreJtQxFVxEXZ9kiox83c/XAFfziLhoJ6+HpyHKHcsgrR0aLIq4ycZap8mHUTbUHw1noiSUNQg+D2tjESr2uLS2qEBaOV5CyrWsWohmP4tjC/Zuti2H5oVnA+CO9eYCY8Nzc8/NpvUsfAH8dqX9CKcDeENlr31tfsgqf7sz7UYjziMfKNqC7xeOqNcnkCs6q6xTVoX3i6YCdcu+kx+NkuTLiM5VoC64UkWefrDEHBZAJnzk0Fc4wsfpkr4nu6aVnm6Jwzw1oXVKSzWslf64wiVflTseeOQMoAHvBxNopXjBi+OBR3SiTV50kM/zOuSjakkR2IWowvkcECxwgWUqqbgq2hj70uVjkwVq9cuAt5awXg2CipRkquVtvSpEH+/QLFvsIB0FPe+HZtvlLXPzFPkM9JaOqXOMIV02x8rVWFvYOOwXYG3HV5Cb1YdbG+CnL+3tbJa/dKEihqj3CneoJgzwR/rZ+xvY34dp534V/Ronp2VTO1faDkymKCH4Nv0qHarenwHoHdem59dQDi94CISZrOdTZIlHPEFTKUmRAKm0PmaO1vj+Wzqfhq3DX2YcD4z6E/zWBumEvYh5bCWgz3GzTmeBYtEQ771Oy47tWdrIvhhJrHy3JOnv0kJwVjjtfw7ImyvM+ZAJ+cD7JtUL3L+kZvnRmK9XY3XMiXPq6av9nIv2t83Ym4OTbK3eUdEbGI0rkkA0yWAjPoiXGwfBLgApfcWjpQKwXGAcHOrsJBAxrrhG+rBo3lWeywoZmBo+xyMLMMbcVWdK8aGHRtcGH13zvqF9OAKpeDwKgBMW0OUsb161cGXIv2aUONhWaQtV3jOqn7k0bAiNhYoaD6Ta+3qNGCDl3UfVXD1BL/d4Ee4/kn/OSltjuDNoAOciDSNQWx57qt+81psppvcYMnrcFV0T9CgAnAzuym5isS/f5sZ/1/HZXqanqPu22UI06LpojZqOY2Q+IKSM8EWGUyQFhHGWBftcdoTIpyrMeyBdEYTWkDTOQXPt6bEt5Y9Kt2sRnnDLEmfE7Jy8Uz7gQtVRMkIIgcL82xo+hPOLg+gd3qMA4MtyHR6olc+UHFyVxjqRhMisMZLD+bnKzy9bpnSZkvLPR2teUtxOb1e2PY/NZ9t+6Nd1G5/TPtn834VcH3kR8z/sfXepe2/mNVDxuIWe2LkB4WvygZgbEAZP3hcHv/v8dU+vz9Ix4SEBdyyGGPXlk+U61dMBhhSA0aVRMZZuqdsx3XhB+nx0v9SX5KcV6+sna3+h3eXLFI6CZAdvHiGJgqThVzdxtxwr/9/ALm+vSiuAw4Em/+pcSvoHctAjSToZ7x+D10ajnX3Kp4AQCynS4H3iwDz2uXOFtmYADA1jtal6+um2udrI7U23xRpvDrVIQMGE/vWR71KYocxzZA3JGRapvun/VBu56a99ExnALpf6DyBF/1mc0ANHDrL7UxLLbtSy+UWPAUfsEHqfpREvJAlOO2Vu+SbuQCX17MhVq69KQgAkbxYo49RAeaM+p3bjm2gilK85AcINOV6ZPNg0bP7iuJh4wwTtH7yTuBI9QLdMAgkRDIT/IU9QAZktfwum2kJndxRxFf/O0j4qu1zAOrXMU3Pej4M/gheb3CxVIvG1fVemLxUEZD9OwfUwhbzDGqVYllb+lYSn0vTdLciKX2P8UmZ1M6dYJ1dx+wQs4McwwrXjTNd3ttNAetHC1bw9fLM7LmGHgx/ETU8zoKEjMueYS8XAKk+15+t6EZ98BBCa6zYWlaRkfr0a6aWjFJMmpxsxaDsN8Dd7cLIqytmL8aPjakx3DXwFWgUUNvRDDvOhWdEqJyV+03MVNsoxDNwJbXDJA3xiulZfoUfu4NEPsyhnGDTh4+ZmSRQGCWjcHKlQCsoLsXPeaSflfj9QdNhLCQCORxNDMSI0UBvfkiXHHLBzAVANyNSO0cNI0jvLUhS9oCBkT9mYi/RIug+bacvw+vZixFwwawPE6nTo/K6RrwV68xjcDtEwJ8zPOQNmuGiWShkuAv83Ki59dcaFpzN855FN/ITq5EMx61oX+NWeMZxdM6iHFbTMrw13de3fWb6S5Jdfo40B/yPPB3TwIuiJYcaxhqfcFGJJPSkrd5utwErJ6dYPhHUTmINWXkPSeNQmJdRNxAc/4g91iVzc/YJm6kkT1CACLB8ApaLYz788bWDZFO4T5V4YyDNjEGmYO9Kq6pdxCGF/5zQjkbRes+0Uu3vwdsGQ2Mp2/NxQP1mDHR+xsCvDxlozsBPV1HscPp/sV1MK213kaRWcX28v806OVqktWCUKnTZl+EGXnC8OcmKh82iaiFg7hwNL8I4qfWZ5GdI4TikZjPs2Uiev1rqKpmTV7XQwLLAVfalzOXWQNgAFAV9LywBFrGIRu6TvUuf0Li4k2aIHaaJCUUn5A692Y/YsUw2MmhtukWQO7rnsm9qLfzMbz3Kp+Uo3mK665I3l1W9b/0GwES7Fe4mU4nTEocKY54WwR2lz5wACiDz7zCJQsal29f6tvxGMa6ZIIO5e2Lv762yci+gY+X4IYJJlEtR4MJKjKHF/6Qrh9QlTjoJSPNmKqantN19pYixGovnqR/j2uvMUV82tvs3cydsNVL4Bw9J0rN0TLwRn6zQQtv80lqDcHN8ajh4VgHs4XHchYti2YzFT/8suvVKfVxfz2HA8TNrgU3ZpcqfSYtnz3FgSUQsANvvst/6JQ2m1wsbOrKG6QRdU8W+zq1wtTgrHvSV8+Kj26yRbMRnMJtKCyor/zT0Npa8p6zXyeoXGhZJ3IQgMYOBa54j/VtVHaL9aZGpnXVTjkg0qJlK6dcMMTqsZSv+Ky6YfOP81kbo1v/sYqddsIYJxSjXEckUgs1qkymu3rV9qU9HMx4/0KYEgr5hPWOAvtD87vxtaYhpPm0i2hNFo/xqj28FKXi5jVg+lCtfHTgT7rK13pKfAhbjOJjb9RrOGHXL61lHz06D/6zWZIHM6Mk8BsuD7/ZKOazaSJSXEsAtiV/1Hpp8qJECUbvFDDJnIZFA17hS3NYnhWc6Gikqzd3xG3I9zyp5exRZoTgRPDoH0jV1jkfdMmnDM8dSDEbIPSsvWaSjf7SpM0c/Eu4UDQWdFtfyj8K+FpQuMGJthojmenlTIHmnZObo3hI/4efYuP7qVVlqNpStryKKms8ECxJY5w8DQHlBPHmp9qmFQXLE2M/j9o3y0OCo1+iZvZ76Uodas/c6TEuiGD4MjP7lbx4s75ApjlI9efDVTHUHW1Q3bf5wcVXz8VTYb9LX+Mmp5/lX2mRYWzy9yGNsGSnmnOjmmKx7M20wKjr6oKLBgXHMUTXd1BQxafrhu6qXkpOfJnGvXRryYa250uxj0l2xGuPc/7PiOl+ONpzwPW1yLXFLXV2pkr3veb1FF8tA1BXQRJl4X9fpjE1/jgdvbvuTuT3yvXE1r588grAwQz5kjQVfMH+Oe8mJqV7zADpbooKQqCUnPDZgInRNnCliFMfkFG5tYP3gnRjI6WIezGJXIl3yldj0cO8mSVCvEUm0s146ts9D1YhoPqzVeddSjEMemuleU9ywWSa5bByTGM4sordf0z+Qva+jxJsqEXk69F6mGmuSN2idOIuJQGvvbkaA74AokDesZtMuImU6qj04Dy8XN34mz3/KW3xKw304NzEN1lN/1QGRAFyfGLcpvG8A6DFzzllKy81kB3gRXxe6UZtles91tgQyIv7ZNBzvAXbCcSXrSBEqSy40/UMkITH0X8Cw51fSPoy5/NGIIC4NPEXPpQHeKUfx3/YCAYAvHRGXGOoC8S02l7glAM9SJpXal1l72Xm2lD9Lvrsb3T9sB3/gA3aOhHWQH09ZS7biNRrZIyylM0alO+BsN2CxGLkga7eQfRLYAChT8LwaYaoz0noJ5ThNIFQsMecgvzrjNcDs0pwABIcXsi5TxYHahlXLQ2AdBUI9zdMVgLsrTVpmO7lXKw2DxS306LPwQ/LUBXeeugnR+Wqd7XSu6/N7OtRllUoL9MPkGH3aEZy5gK+tn0xPuMW/UHEJoMHQg+3F/nsNKXPIOpQonnuEfinBVY4EUF7TMC3pY3zRPHRutZtNXIp1y0GRrfjsu6lc1AUgIll2iIR0QXoNYYf5USnwdiX6ArbN1gH59ZJI+OqzjzFcVN/dQOLOpIyGGPlhcHspYgz9bUlOI67XIQsB2fQvNlDLHfBN+3W53Jpe9D7Co2gtxXIDpceMcUVXFjaX/zschAXJHyy79HLb5dQtlA5pv0Tj+vucvkLSzTOjJm2hSnCpoQfksuM2fTVUv5OrSscfa/RR+/Lqj0pRu9kB1MkTKI11D5qagxdDQMeyFnsfCv+ekpalxKEoxjPe2ryncJOgmiwIOO0+NiQhhSM3WrFQlUPdv/nu5iDYrG8+yEVHEnArCh9FN7t1Q36dDJIo9ttv2XWPFimu24ldlb/Gh8MfgrMMD0mAdhufSdwbwyU6ECsNinG5DeZflkyiXgsS7iyb+HS3XjO4VRzxMroYJo/1IhUP05DPs9ahSPDwGKHZpmPuCGsomUessW47QedBERD1Vmgu7Y9yYmHhwPvLDH0EIUPnuH/P18tb8ZiVVAqeL3rOH8ql7QVqYV3VU8MCXbMqC9+tNYOlg98iLIOri+WRnC0xBQfPa/A+WVfxhL0EUhvpKZknXrlU0WV5Acyk2lAQNeg0RzcdbRAMdgqN0TOboGsreIoMSiiTGL+J0Tyvz0QL5IoBJEAo5PtfR9AXQ0H0w8vZcGoBDFZCoDL7Z2rS+52KCjUHvwa3f9tvsnBZ1g8+jNhxGvjIshPway9ANp3+WliYllyWD51TjCyXLT2EBI+Qfniec1qT5dDZQiqXn4FC8RY+yp4SsluGI2f6ELAUpPNhBWZ+aQ8a5m3TzLr1xgLoa9H3Ozb61vATa+6ywq74okyH1NllVTeZGin55kGdPwA+0VLMOfJ646Ji42RC6XpQ9GaZKV8f8ZfJkMcNEo0pMHunVilngIbFJ9QsEGViGOKcRbkVa0+fgAHcf/MezEA5Gu7mnSkVkUWm3CfEz3Wx+Nl/kZiEWOwyxmz5OnguoOVHtLVVAuMNfzA1sZAiU4OGRO/KgTZAY+rJOPmqTHF+g6nDhSYAGs9MnPJZtIeTbFCV9ja7cyJtBROOOvizdfatdGXCCA0n+R5agJaCTN/uz3inYqYseOouP/VyNvwct0gRQUrFlE5XJQksLTQBSAdYchNGeCxlwKV/FQm3yLAIs99sOsUBqLsgQD93/tnnNyyBoaRfyALemQNKEV748XInndtVXoRDKfXrH6QEhHPgWB36+8waH5/samK8+QLJSVnlrMJ6zDVLHj95RKqc0EIC5CRqSLEaef4EEC3svwfY1XAOFEBJ99DKLZMqzD2Eg7rCTDt6sseTz8oAtiXQWoDpdDR6b07iw/wdCzw0bEjFilhHnJ81e3mRbf4iBUlfEDqn+IrZHYbnQR+gts/8HLdpJX8fxPjY2jJwVdt1dzBtImAuno62NBTbCZ3ChhfDFIgCO5cALkopXpY+xs3ZNxI6D+4gF2lIK5SEslqz5TNjz11d2l2+tRn9Qup9hn/lBhF2ICWZbKXMXx3JmvC3lRd4gX30W5NKvWlb3zjPnXooHR5rupkGr4jGc8XwQHKWjimY+96v09Kz3IOvJN5FgaxfI239V9sI0cU11ZWG8HljeqsKTfsCEWWy+3fkFgK4BeVAfLz3BpYdnBvaZpzLjP+TIZJ+XtQIk2dkhwmNLtRq+UlF4tBIRpcnSrP8x/jz5zBdX/16QHE00zGYk6xHSEMq4DrPxFT4hkxOQJm3kCmVzQAyM0sOiTcI5nidgPkBsMrTiUDrksqMABE5OIkXKUjC/Hoh0HiXh6unU2bFYhnWY3afkDJVVs10sQbchjQ8sms1YrtPL0VyTF51uK7/WO2zv/ssvxPb2/NPqneuEskxxnFAsCTIb6dka6e6prqj/I6LaTINRlGd5cCtt7/6KrxsUv0cUY1h2y/5DsnBMccx3OlybvFmuotivVjLWmQRetM2Gls72NkYOuPEaGrnQH7hGDGTHuLlulXgK7UHklgLB76szJ6GIjFYHGcH6cq+EO5HhmrlyZCrhf+TmVTGRwVR3bxaLfTowLCYdQPhZFpkrNGgsH9l2n1HsAEfQbae5SovNY8CwOTiOZQhaMb4d0UbXyx8NIjmSuRtfiRVWFysgPbS3lEMMtr58HP5nCWTdtb763ihjYgC1X/rH/0TLKPFa1iPQQoi41TbdXz8dcQmZoI/WzTU4J5KgEerEt1QrIolnR3b79Ub+lUDGLuYwwG5+qfxi4mf7Ighyq/LTu/db/XXi0itruesfh0nyDm/syOVAvQzzAdR+G4F+G02KuUAAAA';
document.head.insertAdjacentHTML('beforeend', `<link rel="icon" href="${LG}">`);

/* 02_globals_prefs.js — ไอคอนผู้ใช้, ตัวแปรภาษา/ธีม/ค่าตั้งส่วนตัว (LANG, THEME, PF)
   (แยกมาจาก script.js บรรทัด 5-11; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
const PI =
  '<svg viewBox="0 0 24 24" width="1.05em" height="1.05em" fill="currentColor" style="vertical-align:-.15em"><circle cx="12" cy="7.5" r="4.2"/><path d="M3.5 21.5c0-4.9 3.8-8.3 8.5-8.3s8.5 3.4 8.5 8.3z"/></svg>';
// ที่เก็บข้อมูลโหมดออฟไลน์: โหมดตัวอย่างเก็บในแท็บนี้ (sessionStorage) ปิดแท็บแล้วหายเอง
const STO = (() => {
  try {
    return window.TTM_PV ? sessionStorage : localStorage;
  } catch (x) {
    return localStorage;
  }
})();
let LANG = 'th',
  THEME = (() => {
    try {
      return localStorage.getItem('ttm_theme') || 'light';
    } catch (x) {
      return 'light';
    }
  })(),
  PF = {};
try {
  PF = JSON.parse(localStorage.getItem('ttm_pf') || '{}');
} catch (x) {}

/* 03_i18n_dictionary.js — พจนานุกรมแปลภาษา ไทย/อังกฤษ (ขนาดใหญ่)
   (แยกมาจาก script.js บรรทัด 12-656; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
const LOCF = () => (LANG == 'en' ? 'en-GB' : 'th-TH'),
  ENm = `เลขมิเตอร์ต้องเป็นจำนวนเต็ม ไม่ติดลบ|Meter reading must be a whole number, not negative
: เลขมิเตอร์ต้องเป็นจำนวนเต็ม|: meter reading must be a whole number
: ค่าใช้จ่ายเพิ่มเติมต้องเป็นตัวเลขและไม่ติดลบ|: extra charge must be a number and not negative
ค่าเช่าห้องพักต้องเป็นตัวเลขมากกว่า 0|Room rent must be a number greater than 0
ค่าไฟฟ้าต่อหน่วยต้องเป็นตัวเลขมากกว่า 0|Electricity rate must be a number greater than 0
เงินแรกเข้าต้องเป็นตัวเลข 0 ขึ้นไป|Initial deposit must be 0 or more
วันครบกำหนดชำระต้องเป็นวันที่ 1–28|Payment due day must be between 1 and 28
ค่าปรับสูงสุดต้องเป็นตัวเลข 0 ขึ้นไป|Maximum late fee must be 0 or more
PromptPay ต้องเป็นเบอร์มือถือ 10 หลัก หรือเลขบัตรประชาชน/เลขผู้เสียภาษี 13 หลัก|PromptPay must be a 10-digit mobile number or a 13-digit ID/tax number
เลขประจำตัวผู้เสียภาษีต้องมี 13 หลัก|Tax ID must have 13 digits
เบอร์ติดต่อไม่ถูกต้อง|Invalid contact number
กรุณากรอกชื่อหอพัก|Please enter the dorm name
ลิงก์เว็บระบบต้องขึ้นต้นด้วย https://|System link must start with https://
เข้าสู่ระบบสำเร็จ|Signed in
ออกจากระบบสำเร็จ|Signed out
ตอบคำขอ |Replied to request 
ย้ายออก ห้อง |Moved out, room 
ลบไฟล์สัญญา ห้อง |Deleted lease file, room 
อัปโหลดไฟล์สัญญา ห้อง |Uploaded lease file, room 
แก้ไขช่องทาง LINE|Edited LINE contact
ส่งสลิปใหม่ |Resent slip 
 ห้อง รอบ | rooms, cycle 
 · ออกบิลสุดท้าย | · final bill 
 ให้ | to 
ขอบคุณที่ใช้บริการ T&T Mansion · เอกสารนี้ออกโดยระบบ|Thank you for your payment · T&T Mansion · Issued by the system
คำขอความช่วยเหลือจากผู้ใช้|Help requests from users
ตัวเลขอ้างอิงจากการตั้งค่าของหอพัก|Figures based on the settings of
พื้นที่ใส่ QR LINE|LINE QR area
ยอด QR ขึ้นอัตโนมัติ|QR amount filled in automatically
ยังไม่ได้ตั้งค่า LINE ID|LINE ID not set
รายรับค่าไฟ 6 เดือนล่าสุด|Electricity revenue, last 6 months
รายได้ 6 เดือนล่าสุด|Income, last 6 months
สร้าง QR ตามยอดสุทธิของใบแจ้งหนี้อัตโนมัติ|QR is generated automatically from the invoice total
สแกน QR ยอดขึ้นอัตโนมัติ|Scan the QR, the amount fills in automatically
เอกสารนี้ออกโดยระบบ T&T Mansion|Issued by the T&T Mansion system
โหมดตัวอย่าง: ดูได้อย่างเดียว ไม่สามารถแก้ไขข้อมูลได้|Preview mode: view only, data cannot be changed
โหมดตัวอย่าง: ดูได้อย่างเดียว|Preview mode: view only
ข้อมูลทั้งหมดเป็นข้อมูลสมมติ · ดูได้อย่างเดียว แก้ไขไม่ได้ · เลือกมุมมองที่อยากดู|All data is made up · view only, nothing can be changed · pick a view
QR ตัวอย่าง|Sample QR
สแกนจ่ายเงินไม่ได้|cannot be used to pay
อยากดูหน้าตาระบบก่อน? ไม่ต้องมีบัญชี|Want to look around first? No account needed
ดูตัวอย่างระบบ (ข้อมูลสมมติ)|Preview the system (sample data)
โหมดตัวอย่างระบบ|System preview mode
ข้อมูลทั้งหมดเป็นข้อมูลสมมติ ไม่ใช่ข้อมูลจริง · เลือกมุมมองที่อยากดู|All data here is made up, not real · pick a view
ออกจากโหมดตัวอย่าง|Leave preview
โหมดตัวอย่าง|Preview
ข้อมูลสมมติ|sample data
(ตัวอย่าง)|(sample)
ช้าเฉลี่ย|Avg. delay
สร้างบัญชีเข้าสู่ระบบให้ผู้เช่า พร้อมเปิดสัญญาเช่า|Create a login for the tenant and open the lease
สร้างบัญชีและเปิดสัญญา|Create account and open lease
บัญชีเข้าสู่ระบบ|Login account
ข้อมูลผู้เช่า|Tenant details
รหัสผ่านเริ่มต้น|Initial password
สุ่มใหม่|Regenerate
ผู้เช่าจะได้รับการแจ้งเตือนให้เปลี่ยนรหัสผ่านเองหลังเข้าสู่ระบบครั้งแรก|The tenant will be asked to change the password after the first sign-in
เว้นวันสิ้นสุดว่างไว้ = ไม่กำหนด|Leave the end date empty for no end date
(บันทึกครั้งเดียว ณ วันเริ่มสัญญา)|(recorded once on the contract start date)
ไฟล์สัญญาเช่า (PDF ไม่บังคับ)|Lease file (PDF, optional)
สลิปโอนเงินที่ผู้เช่าส่งมา|Transfer slip sent by the tenant
สลิปที่ผู้เช่าส่ง|Slips sent by tenants
ดูสลิป|View slip
ยอดที่แจ้งชำระ|Amount reported
(ปิดรอบ)|(closed)
เปิดอยู่ · ออกบิลและแก้ไขได้ถึงวันที่ 10 ของ|is open · you can issue invoices and edit until the 10th of 
บิล · รวม|bills · total
บิล|bills
เกิน |Over 
 ใช้ | used 
ใช้ |used 
อัปเดตอัตโนมัติ|Updates automatically
รายรับ 6 เดือนล่าสุด|Income, last 6 months
รายรับ 6 เดือน|6-month income
พร้อมเพย์|PromptPay
ครบกำหนดชำระ|Payment due
ช่องทางชำระเงิน|Payment channel
วันสิ้นสุดสัญญา|Contract end date
จำนวนห้องพักทั้งหมดในระบบ|Total rooms in the system
ยอดรวมใบเรียกเก็บที่ชำระแล้วของรอบบิลปัจจุบัน|Total of paid bills in the current billing cycle
รายได้ที่ชำระแล้วของรอบบิลก่อนหน้า|Paid income of the previous billing cycle
รายได้ที่ชำระแล้วสะสมตั้งแต่ต้นปี|Paid income since the start of the year
เปอร์เซ็นต์การเปลี่ยนแปลงของรายได้เทียบกับเดือนก่อน|Income change compared with last month (%)
ใบเรียกเก็บที่ผู้เช่ายังไม่แจ้งชำระ|Bills the tenant has not paid yet
ใบเรียกเก็บที่เกินวันที่ 10 ของเดือนถัดไปและยังไม่ชำระ|Bills past the 10th of the next month and still unpaid
ไม่เกิน 5MB|up to 5MB
รอบ |Cycle 
หรือลากไฟล์มาวางที่นี่| or drop the file here
เลือกรูปสลิป|Choose slip image
JPG หรือ PNG ไม่เกิน 8 MB|JPG or PNG, up to 8 MB
กดที่กรอบเพื่อเปลี่ยนรูป|Tap the box to change the image
กำลังตรวจ QR บนสลิป…|Checking the QR on the slip…
พบ QR ของสลิป|Slip QR found
ไม่พบ QR บนสลิป · ควรใช้รูปสลิปจากแอปธนาคารแบบเต็มใบ ไม่ตัดมุม|No QR found on the slip · use the full, uncropped slip from your banking app
QR บนสลิปถูกต้อง|Slip QR is valid
ไม่ซ้ำกับสลิปอื่นในระบบ|not used by any other slip
ยอดเงินยังต้องตรวจกับรายการเงินเข้าบัญชี หรือสแกน QR ด้วยแอปธนาคาร|The amount still needs checking against the account statement or by scanning the QR in a banking app
ไม่พบ QR บนรูปสลิปนี้ · ควรตรวจกับรายการเงินเข้าบัญชีอย่างละเอียด|No QR found on this slip · check it carefully against the account statement
โอนจาก|Sent from 
กำลังอ่าน QR บนรูปสลิป…|Reading the slip QR…
เลขอ้างอิงบนสลิปนี้ซ้ำกับสลิปของห้อง|This slip reference matches the slip of room
ควรตรวจสอบก่อนอนุมัติ|check before approving
สลิปนี้ถูกใช้ซ้ำ ใช้แจ้งชำระไม่ได้ กรุณาแนบสลิปของรายการโอนครั้งนี้|This slip has already been used. Please attach the slip for this transfer
ระบบไม่พบ QR บนรูปสลิปนี้|No QR was found on this slip
ผู้ดูแลอาจต้องใช้เวลาตรวจสอบนานขึ้น|The admin may need longer to check it
ต้องการส่งสลิปนี้ต่อหรือไม่?|Send this slip anyway?
เลขอ้างอิง|Reference
ธนาคารกรุงเทพ|Bangkok Bank
ธนาคารกสิกรไทย|Kasikornbank
ธนาคารกรุงไทย|Krungthai Bank
ธนาคารทหารไทยธนชาต|TTB
ธนาคารไทยพาณิชย์|SCB
ธนาคารกรุงศรีอยุธยา|Krungsri
ธนาคารออมสิน|Government Savings Bank
ธนาคารซีไอเอ็มบี ไทย|CIMB Thai
ธนาคารยูโอบี|UOB
ธนาคารเกียรตินาคินภัทร|Kiatnakin Phatra
เรียน (ผู้เช่า)|To (tenant)
สแกน PromptPay QR ในระบบ แล้วแนบสลิป|Scan the PromptPay QR in the system, then attach the slip
หรือชำระเงินสดที่เคาน์เตอร์|or pay cash at the counter
กรุณาชำระภายในวันที่|Please pay by
หากชำระหลังวันครบกำหนด คิดค่าปรับวันละ|after the due date the late fee is
หากพ้นวันที่ 10 ถือว่าผิดนัดชำระตามสัญญาเช่า|after the 10th the payment is in default under the lease
ผู้ออกใบแจ้งหนี้|Issued by
เอกสารนี้ออกโดยระบบ|Issued by the system
โอนเงินผ่านพร้อมเพย์|PromptPay transfer
ตรวจสอบใบเสร็จ|Verify this receipt
สแกน QR เพื่อตรวจว่าใบเสร็จนี้ออกโดยระบบจริง|Scan the QR to check this receipt was issued by the system
และจำนวนเงินตรงกับข้อมูลของหอพัก|and that the amount matches the dorm's records
ไม่มีบิลค้างชำระ|No outstanding bills
รายรับ 6 เดือนล่าสุด (บาท)|Income, last 6 months (baht)
สูงสุดไม่เกิน|up to
เลขมิเตอร์|Meter
พร้อมเพย์ |PromptPay 
LINE ติดต่อสอบถาม|LINE for questions
ติดต่อสอบถาม|Contact us
สแกน QR หรือค้นหา LINE ID เพื่อพูดคุยกับผู้ดูแลหอพัก|Scan the QR or search the LINE ID to chat with the dorm staff
LINE ID สำหรับพูดคุย (LINE ส่วนตัว หรือ OA ที่มีคนตอบ)|LINE ID for chatting (a personal LINE or a staffed OA)
LINE แจ้งเตือน (บอท)|LINE notifications (bot)
Bot basic ID ของบอทแจ้งเตือน (ดูได้ใน LINE Developers แท็บ Messaging API)|Bot basic ID of the notification bot (see LINE Developers, Messaging API tab)
ส่งแจ้งเตือนบิล วันครบกำหนด และใบเสร็จให้อัตโนมัติ|Sends bill, due date and receipt alerts automatically
ตอบคำถามไม่ได้|cannot answer questions
เพิ่มเพื่อนแล้วเชื่อมบัญชีได้ที่หน้าโปรไฟล์|add it as a friend, then link your account on the Profile page
เพิ่มเพื่อนบอทแจ้งเตือนของหอพัก|Add the dorm's notification bot as a friend
เพิ่มเพื่อนบอท|Add bot
(ผู้ดูแลยังไม่ได้ตั้งค่าบอทในหน้าช่วยเหลือ)|(the admin has not set up the bot on the Help page yet)
กดขอรหัส แล้วพิมพ์รหัส 6 หลักส่งในแชทของบอท|Tap Get code, then send the 6-digit code in the bot's chat
แก้ไข LINE|Edit LINE
แจ้งเตือนทาง LINE|LINE notifications
ใช้ได้เมื่อเชื่อมฐานข้อมูลจริง|Available once connected to the live database
รับแจ้งเตือนเมื่อบิลออก ใกล้ครบกำหนด เลยกำหนด และเมื่อใบเสร็จออกแล้ว|Get notified when a bill is issued, when it is almost due, when it is overdue and when your receipt is ready
รับแจ้งเตือนทันทีเมื่อมีผู้เช่าส่งสลิปชำระเงิน|Get notified as soon as a tenant sends a payment slip
เชื่อมแล้ว|Linked
ยังไม่เชื่อม|Not linked
ยกเลิกการเชื่อม|Unlink
เพิ่มเพื่อน|Add friend
รหัสเชื่อมบัญชี|Link code
หมดอายุใน|Expires in
ระบบจะเปลี่ยนสถานะให้เองเมื่อเชื่อมสำเร็จ|the status updates by itself once linked
ขอรหัสใหม่|New code
ขอรหัส|Get code
ตรวจสถานะ|Check status
เชื่อม LINE เรียบร้อยแล้ว|LINE linked
ยังไม่ได้รับรหัสในแชท LINE|The code has not arrived in the LINE chat yet
ยกเลิกการเชื่อม LINE แล้ว|LINE unlinked
ติดตามหนี้ค้าง|Overdue tracking
บิลที่เลยวันครบกำหนดแล้วยังไม่ชำระ|Bills past their due date that are still unpaid
ระบบส่งเตือนทาง LINE อัตโนมัติก่อนครบกำหนด 2 วัน หลังเลยกำหนด 1 วัน และ 5 วัน|LINE reminders go out automatically 2 days before the due date, and 1 and 5 days after it
การส่งเตือนทาง LINE ใช้ได้เมื่อเชื่อมฐานข้อมูลจริง|LINE reminders are available once connected to the live database
ส่งเตือนทุกบิลที่เชื่อม LINE|Remind all LINE-linked bills
ไม่มีบิลค้างชำระ|No overdue bills
เตือนล่าสุด|Last reminder
เลยกำหนด|Overdue
ยอดค้าง|Amount due
ส่งไม่สำเร็จ|failed
ส่งเตือน|Remind
เชื่อม LINE แล้ว|LINE linked
ยังไม่เชื่อม LINE|LINE not linked
ได้รับแจ้งเตือนบิลทาง LINE|Receives bill alerts on LINE
ยังไม่ได้รับแจ้งเตือนทาง LINE|Not receiving LINE alerts
ค้างชำระ|Unpaid
เลขมิเตอร์ตอนย้ายเข้า|Move-in meter reading
จดจากมิเตอร์จริงในวันที่เข้าพัก · บิลแรกจะคิดค่าไฟจากเลขนี้|Read the actual meter on move-in day · the first bill charges electricity from this number
กรุณากรอกเลขมิเตอร์ตอนย้ายเข้า|Please enter the move-in meter reading
เลขมิเตอร์ต้องเป็นจำนวนเต็มไม่ติดลบ|Meter reading must be a non-negative whole number
เลขมิเตอร์ตอนย้ายเข้าต้องไม่น้อยกว่าเลขล่าสุดของห้อง|Move-in reading must not be lower than the latest reading of room
เลขมิเตอร์ตอนย้ายออกต้องเป็นจำนวนเต็มและไม่น้อยกว่าเลขก่อนหน้า|Move-out reading must be a whole number and not lower than the previous reading
เลขมิเตอร์ตอนย้ายออก|Move-out meter reading
ไม่น้อยกว่า|at least
ต้องไม่น้อยกว่า|must be at least
หน่วยที่ใช้|Units used
ค่าไฟช่วงสุดท้าย|Final electricity charge
ระบบจะออกบิลสุดท้าย (ค่าไฟอย่างเดียว) ให้ผู้เช่าชำระเงินสดหรือผ่าน QR · เว้นว่าง = ไม่ออกบิลสุดท้าย|A final bill (electricity only) will be issued; the tenant can pay by cash or QR · leave blank = no final bill
ระบบออกบิลสุดท้าย (ค่าไฟอย่างเดียว) ของห้องเดิม · เว้นว่าง = ไม่ออกบิล|A final bill (electricity only) is issued for the old room · leave blank = no bill
ยืนยันย้ายห้อง|Confirm room change
ปิดปรับปรุง · ย้ายผู้เช่าออก|Maintenance · move tenant out
ย้ายผู้เช่าออก|Move tenant out
ออกบิลสุดท้าย|final bill issued
บิลย้ายออกที่ยังไม่ชำระจะถูกยกเลิก|Unpaid move-out bills will be cancelled
ย้ายกลับเข้าพัก ห้อง|Move back in, room
บิลย้ายออก|Move-out bill
ห้องเดิม|Old room
ห้องใหม่|New room
ย้ายห้อง|Change room
คุณย้ายออกแล้ว · ชำระบิลที่ค้างอยู่ได้ที่หน้านี้ หลังชำระครบบัญชีจะเข้าใช้งานไม่ได้อีก|You have moved out · pay your remaining bills here. After everything is paid this account can no longer sign in
ไม่พบสัญญาของผู้เช่าคนนี้|Contract for this tenant not found
ลบไฟล์สัญญาของ|Delete contract file of
กฎการเรียกเก็บค่าบริการของหอพัก|Dorm billing rules
กฎการเรียกเก็บเงิน|Billing rules
กดค้างที่รูป (มือถือ) หรือคลิกขวา (คอมพิวเตอร์) แล้วเลือกบันทึกรูปภาพ|Long-press the image (mobile) or right-click (desktop), then choose Save image
กดแก้ไขเพื่อเพิ่ม)|press Edit to add)
กรอกข้อมูลให้ครบ|Please fill in all fields
กรอกชื่อและอีเมล|Enter name and email
กรอกหมวดหมู่ หัวข้อ และรายละเอียดให้ครบ|Fill in category, subject and details
กรอกหัวข้อและรายละเอียด|Enter subject and details
กรุณาอธิบายปัญหาอย่างละเอียด|Please describe the problem in detail
กรุณาอัปโหลดสลิปโอนเงิน|Please upload the transfer slip
กรุณาเลือกรูปที่เล็กกว่านี้|Please choose a smaller image
กลับ|Back
กลุ่มผู้ใช้งาน เจ้าของ · ผู้ดูแล · ผู้เช่า|user groups: owner · admin · tenant
กลุ่ม|groups
การดำเนินการด่วน|Quick actions
กลุ่มผู้ใช้งาน|user groups
บันทึกรูป QR|Save QR image
จ่ายจากมือถือเครื่องนี้: บันทึกรูป QR แล้วเปิดแอปธนาคาร เลือกสแกนจากรูปในเครื่อง|Paying on this phone? Save the QR image, then open your banking app and scan it from your photos
✓ บันทึกรูป QR แล้ว|✓ QR image saved
เรื่องที่ผู้เช่าถามกันบ่อย กดที่คำถามเพื่อดูคำตอบ|Common questions from tenants. Tap a question to see the answer
ยังมีคำถามอยู่?|Still have questions?
ถามผู้ดูแลหอพักได้โดยตรง ตอบเรื่องห้องพัก บิล และการใช้งานระบบ|Ask the dorm admin directly about rooms, bills or using the system
มีบัญชีแล้ว?|Have an account?
เข้าสู่ระบบเพื่อดูบิลและจ่ายค่าห้อง|Sign in to view bills and pay rent
มีคำถาม? ดูคำถามที่พบบ่อย|Questions? See the FAQ
ข้อมูลล่าสุดจากระบบ|Live from the system
ห้องว่างตอนนี้|Rooms available now
สนใจเข้าพัก สอบถามหรือนัดดูห้องกับผู้ดูแลหอพักได้เลย|Interested? Ask the dorm admin or book a viewing
ห้องว่าง|available
จากทั้งหมด|of
คำถามที่พบบ่อย|FAQ
คำถาม|FAQ
ชำระค่าห้องได้ช่องทางไหนบ้าง|How can I pay?
สแกน QR พร้อมเพย์ในหน้าใบแจ้งหนี้ ยอดเงินขึ้นให้เอง แล้วแนบสลิปในระบบ หรือชำระเป็นเงินสดกับผู้ดูแลหอพัก|Scan the PromptPay QR on your bill (the amount fills in for you) and attach the slip, or pay the dorm admin in cash
ต้องจ่ายภายในวันไหน มีค่าปรับไหม|When is payment due? Is there a late fee?
ชำระภายในวันที่|Pay by day
ของเดือน ถ้าเลยกำหนดคิดค่าปรับวันละ|of the month. Late payments are charged per day
ส่งสลิปแล้วต้องทำอะไรต่อ|What happens after I send a slip?
รอผู้ดูแลตรวจสอบ เมื่ออนุมัติแล้วจะได้ใบเสร็จในระบบ ถ้าเชื่อม LINE ไว้จะได้รับแจ้งทาง LINE ด้วย|The admin checks it. Once approved, your receipt appears in the system, and on LINE if you have linked it
ใบเสร็จตรวจสอบได้ไหมว่าเป็นของจริง|Can I check that a receipt is genuine?
ได้ ใบเสร็จทุกใบมี QR สแกนแล้วระบบจะบอกว่าใบเสร็จนี้ออกจากระบบจริงหรือไม่|Yes. Every receipt has a QR code; scan it and the system confirms whether it is genuine
ได้บัญชีเข้าใช้งานจากไหน|How do I get an account?
ผู้ดูแลหอพักสร้างบัญชีให้ตอนทำสัญญาเช่า เข้าสู่ระบบครั้งแรกแล้วควรเปลี่ยนรหัสผ่านใหม่|The dorm admin creates it when you sign the lease. Change your password after your first sign-in
ลืมรหัสผ่านทำอย่างไร|I forgot my password
กด “ลืมรหัสผ่าน” ที่หน้าเข้าสู่ระบบ ระบบจะส่งลิงก์ตั้งรหัสใหม่ไปที่อีเมล หรือติดต่อผู้ดูแลหอพัก|Tap “Forgot password” on the sign-in page to get a reset link by email, or contact the dorm admin
รับแจ้งเตือนทาง LINE ได้ไหม|Can I get LINE notifications?
ได้ หลังเข้าสู่ระบบไปที่เมนู LINE แล้วเชื่อมบัญชี จะได้รับแจ้งบิลใหม่ เตือนก่อนครบกำหนด และใบเสร็จ|Yes. After signing in, open the LINE menu and link your account to get new bills, due-date reminders and receipts
พร้อมใช้งานแล้ว|Ready when you are
เข้าสู่ระบบด้วยบัญชีที่ได้รับจากผู้ดูแลหอพัก ดูบิลและจ่ายค่าห้องได้ทันที|Sign in with the account from your dorm admin to view bills and pay rent right away
ติดต่อหอพัก|Contact the dorm
การเข้าสู่ระบบหมดอายุ หรือมีการออกจากระบบจากเครื่องอื่น|Your session has ended, or you were signed out on another device
กรุณาเข้าสู่ระบบใหม่|Please sign in again
ระบบยังส่งอีเมลไปที่อีเมลนี้ไม่ได้ กรุณาติดต่อผู้ดูแลหอพักให้ช่วยตั้งรหัสผ่านใหม่|We cannot send email to this address yet. Please ask the dorm admin to reset your password
การเข้าสู่ระบบหมดอายุ กรุณาออกจากระบบแล้วเข้าสู่ระบบใหม่|Your session has expired. Please sign out and sign in again
ทำรายการบ่อยเกินไป กรุณารอสักครู่แล้วลองใหม่|Too many attempts. Please wait a moment and try again
รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านเดิม|The new password must differ from the old one
รหัสผ่านนี้คาดเดาง่ายหรือเคยรั่วไหล กรุณาตั้งรหัสใหม่|This password is weak or has been leaked. Please choose another
ไม่มีสิทธิ์ทำรายการนี้|You do not have permission to do this
ไม่พบบิลนี้ กรุณารีเฟรชหน้าแล้วลองใหม่|Bill not found. Please refresh and try again
บิลนี้ชำระแล้วหรือรอตรวจสอบอยู่ กรุณารีเฟรชหน้า|This bill is already paid or awaiting review. Please refresh
แก้ไขรายการชำระนี้ไม่ได้แล้ว กรุณารีเฟรชหน้า|This payment can no longer be edited. Please refresh
ไฟล์ใหญ่เกินกำหนด กรุณาเลือกไฟล์ที่เล็กลง|File too large. Please choose a smaller file
ชนิดไฟล์นี้ใช้ไม่ได้ กรุณาเลือกรูปภาพ|This file type is not supported. Please choose an image
ข้อมูลนี้มีอยู่แล้ว กรุณารีเฟรชหน้าแล้วลองใหม่|This already exists. Please refresh and try again
เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง|Something went wrong. Please try again
เชื่อมต่อระบบไม่สำเร็จ|Could not connect to the system
⚠ บันทึกไม่สำเร็จ|⚠ Could not save
เชื่อมต่ออินเทอร์เน็ตไม่ได้ กรุณาตรวจสอบสัญญาณแล้วลองใหม่|Cannot connect to the internet. Check your connection and try again
ระบบจะแสดงข้อมูลล่าสุดที่บันทึกไว้|The page will show the latest saved data
แสดงเพิ่ม (เหลืออีก|Show more (
รายการ)|left)
ใบเรียกเก็บที่เลยวันครบกำหนดมาเกิน 5 วันและยังไม่ชำระ|Bills more than 5 days past due and still unpaid
หากพ้นวันที่|After
ถือว่าผิดนัดชำระตามสัญญาเช่า|the payment is in default under the lease
ดูบิล จ่ายค่าห้อง และรับใบเสร็จได้ทางออนไลน์|View bills, pay rent and get receipts online
แจ้งเตือนผ่าน LINE|LINE alerts
ข้อมูลหอพัก|About the dorm
ระบบนี้ใช้ทำอะไรได้บ้าง|What you can do here
วิธีจ่ายค่าห้อง|How to pay rent
ยินดีต้อนรับ|Welcome
สรุปการเก็บเงิน|Collection summary
กราฟและสถิติ|Charts and statistics
เมนูที่ใช้บ่อย|Common tasks
ติดต่อหอพักได้ทางโทรศัพท์หรือ LINE|Contact the dorm by phone or LINE
แจ้งปัญหาหรือสอบถามผู้ดูแลได้ที่นี่ ผู้ดูแลจะตอบกลับในหน้านี้|Report a problem or ask the admin here. Replies appear on this page
เก็บค่าเช่า ค่าไฟ และออกใบเสร็จผ่านหน้าเว็บ|Collect rent and electricity and issue receipts on the web
ดูบิลออนไลน์|Bills online
ตัวเลขของหอพัก|The dorm in numbers
ระบบทำอะไรได้บ้าง|What the system does
ผู้เช่าชำระเงินอย่างไร|How tenants pay
ดูบิลและชำระค่าหอ|View bills and pay rent
สถิติ|Statistics
ทางลัด|Shortcuts
ตั้งค่าหอพัก|Dorm settings
เบอร์โทรและ LINE ของหอพัก|Dorm phone and LINE
ส่งเรื่องถึงผู้ดูแล คำตอบจะขึ้นในหน้านี้|Send a request to the admin. Replies appear on this page
ส่งคำขอแล้ว|Request sent
เลือกเหตุผล|Select a reason
การแสดงผล|Display
กำลังดำเนินการ|In progress
กำลังสร้างรูปใบเสร็จ|Creating receipt image
ของเดือนถัดไป มีค่าปรับวันละ|of next month; late fee per day:
ของเดือนถัดไป|of next month
ของเดือน|of month
ขอบคุณที่ใช้บริการ|Thank you for your payment
ขั้นตอนชำระเงิน|Payment steps
ขั้นตอน|steps
ขึ้นอัตโนมัติ|automatic
ข่าวสาร|News
ข้อมูลการชำระเงิน|Payment information
ข้อมูลจากใบเรียกเก็บเงินและห้องพักทั้งหมด|Data from all invoices and rooms
ข้อมูลส่วนตัว|Personal information
ครบกำหนดวันที่|Due on day
ครบกำหนด|Due
ครบทุกขั้นตอนการเก็บค่าหอพัก|Every step of dorm fee collection
ครอปรูปโปรไฟล์|Crop profile photo
ครอปรูปได้ก่อนบันทึก|crop before saving
ครั้งต่อไปให้เข้าสู่ระบบด้วยรหัสผ่านใหม่|Next time, sign in with your new password
ครั้ง|times
คลิกห้องเพื่อแก้ไขข้อมูล|Click a room to edit
คำขอของฉัน|My requests
คุณ|you
ค่าน้ำฟรี|Free water
ค่าปรับ (นับถึงวันที่แจ้งชำระ)|Late fee (up to the notice date)
ค่าปรับที่เก็บได้|Late fees collected
ค่าปรับล่าช้า|Late fee
ค่าปรับสูงสุด|Max late fee
ค่าปรับ|Late fee
ค่าเช่าต่อเดือน|Monthly rent
ค่าเช่าล่วงหน้า) บันทึกครั้งเดียว ณ วันเริ่มสัญญา|advance rent), recorded once at contract start
ค่าเช่าห้องพัก|Room rent
ค่าเช่าห้อง|Room rent
ค่าเช่า|Rent
ค่าใช้จ่ายเพิ่มเติม|Additional charges
ค่าไฟต่อหน่วย คำนวณอัตโนมัติ|electricity per unit, auto-calculated
ค่าไฟฟ้า|Electricity
ค่าไฟ|Electricity
ค้นหาผู้เช่า|Search tenants
ค้นหาห้อง / ผู้เช่า|Search room / tenant
ค้นหาห้อง ผู้เช่า หรือเลขที่บิล (กด|Search room, tenant or invoice no. (press
ค้างชำระ|Overdue
จดมิเตอร์วันที่|Meter reading on day
จดเลขมิเตอร์ คำนวณหน่วยไฟอัตโนมัติ|Record meter readings; electricity units calculated automatically
จัดผู้เช่าที่ลงทะเบียนแล้วเข้าห้องนี้|Assign a registered tenant to this room
จัดการห้อง สถานะ และผู้เช่า|Manage rooms, status and tenants
จัดการห้อง|Manage room
จัดเข้าห้อง|Assign to room
จัดห้องให้|Assign a room to
จัดห้อง|Assign room
จำนวนบิล|Number of invoices
จำนวนรอบบิล|Billing cycles
จำนวนเงิน|Amount
จำรหัสผ่านได้แล้ว|Remembered your password
จ่ายตรงเวลา|Paid on time
ชั้น|Floor
ชาย|Male
ชำระเงินง่ายใน|Pay easily in
ชำระเงินผ่าน|Pay via
ชำระเงินแล้ว|Payment received
ชำระเงิน|Payment
ชำระเมื่อ|Paid on
ชำระแล้ว|Paid
ชำระผ่าน|Pay via
ชำระหลังวันที่|Pay after day
ชำระ|Pay
ชื่อ - นามสกุล|Full name
ชื่อผู้รับเงิน|Payee name
ชื่อหอพัก (บนเอกสาร)|Dorm name (on documents)
ช่วงเวลา|Period
ช่วยเหลือ|Help
ช่องทางการชำระเงิน|Payment channels
ช่องทางการติดต่อ|Contact channels
ช้าเฉลี่ย|Avg. late
ซูม|Zoom
ซ่อมบำรุง|Maintenance
ซ่อน|Hide
ดูทั้งหมด|View all
ดูรายละเอียด|Details
ดูห้อง|View room
ดูและแก้ไขข้อมูลส่วนตัว|View and edit your personal information
ดูใบแจ้งหนี้ของห้องคุณ|View your room's invoice
ดูใบแจ้งหนี้ / ชำระเงิน|View invoice / pay
ดูใบแจ้งหนี้|View invoice
ด้วยแอปธนาคาร|with your banking app
ตกลง|OK
ตรวจสอบสลิป อนุมัติ/ปฏิเสธ และรับเงินสด|Review slips, approve/reject and receive cash
ตรวจสอบสลิป|Review slips
ตัวเลขอ้างอิงจากการตั้งค่าของหอพัก|Figures based on the dorm's settings
ตั้งค่าทรัพย์สิน|Property settings
ตั้งค่าระบบ|System settings
ตั้งค่าแล้ว|Configured
ตั้งค่า|Settings
ตั้งรหัสผ่านใหม่สำเร็จ กรุณาเข้าสู่ระบบ|New password set. Please sign in
ตั้งรหัสผ่านใหม่|Set new password
ตามยอดสุทธิของใบแจ้งหนี้อัตโนมัติ|QR is generated automatically from the invoice total
ติดต่อเราผ่านช่องทางที่คุณสะดวก|Contact us through your preferred channel
ต่อรูป|per image
ต่อไป|Next
ต้องการออกบิลต่อหรือไม่|Do you want to continue issuing invoices?
ต้องดำเนินการ|Action required
ถึง|to
ทดลองใช้งาน|Try demo
ทั้งหมด|All
ที่ตั้ง|Location
ที่อยู่|Address
บัญชีนี้ย้ายออกแล้ว กรุณาติดต่อผู้ดูแล|This account has moved out. Please contact the admin
บัญชีผู้ใช้|User account
บันทึกการตั้งค่า|Save settings
บันทึกข้อมูลผู้เช่าแล้ว|Tenant saved
บันทึกข้อมูลแล้ว|Saved
บันทึกข้อมูล|Save
บันทึกรูปใบเสร็จแล้ว|Receipt image saved
บันทึกรูปใบเสร็จ|Save receipt image
บันทึกสถานะห้อง|Save room status
บันทึกสถานะ|Save status
บันทึกสัญญาและเงินแรกเข้า|Record contracts and initial deposit
บันทึกสัญญาแล้ว|Contract saved
บันทึกเลขมิเตอร์|Record meter readings
บันทึกแล้ว|Saved
บันทึก|Save
บาท สูงสุด|baht max
บาท/หน่วย|baht/unit
บาท/เดือน|baht/month
บาท|baht
ปฏิเสธ|Reject
ประกาศข่าวแล้ว|News posted
ประกาศข่าว|Post news
ประกาศและข่าวสารจาก|Announcements and news from
ประกาศ|Announce
ประวัติชำระ|Payment history
ประวัติ|History
ปัจจุบัน|Current
ปัญหาการชำระเงิน|Payment problem
ปิดปรับปรุง|Under renovation
ปิด|Close
ปีนี้|This year
ผิดนัดชำระ|Defaulted
ผู้จ่ายเงิน|Payer
ผู้ดูแลยังไม่ได้เพิ่ม)|admin has not added one yet)
ผู้ดูแลระบบ|Administrator
ผู้ดูแลอนุมัติ รับใบเสร็จ|Admin approves, you get a receipt
ผู้ดูแล|Admin
ผู้รับเงิน|Payee
ผู้เช่าทั้งหมด|All tenants
ผู้เช่าที่ชำระสูงสุด|Top paying tenants
ผู้เช่าปัจจุบัน|Current tenant
ผู้เช่า|Tenants
กรุณายืนยันอีเมลก่อนเข้าสู่ระบบ (ตรวจสอบกล่องจดหมายของคุณ)|Please confirm your email before signing in (check your inbox)
ส่งลิงก์ตั้งรหัสผ่านใหม่ไปที่อีเมลแล้ว กรุณาตรวจสอบกล่องจดหมาย|A password reset link was sent to your email. Please check your inbox
ตั้งรหัสผ่านใหม่สำเร็จ กรุณาเข้าสู่ระบบ|Password updated. Please sign in
ส่งลิงก์ตั้งรหัสผ่านใหม่|Send reset link
ส่งลิงก์รีเซ็ตทางอีเมล|Reset link by email
กรอกอีเมลที่ลงทะเบียนไว้ ระบบจะส่งลิงก์ตั้งรหัสผ่านใหม่ให้ทางอีเมล|Enter your registered email and we will send a reset link
บันทึกรหัสผ่านใหม่|Save new password
จากลิงก์ในอีเมล|From the email link
กรอกรหัสผ่านใหม่ของคุณ|Enter your new password
เชื่อมต่อ Supabase ไม่สำเร็จ:|Could not connect to Supabase:
บันทึกไม่สำเร็จ:|Could not save:
อัปโหลดสลิปไม่สำเร็จ:|Slip upload failed:
อัปโหลดไม่สำเร็จ:|Upload failed:
อัปโหลดรูปไม่สำเร็จ:|Image upload failed:
เปิดไฟล์ไม่สำเร็จ|Could not open the file
ไม่พบข้อมูลบัญชีในระบบ|Account data not found
กรอกอีเมลและรหัสผ่าน|Enter email and password
กรอกอีเมล|Enter email
กรอกชื่อ|Enter name
เบอร์โทรติดต่อ|Contact numbers
ยังไม่ได้ตั้งค่าเบอร์โทร|Phone number not set
ตอบกลับจากผู้ดูแลระบบ|Reply from the administrator
พิมพ์ข้อความตอบกลับ|Type a reply
ส่งคำตอบแล้ว|Reply sent
ส่งคำตอบ|Send reply
คำขอจากผู้ใช้ (ช่วยเหลือผู้ส่งคำขอ)|Requests from users (help the senders)
/เดือน|/month
/ เดือน|/ month
/หน่วย|/unit
 ให้ | for 
พร้อมเพย์สำหรับใบเรียกเก็บเงิน|PromptPay for invoices
พื้นที่จัดเก็บของเบราว์เซอร์จำกัด)|browser storage is limited)
พื้นที่จัดเก็บเต็ม ไม่สามารถเก็บไฟล์นี้ได้|Storage is full; this file cannot be saved
พื้นที่จัดเก็บเต็ม|Storage is full
พื้นที่ใส่|Area for
พิมพ์ / PDF|Print / PDF
พิมพ์|Print
ฟีเจอร์|Features
ภาพรวมการจัดการ|Management overview
ภาพรวมการชำระค่าบริการของ|Overview of service payments for
มัดจำ|deposit
มิเตอร์ไฟฟ้า|Electricity meter
มิเตอร์|Meter
มีบิลค้างชำระ|Has overdue invoices
มีบิลค้าง|Overdue invoices:
มีผลบังคับใช้|Active
มีผู้เช่าอยู่แล้ว|Already has a tenant
มีผู้เช่า|Occupied
ยกเลิก|Cancel
ยอดขึ้นอัตโนมัติ|amount filled automatically
ยอดชำระทั้งสิ้น|Total paid
ยอดที่ชำระแล้วเทียบกับยอดรวมสูงสุดของเดือน|Paid amount vs. the month's highest total
ยอดที่ชำระ|Amount paid
ยอดที่ต้องชำระ|Amount due
ยอดรวม|Total
ยอดสุทธิ|Net total
ยอดเงินจะขึ้นอัตโนมัติ ไม่ต้องกรอกเอง|The amount is filled in automatically
ยอดเงินที่ได้รับ|Amount received
ยอด|Amount
ยังอยู่|Still active
ยังไม่จัดห้อง|Not assigned
ยังไม่ชำระ|Unpaid
ยังไม่ถึงวันจดมิเตอร์|Not yet meter reading day
ยังไม่มีข่าวสาร|No news yet
ยังไม่มีข้อมูล|No data yet
ยังไม่มีคำขอ|No requests yet
ยังไม่มีบัญชี|No account yet
ยังไม่มีบันทึก|No records yet
ยังไม่มีบิล|No invoices yet
ยังไม่มีประวัติ|No history yet
ยังไม่มีรายการ|No items yet
ยังไม่มีรูป|No image yet
ยังไม่มีใบเรียกเก็บเงิน|No invoices yet
ยังไม่มีไฟล์|No file yet
ยังไม่ได้กรอกเลขมิเตอร์ใหม่|New meter reading not entered
ยังไม่ได้จัดห้อง|Not assigned to a room
ยังไม่ได้ตั้งค่า|Not set
ยินดีต้อนรับกลับ|Welcome back
ยินดีต้อนรับสู่|Welcome to
ยืนยันตัวตนด้วยอีเมลและเบอร์โทรที่ลงทะเบียนไว้ แล้วตั้งรหัสผ่านใหม่|Verify with your registered email and phone, then set a new password
ยืนยันย้ายออก|Confirm move-out
ยืนยันรหัสผ่านใหม่|Confirm new password
ยืนยันรหัสผ่านไม่ตรงกัน|Passwords do not match
ยืนยันรับเงินสดห้อง|Confirm cash received for room
ยืนยัน|Confirm
ย้อนหลัง|Last
ย้ายกลับเข้าพักแล้ว|Moved back in
ย้ายกลับเข้าพัก|Move back in
ย้ายออกแล้ว|Moved out
ย้ายออก|Move out
รวม (ก่อนค่าปรับ)|Total (before late fee)
รวมทั้งปี|Year total
รหัสผ่านปัจจุบันไม่ถูกต้อง|Current password is incorrect
รหัสผ่านปัจจุบัน|Current password
รหัสผ่านสั้นเกินไป|Password is too short
รหัสผ่านต้องมีอย่างน้อย 8 ตัว|Password must be at least 8 characters
รหัสผ่านต้องมีทั้งตัวอักษรและตัวเลข|Password must contain both letters and numbers
รหัสผ่านนี้คาดเดาง่ายเกินไป กรุณาตั้งใหม่|This password is too easy to guess. Please choose another
รหัสผ่านอย่างน้อย 8 ตัว มีตัวอักษรและตัวเลข|At least 8 characters with letters and numbers
(อย่างน้อย 8 ตัว มีตัวอักษรและตัวเลข)|(at least 8 characters, letters and numbers)
รหัสผ่านใหม่ (เว้นว่างถ้าไม่เปลี่ยน)|New password (leave blank to keep)
รหัสผ่านใหม่ (อย่างน้อย|New password (at least
รหัสผ่านใหม่ต้องมีอย่างน้อย|New password must be at least
รหัสผ่าน|Password
รองรับผู้ใช้งาน|Supports
รองรับเฉพาะไฟล์|Only files of type
รองรับเฉพาะ|Only supports
รองรับ|Supports
รอจัดห้อง|Awaiting room
รอดำเนินการ|Pending
รอตรวจสอบ|Under review
รอบบิลปัจจุบัน|Current billing cycle
รอบบิล|Billing cycle
รอผู้ดูแลจัดห้อง|Waiting for admin to assign a room
รอผู้ดูแลตรวจสอบ|Waiting for admin review
ระบบชำระค่าบริการของหอพัก|Dormitory Payment System
ระบุวันเริ่มสัญญา|Enter the contract start date
ระยะเช่าเฉลี่ย|Avg. rental period
รับชำระเงิน|Receive payments
รับเงินสด (เคาน์เตอร์)|Receive cash (counter)
รับเงินสด|Receive cash
รายการ จะยังอยู่ในประวัติของผู้เช่าคนนี้|items will remain in this tenant's history
รายการ|items
รายงานรายรับ|Revenue report
รายงาน|Reports
รายรับค่าไฟ|Electricity revenue
รายรับตามประเภท|Revenue by type
รายรับรวม|Total revenue
รายรับเดือนนี้|This month's revenue
รายรับ|Revenue
รายละเอียด|Details
รายได้ตามประเภท|Income by type
รายได้เดือนนี้|Income this month
รายได้|Income
ราย|persons
รีเฟรช|Refresh
รูปแบบอีเมลไม่ถูกต้อง|Invalid email format
รูป|image
ลงทะเบียนสำเร็จแล้ว รอผู้ดูแลจัดห้องพักให้ จึงจะมีใบแจ้งหนี้|Registered. Invoices will appear once the admin assigns your room
ออกบิลย้อนหลังได้ไม่เกินวันที่ 10 ของเดือนถัดไป|back-dated invoices allowed until the 10th of the next month
🟢 รอบ|🟢 Cycle
🔒 รอบ|🔒 Cycle
เปิดอยู่ · ออกบิลและแก้ไขได้ถึงวันที่ 10 ของ|is open · you can issue invoices and edit until the 10th of
(23:59 น.)|(23:59)
ปิดแล้ว (เกินวันที่ 10 ของเดือนถัดไป) · ดูบิลที่ออกไปแล้วได้อย่างเดียว ไม่สามารถออกบิลย้อนหลัง หรือแก้ไขเลขมิเตอร์/ค่าใช้จ่ายได้|is closed (past the 10th of the next month) · view only: no back-dated invoices or edits to meters/charges
สลิปครั้งก่อนถูกปฏิเสธ|The previous slip was rejected
สลิปถูกปฏิเสธ|Slip rejected
ยอดเงินไม่ตรงกับใบแจ้งหนี้|Amount does not match the invoice
สลิปไม่ชัดเจน อ่านข้อมูลไม่ได้|Slip is unclear or unreadable
สลิปไม่ใช่ของรายการนี้หรือเป็นสลิปซ้ำ|Slip is for another item or a duplicate
ไม่พบยอดเงินเข้าบัญชี|No deposit found in the account
— เลือกเหตุผล —|— Select a reason —
เลือกเหตุผลที่ปฏิเสธ|Select a reason for the rejection
เหตุผล|Reason
อื่นๆ|Other
เลขมิเตอร์ก่อนหน้า 🔒|Previous meter reading 🔒
เลขมิเตอร์ล่าสุด|Latest meter reading
ค่าใช้จ่ายเพิ่มเติม (บาท)|Additional charges (THB)
หมายเหตุ|Note
แก้ไขได้จนกว่าผู้เช่าจะแจ้งชำระ หรือปิดรอบบิล (เกินวันที่ 10 ของเดือนถัดไป)|Editable until the tenant reports payment or the cycle closes (after the 10th of the next month)
แก้เลขมิเตอร์ไม่ได้ เพราะออกบิลรอบถัดไปของห้องนี้แล้ว|The meter reading cannot be edited because the next cycle has already been invoiced for this room
บิลนี้รอตรวจสอบหรือชำระแล้ว จึงแก้ไขไม่ได้|This invoice is pending or paid and cannot be edited
ผู้ดูแลยังไม่ได้ยืนยัน จึงส่งสลิปใหม่ได้ · เมื่อผู้ดูแลยืนยันแล้วจะแก้ไขไม่ได้|The admin has not confirmed yet, so you can resend the slip · once confirmed it can no longer be edited
รอผู้ดูแลตรวจสอบ · ส่งสลิปผิดแก้ไขได้ก่อนผู้ดูแลยืนยัน|Awaiting admin review · you can fix a wrong slip before the admin confirms
แถบ = ยอดที่ชำระแล้วเทียบกับยอดรวมสูงสุดของเดือน|Bar = paid amount vs. the month's highest total
กลับไปดูใบแจ้งหนี้|Back to invoice
เวอร์ชันระบบ|System version
ช่องทาง|Channel

สลับธีม|Toggle theme
ย่อ/ขยายเมนู|Collapse / expand menu
ย่อเมนู|Collapse
กลับขึ้นด้านบน|Back to top
สลิปโอนเงินของผู้เช่า|Tenant transfer slips
ใบเสร็จรับเงินของผู้เช่า|Tenant receipts
รายงานสรุปรายได้|Revenue summary report
ปฏิเสธสลิป|Reject slip
ผู้เช่าจะเห็นเหตุผลนี้ในหน้าใบแจ้งหนี้ แล้วส่งสลิปใหม่ได้|The tenant will see this reason on the invoice page and can resend a slip
ยืนยันปฏิเสธ|Confirm rejection
รายละเอียดเพิ่มเติม (ไม่บังคับ)|Additional details (optional)
กรุณาตรวจสอบแล้วส่งสลิปใหม่|Please check and resend the slip
สลิปโอนเงินและใบเสร็จของผู้เช่า|Tenant payment slips & receipts
สลิปที่ผู้เช่าส่งมาทุกห้อง และใบเสร็จเมื่อผู้ดูแลยืนยันการชำระแล้ว|Slips sent by tenants of every room, and receipts once the admin confirms payment
วันที่แจ้งชำระ|Date notified
ดูทั้งหมด (|View all (
แก้ไขบิล|Edit invoice
แก้ไข/ส่งสลิปใหม่|Edit / resend slip
ส่งสลิปใหม่|Resend slip
แก้ไขสลิป · ส่งสลิปใหม่|Edit slip · resend
ใบเสร็จรับเงินของผู้เช่า|Tenant receipts
เริ่มใช้งาน|Get started
ยังไม่มีบัญชี? ติดต่อผู้ดูแลหอพักเพื่อขอสร้างบัญชี|No account yet? Contact the dormitory admin to create one
เข้าสู่ระบบ →|Sign in →
ลบข่าวนี้|Delete this news?
ลบข่าว|Delete news
ลบรูปแล้ว|Image removed
ลบรูปโปรไฟล์|Remove profile photo
ลบรูป|Remove image
ลบไฟล์สัญญา ห้อง|Deleted contract file, room
ลบ|Delete
ลากเพื่อจัดตำแหน่ง · เลื่อนแถบเพื่อซูม|Drag to position · slide to zoom
ลำดับ|No.
ลิงก์เว็บระบบ|System link
ลืมรหัสผ่าน|Forgot password
วันครบกำหนดชำระ|Payment due day
วันที่ชำระ|Payment date
วันที่รับเงิน|Date received
วันสิ้นสุดต้องไม่ก่อนวันเริ่มสัญญา|End date must not be before start date
วันสิ้นสุดสัญญา (เว้นว่างได้)|Contract end date (optional)
วันเริ่มสัญญา|Contract start date
วัน|days
วิธีชำระ|Payment method
วิเคราะห์เชิงลึก|Insights
ว่าง|Vacant
ศูนย์ช่วยเหลือ|Help center
สถานะผู้เช่า|Tenant status
สถานะห้องพัก|Room status
สถานะห้อง|Room status
สถานะ: ทั้งหมด|Status: All
สถานะ|Status
สรุปรายรับที่ชำระแล้วในช่วงเวลาที่เลือก พิมพ์เป็น|Summary of paid revenue for the selected period. Print as
สรุปรายเดือน|Monthly summary
สรุปรายได้และสถานะการชำระเงิน|Summary of income and payment status
สร้างรูปไม่สำเร็จ|Could not create the image
สร้าง|Create
สลิป|Slip
สัญญาเช่า ห้อง|Lease, room
สัญญาเช่า|Lease
สัญญา|Contract
สำหรับผู้เช่าและผู้ดูแล|For tenants and admins
สิ้นสุดสัญญา|Contract ended
สิ้นสุด|End
สูงสุด|max
สแกน|Scan
สว่าง|Light
ส่งคำขอช่วยเหลือ|Send help request
ส่งคำขอแล้ว เราจะตอบกลับโดยเร็วที่สุด|Request sent. We will reply as soon as possible
ส่งคำขอใหม่|New request
ส่งคำขอ|Send request
ส่งออกแล้ว|Exported
ส่งออก|Export
หญิง|Female
หน่วยไฟที่เรียกเก็บ|Electricity units billed
หน่วย|units
หน้าหลัก|Home
หน้าแรก|Home
หมวดหมู่|Category
หมายเหตุ|Note
หรือค้นหา|or search
หรือส่งออก|or export
หรือ|or
หอพัก · พิษณุโลก|Dormitory · Phitsanulok
หัวข้อ|Subject
หากต้องการชำระเงินสด สามารถชำระได้ที่หน้าเคาน์เตอร์|To pay in cash, please pay at the front counter
หากบัญชียังไม่มีเบอร์โทร (เช่น ผู้ดูแลระบบ) ให้ติดต่อผู้ดูแลเพื่อรีเซ็ตรหัสผ่านให้|If the account has no phone number (e.g. administrator), contact the admin to reset the password
ห้อง รอบ|Room, cycle
ห้องทั้งหมด|Total rooms
ห้องที่จ่ายช้า|Late-paying rooms
ห้องปรับอากาศ|Air-conditioned room
ห้องพัก (แก้ไขได้โดยผู้ดูแล)|Room (editable by admin)
ห้องพักที่จัดการในระบบ|rooms managed in the system
ห้องพัก|Rooms
ห้องรายรับสูงสุด|Top revenue rooms
ห้อง|Room
อดีตผู้เช่า|Former tenants
อดีต|Former
อธิบายปัญหาโดยย่อ|Briefly describe the problem
อนุมัติ|Approve
ออกจากระบบ|Sign out
ต้องการออกจากระบบใช่หรือไม่?|Do you want to sign out?
ออกบิลทุกห้อง พร้อมค่าปรับอัตโนมัติ|Issue invoices for every room with automatic late fees
ออกบิลวันที่|Issue invoices on day
ออกบิล|Issue invoices
ออกใบแจ้งหนี้|Issue invoices
อัตราการเข้าพัก|Occupancy rate
อัปเดตสถานะแล้ว|Status updated
อัปโหลดสลิปโอนเงิน|Upload transfer slip
อัปโหลดไฟล์สัญญา ห้อง|Uploaded contract file, room
อัปโหลด|Upload
อาคารและห้อง|Building and rooms
อาคาร|Building
อายุหนี้ค้างชำระ|Overdue aging
อีเมลนี้ถูกใช้แล้ว|This email is already in use
อีเมลหรือรหัสผ่านไม่ถูกต้อง|Incorrect email or password
อีเมล|Email
อื่นๆ / ค่าปรับ|Other / late fees
อื่นๆ|Other
อ้างอิงใบแจ้งหนี้|Invoice reference
เก็บเงินเดือนนี้|Collection this month
เก็บเงิน|Collection
เข้าสู่ระบบเพื่อตรวจสอบบิลและสถานะการชำระเงินของห้องพัก|Sign in to check your bills and payment status
เข้าสู่ระบบ|Sign in
เงินสด|Cash
เงินแรกเข้า|Initial deposit
เจ้าของกิจการ|Business owner
เจ้าของหอพัก|Dorm owner
เจ้าของ|Owner
เฉพาะห้องว่าง|Vacant rooms only
เฉลี่ยต่อบิล|Avg. per invoice
เช่น ค่าซ่อม|e.g. repair fee
เช่น|e.g.
เดือนที่แล้ว|Last month
เดือนล่าสุด|latest months
เดือน|months
เทียบเดือนก่อน|vs. previous month
เบอร์/เลข ปชช.)|phone/ID no.)
เบอร์ติดต่อ|Contact number
เบอร์โทรที่ลงทะเบียน|Registered phone number
เบอร์โทรไม่ตรงกับที่ลงทะเบียนไว้|Phone number does not match the registered one
เบอร์โทรไม่ถูกต้อง|Invalid phone number
เบอร์โทร|Phone
เปลี่ยนรหัสผ่านสำเร็จ|Password changed successfully
เปลี่ยนรหัสผ่าน|Change password
เปลี่ยนรูปโปรไฟล์แล้ว|Profile photo changed
เปลี่ยนรูปโปรไฟล์|Change profile photo
เปลี่ยนสถานะคำขอ|Changed request status
เปลี่ยนเป็น|Change to
เปลี่ยน|Change
เปิดในแท็บใหม่|Open in new tab
เพศ|Gender
เพิ่มผู้เช่า ห้อง|Add tenant, room
เพิ่มผู้เช่า|Add tenant
เพิ่มเพื่อนใน|Add friend on
เพื่อย้ายผู้เช่าออกพร้อมเปลี่ยนสถานะห้อง|to move the tenant out and change the room status
เพื่อเพิ่มเพื่อน|to add friend
เราจะตอบกลับโดยเร็วที่สุด|we will reply as soon as possible
เริ่มสัญญา|Start
เรียกเก็บ|Billing
เรื่อง|Subject
เลขก่อนหน้า|Previous reading
เลขที่ใบเสร็จ|Receipt no.
เลขที่บิล|Invoice no.
เลขที่|No.
เลขประจำตัวผู้เสียภาษี|Tax ID
เลขมิเตอร์ต้องไม่น้อยกว่าเดิม|Meter reading must not be lower than before
เลขมิเตอร์ล่าสุด|Latest meter reading
เลขล่าสุด|Latest reading
เลยกำหนด|Overdue by
เลือกรูป|Choose image
เลือกหมวดหมู่|Select category
เลือกห้องว่าง|Select a vacant room
เลือก|Select
เวลา|Time
เสร็จสิ้น|Completed
แก้ไขกฎการคำนวณค่าบริการ|Edit fee calculation rules
แก้ไขการตั้งค่า|Edit settings
แก้ไขข้อมูลผู้เช่า|Edit tenant information
แก้ไขช่องทาง|Edit channels
แก้ไขผู้เช่า|Edit tenant
แก้ไขวันที่|Edit dates
แก้ไขสถานะห้อง|Edit room status
แก้ไขสัญญา ห้อง|Edited contract, room
แก้ไขแล้วกดบันทึก ระบบจะใช้กับใบแจ้งหนี้รอบถัดไป|Edit and save; the system will apply it to the next invoices
แก้ไขโปรไฟล์|Edit profile
แก้ไข|Edit
แจ้งชำระเงินแล้ว รอผู้ดูแลตรวจสอบ|Payment reported. Waiting for admin review
แจ้งชำระเงิน|Report payment
แจ้งชำระ|Report payment
แดชบอร์ดผู้ดูแลระบบ|Admin dashboard
แดชบอร์ด|Dashboard
แนบรูปภาพ (ไม่บังคับ)|Attach images (optional)
แนบรูปภาพ|Attach images
แนบสลิปโอนเงิน|Attach transfer slip
แนบได้สูงสุด|Up to
แนวโน้มรายรับ|Revenue trend
แบบออนไลน์เรียลไทม์|Online, real-time
แมนชั่น|Mansion
และแนบสลิป|and attach the slip
แล้ว|already
แสดง|Show
แอร์ทุกห้อง|Air-conditioned rooms
โทร|Phone
โปรไฟล์ของฉัน|My profile
โปรไฟล์|Profile
โหลดตัวสร้างรูปไม่สำเร็จ กรุณารีเฟรชหน้าแล้วลองใหม่|Could not load the image generator. Please refresh and try again
โอนเงิน|Transfer
ใกล้หมดสัญญา|Expiring soon
ใช้รูปนี้|Use this image
ใช้ได้ทั้งมือถือและคอมพิวเตอร์|Works on mobile and desktop
ใช้ได้เมื่อบัญชีมีเบอร์โทร|Available when the account has a phone number
ใช้งาน|Active
ใช้|Use
ในระบบ แล้วแนบสลิปโอนเงิน|in the system, then attach the transfer slip
ใบที่ชำระแล้ว|Paid invoices
ใบเรียกเก็บชำระแล้ว|invoices paid
ใบเรียกเก็บที่ออก|invoices issued
ใบเรียกเก็บเงินที่ชำระแล้ว|Paid invoices
ใบเรียกเก็บเงินล่าสุด|Latest invoices
ใบเสร็จรับเงิน|Receipt
ใบเสร็จ|Receipt
ใบแจ้งหนี้ของฉัน|My invoices
ใบแจ้งหนี้ประจำเดือน|Monthly invoices
ใบแจ้งหนี้ / ค่าไฟ|Invoice / electricity
ใบแจ้งหนี้|Invoice
ใบ|bills
ได้รับชำระเงินเรียบร้อยแล้ว|Payment received
ไฟล์สัญญา (PDF)|Contract file (PDF)
ไฟล์สัญญา|Contract file
ไฟล์ใหญ่เกิน|File exceeds
ไม่กำหนด|No end date
ไม่ต้องติดตั้งแอป|No app to install
ไม่พบบัญชี หรือบัญชีนี้ยังไม่มีเบอร์โทร กรุณาติดต่อผู้ดูแลระบบ|Account not found, or it has no phone number. Please contact the admin
ไม่พบห้อง|No rooms found
ไม่มีข้อมูล|No data
ไม่มีบิลค้างชำระ|No overdue invoices
ไม่มีผู้เช่า|No tenant
ไม่มีห้องที่จ่ายช้า|No late-paying rooms
ไม่มีห้องว่างสำหรับเพิ่มผู้เช่า|No vacant rooms available for a new tenant
ไม่ระบุ|Not specified
ไม่ว่าง (มีผู้เช่า)|Unavailable (occupied)
ไม่ว่าง/ปิดปรับปรุง กรุณาเปลี่ยนสถานะห้องเป็นว่างก่อน|Room is unavailable/under renovation. Please set it to vacant first
ไม่ว่าง|Unavailable
ไม่สำเร็จ|Unsuccessful
ไม่เกิน|Not over
มืด|Dark
ภาษา|Language
โหมดกลางวัน|Daytime mode
โหมดกลางคืน|Night mode
ตัว|chars
บัญชี|Account
ทุกอย่างของหอพัก|Everything for your dorm
ในหน้าจอเดียว|on one screen
ดูฟีเจอร์ ›|See features ›
เก็บค่าเช่า ค่าไฟ และออกใบเสร็จ ครบในที่เดียว|Rent, electricity and receipts, all in one place`
    .split('\n')
    .map(l => l.split('|'))
    .filter(x => x.length == 2 && x[0])
    .sort((a, b) => b[0].length - a[0].length),
  THR = /[\u0E00-\u0E7F]/,
  ENK = new Set(ENm.map(x => x[0])),
  // ข้อมูลที่ผู้ใช้พิมพ์เอง (ชื่อคน ที่อยู่ ข่าว คำขอ หมายเหตุบิล) ห้ามแปลทีละคำ
  // เช่น "สมชาย" จะกลายเป็น "สมMale" · เก็บรายการไว้ 1 วินาที เพื่อไม่ต้องสร้างใหม่ทุกข้อความ
  TLD = { t: 0, k: '', a: [] },
  tlData = () => {
    const n = Date.now();
    let k = '';
    try {
      k = [D.users, D.news, D.tk, D.inv, D.log].map(x => (x || []).length).join() + (U ? U.id : '');
    } catch (x) {}
    if (k == TLD.k && n - TLD.t < 1000) return TLD.a;
    TLD.k = k;
    const s = new Set(),
      add = v => {
        if (typeof v != 'string') return;
        v = v.trim();
        if (v.length > 1 && THR.test(v) && !ENK.has(v)) s.add(v);
      };
    try {
      (D.users || []).forEach(u => add(u.name));
      const S = D.set || {};
      [S.name, S.addr, S.payee].forEach(add);
      (D.news || []).forEach(x => [x.title, x.body, x.by].forEach(add));
      (D.tk || []).forEach(x => [x.name, x.title, x.body, x.reply, x.rby].forEach(add));
      (D.inv || []).forEach(i => add(i.xn));
      (D.log || []).forEach(l => add(l.by));
    } catch (x) {}
    TLD.t = n;
    TLD.a = [...s].sort((a, b) => b.length - a.length).slice(0, 6000);
    return TLD.a;
  },
  tl = t => {
    if (!THR.test(t)) return t;
    // กันข้อมูลผู้ใช้ไว้ก่อน (แทนด้วยอักขระพิเศษ) แปลส่วนที่เหลือ แล้วค่อยใส่กลับ
    const keep = [];
    for (const d of tlData())
      if (t.includes(d)) {
        t = t.split(d).join(String.fromCharCode(0xe000 + keep.length));
        keep.push(d);
        if (keep.length > 6000) break;
      }
    for (const [a, b] of ENm) if (t.includes(a)) t = t.split(a).join(b);
    if (keep.length) t = t.replace(/[\ue000-\uf8ff]/g, c => keep[c.charCodeAt(0) - 0xe000] ?? c);
    return t
      .replace(/\byou(?=[A-Z\u0E00-\u0E7F])/g, '')
      .replace(/\bAccount (SCB|KBank|KTB|BBL|BAY|TTB|GSB)\b/g, '$1 account')
      .replace(/^(\d+) Floor$/, (m, n) => n + (n == '1' ? ' floor' : ' floors'))
      .replace(/^(\d+) Vacant$/, '$1 vacant')
      .replace(/(\d+) Room\b/g, '$1 rooms')
      .replace(/\bmax (\d+) image\b/g, 'max $1 images')
      .replace(
        /\b1 (bills|persons|times|days|items|invoices|units|rooms)\b/g,
        (m, a) => '1 ' + a.slice(0, -1)
      );
  },
  tlN = n => {
    if (LANG != 'en') return;
    if (n.nodeType == 3) {
      const v = tl(n.nodeValue);
      if (v !== n.nodeValue) n.nodeValue = v;
    } else if (n.nodeType == 1 && n.tagName != 'SCRIPT' && n.tagName != 'STYLE') {
      ['placeholder', 'title', 'alt', 'aria-label'].forEach(a => {
        if (n.hasAttribute(a)) {
          const o = n.getAttribute(a),
            v = tl(o);
          if (v !== o) n.setAttribute(a, v);
        }
      });
      n.childNodes.forEach(tlN);
    }
  };

/* 04_i18n_apply_prefs.js — ใช้ภาษา/ธีม/ค่าตั้งส่วนตัวกับหน้าเว็บ (applyPf, setPf)
   (แยกมาจาก script.js บรรทัด 657-681; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
new MutationObserver(l => {
  if (LANG != 'en') return;
  l.forEach(m => (m.type == 'characterData' ? tlN(m.target) : m.addedNodes.forEach(tlN)));
}).observe(document.body, {
  childList: true,
  subtree: true,
  characterData: true,
});
const applyPf = u => {
  const p = (u && u.pf) || PF;
  LANG = p.lang || 'th';
  document.documentElement.dataset.theme = THEME;
  document.documentElement.lang = LANG;
};

function setPf(k, v) {
  if (k == 'theme') {
    applyTheme(v);
    return;
  }
  const snap = snapForm();
  if (U) {
    U.pf = Object.assign({}, U.pf || PF, { [k]: v });
    PF = U.pf;
    save();
  } else PF = Object.assign({}, PF, { [k]: v });
  try {
    localStorage.setItem('ttm_pf', JSON.stringify(PF));
  } catch (x) {}
  applyPf(U);
  R();
  restoreForm(snap);
}

/* 05_supabase_config.js — ค่าเชื่อมต่อ Supabase (SB_CFG, SBON)
   (แยกมาจาก script.js บรรทัด 682-689; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
// ================= ตั้งค่าการเชื่อมต่อ Supabase =================
// ใส่ Project URL และ anon public key (Dashboard > Project Settings > API) ถ้าเว้นว่างไว้ เว็บจะทำงานแบบเก็บข้อมูลในเบราว์เซอร์ (โหมดทดลอง)
// หรือกำหนดค่า window.TTM_SB = {url:'https://xxxx.supabase.co', key:'eyJ...'} ในแท็กสคริปต์ก่อนหน้าไฟล์นี้
const SB_CFG = window.TTM_SB || {
    url: 'https://hpliogcnsxtnrvuyykzd.supabase.co',
    key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhwbGlvZ2Nuc3h0bnJ2dXl5a3pkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE2ODEyMTMsImV4cCI6MjEwNzI1NzIxM30.DZSHUiux5-7ZOFAd26rKql7boEC7W7OqVhnmlekXPwo',
  },
  SBON = !!(SB_CFG.url && SB_CFG.key);

/* 06_data_storage_seed.js — ข้อมูลตั้งต้น/โหมดทดลอง และการบันทึกในเบราว์เซอร์
   (แยกมาจาก script.js บรรทัด 690-777; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
const K = window.TTM_PV ? 'ttm_pv_d' : 'ttm2',
  $ = s => document.querySelector(s),
  ROOMS = [];
for (let f = 1; f <= 3; f++) for (let i = 1; i <= 9; i++) ROOMS.push(f * 100 + i);
const seed = () => ({
  set: {
    rent: 3600,
    rate: 8,
    dep: 7600,
    due: 5,
    max: 250,
    pp: '0812345678',
  },
  rooms: ROOMS.map((n, i) => ({
    n,
    m: 1000 + i * 37,
  })),
  users: [
    {
      id: 1,
      name: 'ผู้ดูแลระบบ',
      email: 'admin@ttmansion.local',
      pw: 'admin123',
      role: 'admin',
    },
    ...[
      [101, 'Nattapol Sriwong', 'nattapol'],
      [102, 'Pimchanok Saelim', 'pimchanok'],
      [201, 'Kittisak Chaiya', 'kittisak'],
      [202, 'Waranya Khamla', 'waranya'],
      [301, 'Somchai Boonmee', 'somchai'],
    ].map((x, i) => ({
      id: i + 2,
      name: x[1],
      email: x[2] + '@ttmansion.local',
      pw: '1234',
      role: 'tenant',
      room: x[0],
    })),
  ],
  inv: [],
  log: [],
});
let D;
if (SBON) {
  D = seed();
  Object.assign(D, {
    users: [],
    log: [],
    inv: [],
    tk: [],
    news: [],
    contacts: [],
  });
} else {
  try {
    D = JSON.parse(STO.getItem(K));
  } catch (x) {}
  if (!D) D = seed();
}
D.inv.forEach(i => {
  if (!i.uid) {
    const u = D.users.find(x => x.room == i.room && x.role == 'tenant');
    if (u) i.uid = u.id;
  }
});
if (!SBON && !D.users.some(u => u.role == 'owner'))
  D.users.push({
    id: 99,
    name: 'เจ้าของหอพัก',
    email: 'owner@ttmansion.local',
    pw: 'owner123',
    role: 'owner',
  });
D.users.forEach(u => {
  if (u.role == 'tenant' && !u.cs) u.cs = u.id > 1e12 ? u.id : Date.now();
});
D.tk = D.tk || [];
D.news = D.news || [];
let save = () => {
  if (SBON) return sbSync();
  try {
    STO.setItem(K, JSON.stringify(D));
  } catch (x) {
    alert('พื้นที่จัดเก็บเต็ม');
  }
};

/* 07_helpers_billing.js — ตัวช่วยคำนวณ: ค่าปรับ วันครบกำหนด สถานะบิล ยอดรวม รูปแบบตัวเลข
   (แยกมาจาก script.js บรรทัด 778-827; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
const e = s => String(s || '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'),
  fm = n => Number(n).toLocaleString(LOCF()),
  sd = d => {
    const p = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Bangkok',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    })
      .format(d)
      .split('-')
      .map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  },
  // วันครบกำหนดของบิล: ใช้วันที่ที่บันทึกไว้ตอนออกบิล (i.dd) ถ้ามี
  // เปลี่ยน "วันครบกำหนด" ในตั้งค่าแล้ว มีผลกับบิลใหม่เท่านั้น บิลเก่าไม่เลื่อนตาม
  due = i => {
    if (i.dd) {
      const [a, b, c] = String(i.dd).split('-').map(Number);
      return new Date(a, b - 1, c);
    }
    const [y, m] = i.per.split('-').map(Number);
    return new Date(y, m, D.set.due);
  },
  late = (i, d = new Date()) => Math.round((sd(d) - due(i)) / 864e5),
  fine = (i, d) => {
    const n = late(i, d);
    return n > 0 ? Math.min(D.set.max, n * (D.set.fpd || 50)) : 0;
  },
  st = i => (i.s == 'unpaid' && late(i) > 5 ? 'over' : i.s),
  SL = {
    unpaid: ['ยังไม่ชำระ', 'r'],
    pending: ['รอตรวจสอบ', 'y'],
    paid: ['ชำระแล้ว', 'g'],
    over: ['ผิดนัดชำระ', 'p'],
  },
  pill = i => `<span class="pl ${SL[st(i)][1]}">${SL[st(i)][0]}</span>`,
  base = i => i.rent + i.el + (i.x || 0),
  // ค่าไฟต่อหน่วยของบิลนั้น (คิดจากยอดที่ออกบิลจริง) เปลี่ยนอัตราในตั้งค่าแล้ว บิลเก่าไม่เปลี่ยนตาม
  brate = i => (i.u > 0 ? Math.round((i.el / i.u) * 100) / 100 : D.set.rate),
  // เงินแรกเข้าของสัญญานั้น (ค่าที่ใช้ตอนเปิดสัญญา) ไม่ใช่ค่าตั้งปัจจุบัน
  udep = u => (u && u.dep != null ? u.dep : D.set.dep),
  // ค่าไฟ = หน่วย × อัตรา ปัดเป็นสตางค์ (กันทศนิยมเพี้ยน เช่น 7.1 × 3)
  elc = n => Math.round(n * D.set.rate * 100) / 100,
  // รอบบิล + ป้าย "บิลย้ายออก" สำหรับบิลสุดท้ายตอนย้ายออก (ค่าไฟอย่างเดียว)
  mlab = i => (typeof mon == 'function' ? mon(i.per) : i.per) + (i.fin ? ' · บิลย้ายออก' : ''),
  tot = i => base(i) + (i.s == 'unpaid' ? fine(i) : i.fine || 0),
  vac = r => !tn(r.n) && !r.st,
  act = r => D.users.find(u => u.room == r && u.role == 'tenant' && !u.out),
  tn = r => (act(r) || {}).name,
  tu = i => D.users.find(u => u.id == i.uid) || act(i.room),
  mine = i => (i.uid ? i.uid == U.id : i.room == U.room),
  dt = d =>
    new Date(d).toLocaleDateString(LOCF(), {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }),
  mon = p => {
    const [y, m] = p.split('-');
    return new Date(y, m - 1).toLocaleDateString(LOCF(), {
      month: 'long',
      year: 'numeric',
    });
  },
  gi = id => D.inv.find(i => i.id == id),
  lg = a => {
    D.log.unshift({
      t: Date.now(),
      by: U.name,
      a,
    });
    D.log = D.log.slice(0, 50);
    if (SBON) sbAudit(a);
  },
  pad = n => String(n).padStart(2, '0');

/* 08_promptpay_qr.js — สร้าง PromptPay QR (EMVCo + CRC16)
   (แยกมาจาก script.js บรรทัด 828-845; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
// ---- PromptPay (EMVCo) ----
const tlv = (t, v) => t + pad(v.length) + v;

function crc(s) {
  let c = 0xffff;
  for (let i = 0; i < s.length; i++) {
    c ^= s.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xffff : (c << 1) & 0xffff;
  }
  return c.toString(16).toUpperCase().padStart(4, '0');
}

function ppay(id, amt) {
  id = id.replace(/\D/g, '');
  const t = id.length == 13 ? tlv('02', id) : tlv('01', '0066' + id.slice(1));
  const d =
    tlv('00', '01') +
    tlv('01', '12') +
    tlv('29', tlv('00', 'A000000677010111') + t) +
    tlv('53', '764') +
    tlv('54', amt.toFixed(2)) +
    tlv('58', 'TH') +
    '6304';
  return d + crc(d);
}

/* 09_state_ui_helpers.js — ตัวแปรสถานะหน้าเว็บ, บทบาท, รอบบิล, toast/dialog/modal
   (แยกมาจาก script.js บรรทัด 846-899; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
// ---- ตรวจความปลอดภัยของรหัสผ่านใหม่ (คืนข้อความเตือน หรือ '' ถ้าใช้ได้) ----
// อย่างน้อย 8 ตัว · มีทั้งตัวอักษรและตัวเลข · ไม่ใช่รหัสที่คาดเดาง่าย · ไม่มีชื่ออีเมลอยู่ในรหัส
const PW_WEAK = [
  'password',
  'password1',
  'passw0rd',
  'qwerty123',
  'qwertyui',
  'abc12345',
  'abcd1234',
  'a1234567',
  '1234abcd',
  'iloveyou1',
  'admin123',
  'admin1234',
  'welcome1',
  'tenant123',
  'test1234',
  'p@ssw0rd',
];
function pwBad(w, email) {
  w = String(w || '');
  if (w.length < 8) return 'รหัสผ่านต้องมีอย่างน้อย 8 ตัว';
  if (!/[A-Za-z\u0E00-\u0E7F]/.test(w) || !/[0-9]/.test(w)) return 'รหัสผ่านต้องมีทั้งตัวอักษรและตัวเลข';
  const lw = w.toLowerCase(),
    me = String(email || '')
      .toLowerCase()
      .split('@')[0];
  if (PW_WEAK.includes(lw) || /^(.)\1+$/.test(w) || (me.length >= 4 && lw.includes(me)))
    return 'รหัสผ่านนี้คาดเดาง่ายเกินไป กรุณาตั้งใหม่';
  return '';
}
// ---- state ----
let U = null,
  P = 'home',
  F = 'all',
  Q = '',
  SLIP = null;
const APP_V = 'v2026.10.16-A',
  RL = { admin: 'ผู้ดูแลระบบ', owner: 'เจ้าของกิจการ', tenant: 'ผู้เช่า' },
  bk = () => {
    try {
      const o = {};
      new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Bangkok',
        hourCycle: 'h23',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
      })
        .formatToParts(new Date())
        .forEach(p => (o[p.type] = +p.value));
      return new Date(o.year, o.month - 1, o.day, o.hour % 24, o.minute, o.second);
    } catch (x) {
      return new Date(Date.now() + (new Date().getTimezoneOffset() + 420) * 6e4);
    }
  },
  padd = (p, k) => {
    const [y, m] = p.split('-').map(Number),
      d = new Date(y, m - 1 + k, 1);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  },
  pcur = () => {
    const n = bk();
    return n.getFullYear() + '-' + String(n.getMonth() + 1).padStart(2, '0');
  },
  // รอบบิลล็อกเมื่อถึงวันที่ 11 ของเดือนถัดไป (เวลาไทย) = เกินวันที่ 10 แล้ว
  plock = p => {
    const [y, m] = p.split('-').map(Number);
    return bk() >= new Date(y, m, 11);
  },
  MAILOK = m => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(m || '').trim()),
  MAILMSG = 'รูปแบบอีเมลไม่ถูกต้อง',
  // เบอร์โทรไทย: ขึ้นต้นด้วย 0 ยาว 9–10 หลัก (เว้นวรรค/ขีดได้) ใช้ตรวจแบบเดียวกันทุกฟอร์ม
  TELOK = t => /^0\d{8,9}$/.test(String(t || '').replace(/[\s-]/g, ''));
const dper = () => {
  const n = bk(),
    d = n.getDate() >= 27 ? n : new Date(n.getFullYear(), n.getMonth() - 1, 1);
  return d.getFullYear() + '-' + pad(d.getMonth() + 1);
};
// หน้ามิเตอร์ & ออกบิล เปิดที่เดือนล่าสุด (เดือนปัจจุบัน) เสมอ
let PER = pcur(),
  PERA = PER; // เดือนที่ระบบเลือกให้อัตโนมัติ (ถ้าผู้ใช้ไม่ได้เลือกเอง จะเลื่อนตามเดือนปัจจุบัน)
try {
  const s = +STO.getItem('ttm_s');
  U = D.users.find(u => u.id == s && !u.out) || null;
  if (U) P = 'x';
} catch (x) {}
const tt = m => {
  const d = document.createElement('div');
  d.className = 'ts';
  d.textContent = m;
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 3000);
};
const av = (u, z = 36) =>
  `<span class="av" style="width:${z}px;height:${z}px;font-size:${z * 0.42}px">${u.av ? `<img src="${u.av}" alt="">` : e((u.name || '?').trim().charAt(0).toUpperCase())}</span>`;
function dg(m, cb) {
  const d = $('#dg');
  d.innerHTML = `<div class="cd"><p style="white-space:pre-line;margin:0 0 16px">${e(m)}</p><div style="display:flex;gap:10px;justify-content:flex-end">${cb ? '<button class="b b2" id="dn">ยกเลิก</button>' : ''}<button class="b" id="dy">${cb ? 'ยืนยัน' : 'ตกลง'}</button></div></div>`;
  d.style.display = 'flex';
  $('#dy').onclick = () => {
    d.style.display = 'none';
    cb && cb();
  };
  if (cb)
    $('#dn').onclick = () => {
      d.style.display = 'none';
    };
}
window.alert = m => dg(String(m));
// แปลงข้อความ error ภาษาอังกฤษจาก Supabase / เบราว์เซอร์ เป็นภาษาไทยที่ผู้ใช้อ่านเข้าใจ
// (ข้อความไทยจากฐานข้อมูลส่งผ่านไปตามเดิม)
function thErr(x) {
  const m = String((x && (x.message || x.error_description || x.error)) || x || '').trim();
  if (/[\u0E00-\u0E7F]/.test(m)) return m;
  const L = [
    [/failed to fetch|networkerror|load failed|network request failed|timeout|timed out/i, 'เชื่อมต่ออินเทอร์เน็ตไม่ได้ กรุณาตรวจสอบสัญญาณแล้วลองใหม่'],
    [/jwt expired|invalid jwt|auth session missing|refresh token|not authenticated|session.*(expired|not found)/i, 'การเข้าสู่ระบบหมดอายุ กรุณาออกจากระบบแล้วเข้าสู่ระบบใหม่'],
    [/only request this after (\d+) seconds?/i, s => 'ขอบ่อยเกินไป กรุณารอ ' + s.match(/(\d+) seconds?/i)[1] + ' วินาทีแล้วลองใหม่'],
    [/email address not authorized|email_address_not_authorized/i, 'ระบบยังส่งอีเมลไปที่อีเมลนี้ไม่ได้ กรุณาติดต่อผู้ดูแลหอพักให้ช่วยตั้งรหัสผ่านใหม่'],
    [/rate limit|too many requests/i, 'ทำรายการบ่อยเกินไป กรุณารอสักครู่แล้วลองใหม่'],
    [/should be different from the old password/i, 'รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านเดิม'],
    [/password should be at least/i, 'รหัสผ่านสั้นเกินไป'],
    [/weak password|pwned|leaked/i, 'รหัสผ่านนี้คาดเดาง่ายหรือเคยรั่วไหล กรุณาตั้งรหัสใหม่'],
    [/user not found|invalid login credentials/i, 'อีเมลหรือรหัสผ่านไม่ถูกต้อง'],
    [/row-level security|permission denied|not allowed|forbidden/i, 'ไม่มีสิทธิ์ทำรายการนี้'],
    [/invoice not found/i, 'ไม่พบบิลนี้ กรุณารีเฟรชหน้าแล้วลองใหม่'],
    [/invoice is not payable/i, 'บิลนี้ชำระแล้วหรือรอตรวจสอบอยู่ กรุณารีเฟรชหน้า'],
    [/payment cannot be edited/i, 'แก้ไขรายการชำระนี้ไม่ได้แล้ว กรุณารีเฟรชหน้า'],
    [/exceeded the maximum allowed size|payload too large|entity too large/i, 'ไฟล์ใหญ่เกินกำหนด กรุณาเลือกไฟล์ที่เล็กลง'],
    [/mime type|not supported/i, 'ชนิดไฟล์นี้ใช้ไม่ได้ กรุณาเลือกรูปภาพ'],
    [/already exists|duplicate key/i, 'ข้อมูลนี้มีอยู่แล้ว กรุณารีเฟรชหน้าแล้วลองใหม่'],
  ];
  for (const [re, t] of L) if (re.test(m)) return typeof t == 'function' ? t(m) : t;
  return m ? 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง (' + m + ')' : 'เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง';
}
const cf = (m, cb) => dg(m, cb);
// ปุ่มย้อนกลับของมือถือ/เบราว์เซอร์: ปิดหน้าต่างที่เปิดอยู่ หรือกลับไปหน้าก่อนหน้าในระบบ
// (เดิมกดย้อนกลับแล้วหลุดออกจากเว็บทันที) · เก็บประวัติเฉพาะตอนล็อกอินแล้ว
const HS = { skip: 0 },
  // หน้าแรกที่เปิดยังไม่มีป้าย → ติดป้ายหน้าปัจจุบันก่อน กดย้อนกลับมาจะได้รู้ว่าเป็นหน้าไหน
  hsTag = () => {
    try {
      if (!(history.state && history.state.ttm)) history.replaceState({ ttm: 1, p: P }, '');
    } catch (_) {}
  },
  hsPush = st => {
    try {
      hsTag();
      history.pushState(Object.assign({ ttm: 1 }, st), '');
    } catch (_) {}
  };
const go = (p, nh) => {
    if (p == 'met' && P != 'met') PER = PERA = pcur(); // กดเข้าเมนู → เดือนล่าสุด
    const from = P;
    if (!nh && U) hsTag();
    P = p;
    document.documentElement.classList.remove('rtq');
    R();
    // บันทึกหน้าที่ไปถึงจริง (ถ้าเมนูนั้นไม่มีสิทธิ์ ระบบจะพาไปหน้าอื่นเอง)
    if (!nh && U && P != from) hsPush({ p: P });
  },
  mo = h => {
    $('#mc').style.maxWidth = '';
    $('#mc').innerHTML = h;
    if (HS.pend) {
      // เพิ่งปิดหน้าต่างแล้วเปิดใหม่ทันที → ใช้ประวัติเดิม ไม่ต้องถอยแล้วเพิ่มใหม่
      clearTimeout(HS.pend);
      HS.pend = 0;
    } else if (U && $('#mo').style.display != 'flex') hsPush({ p: P, m: 1 });
    $('#mo').style.display = 'flex';
  },
  cm = () => {
    $('#mo').style.display = 'none';
    if (history.state && history.state.ttm && history.state.m && !HS.pend)
      HS.pend = setTimeout(() => {
        HS.pend = 0;
        if ($('#mo').style.display == 'flex') return;
        HS.skip = 1;
        history.back();
      }, 0);
  };
window.addEventListener('popstate', ev => {
  if (HS.skip) {
    HS.skip = 0;
    return;
  }
  const dgEl = $('#dg');
  if (dgEl && dgEl.style.display == 'flex') {
    dgEl.style.display = 'none'; // กล่องยืนยัน: ถือว่ากดยกเลิก
    if (U) hsPush({ p: P });
    return;
  }
  if ($('#mo').style.display == 'flex') {
    $('#mo').style.display = 'none';
    return;
  }
  const st = ev.state;
  if (U && st && st.ttm && st.p && st.p != P) go(st.p, 1);
});

/* 10_pages_public_auth.js — หน้าต้อนรับ เข้าสู่ระบบ ลืมรหัสผ่าน ออกจากระบบ
   (แยกมาจาก script.js บรรทัด 900-951; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
// ---- public pages ----
const bgL = c =>
  `<div class="bgL"><div class="orb px" style="--k:40;left:-8%;top:-10%;width:520px;height:520px"><i style="background:radial-gradient(circle,#0e7490cc,transparent 65%)"></i></div><div class="orb px" style="--k:-30;right:-10%;top:20%;width:620px;height:620px"><i style="background:radial-gradient(circle,#3730a3cc,transparent 65%);animation-delay:-4s"></i></div><div class="orb px" style="--k:20;left:30%;bottom:-20%;width:480px;height:480px"><i style="background:radial-gradient(circle,#0891b266,transparent 65%);animation-delay:-8s"></i></div><div class="g3"></div>${c ? '<canvas id="pc"></canvas>' : ''}</div>`;
const kp = () => {
  const N = D.rooms.length,
    occ = D.rooms.filter(r => tn(r.n)).length,
    cur = dper(),
    I = D.inv;
  return {
    N,
    op: Math.round((occ / N) * 100),
    ic: I.filter(i => i.s == 'paid' && i.per == cur).reduce((t, i) => t + tot(i), 0),
    un: I.filter(i => st(i) == 'unpaid').length,
    ov: I.filter(i => st(i) == 'over').length,
  };
};
const scr = id => {
  const x = document.getElementById(id);
  x && x.scrollIntoView({ behavior: 'smooth' });
};
// ข้อมูลหอสำหรับหน้าต้อนรับ: ระบบจริงใช้ public_info() (ห้องว่าง/ติดต่อ/อัตรา) · โหมดทดลองคำนวณจากข้อมูลในเครื่อง
var PUBI = null;
async function pubInfoLoad() {
  if (!SBON || !SBX.cl || window.TTM_PV) return;
  try {
    const { data, error } = await SBX.cl.rpc('public_info');
    if (error || !data) return;
    PUBI = data;
    if (!U && P == 'home') R();
  } catch (_) {}
}
function pinfo() {
  const S = D.set,
    q = PUBI && !window.TTM_PV ? PUBI : null;
  return {
    total: q ? +q.total : D.rooms.filter(r => r.st != 'maint').length,
    free: q ? +q.free : D.rooms.filter(r => vac(r)).length,
    phone: (q ? q.phone : S.tel) || '',
    line: (q ? q.line : S.line) || '',
    rent: +(q ? q.rent : S.rent) || 0,
    due: +(q ? q.due : S.due) || 5,
    fpd: +(q ? q.fpd : S.fpd) || 50,
    max: +(q ? q.max : S.max) || 0,
  };
}
const home0 = () => {
  const K = kp(),
    nm = e(D.set.name || 'T&T Mansion'),
    AD = D.users.find(u => u.role == 'admin') || { name: 'ผู้ดูแลระบบ' },
    OC = D.rooms.filter(r => tn(r.n)).length;
  // หน้าต้อนรับแบบเว็บไซต์ Apple: แถบเมนูบาง · ภาพเต็มจอ · หัวข้อใหญ่ · การ์ดมุมมน
  const feats = [
    ['⌂', 'ห้องพัก', 'จัดการห้อง สถานะ และผู้เช่า'],
    ['▥', 'สัญญาเช่า', 'บันทึกสัญญาและเงินแรกเข้า'],
    ['◔', 'มิเตอร์ไฟฟ้า', 'จดเลขมิเตอร์ คำนวณหน่วยไฟอัตโนมัติ'],
    ['▤', 'ใบแจ้งหนี้', 'ออกบิลทุกห้อง พร้อมค่าปรับอัตโนมัติ'],
    ['฿', 'ชำระเงิน', 'Dynamic PromptPay QR และแนบสลิป'],
    ['☰', 'รายงาน', 'สรุปรายได้และสถานะการชำระเงิน'],
  ];
  const stats = [
    [D.rooms.length, 'ห้องพักที่จัดการในระบบ'],
    ['3', '<span class="ap-pc">กลุ่มผู้ใช้งาน เจ้าของ · ผู้ดูแล · ผู้เช่า</span><span class="ap-mo">กลุ่มผู้ใช้งาน<em><span>เจ้าของ</span><span>ผู้ดูแล</span><span>ผู้เช่า</span></em></span>'],
    ['฿' + D.set.rate, 'ค่าไฟต่อหน่วย คำนวณอัตโนมัติ'],
  ];
  const PIF = pinfo(),
    tel = PIF.phone.replace(/[^0-9+]/g, ''),
    faq = [
      ['ชำระค่าห้องได้ช่องทางไหนบ้าง', 'สแกน QR พร้อมเพย์ในหน้าใบแจ้งหนี้ ยอดเงินขึ้นให้เอง แล้วแนบสลิปในระบบ หรือชำระเป็นเงินสดกับผู้ดูแลหอพัก'],
      ['ต้องจ่ายภายในวันไหน มีค่าปรับไหม', `ชำระภายในวันที่ ${PIF.due} ของเดือน ถ้าเลยกำหนดคิดค่าปรับวันละ ฿${fm(PIF.fpd)}${PIF.max ? ' สูงสุดไม่เกิน ฿' + fm(PIF.max) : ''}`],
      ['ส่งสลิปแล้วต้องทำอะไรต่อ', 'รอผู้ดูแลตรวจสอบ เมื่ออนุมัติแล้วจะได้ใบเสร็จในระบบ ถ้าเชื่อม LINE ไว้จะได้รับแจ้งทาง LINE ด้วย'],
      ['ใบเสร็จตรวจสอบได้ไหมว่าเป็นของจริง', 'ได้ ใบเสร็จทุกใบมี QR สแกนแล้วระบบจะบอกว่าใบเสร็จนี้ออกจากระบบจริงหรือไม่'],
      ['ได้บัญชีเข้าใช้งานจากไหน', 'ผู้ดูแลหอพักสร้างบัญชีให้ตอนทำสัญญาเช่า เข้าสู่ระบบครั้งแรกแล้วควรเปลี่ยนรหัสผ่านใหม่'],
      ['ลืมรหัสผ่านทำอย่างไร', 'กด “ลืมรหัสผ่าน” ที่หน้าเข้าสู่ระบบ ระบบจะส่งลิงก์ตั้งรหัสใหม่ไปที่อีเมล หรือติดต่อผู้ดูแลหอพัก'],
      ['รับแจ้งเตือนทาง LINE ได้ไหม', 'ได้ หลังเข้าสู่ระบบไปที่เมนู LINE แล้วเชื่อมบัญชี จะได้รับแจ้งบิลใหม่ เตือนก่อนครบกำหนด และใบเสร็จ'],
    ];
  const steps = ['ดูใบแจ้งหนี้ของห้องคุณ', 'สแกน QR ยอดขึ้นอัตโนมัติ', 'แนบสลิปโอนเงิน', 'ผู้ดูแลอนุมัติ รับใบเสร็จ'];
  return `<div class="apl">
<header class="ap-nav np"><div class="ap-in">
  <a class="ap-logo" onclick="scrollTo({top:0,behavior:'smooth'})"><img class="lgi" src="${LG}" alt=""><span>T&T MANSION</span></a>
  <nav class="ap-links"><a onclick="scrollTo({top:0,behavior:'smooth'})">หน้าแรก</a><a onclick="scr('hf')">ฟีเจอร์</a><a onclick="scr('hst')">ขั้นตอนชำระเงิน</a><a onclick="scr('hq')">คำถาม</a></nav>
  <div class="ap-tools">${TGL()}<button class="ap-login" onclick="go('login')">เข้าสู่ระบบ</button></div>
</div></header>

<section class="ap-hero">
  <div class="ap-hero-tx">
    <h1>ยินดีต้อนรับสู่<br><em>ระบบชำระค่าบริการของหอพัก</em></h1>
    <p class="ap-sub">ดูบิล จ่ายค่าห้อง และรับใบเสร็จได้ทางออนไลน์</p>
    <div class="ap-cta"><button class="ap-btn" onclick="go('login')">เริ่มใช้งาน</button><a class="ap-more" onclick="scr('hf')">ดูฟีเจอร์ ›</a></div>
    <div class="ap-ck"><span>แจ้งเตือนผ่าน LINE</span><span>ไม่ต้องติดตั้งแอป</span><span>ใช้ได้ทั้งมือถือและคอมพิวเตอร์</span><span>ยอด QR ขึ้นอัตโนมัติ</span></div>
    <div class="ap-dev"><div class="pvw"><div class="pv"><div class="pvb"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i></div><div class="pvx"><div class="pvd"><div class="app"><div class="sb np"><div class="logo" style="margin-bottom:14px"><img class="lgi" src="${LG}" alt=""><div>T&T MANSION<br><small class="ac">PAYMENT SYSTEM</small></div></div>${NVA.map(n => `<div class="nv ${n[0] == 'dash' ? 'on' : ''}"><i>${IC[n[0]] || n[2]}</i><span>${n[1]}</span></div>`).join('')}</div><div class="mn"><div class="top np"><input placeholder="ค้นหาห้อง ผู้เช่า หรือเลขที่บิล (กด Enter)"><span class="me">${av(AD, 36)}<b>${e(AD.name)}</b></span><span class="seg"><span class="${LANG == 'th' ? 'on' : ''}">TH</span><span class="${LANG == 'en' ? 'on' : ''}">EN</span></span><button class="b b2 sm">ออกจากระบบ</button></div>${pg.dash()}</div></div></div></div><span class="pvf">● แดชบอร์ดผู้ดูแลระบบ</span></div>
<div class="ph"><div class="pnt"></div><div class="phs"><div class="phtop"><span class="me">${av(AD, 26)}<b>${e(AD.name)}</b></span><span class="seg"><span class="${LANG == 'th' ? 'on' : ''}">TH</span><span class="${LANG == 'en' ? 'on' : ''}">EN</span></span></div><b class="pht">ภาพรวมการจัดการ</b><div class="po"><div class="phr">${BLD(30)}<div><b>${nm}</b><small>หอพัก · พิษณุโลก</small></div></div><small>${OC}/${K.N} ห้อง</small><b>${K.op}%</b><div class="pb"><i style="width:${K.op}%"></i></div></div><div class="pt2"><div><small>ห้องทั้งหมด</small><b>${K.N}</b></div><div><small>รายได้เดือนนี้</small><b>฿${fm(K.ic)}</b></div><div><small>ยังไม่ชำระ</small><b>${K.un}</b></div><div><small>ผิดนัดชำระ</small><b>${K.ov}</b></div></div></div><div class="pnb">${NVA.map(n => `<span class="${n[0] == 'dash' ? 'on' : ''}"><i>${IC[n[0]] || n[2]}</i>${n[1]}</span>`).join('')}</div></div></div>
  </div>
</section>

<section class="ap-sec ap-stats">
  <div class="ap-in">
    <h2 class="ap-r">ข้อมูลหอพัก</h2>
    <div class="ap-who ap-r"><small>รองรับผู้ใช้งาน 3 กลุ่ม</small><div><span>${IC.rooms} เจ้าของหอพัก</span><span>${IC.set} ผู้ดูแลระบบ</span><span>${PI} ผู้เช่า</span></div></div>
    <div class="ap-st">${stats.map(x => `<div class="ap-r"><b>${x[0]}</b><small>${x[1]}</small></div>`).join('')}</div>
    <p class="ap-note">ตัวเลขอ้างอิงจากการตั้งค่าของหอพัก ${e(D.set.name || 'T&T Mansion')}</p>
  </div>
</section>

<section class="ap-sec ap-feat" id="hf">
  <div class="ap-in">
    <h2 class="ap-r">ระบบนี้ใช้ทำอะไรได้บ้าง</h2>
    <div class="ap-grid">${feats.map(f => `<div class="ap-tile ap-r"><i>${IG[f[0]] || f[0]}</i><b>${f[1]}</b><small>${f[2]}</small></div>`).join('')}</div>
  </div>
</section>

<section class="ap-sec ap-vac">
  <div class="ap-in">
    <div class="ap-vbox ap-r">
      <div class="ap-vl">
        <span class="ap-live"><i></i>ข้อมูลล่าสุดจากระบบ</span>
        <h2>ห้องว่างตอนนี้</h2>
        <p>สนใจเข้าพัก สอบถามหรือนัดดูห้องกับผู้ดูแลหอพักได้เลย</p>
        <div class="ap-vbtn">${tel ? `<a class="ap-btn" href="tel:${e(tel)}">โทร ${e(PIF.phone)}</a>` : ''}</div>
      </div>
      <div class="ap-vr">
        <div class="ap-ring" style="--v:${PIF.total ? Math.round((PIF.free / PIF.total) * 100) : 0}"><b>${PIF.free}</b><small>ห้องว่าง</small></div>
        <small>จากทั้งหมด ${PIF.total} ห้อง${PIF.rent ? ' · ค่าเช่า ฿' + fm(PIF.rent) + '/เดือน' : ''}</small>
      </div>
    </div>
  </div>
</section>

<section class="ap-sec ap-steps" id="hst">
  <div class="ap-in">
    <h2 class="ap-r">วิธีจ่ายค่าห้อง</h2>
    <ol class="ap-ol">${steps.map((t, i) => `<li class="ap-r"><b>${i + 1}</b><span>${t}</span></li>`).join('')}</ol>
    <div class="ap-cta ap-cta2 ap-r"><div class="ap-pill"><span class="ap-ptx"><b>มีบัญชีแล้ว?</b> เข้าสู่ระบบเพื่อดูบิลและจ่ายค่าห้อง</span><button class="ap-btn ap-go" onclick="go('login')">เริ่มใช้งาน<i aria-hidden="true">→</i></button></div><a class="ap-qlink" onclick="scr('hq')">มีคำถาม? ดูคำถามที่พบบ่อย</a></div>
  </div>
</section>

<section class="ap-sec ap-faq" id="hq">
  <div class="ap-in">
    <h2 class="ap-r">คำถามที่พบบ่อย</h2>
    <p class="ap-fsub ap-r">เรื่องที่ผู้เช่าถามกันบ่อย กดที่คำถามเพื่อดูคำตอบ</p>
    <div class="ap-fq">
      <div class="ap-qs ap-r">${faq.map((q, i) => `<details class="ap-q"><summary><em>${String(i + 1).padStart(2, '0')}</em><span>${q[0]}</span><i aria-hidden="true"></i></summary><div class="ap-qa"><p>${q[1]}</p></div></details>`).join('')}</div>
    </div>
  </div>
</section>

<footer class="ap-foot">
  <div class="ap-in ap-fg">
    <div class="ap-fb"><a class="ap-logo" onclick="scrollTo({top:0,behavior:'smooth'})"><img class="lgi" src="${LG}" alt=""><span>T&T MANSION</span></a><small>ระบบชำระค่าบริการของหอพัก ${nm}</small></div>
    <div class="ap-fc"><b>เมนู</b><a onclick="scrollTo({top:0,behavior:'smooth'})">หน้าแรก</a><a onclick="scr('hf')">ฟีเจอร์</a><a onclick="scr('hst')">ขั้นตอนชำระเงิน</a><a onclick="scr('hq')">คำถามที่พบบ่อย</a></div>
    <div class="ap-fc"><b>ติดต่อหอพัก</b>${tel ? `<a href="tel:${e(tel)}">โทร ${e(PIF.phone)}</a>` : ''}<a onclick="go('login')">เข้าสู่ระบบ</a></div>
  </div>
  <div class="ap-in ap-fcopy">© ${new Date().getFullYear()} T&T Mansion Payment System · ${APP_V}</div>
</footer>
</div>`;

};
const home = () => {
  if (PUBD) {
    try {
      return withPub(home0);
    } catch (x) {
      console.error(x);
      PUBD = null;
    }
  }
  return home0();
};
let LP = 0;
function lp() {
  cancelAnimationFrame(LP);
  const el = $('#lp'),
    cv = $('#pc');
  if (!el || !cv) return;
  const x = cv.getContext('2d'),
    N = innerWidth < 700 ? 28 : 60;
  let W, H;
  const ps = [];
  const sz = () => {
    W = cv.width = innerWidth;
    H = cv.height = innerHeight;
  };
  sz();
  window.onresize = sz;
  for (let i = 0; i < N; i++)
    ps.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.8 + 0.4,
      v: Math.random() * 0.35 + 0.08,
      a: Math.random() * 0.6 + 0.2,
    });
  el.onpointermove = e => {
    el.style.setProperty('--mx', ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
    el.style.setProperty('--my', ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
  };
  (function f() {
    if (!$('#pc')) return;
    x.clearRect(0, 0, W, H);
    x.shadowColor = '#ef4444';
    x.shadowBlur = 8;
    for (const p of ps) {
      p.y -= p.v;
      p.x += Math.sin(p.y / 60) * 0.15;
      if (p.y < -5) {
        p.y = H + 5;
        p.x = Math.random() * W;
      }
      x.beginPath();
      x.arc(p.x, p.y, p.r, 0, 7);
      x.fillStyle = 'rgba(239,68,68,' + p.a + ')';
      x.fill();
    }
    LP = requestAnimationFrame(f);
  })();
}
const fld = (id, l, ic, t = 'text', x = '') =>
  `<label>${l}</label><div class="fi"><i>${IG[ic] || ic}</i><input id="${id}" type="${t}" ${t == 'password' ? 'style="padding-right:64px"' : ''} ${x}>${t == 'password' ? `<u onclick="tg('${id}',this)">แสดง</u>` : ''}</div>`;
const tg = (id, b) => {
    const el = $('#' + id);
    el.type = el.type == 'password' ? 'text' : 'password';
    b.textContent = el.type == 'password' ? 'แสดง' : 'ซ่อน';
  },
  fl = (m, p) => {
    $('#em').value = m;
    $('#pw').value = p;
  };
const auth = (t, s, h, l, lk, lq) =>
  `${bgL(0)}${TGL('fx-tr')}<div class="wrap au"><div class="al"><div class="rings px" style="--k:14"><i class="r1"><b></b></i><i class="r2"><b></b></i></div><div class="logo"><img class="lgi" src="${LG}" alt=""> T&T MANSION</div><h1 class="gt">${t}</h1><p class="mu">${s}</p></div><div class="cd gc">${P == 'forgot' ? '' : '<div class="tabs"><span class="' + (P == 'login' ? 'on' : '') + '" onclick="go(\'login\')">เข้าสู่ระบบ</span></div>'}${h}<p style="text-align:center;margin:18px 0 0" class="mu">${l} <b class="ac" style="cursor:pointer" onclick="go('${lq}')">${lk}</b></p></div></div>`;
const login = () =>
  auth(
    'ยินดีต้อนรับ',
    'เข้าสู่ระบบเพื่อตรวจสอบบิลและสถานะการชำระเงินของห้องพัก',
    `<div class="ah"><span class="ib">${IC.lock}</span><div><h2>เข้าสู่ระบบ</h2><small class="mu">สำหรับผู้เช่าและผู้ดูแล</small></div><b class="ac bk" onclick="go('home')">‹ หน้าหลัก</b></div>${fld('em', 'อีเมล', '✉', 'email', `autocomplete="username" placeholder="name@example.com"`)}${fld('pw', 'รหัสผ่าน', '🔑', 'password', `autocomplete="current-password" placeholder="••••••••" onkeydown="if(event.key=='Enter')dl()"`)}<div style="text-align:right;margin:-6px 0 12px"><span class="ac" style="cursor:pointer;font-size:13px" onclick="go('forgot')">ลืมรหัสผ่าน?</span></div><button class="b go" style="width:100%" onclick="dl()">เข้าสู่ระบบ →</button>${typeof pvLoginBox == 'function' && (window.TTM_PV || SBON) ? pvLoginBox() : `<div class="dm"><small class="mu">ทดลองใช้งาน</small><span><button class="b b2 sm" onclick="fl('admin@ttmansion.local','admin123')">ผู้ดูแล</button> <button class="b b2 sm" onclick="fl('owner@ttmansion.local','owner123')">เจ้าของ</button> <button class="b b2 sm" onclick="fl('nattapol@ttmansion.local','1234')">ผู้เช่า</button></span></div>`}`,
    'ยังไม่มีบัญชี? ติดต่อผู้ดูแลหอพักเพื่อขอสร้างบัญชี',
    '',
    'login'
  );
function dl() {
  const u = D.users.find(
    u => u.email == $('#em').value.trim().toLowerCase() && u.pw == $('#pw').value
  );
  if (!u) return alert('อีเมลหรือรหัสผ่านไม่ถูกต้อง');
  if (u.out && !D.inv.some(i => i.uid == u.id && i.s != 'paid'))
    return alert('บัญชีนี้ย้ายออกแล้ว กรุณาติดต่อผู้ดูแล');
  enter(u, 0, 1);
}
function enter(u, pg2, how) {
  U = u;
  applyPf(u);
  P = pg2 || 'x';
  try {
    STO.setItem('ttm_s', u.id);
  } catch (x) {}
  R();
  if (how) tt('✓ เข้าสู่ระบบสำเร็จ · ' + (RL[u.role] || '') + ' ' + u.name);
}
function genPw() {
  const c = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  // สุ่มจนได้รหัสที่มีทั้งตัวอักษรและตัวเลข (ผ่านเกณฑ์ pwBad)
  do {
    s = '';
    const a = new Uint32Array(8);
    crypto.getRandomValues(a);
    for (const v of a) s += c[v % c.length];
  } while (pwBad(s));
  return s;
}
const forgot = () =>
  SBON
    ? forgotSB()
    : auth(
        'ลืมรหัสผ่าน',
        'ยืนยันตัวตนด้วยอีเมลและเบอร์โทรที่ลงทะเบียนไว้ แล้วตั้งรหัสผ่านใหม่',
        `<div class="ah"><span class="ib">${IC.key}</span><div><h2>ตั้งรหัสผ่านใหม่</h2><small class="mu">ใช้ได้เมื่อบัญชีมีเบอร์โทร</small></div><b class="ac bk" onclick="go('login')">‹ กลับ</b></div>${fld('em', 'อีเมล', '✉', 'email')}${fld('rt', 'เบอร์โทรที่ลงทะเบียน', '☎', 'tel')}${fld('pw', 'รหัสผ่านใหม่ (อย่างน้อย 8 ตัว)', '🔑', 'password')}${fld('pw2', 'ยืนยันรหัสผ่านใหม่', '🔑', 'password')}<button class="b go" style="width:100%" onclick="fp()">ตั้งรหัสผ่านใหม่ →</button><div class="note">หากบัญชียังไม่มีเบอร์โทร (เช่น ผู้ดูแลระบบ) ให้ติดต่อผู้ดูแลเพื่อรีเซ็ตรหัสผ่านให้</div>`,
        'จำรหัสผ่านได้แล้ว?',
        'เข้าสู่ระบบ',
        'login'
      );
function fp() {
  const m = $('#em').value.trim().toLowerCase(),
    t = $('#rt').value.replace(/\D/g, ''),
    w = $('#pw').value,
    u = D.users.find(x => x.email == m);
  if (!m || !t || !w) return alert('กรอกข้อมูลให้ครบ');
  if (!u || !u.tel) return alert('ไม่พบบัญชี หรือบัญชีนี้ยังไม่มีเบอร์โทร กรุณาติดต่อผู้ดูแลระบบ');
  if (u.tel.replace(/\D/g, '') != t) return alert('เบอร์โทรไม่ตรงกับที่ลงทะเบียนไว้');
  if (u.out) return alert('บัญชีนี้ย้ายออกแล้ว กรุณาติดต่อผู้ดูแล');
  if (pwBad(w, m)) return alert(pwBad(w, m));
  if (w != $('#pw2').value) return alert('ยืนยันรหัสผ่านไม่ตรงกัน');
  u.pw = w;
  save();
  go('login');
  tt('✓ ตั้งรหัสผ่านใหม่สำเร็จ กรุณาเข้าสู่ระบบ');
}
function lof(r, err) {
  // ตัวกันเหนียว: ถ้าวาดหน้าต้อนรับไม่สำเร็จ ให้ล้างเซสชันแล้วโหลดหน้าแรกใหม่
  try {
    Object.keys(localStorage)
      .filter(k => /^sb-.*-auth-token/.test(k) || k == 'ttm_s')
      .forEach(k => localStorage.removeItem(k));
  } catch (x) {}
  try {
    sessionStorage.setItem('ttm_lo', r || '1');
  } catch (x) {}
  try {
    console.error('logout render failed:', err);
  } catch (x) {}
  location.replace(location.pathname + location.search);
}
function lok() {
  return !document.querySelector('#app > .app');
}
function lout(r) {
  let bad = null;
  try {
    R();
  } catch (x) {
    bad = x;
    PUBD = null;
    try {
      R();
      bad = null;
    } catch (y) {
      bad = y;
    }
  }
  if (bad || !lok()) return lof(r, bad);
  try {
    tt('✓ ออกจากระบบสำเร็จ' + (r ? ' · ' + RL[r] : ''));
  } catch (x) {}
  setTimeout(() => {
    if (!U && !lok()) lof(r, 'late re-render');
  }, 1500);
}
// ปุ่มออกจากระบบ: ถามยืนยันก่อน กันกดพลาดแล้วหลุดออกทันที
function askOut() {
  cf('ต้องการออกจากระบบใช่หรือไม่?', () => out());
  const y = $('#dy');
  if (y) y.textContent = 'ออกจากระบบ';
}
function out() {
  const r = U && U.role;
  U = null;
  P = 'home';
  try {
    STO.removeItem('ttm_s');
  } catch (x) {}
  lout(r);
}

/* 11_admin_payments_report.js — ผู้ดูแล: ตารางบิล อนุมัติ/ปฏิเสธสลิป รับเงินสด รายงาน
   (แยกมาจาก script.js บรรทัด 952-987; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
// ---- admin pages ----
const FL = [
  ['all', 'ทั้งหมด'],
  ['paid', 'ชำระแล้ว'],
  ['pending', 'รอตรวจสอบ'],
  ['unpaid', 'ยังไม่ชำระ'],
  ['over', 'ผิดนัดชำระ'],
];
const flt = () =>
  `<div class="fl">${FL.map(f => `<button class="b ${F == f[0] ? '' : 'b2'}" onclick="F='${f[0]}';R()">${f[1]}</button>`).join('')}</div>`;
// แสดงทีละ 150 รายการ (ข้อมูลหลายปีจะได้ไม่ช้า) · เปลี่ยนตัวกรอง/คำค้น แล้วเริ่มนับใหม่
let TBN = 150,
  TBK = '';
function tbl() {
  const ro = U && U.role == 'owner',
    q = Q.toLowerCase(),
    l = D.inv
      .filter(
        i =>
          (F == 'all' || st(i) == F) &&
          (!q || (i.id + i.room + ((tu(i) || {}).name || '')).toLowerCase().includes(q))
      )
      .sort((a, b) => b.per.localeCompare(a.per) || a.room - b.room);
  if (TBK != F + '|' + Q) {
    TBK = F + '|' + Q;
    TBN = 150;
  }
  const more = l.length - TBN;
  return `<div class="sc"><table><tr><th>เลขที่</th><th>ห้อง</th><th>ผู้เช่า</th><th>รอบบิล</th><th>ยอดสุทธิ</th><th>ครบกำหนด</th><th>วิธีชำระ</th><th>สถานะ</th><th></th></tr>${
    l
      .slice(0, TBN)
      .map(i => {
        const s = st(i);
        return `<tr><td>${i.id}</td><td>${i.room}</td><td>${e((tu(i) || {}).name)}</td><td>${mlab(i)}</td><td>฿${fm(tot(i))}</td><td>${dt(due(i))}</td><td>${i.mt == 'qr' ? 'QR' : i.mt == 'cash' ? 'เงินสด' : '-'}</td><td>${pill(i)}</td><td>${s == 'pending' ? `${i.slip ? `<button class="b b2 sm" onclick="vs('${i.id}')">สลิป</button> ` : ''}${ro ? '' : `<button class="b sm" onclick="ap('${i.id}',1)">อนุมัติ</button> <button class="b b2 sm" onclick="ap('${i.id}',0)">ปฏิเสธ</button>`}` : s == 'paid' ? `${ro && i.slip ? `<button class="b b2 sm" onclick="vs('${i.id}')">สลิป</button> ` : ''}<button class="b b2 sm" onclick="rc('${i.id}')">ใบเสร็จ</button>` : `<button class="b b2 sm" onclick="vi('${i.id}')">ใบแจ้งหนี้</button>${ro ? '' : ` <button class="b b2 sm" onclick="cs('${i.id}')">รับเงินสด (เคาน์เตอร์)</button>`}`}</td></tr>`;
      })
      .join('') || '<tr><td colspan=9 class=mu>ยังไม่มีรายการ</td></tr>'
  }</table></div>${more > 0 ? `<div style="text-align:center;margin-top:12px"><button class="b b2 sm" onclick="TBN+=150;R()">แสดงเพิ่ม (เหลืออีก ${more} รายการ)</button></div>` : ''}`;
}
function ap(id, y) {
  const i = gi(id);
  // กันกดซ้ำ: ทำได้เฉพาะรายการที่ยังรอตรวจสอบ
  if (!i || i.s != 'pending') return;
  if (y) {
    i.s = 'paid';
    i.paid = Date.now();
    i.rc = nrc();
    lg('อนุมัติ ' + id);
    save();
    R();
    return;
  }
  mo(
    `<h3>ปฏิเสธสลิป ${id}</h3><small class="mu">ผู้เช่าจะเห็นเหตุผลนี้ในหน้าใบแจ้งหนี้ แล้วส่งสลิปใหม่ได้</small><label>เหตุผล</label><select id="rj_s"><option value="">เลือกเหตุผล</option><option>ยอดเงินไม่ตรงกับใบแจ้งหนี้</option><option>สลิปไม่ชัดเจน อ่านข้อมูลไม่ได้</option><option>สลิปไม่ใช่ของรายการนี้หรือเป็นสลิปซ้ำ</option><option>ไม่พบยอดเงินเข้าบัญชี</option><option>อื่นๆ</option></select><label>รายละเอียดเพิ่มเติม (ไม่บังคับ)</label><input id="rj_t" maxlength="120"><div style="display:flex;gap:8px;margin-top:12px"><button class="b" onclick="apr('${id}')">ยืนยันปฏิเสธ</button><button class="b b2" onclick="cm()">ยกเลิก</button></div>`
  );
}
function apr(id) {
  const i = gi(id),
    a = $('#rj_s').value,
    t = $('#rj_t').value.trim();
  if (!a) return alert('เลือกเหตุผลที่ปฏิเสธ');
  if (!i || i.s != 'pending') return cm();
  const rs = a + (t ? ' · ' + t : '');
  i._rjr = rs;
  i.rj = rs;
  i.s = 'unpaid';
  i.fine = 0;
  delete i.slip;
  delete i.mt;
  lg('ปฏิเสธ ' + id + ' (' + rs + ')');
  save();
  cm();
  R();
}
function cs(id) {
  const i = gi(id);
  if (!i || i.s == 'paid') return;
  cf('ยืนยันรับเงินสดห้อง ' + i.room + ' ยอด ฿' + fm(tot(i)) + '?', () => {
    if (i.s == 'paid') return;
    i.fine = fine(i);
    i.mt = 'cash';
    i.sub = Date.now();
    i.s = 'paid';
    i.paid = Date.now();
    i.rc = nrc();
    lg('รับเงินสด ' + id);
    save();
    R();
  });
}
const bar = (l, t, w, c) =>
    `<div class="bd"><small class="mu">${l}</small><b style="color:${c}">${t}</b></div><div class="pb"><i style="width:${w}%;background:${c}"></i></div>`,
  dn = p =>
    `<svg viewBox="0 0 100 100" style="width:110px;height:110px"><circle cx="50" cy="50" r="40" fill="none" stroke="#fee2e2" stroke-width="10"/><circle cx="50" cy="50" r="40" fill="none" stroke="#dc2626" stroke-width="10" stroke-linecap="${p ? 'round' : 'butt'}" stroke-dasharray="${p * 2.513} 251.3" transform="rotate(-90 50 50)"/><text x="50" y="56" text-anchor="middle" font-size="20" font-weight="700" fill="#1f2937">${p}%</text></svg>`,
  ms = p => {
    const [y, m] = p.split('-');
    return new Date(y, m - 1).toLocaleDateString(LOCF(), { month: 'short', year: 'numeric' });
  },
  lc = (v, l, c, big, nm) => {
    const W = 600,
      H = big ? 200 : 70,
      pl = big ? 70 : 4,
      pb = big ? 26 : 4,
      pt = 8,
      mx = Math.max(...v, 1),
      n = v.length,
      x = i => pl + (W - pl - 10) * (n > 1 ? i / (n - 1) : 0.5),
      y = a => pt + (H - pt - pb) * (1 - a / mx),
      pts = v.map((a, i) => x(i) + ',' + y(a)),
      id = 'g' + c.slice(1),
      area =
        'M' +
        x(0) +
        ',' +
        (H - pb) +
        ' L' +
        pts.join(' L') +
        ' L' +
        x(n - 1) +
        ',' +
        (H - pb) +
        'Z';
    return `${big ? `<div class="cw" data-v='${JSON.stringify(v)}' data-l='${JSON.stringify(l)}' data-c="${c}" data-n="${nm}">` : ''}<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".25"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs>${big ? [0, 0.5, 1].map(t => `<line x1="${pl}" x2="${W - 10}" y1="${y(mx * t)}" y2="${y(mx * t)}" stroke="#f3dcdc"/><text x="${pl - 8}" y="${y(mx * t) + 4}" text-anchor="end" font-size="11" fill="#9ca3af">฿${fm(Math.round(mx * t))}</text>`).join('') : ''}${big ? v.map((a, i) => `<line x1="${x(i)}" x2="${x(i)}" y1="${pt}" y2="${H - pb}" stroke="#f3dcdc" stroke-dasharray="3 4"/>`).join('') : ''}<path d="${area}" fill="url(#${id})"/><polyline points="${pts.join(' ')}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/>${big ? v.map((a, i) => `<circle cx="${x(i)}" cy="${y(a)}" r="4" fill="#fff" stroke="${c}" stroke-width="2"/><text x="${x(i)}" y="${H - 6}" text-anchor="${i == n - 1 && n > 1 ? 'end' : 'middle'}" font-size="11" fill="#6b7280">${l[i]}</text>`).join('') : ''}${big ? `<line class="hv" x1="0" x2="0" y1="${pt}" y2="${H - pb}" stroke="${c}" stroke-dasharray="4 4" opacity="0"/><circle class="hd" r="6" fill="${c}" stroke="#fff" stroke-width="2" opacity="0"/>` : ''}</svg>${big ? '<div class="tp"></div></div>' : ''}`;
  };
// กราฟแท่งรายรับ (แดชบอร์ด): แท่งเดือนล่าสุดสีเต็ม เดือนก่อนหน้าสีจาง มียอดบนแท่งและชื่อเดือนใต้แท่ง
const bc = (v, l) => {
  const W = 300,
    H = 150,
    pt = 18,
    pb = 22,
    n = v.length,
    mx = Math.max(...v, 1),
    bw = (W / n) * 0.56,
    cx = i => (W / n) * (i + 0.5),
    hh = a => (H - pt - pb) * (a / mx),
    k = a =>
      a >= 1e3
        ? (a / 1e3).toFixed(a >= 1e4 ? 0 : 1).replace(/\.0$/, '') + 'k'
        : String(Math.round(a));
  return `<svg class="bch" viewBox="0 0 ${W} ${H}" role="img" aria-label="รายรับ 6 เดือน" style="width:100%;height:auto;display:block;color:var(--ac)"><line x1="0" x2="${W}" y1="${H - pb}" y2="${H - pb}" stroke="currentColor" stroke-opacity=".18"/>${v
    .map((a, i) => {
      const h = Math.max(a ? 3 : 0, hh(a)),
        y = H - pb - h,
        on = i == n - 1;
      return `<rect x="${cx(i) - bw / 2}" y="${y}" width="${bw}" height="${h}" rx="4" fill="currentColor" fill-opacity="${on ? 1 : 0.32}"><title>${l[i]}: ฿${fm(a)}</title></rect>${a ? `<text x="${cx(i)}" y="${y - 5}" text-anchor="middle" font-size="10.5" font-weight="${on ? 700 : 500}" fill="currentColor">${k(a)}</text>` : ''}<text x="${cx(i)}" y="${H - 6}" text-anchor="middle" font-size="10" fill="var(--mu)">${l[i]}</text>`;
    })
    .join('')}</svg>`;
};
let RQ = '',
  RV = 0,
  TT = 'in',
  TQ = '',
  TS = '',
  RP = 'all';
const PN = () => e(D.set.name || 'T&T Mansion'),
  hdr = (ic, t, sub, act) =>
    `<div class="hd2">${ic == '▦' ? BLD(48) : `<i class="ci" style="width:44px;height:44px;font-size:20px">${ic}</i>`}<div style="flex:1"><h2>${t}</h2><p class="mu" style="margin:2px 0 6px">${sub}</p><span class="pchip">▦ ${PN()}</span></div>${act || ''}</div>`,
  dn3 = (parts, c) => {
    const t = parts.reduce((a, x) => a + x[0], 0) || 1;
    let off = 0;
    return `<svg viewBox="0 0 100 100" style="width:150px;height:150px"><circle cx="50" cy="50" r="40" fill="none" stroke="#fee2e2" stroke-width="14"/>${parts
      .map(x => {
        const l = (x[0] / t) * 251.3,
          z = `<circle cx="50" cy="50" r="40" fill="none" stroke="${x[1]}" stroke-width="14" stroke-dasharray="${l} 251.3" stroke-dashoffset="${-off}" transform="rotate(-90 50 50)"/>`;
        off += l;
        return z;
      })
      .join(
        ''
      )}<text x="50" y="55" text-anchor="middle" font-size="11" font-weight="700" fill="#1f2937">฿${fm(c)}</text></svg>`;
  };
function mnu(ev, el) {
  const m = el._m || el.querySelector('.mdd'),
    o = m.classList.contains('open');
  el._m = m;
  document.querySelectorAll('.mdd.open').forEach(x => x.classList.remove('open'));
  if (!o) {
    document.body.appendChild(m);
    const b = el.getBoundingClientRect();
    m.style.top = Math.min(b.bottom + 4, innerHeight - 170) + 'px';
    m.style.left = Math.max(8, b.right - 165) + 'px';
    m.classList.add('open');
  }
}
document.addEventListener('click', ev => {
  if (!ev.target.closest('.mm'))
    document.querySelectorAll('.mdd.open').forEach(x => x.classList.remove('open'));
});
// ตารางบิลที่ชำระแล้วในรายงาน: แสดงทีละ 150 รายการ (ตอนพิมพ์แสดงครบทุกรายการ)
let RPN = 150,
  RPK = '';
function repPrint() {
  const n = RPN;
  RPN = 1e9;
  R();
  document.body.classList.add('pr');
  print();
  setTimeout(() => {
    document.body.classList.remove('pr');
    RPN = n;
    R();
  }, 600);
}
function repTop() {
  const cur = dper(),
    I = D.inv,
    y = cur.slice(0, 4),
    d3 = new Date(+y, +cur.slice(5) - 3, 1),
    m3 = d3.getFullYear() + '-' + pad(d3.getMonth() + 1),
    ok = i =>
      RP == 'all' || (RP == 'cur' ? i.per == cur : RP == 'yr' ? i.per.startsWith(y) : i.per >= m3),
    P = I.filter(i => i.s == 'paid' && ok(i)).sort((a, b) => (b.paid || 0) - (a.paid || 0)),
    _rk = RPK != RP && ((RPK = RP), (RPN = 150)),
    sm = (a, f) => a.reduce((t, i) => t + f(i), 0),
    T = sm(P, tot),
    rt = sm(P, i => i.rent),
    el = sm(P, i => i.el),
    ot = T - rt - el,
    A = D.users.filter(u => u.role == 'tenant' && !u.out && u.room),
    am = A.length
      ? A.reduce((t, u) => t + (Date.now() - (u.cs || u.id)) / (30.4 * 864e5), 0) / A.length
      : 0,
    dy = P.filter(i => i.paid).map(i => ({
      i,
      d: Math.round((sd(new Date(i.paid)) - due(i)) / 864e5),
    })),
    lt = dy.filter(x => x.d > 0),
    on = dy.length ? Math.round(((dy.length - lt.length) / dy.length) * 100) : 0,
    al = lt.length ? lt.reduce((t, x) => t + x.d, 0) / lt.length : 0,
    bR = {};
  P.forEach(i => (bR[i.room] = (bR[i.room] || 0) + tot(i)));
  const tp = Object.entries(bR)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5),
    tx = tp[0] ? tp[0][1] : 1,
    lr = {};
  lt.forEach(x => (lr[x.i.room] = lr[x.i.room] || []).push(x.d));
  const ls = Object.entries(lr)
      .sort((a, b) => b[1].length - a[1].length)
      .slice(0, 5),
    pc = v => (T ? Math.round((v / T) * 100) : 0),
    sel = [
      ['all', 'ทั้งหมด'],
      ['cur', 'รอบบิลปัจจุบัน'],
      ['3m', 'ย้อนหลัง 3 เดือน'],
      ['yr', 'ปีนี้'],
    ];
  return (
    hdr('☰', 'รายงานรายรับ', 'สรุปรายรับที่ชำระแล้วในช่วงเวลาที่เลือก พิมพ์เป็น PDF หรือส่งออก CSV') +
    `<div class="cd" style="display:flex;gap:14px;align-items:flex-end;flex-wrap:wrap"><div><label>ช่วงเวลา</label><select onchange="RP=this.value;R()" style="margin-bottom:0;min-width:200px">${sel.map(x => `<option value="${x[0]}" ${RP == x[0] ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></div><span style="flex:1"></span><button class="b b2 np" onclick="xc()">ส่งออก CSV</button><button class="b np" onclick="repPrint()">พิมพ์ / PDF</button></div>
<div class="s4c"><div class="cd" style="background:#fff1f1"><small class="mu">รายรับรวม</small><div class="k ac">฿${fm(T)}</div></div><div class="cd"><small class="mu">ใบที่ชำระแล้ว</small><div class="k">${P.length}</div></div><div class="cd"><small class="mu">จำนวนรอบบิล</small><div class="k">${new Set(P.map(i => i.per)).size}</div></div><div class="cd"><small class="mu">ระยะเช่าเฉลี่ย</small><div class="k">${am.toFixed(1)} <small class="mu">เดือน</small></div></div></div>
<div class="cd"><h3>รายรับตามประเภท</h3><div style="display:flex;gap:24px;align-items:center;flex-wrap:wrap;margin-top:12px"><div>${dn3(
      [
        [rt, '#dc2626'],
        [el, '#f59e0b'],
        [ot, '#9ca3af'],
      ],
      T
    )}</div><div style="flex:1;min-width:240px">${bar('ค่าเช่า ' + pc(rt) + '%', '฿' + fm(rt), pc(rt), '#dc2626')}${bar('ค่าไฟ ' + pc(el) + '%', '฿' + fm(el), pc(el), '#f59e0b')}${bar('อื่นๆ / ค่าปรับ ' + pc(ot) + '%', '฿' + fm(ot), pc(ot), '#9ca3af')}</div></div></div>
<div class="s4c"><div class="cd"><small class="mu">เฉลี่ยต่อบิล</small><div class="k">฿${fm(P.length ? Math.round(T / P.length) : 0)}</div></div><div class="cd tl2"><small class="mu">จ่ายตรงเวลา</small><div class="k" style="color:#15803d">${on}%</div><small class="mu">ช้าเฉลี่ย ${al.toFixed(1)} วัน</small></div><div class="cd tl3"><small class="mu">หน่วยไฟที่เรียกเก็บ</small><div class="k" style="color:#a16207">${fm(sm(P, i => i.u))} <small>หน่วย</small></div></div><div class="cd tl4"><small class="mu">ค่าปรับที่เก็บได้</small><div class="k" style="color:#b91c1c">฿${fm(sm(P, i => i.fine || 0))}</div></div></div>
<div class="dg2"><div class="cd"><h3 style="margin-bottom:12px">ห้องรายรับสูงสุด</h3>${tp.map((x, k) => bar(k + 1 + '  ห้อง ' + x[0], '฿' + fm(x[1]), Math.round((x[1] / tx) * 100), '#dc2626')).join('') || '<small class="mu">ยังไม่มีข้อมูล</small>'}</div><div class="cd"><h3 style="margin-bottom:12px">ห้องที่จ่ายช้า</h3>${ls.map(x => `<div class="bd"><span><b>ห้อง ${x[0]}</b><br><small class="mu">${e(tn(+x[0]) || '-')}</small></span><span style="text-align:right"><b style="color:#dc2626">${x[1].length} ครั้ง</b><br><small class="mu">ช้าเฉลี่ย ${(x[1].reduce((a, b) => a + b, 0) / x[1].length).toFixed(0)} วัน</small></span></div>`).join('') || '<small class="mu">ไม่มีห้องที่จ่ายช้า</small>'}</div></div>
<div class="cd sc" style="margin-top:14px"><h3 style="margin-bottom:10px">ใบเรียกเก็บเงินที่ชำระแล้ว</h3><table><tr><th>ชำระเมื่อ</th><th>ห้อง</th><th>ผู้เช่า</th><th>รอบบิล</th><th>จำนวนเงิน</th><th></th></tr>${P.slice(0, RPN).map(i => `<tr><td>${i.paid ? dt(i.paid) : '-'}</td><td>ห้อง ${i.room}</td><td>${e((tu(i) || {}).name)}</td><td>${mlab(i)}</td><td><b>฿${fm(tot(i))}</b></td><td><button class="b b2 sm" onclick="rc('${i.id}')">ใบเสร็จ</button></td></tr>`).join('') || '<tr><td colspan=6 class=mu>ยังไม่มีรายการ</td></tr>'}</table>${P.length > RPN ? `<div class="np" style="text-align:center;margin-top:12px"><button class="b b2 sm" onclick="RPN+=150;R()">แสดงเพิ่ม (เหลืออีก ${P.length - RPN} รายการ)</button></div>` : ''}</div>`
  );
}

/* 12_admin_pages_forms.js — ผู้ดูแล: หน้าต่างๆ (pg), ตั้งค่า ห้อง ผู้เช่า แก้บิล ค่าใช้จ่ายเพิ่ม
   (แยกมาจาก script.js บรรทัด 988-1070; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
const pg = {
  dash() {
    const I = D.inv,
      N = D.rooms.length,
      occ = D.rooms.filter(r => tn(r.n)).length,
      mt = D.rooms.filter(r => r.st == 'maint' && !tn(r.n)).length,
      bz = D.rooms.filter(r => r.st == 'busy' && !tn(r.n)).length,
      fr = N - occ - mt - bz,
      op = Math.round((occ / N) * 100),
      cur = dper(),
      [cy, cmo] = cur.split('-').map(Number),
      pp = (d => d.getFullYear() + '-' + pad(d.getMonth() + 1))(new Date(cy, cmo - 2, 1)),
      pd = i => i.s == 'paid',
      sm = (a, f) => a.reduce((t, i) => t + f(i), 0),
      inc = q =>
        sm(
          I.filter(i => pd(i) && i.per == q),
          tot
        ),
      C = I.filter(i => i.per == cur),
      cp = C.filter(pd).length,
      rate = C.length ? Math.round((cp / C.length) * 100) : 0,
      un = I.filter(i => st(i) == 'unpaid').length,
      ov = I.filter(i => st(i) == 'over').length,
      ic = inc(cur),
      ip = inc(pp),
      yr = sm(
        I.filter(i => pd(i) && i.per.startsWith(String(cy))),
        tot
      ),
      dlt = ip ? Math.round(((ic - ip) / ip) * 100) : 0,
      ps = [5, 4, 3, 2, 1, 0].map(k => {
        const d = new Date(cy, cmo - 1 - k, 1);
        return d.getFullYear() + '-' + pad(d.getMonth() + 1);
      }),
      age = [0, 0, 0];
    I.filter(i => !pd(i)).forEach(i => {
      const n = late(i);
      age[n > 60 ? 2 : n > 30 ? 1 : 0]++;
    });
    const am = Math.max(...age, 1),
      pc = I.filter(i => pd(i) && i.per == cur),
      rt = sm(pc, i => i.rent),
      el = sm(pc, i => i.el),
      ot = ic - rt - el,
      g = {};
    // รวมยอดตามตัวผู้เช่า (ไม่ใช่ตามชื่อ ชื่อซ้ำกันจะได้ไม่ถูกรวมเป็นคนเดียว)
    I.filter(pd).forEach(i => {
      const u = tu(i),
        k = u ? 'u' + u.id : '-';
      g[k] = g[k] || [u ? u.name + (u.room ? ' (ห้อง ' + u.room + ')' : '') : '-', 0];
      g[k][1] += tot(i);
    });
    const tp = Object.values(g)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5),
      tm = tp[0] ? tp[0][1] : 1,
      rc2 = [...I].sort((a, b) => (b.iss || 0) - (a.iss || 0)).slice(0, 6),
      nm = e(D.set.name || 'T&T Mansion'),
      w = (v, m) => (m ? Math.round((v / m) * 100) : 0),
      cs = k => C.filter(i => st(i) == k).length;
    return `<h2>ภาพรวมการจัดการ</h2><p class="mu">ภาพรวมการชำระค่าบริการของ ${nm}</p>
<div class="cd" style="margin:18px 0;max-width:520px"><div style="display:flex;gap:12px;align-items:center">${BLD(46)}<div style="flex:1"><b>${nm}</b><br><small class="mu">หอพัก · พิษณุโลก</small></div><span class="pl g">มีผู้เช่า</span></div><div class="bd mu" style="margin-top:12px"><span>${occ}/${N} ห้อง</span><b class="ac">${op}%</b></div><div class="pb"><i style="width:${op}%"></i></div><div class="bd"><b class="ac">฿${fm(D.set.rent)}<small class="mu">/เดือน</small></b><b class="ac" style="cursor:pointer" onclick="go('rooms')">ดูรายละเอียด ›</b></div></div>
<div class="dg3"><div class="cd sq"><div><small class="mu">ห้องทั้งหมด</small><div class="k">${N}</div><small class="mu">${fr} ว่าง</small></div><div><small class="mu">รายได้เดือนนี้</small><div class="k">฿${fm(ic)}</div><small class="mu">${cp} ใบเรียกเก็บชำระแล้ว</small></div><div><small class="mu">ยังไม่ชำระ</small><div class="k">${un}</div><small class="mu">ใบเรียกเก็บที่ออก</small></div><div class="hot"><small class="mu">ผิดนัดชำระ</small><div class="k" style="color:#dc2626">${ov}</div><small style="color:#dc2626">ต้องดำเนินการ</small></div></div>
<div class="cd" style="text-align:center">${dn(op)}<b style="display:block;margin-bottom:10px">อัตราการเข้าพัก</b>${[
      ['มีผู้เช่า', occ, '#dc2626'],
      ['ไม่ว่าง', bz, '#f59e0b'],
      ['ปิดปรับปรุง', mt, '#9ca3af'],
      ['ว่าง', fr, '#e5e7eb'],
    ]
      .map(
        x =>
          `<div class="bd" style="font-size:13px"><span><i class="dt" style="background:${x[2]}"></i> ${x[0]}</span><b>${x[1]}</b></div>`
      )
      .join('')}</div>
<div class="cd live"><div class="ch"><b>สรุปการเก็บเงิน</b><span class="pl g live-dot" title="อัปเดตอัตโนมัติ"></span></div><div class="mt3"><div><small>เก็บเงิน</small><b>${rate}%</b></div><div><small>ค้างชำระ</small><b>${un + ov} ใบ</b></div><div><small>รายรับเดือนนี้</small><b>฿${fm(ic)}</b></div></div><small class="mu">รายรับ 6 เดือนล่าสุด (บาท)</small>${bc(
      ps.map(inc),
      ps.map(q => ms(q).split(' ')[0])
    )}</div></div>
<div class="ch" style="justify-content:flex-start;gap:12px;margin:28px 0 12px"><i class="ci">▥</i><div><h3>กราฟและสถิติ</h3><small class="mu">ข้อมูลจากใบเรียกเก็บเงินและห้องพักทั้งหมด</small></div></div>
<div class="dg3b"><div class="cd"><small class="mu">เดือนที่แล้ว</small><div class="k">฿${fm(ip)}</div></div><div class="cd"><small class="mu">รวมทั้งปี</small><div class="k">฿${fm(yr)}</div></div><div class="cd"><small class="mu">เทียบเดือนก่อน</small><div class="k" style="color:${dlt < 0 ? '#dc2626' : '#16a34a'}">${dlt > 0 ? '+' : ''}${dlt}%</div></div></div>
<div class="dg3b"><div class="cd" style="text-align:center"><h3 style="text-align:left;margin-bottom:10px">เก็บเงินเดือนนี้</h3>${dn(rate)}<br><small class="mu">${cp}/${C.length} ใบที่ชำระแล้ว</small></div>
<div class="cd"><h3 style="margin-bottom:12px">อายุหนี้ค้างชำระ</h3>${[
      ['0–30 วัน', '#f59e0b'],
      ['31–60 วัน', '#ea580c'],
      ['60+ วัน', '#b91c1c'],
    ]
      .map((x, k) => bar(x[0], age[k], w(age[k], am), x[1]))
      .join('')}</div>
<div class="cd"><h3 style="margin-bottom:12px">รายได้ตามประเภท</h3>${bar('ค่าเช่า', '฿' + fm(rt), w(rt, ic), '#dc2626')}${bar('ค่าไฟ', '฿' + fm(el), w(el, ic), '#f59e0b')}${bar('อื่นๆ / ค่าปรับ', '฿' + fm(ot), w(ot, ic), '#9ca3af')}</div></div>
<div class="dg2"><div class="cd"><h3 style="margin-bottom:12px">ผู้เช่าที่ชำระสูงสุด</h3>${tp.map((x, k) => bar(k + 1 + '  ' + e(x[0]), '฿' + fm(x[1]), w(x[1], tm), '#dc2626')).join('') || '<small class="mu">ยังไม่มีข้อมูล</small>'}</div>
<div class="cd"><h3 style="margin-bottom:12px">รอบบิล ${mon(cur)}</h3><div class="mt3" style="grid-template-columns:1fr 1fr"><div><small>ชำระแล้ว</small><b>${cs('paid')}</b></div><div><small>รอตรวจสอบ</small><b>${cs('pending')}</b></div><div><small>ยังไม่ชำระ</small><b>${cs('unpaid')}</b></div><div><small>ผิดนัดชำระ</small><b>${cs('over')}</b></div></div></div></div>
<div class="dg2"><div class="cd"><h3 style="margin-bottom:8px">รายรับ 6 เดือนล่าสุด</h3>${lc(ps.map(inc), ps.map(ms), '#dc2626', 1, 'รายรับ')}</div><div class="cd"><h3 style="margin-bottom:8px">รายรับค่าไฟ 6 เดือนล่าสุด</h3>${lc(
      ps.map(q =>
        sm(
          I.filter(i => pd(i) && i.per == q),
          i => i.el
        )
      ),
      ps.map(ms),
      '#f59e0b',
      1,
      'ค่าไฟ'
    )}</div></div>
<div class="ch" style="margin:22px 0 4px"><h3>ใบเรียกเก็บเงินล่าสุด</h3><b class="ac" style="cursor:pointer" onclick="go('${U && U.role == 'owner' ? 'rep' : 'pay'}')">ดูทั้งหมด ›</b></div><div class="ri">${rc2.map(i => `<div class="cd" onclick="${U && U.role != 'tenant' && i.slip ? 'vsl' : 'vi'}('${i.id}')" style="cursor:pointer;display:flex;gap:12px;align-items:center;padding:16px"><span class="dy">${due(i).getDate()}</span><div style="flex:1;line-height:1.7"><b>${mlab(i)}</b> <span class="rch">ห้อง ${i.room}</span><br><small class="mu">${e((tu(i) || {}).name)}</small><br>${pill(i)}</div><b>฿${fm(tot(i))}</b></div>`).join('') || '<div class="cd mu">ยังไม่มีใบเรียกเก็บเงิน</div>'}</div>
<div class="row" style="flex-wrap:wrap;margin-top:14px"><div class="cd" style="flex:2;min-width:300px"><div style="display:flex;justify-content:space-between"><div><h3>สถานะห้องพัก</h3><small class="mu">คลิกห้องเพื่อแก้ไขข้อมูล</small></div><b class="ac" style="cursor:pointer" onclick="go('rooms')">ดูทั้งหมด ›</b></div><br>${rg()}</div>
<div class="cd" style="flex:1;min-width:240px"><h3>เมนูที่ใช้บ่อย</h3><br>${U && U.role == 'owner' ? `<div class="cd nv rok" style="margin-bottom:10px" onclick="goSlips('all')">สลิปโอนเงินของผู้เช่า</div><div class="cd nv rok" style="margin-bottom:10px" onclick="goSlips('paid')">ใบเสร็จรับเงินของผู้เช่า</div><div class="cd nv rok" onclick="go('rep')">รายงานสรุปรายได้</div>` : `<div class="cd nv" style="margin-bottom:10px" onclick="go('met')">บันทึกเลขมิเตอร์</div><div class="cd nv" style="margin-bottom:10px" onclick="go('met')">ออกใบแจ้งหนี้</div><div class="cd nv" onclick="F='pending';go('pay')">ตรวจสอบสลิป</div>`}</div></div>
<div class="cd" style="margin-top:14px"><h3>ใบแจ้งหนี้ประจำเดือน</h3><small class="mu">ค่าเช่า ฿${fm(D.set.rent)} + ค่าไฟ ฿${D.set.rate}/หน่วย</small>${flt()}${tbl()}</div>`;
  },
  rooms() {
    const S = D.set,
      q = RQ.trim().toLowerCase(),
      ro = U.role == 'owner',
      N = D.rooms.length,
      fr = D.rooms.filter(vac).length,
      card = r => {
        const t = act(r.n),
          s = t
            ? ['มีผู้เช่า', 'g']
            : r.st == 'busy'
              ? ['ไม่ว่าง', 'p']
              : r.st == 'maint'
                ? ['ปิดปรับปรุง', 'r']
                : ['ว่าง', 'y'];
        return `<div class="rc2"><div class="rh2"><i class="ci">⌂</i><div style="flex:1"><b>ห้อง ${r.n}</b> <span class="pl ${s[1]}">${s[0]}</span><br><small class="mu">ห้องปรับอากาศ</small></div></div><div class="bd"><small class="mu">ค่าเช่าต่อเดือน</small><b>฿${fm(S.rent)}</b></div><div class="bd"><small class="mu">เลขมิเตอร์ล่าสุด</small><b>${r.m}</b></div><div class="bd"><small class="mu">ผู้เช่าปัจจุบัน</small><span class="tn2">${t ? av(t, 22) + e(t.name) : '-'}</span></div><button class="b b2 rmb" onclick="rm(${r.n})">จัดการห้อง →</button></div>`;
      },
      fls = [1, 2, 3]
        .map(f => {
          const rs = D.rooms.filter(
            r =>
              Math.floor(r.n / 100) == f &&
              (!RV || vac(r)) &&
              (!q || String(r.n).includes(q) || (tn(r.n) || '').toLowerCase().includes(q))
          );
          return rs.length
            ? `<div class="fh" style="margin-top:18px"><b>ชั้น ${f}</b><span class="pl g">${rs.length} ห้อง</span></div><div class="rgc">${rs.map(card).join('')}</div>`
            : '';
        })
        .join('');
    return (
      hdr('▦', PN(), `${S.addr ? e(S.addr) + ' · ' : ''}฿${fm(S.rent)} / เดือน`) +
      `<div class="dg2"><div class="cd"><div class="ch"><div class="fh"><i class="ci">⚙</i><div><b>ตั้งค่าหอพัก</b><br><small class="mu">กฎการเรียกเก็บค่าบริการของหอพัก</small></div></div><span class="pl g ${ro || window.TTM_PV ? '' : 'ptr'}" ${ro || window.TTM_PV ? '' : `onclick="go('set')"`}>ตั้งค่าแล้ว ✓</span></div><div class="tb2" style="margin-top:12px"><span class="tg">แอร์ทุกห้อง</span><span class="tg">ค่าน้ำฟรี</span><span class="tg">฿${S.rate}/หน่วย</span><span class="tg">ครบกำหนดวันที่ ${S.due}</span><span class="tg">ค่าปรับสูงสุด ฿${S.max}</span></div></div>
<div class="cd"><div class="ch"><div class="fh"><i class="ci">฿</i><div><b>ข้อมูลการชำระเงิน</b><br><small class="mu">พร้อมเพย์สำหรับใบเรียกเก็บเงิน</small></div></div><span class="pl g">ตั้งค่าแล้ว ✓</span></div><p class="mu" style="margin:12px 0 0;font-size:13px">PromptPay: <b>${e(S.pp || '-')}</b>${S.payee ? ' (' + e(S.payee) + ')' : ''}<br>สร้าง QR ตามยอดสุทธิของใบแจ้งหนี้อัตโนมัติ</p></div></div>
<div class="ch" style="margin:24px 0 12px"><h3>อาคารและห้อง</h3><div class="tb2"><input placeholder="ค้นหาห้อง / ผู้เช่า..." value="${e(RQ)}" onchange="RQ=this.value;R()">${ro ? '' : `<button class="b b2 sm" onclick="go('ten')">ผู้เช่าทั้งหมด</button>`}</div></div>
<div class="cd"><div class="ch"><div class="fh"><i class="ci">▦</i><b>อาคาร</b><span class="pl g">3 ชั้น</span><span class="pl g">${N} ห้อง</span><span class="pl y">${fr} ว่าง</span></div><button class="b b2 sm" onclick="RV=${RV ? 0 : 1};R()">${RV ? '✓ ' : ''}เฉพาะห้องว่าง</button></div>${fls || '<p class="mu">ไม่พบห้อง</p>'}</div>`
    );
  },
  ten() {
    const T = D.users.filter(u => u.role == 'tenant'),
      inn = T.filter(u => !u.out),
      outn = T.filter(u => u.out),
      od = new Set(D.inv.filter(i => i.s == 'unpaid' && late(i) > 0).map(i => (tu(i) || {}).id)),
      soon = inn.filter(u => u.ce && u.ce > Date.now() && u.ce - Date.now() < 60 * 864e5).length,
      q = TQ.trim().toLowerCase(),
      L = (TT == 'in' ? inn : outn)
        .filter(
          u =>
            (!q || (u.name + u.email + (u.tel || '') + (u.room || '')).toLowerCase().includes(q)) &&
            (!TS || (TS == 'od' ? od.has(u.id) : TS == 'nl' ? !lnOn(u._uid) : !u.room))
        )
        .sort((a, b) => (a.room || 0) - (b.room || 0));
    return (
      hdr(PI, 'ผู้เช่า', `${T.length} ราย`, `<button class="b" onclick="at0()">+ เพิ่มผู้เช่า</button>`) +
      `<div class="s4c">${[
        [inn.length, 'ใช้งาน', '#dc2626'],
        [od.size, 'ค้างชำระ', '#ef4444'],
        [soon, 'ใกล้หมดสัญญา (60 วัน)', '#f59e0b'],
        [outn.length, 'อดีตผู้เช่า', '#6b7280'],
      ]
        .map(
          x =>
            `<div class="cd"><div class="k" style="color:${x[2]}">${x[0]}</div><small class="mu">${x[1]}</small></div>`
        )
        .join('')}</div>
<div class="tabs" style="max-width:320px"><span class="${TT == 'in' ? 'on' : ''}" onclick="TT='in';R()">ปัจจุบัน (${inn.length})</span><span class="${TT == 'in' ? '' : 'on'}" onclick="TT='out';R()">อดีต (${outn.length})</span></div>
<div class="tb2" style="margin:14px 0"><input type="search" enterkeyhint="search" placeholder="ค้นหาผู้เช่า..." value="${e(TQ)}" onchange="TQ=this.value;R()" style="min-width:260px"><select onchange="TS=this.value;R()"><option value="">สถานะ: ทั้งหมด</option><option value="od" ${TS == 'od' ? 'selected' : ''}>ค้างชำระ</option><option value="nr" ${TS == 'nr' ? 'selected' : ''}>รอจัดห้อง</option>${SBX.cl ? `<option value="nl" ${TS == 'nl' ? 'selected' : ''}>ยังไม่เชื่อม LINE</option>` : ''}</select></div>
<div class="cd sc" style="padding:8px 18px"><table><tr><th>ผู้เช่า</th><th>ที่ตั้ง</th><th>ค่าเช่าต่อเดือน</th><th>สัญญา</th><th>เงินแรกเข้า</th><th></th><th></th></tr>${L.map(u => `<tr><td><span class="tc">${av(u, 40)}<span><b>${e(u.name)}</b> ${u.out ? '<span class="pl" style="color:#94a3b8;border-color:#334155;background:#0f172a">ย้ายออกแล้ว</span>' : '<span class="pl g">ใช้งาน</span>'}${SBX.cl && !u.out ? (lnOn(u._uid) ? ' <span class="pl g" title="ได้รับแจ้งเตือนบิลทาง LINE">เชื่อม LINE แล้ว</span>' : ' <span class="pl y" title="ยังไม่ได้รับแจ้งเตือนทาง LINE">ยังไม่เชื่อม LINE</span>') : ''}<br><small class="mu">${e(u.tel || '-')} · ${e(u.email)}</small></span></span></td><td>${PN()}<br><small class="mu">${u.room ? 'ห้อง ' + u.room + ' · ห้องปรับอากาศ' : '<span class="pl y">รอจัดห้อง</span>'}</small></td><td><b class="ac">฿${fm(D.set.rent)}/เดือน</b></td><td><small class="mu">${dt(u.cs || u.id)} → ${u.ce ? dt(u.ce) : 'ไม่กำหนด'}</small></td><td>฿${fm(udep(u))}</td><td>${u.room ? `<button class="b b2 sm" onclick="rm(${u.room})">ดูห้อง →</button>` : `<button class="b sm" onclick="asr(${u.id})">จัดห้อง</button>`}</td><td><span class="mm" onclick="mnu(event,this)">⋯<span class="mdd"><button onclick="et(${u.id})">แก้ไข</button><button onclick="th(${u.id})">ประวัติชำระ</button>${u.out ? `<button onclick="rv(${u.id})">ย้ายกลับเข้าพัก</button>` : `<button onclick="mv(${u.id})">ย้ายออก</button>`}</span></span></td></tr>`).join('') || '<tr><td colspan=7 class=mu>ไม่มีผู้เช่า</td></tr>'}</table></div>`
    );
  },
  met() {
    const ps = pall();
    if (!ps.includes(PER)) PER = ps[0];
    MK = ps.map(p => p + (plock(p) ? 'L' : 'O')).join();
    const L = plock(PER),
      oc = D.rooms.filter(r => tn(r.n)),
      bn = L
        ? `<div class="note" style="border-color:#f59e0b88">${NI('lock')}รอบ ${mon(PER)} ปิดแล้ว (เกินวันที่ 10 ของเดือนถัดไป) · ดูบิลที่ออกไปแล้วได้อย่างเดียว ไม่สามารถออกบิลย้อนหลัง หรือแก้ไขเลขมิเตอร์/ค่าใช้จ่ายได้</div>`
        : `<div class="note">${NI('ok')}รอบ ${mon(PER)} เปิดอยู่ · ออกบิลและแก้ไขได้ถึงวันที่ 10 ของ${mon(padd(PER, 1))} (23:59 น.)</div>`;
    return `<h2>มิเตอร์ & ออกบิล</h2><p class="mu">จดมิเตอร์วันที่ 27 · ออกบิลวันที่ 28 · ครบกำหนดวันที่ ${D.set.due} ของเดือนถัดไป · ออกบิลย้อนหลังได้ไม่เกินวันที่ 10 ของเดือนถัดไป</p><div class="cd" style="margin-top:14px"><label>รอบบิล</label><select onchange="PER=this.value;R()">${ps.map(p => `<option value="${p}" ${p == PER ? 'selected' : ''}>${plock(p) ? '🔒 ' : '🟢 '}${mon(p)}${plock(p) ? ' (ปิดรอบ)' : ''}</option>`).join('')}</select>${bn}<div class="sc"><table><tr><th>ห้อง</th><th>ผู้เช่า</th><th>เลขก่อนหน้า</th><th>เลขล่าสุด</th><th>หน่วย</th><th>ค่าไฟ</th><th>ค่าใช้จ่ายเพิ่มเติม</th><th>หมายเหตุ</th><th>รวม (ก่อนค่าปรับ)</th></tr>${oc
      .map(r => {
        const x = gi('INV' + PER.replace('-', '') + '-' + r.n);
        return `<tr><td>${r.n}</td><td>${e(tn(r.n))}</td>${x ? `<td>${x.pv} 🔒</td><td>${x.pv + x.u}</td><td>${x.u}</td><td>฿${fm(x.el)}</td><td>${x.x ? '฿' + fm(x.x) : '-'}</td><td>${e(x.xn || '')}</td><td>฿${fm(base(x))} ${x.s == 'unpaid' && !L ? `<button class="b b2 sm" onclick="eb('${x.id}')">แก้ไขบิล</button>` : L ? '🔒' : '✓'}</td>` : L ? `<td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td></td><td class="mu">ไม่ได้ออกบิลรอบนี้</td>` : `<td>${pvOf(r)} 🔒</td><td><input id="m${r.n}" type="number" style="width:110px;margin:0" oninput="lv(${r.n})"></td><td id="u${r.n}">-</td><td id="a${r.n}">-</td><td><input id="x${r.n}" type="number" placeholder="0" style="width:100px;margin:0" oninput="lv(${r.n})"></td><td><input id="xn${r.n}" placeholder="เช่น ค่าซ่อม" style="width:140px;margin:0"></td><td id="t${r.n}">-</td>`}</tr>`;
      })
      .join(
        ''
      )}</table></div>${L ? '' : '<br><button class="b" onclick="iss()">ออกใบแจ้งหนี้</button>'}</div>`;
  },
  pay() {
    return `<h2>รับชำระเงิน</h2><p class="mu">ตรวจสอบสลิป อนุมัติ/ปฏิเสธ และรับเงินสด</p><div class="cd" style="margin-top:14px">${flt()}${tbl()}</div>`;
  },
  rep() {
    const g = {};
    D.inv.forEach(i => {
      const x = (g[i.per] = g[i.per] || { n: 0, t: 0, p: 0, w: 0, u: 0 });
      const v = tot(i);
      x.n++;
      x.t += v;
      i.s == 'paid' ? (x.p += v) : i.s == 'pending' ? (x.w += v) : (x.u += v);
    });
    return `${repTop()}${ch(g)}<div class="cd sc" style="margin-top:14px"><h3 style="margin-bottom:10px">สรุปรายเดือน</h3><table><tr><th>รอบบิล</th><th>จำนวนบิล</th><th>ยอดรวม</th><th>ชำระแล้ว</th><th>รอตรวจสอบ</th><th>ค้างชำระ</th></tr>${
      Object.keys(g)
        .sort()
        .reverse()
        .map(
          k =>
            `<tr><td>${mon(k)}</td><td>${g[k].n}</td><td>฿${fm(g[k].t)}</td><td class="ac">฿${fm(g[k].p)}</td><td>฿${fm(g[k].w)}</td><td>฿${fm(g[k].u)}</td></tr>`
        )
        .join('') || '<tr><td colspan=6 class=mu>ยังไม่มีข้อมูล</td></tr>'
    }</table></div>${U.role == 'owner' ? rcTable() : ''}<div class="cd" style="margin-top:14px"><h3>Audit Log</h3><br>${D.log.map(l => `<div class="bd mu"><span>${e(l.by)} · ${e(l.a)}</span><span>${new Date(l.t).toLocaleString(LOCF())}</span></div>`).join('') || '<span class="mu">ยังไม่มีบันทึก</span>'}</div>`;
  },
  set() {
    const SIM = { rent: ' inputmode="decimal"', rate: ' inputmode="decimal"', dep: ' inputmode="decimal"', max: ' inputmode="decimal"', due: ' inputmode="numeric"', tax: ' inputmode="numeric"', tel: ' type="tel" inputmode="tel"', pp: ' inputmode="tel"', url: ' type="url" inputmode="url"' };
    const s = D.set,
      f = (k, l, u) =>
        `<div class="cd"><label>${l}</label><div style="display:flex;align-items:center;gap:8px"><input id="s_${k}" value="${e(s[k] ?? '')}"${SIM[k] || ''}><small class="mu">${u}</small></div></div>`;
    return `<h2>ตั้งค่าระบบ</h2><p class="mu">แก้ไขกฎการคำนวณค่าบริการ</p><div class="cd" style="margin-top:14px"><h3>กฎการเรียกเก็บเงิน</h3><small class="mu">แก้ไขแล้วกดบันทึก ระบบจะใช้กับใบแจ้งหนี้รอบถัดไป</small><div class="g4 sg" style="grid-template-columns:repeat(3,1fr)">${f('rent', 'ค่าเช่าห้องพัก', 'บาท/เดือน')}${f('rate', 'ค่าไฟฟ้า', 'บาท/หน่วย')}${f('dep', 'เงินแรกเข้า', 'บาท')}${f('due', 'วันครบกำหนดชำระ', 'ของเดือน')}${f('max', 'ค่าปรับสูงสุด', 'บาท')}${f('pp', 'PromptPay (เบอร์/เลข ปชช.)', 'บัญชี SCB')}${f('tax', 'เลขประจำตัวผู้เสียภาษี', '')}${f('name', 'ชื่อหอพัก (บนเอกสาร)', '')}${f('payee', 'ชื่อผู้รับเงิน', '')}${f('tel', 'เบอร์ติดต่อ', '')}${f('addr', 'ที่อยู่', '')}${f('url', 'ลิงก์เว็บระบบ', '')}</div><button class="b" onclick="ss()">บันทึกการตั้งค่า</button></div>`;
  },
};
// ตรวจค่าตั้งระบบก่อนบันทึก (เดิมไม่ตรวจ: ลบช่องค่าเช่าแล้วกดบันทึก ค่าเช่าจะกลายเป็น 0)
function ssCheck() {
  const v = k => $('#s_' + k).value.trim(),
    num = k => (v(k) === '' ? NaN : Number(v(k).replace(/,/g, ''))),
    dg = k => v(k).replace(/[\s-]/g, '');
  if (!(num('rent') > 0)) return 'ค่าเช่าห้องพักต้องเป็นตัวเลขมากกว่า 0';
  if (!(num('rate') > 0)) return 'ค่าไฟฟ้าต่อหน่วยต้องเป็นตัวเลขมากกว่า 0';
  if (!(num('dep') >= 0)) return 'เงินแรกเข้าต้องเป็นตัวเลข 0 ขึ้นไป';
  const d = num('due');
  if (!(Number.isInteger(d) && d >= 1 && d <= 28)) return 'วันครบกำหนดชำระต้องเป็นวันที่ 1–28';
  if (!(num('max') >= 0)) return 'ค่าปรับสูงสุดต้องเป็นตัวเลข 0 ขึ้นไป';
  if (!/^(0\d{9}|\d{13})$/.test(dg('pp')))
    return 'PromptPay ต้องเป็นเบอร์มือถือ 10 หลัก หรือเลขบัตรประชาชน/เลขผู้เสียภาษี 13 หลัก';
  if (dg('tax') && !/^\d{13}$/.test(dg('tax'))) return 'เลขประจำตัวผู้เสียภาษีต้องมี 13 หลัก';
  if (dg('tel') && !TELOK(dg('tel'))) return 'เบอร์ติดต่อไม่ถูกต้อง';
  if (!v('name')) return 'กรุณากรอกชื่อหอพัก';
  if (v('url') && !/^https:\/\/\S+$/.test(v('url'))) return 'ลิงก์เว็บระบบต้องขึ้นต้นด้วย https://';
  ['rent', 'rate', 'dep', 'max'].forEach(k => ($('#s_' + k).value = String(num(k))));
  return '';
}
function ss() {
  const er = ssCheck();
  if (er) return alert(er);
  const s = D.set;
  ['rent', 'rate', 'dep', 'due', 'max'].forEach(k => (s[k] = +$('#s_' + k).value || 0));
  ['pp', 'tax', 'name', 'payee', 'tel', 'addr', 'url'].forEach(
    k => (s[k] = $('#s_' + k).value.trim())
  );
  lg('แก้ไขการตั้งค่า');
  save();
  tt('✓ บันทึกแล้ว');
  R(); // แสดงค่าที่บันทึกแล้ว (ช่องไม่ถือว่ายังแก้ค้าง)
}
function rg() {
  return `<div class="rg">${D.rooms
    .map(r => {
      const n = tn(r.n);
      return `<div class="rm ${n || r.st == 'busy' ? 'o' : r.st == 'maint' ? 'm' : ''}" onclick="rm(${r.n})"><b>${r.n}</b>${n ? e(n) : r.st == 'busy' ? 'ไม่ว่าง' : r.st == 'maint' ? 'ปิดปรับปรุง' : 'ว่าง'}</div>`;
    })
    .join('')}</div>`;
}
function rm(n) {
  if (U.role == 'owner') return;
  const r = D.rooms.find(x => x.n == n),
    t = act(n),
    s = t ? 'busy' : r.st || 'free',
    o = (v, l) => `<option value="${v}" ${s == v ? 'selected' : ''}>${l}</option>`;
  mo(
    `<h3>ห้อง ${n}</h3><label>สถานะห้อง</label><select id="rs">${o('free', 'ว่าง')}${o('busy', t ? 'ไม่ว่าง (มีผู้เช่า)' : 'ไม่ว่าง')}${o('maint', 'ปิดปรับปรุง')}</select><label>เลขมิเตอร์ล่าสุด</label><input id="rmm" type="number" value="${r.m}" ${D.inv.some(i => i.room == n) ? 'disabled' : ''}>${
      t
        ? `<p>${e(t.name)}<br><small class="mu">${e(t.email)}${t.tel ? ' · ' + e(t.tel) : ''}</small></p><small class="mu">เลือก “ว่าง” หรือ “ปิดปรับปรุง” เพื่อย้ายผู้เช่าออกพร้อมเปลี่ยนสถานะห้อง</small><br><br><button class="b" onclick="rsv(${n})">บันทึก</button> <button class="b b2" onclick="et(${t.id})">แก้ไขผู้เช่า</button> <button class="b b2" onclick="mv(${t.id})">ย้ายออก</button>`
        : `<button class="b" onclick="rsv(${n})">บันทึกสถานะ</button>${
            s == 'free'
              ? `${
                  UN().length
                    ? `<hr style="border-color:var(--ln);margin:18px 0"><h3>จัดผู้เช่าที่ลงทะเบียนแล้วเข้าห้องนี้</h3><label>เลือกผู้เช่า</label><select id="as_u">${UN()
                        .map(
                          u =>
                            `<option value="${u.id}">${e(u.name)} · ${e(u.tel || u.email)}</option>`
                        )
                        .join(
                          ''
                        )}</select>${smIn('as_m', n)}<div style="margin-top:10px"><button class="b" onclick="asg(+$('#as_u').value,${n})">จัดเข้าห้อง ${n}</button></div>`
                    : ''
                }<hr style="border-color:var(--ln);margin:18px 0"><h3>เพิ่มผู้เช่าเข้าห้องนี้</h3><small class="mu">สร้างบัญชี (อีเมล + รหัสผ่าน) และเปิดสัญญาเช่าในขั้นตอนเดียว</small><div style="margin-top:10px"><button class="b" onclick="atf(${n})">+ เพิ่มผู้เช่าห้อง ${n}</button></div>`
              : ''
          }`
    } <button class="b b2" onclick="cm()">ปิด</button>`
  );
}
function rsv(n) {
  const r = D.rooms.find(x => x.n == n),
    t = act(n),
    v = $('#rmm').value,
    sv = $('#rs').value,
    li = D.inv.filter(i => i.room == n).sort((a, b) => (a.per < b.per ? 1 : -1))[0];
  if (v !== '' && !/^\d+$/.test(String(v).trim())) return alert('เลขมิเตอร์ต้องเป็นจำนวนเต็ม ไม่ติดลบ');
  if (v !== '' && +v != r.m && li)
    return alert(
      'เลขมิเตอร์ถูกล็อกตามบิลล่าสุดของห้องนี้ (' +
        mon(li.per) +
        ') แก้ได้ที่เมนู มิเตอร์ & ออกบิล > แก้ไขบิล (ก่อนปิดรอบ)'
    );
  const fin = keepM => {
    if (!keepM && v !== '' && +v >= 0) r.m = +v;
    if (!t || sv != 'busy') r.st = sv == 'free' ? '' : sv;
    lg('แก้ไขสถานะห้อง ' + n);
    save();
    cm();
    R();
    tt('✓ บันทึกสถานะห้อง ' + n + ' แล้ว');
  };
  if (t && sv != 'busy')
    return mvo(t.id, () => fin(1), sv == 'maint' ? 'ปิดปรับปรุง · ย้ายผู้เช่าออก' : 'ย้ายผู้เช่าออก');
  fin();
}
function et(id) {
  const u = D.users.find(x => x.id == id),
    fr = D.rooms.filter(r => vac(r) || r.n == u.room);
  mo(
    `<h3>แก้ไขข้อมูลผู้เช่า</h3><label>ชื่อ - นามสกุล</label><input id="f_n" maxlength="80" value="${e(u.name)}"><label>เบอร์โทร</label><input id="f_t" type="tel" inputmode="tel" maxlength="20" value="${e(u.tel || '')}"><label>อีเมล</label><input id="f_e" type="email" inputmode="email" maxlength="100" value="${e(u.email)}"><label>สถานะผู้เช่า</label><select id="f_s"><option value="in" ${u.out ? '' : 'selected'}>ยังอยู่</option><option value="out" ${u.out ? 'selected' : ''}>ย้ายออกแล้ว</option></select><label>ห้องพัก</label><select id="f_r">${u.room ? '' : '<option value="">ยังไม่จัดห้อง</option>'}${fr.map(r => `<option ${r.n == u.room ? 'selected' : ''}>${r.n}</option>`).join('')}</select><label>รหัสผ่านใหม่ (เว้นว่างถ้าไม่เปลี่ยน)</label><input id="f_w" type="password"><button class="b" onclick="eu(${id})">บันทึก</button> <button class="b b2" onclick="cm()">ยกเลิก</button>`
  );
}
function eu(id) {
  const u = D.users.find(x => x.id == id),
    n = $('#f_n').value.trim(),
    // ฐานข้อมูลจริง: อีเมล/รหัสผ่านแก้ที่นี่ไม่ได้ (ช่องถูกซ่อน) ใช้ค่าเดิม
    m = SBON ? u.email : $('#f_e').value.trim().toLowerCase(),
    r = +$('#f_r').value,
    w = SBON ? '' : $('#f_w').value,
    go2 = $('#f_s').value == 'out';
  if (!n || !m) return alert('กรอกชื่อและอีเมล');
  const tel = $('#f_t').value.trim();
  if (tel && !TELOK(tel)) return alert('เบอร์โทรไม่ถูกต้อง');
  if (!MAILOK(m)) return alert(MAILMSG);
  if (D.users.some(x => x.id != id && x.email == m)) return alert('อีเมลนี้ถูกใช้แล้ว');
  if (w && pwBad(w, m)) return alert(pwBad(w, m));
  if (!go2 && r) {
    const o = act(r),
      rr = D.rooms.find(x => x.n == r);
    if (o && o.id != id) return alert('ห้อง ' + r + ' มีผู้เช่าอยู่แล้ว');
    if (rr.st) return alert('ห้อง ' + r + ' ไม่ว่าง/ปิดปรับปรุง กรุณาเปลี่ยนสถานะห้องเป็นว่างก่อน');
  }
  // ข้อมูลทั่วไปบันทึกทันที · การย้ายออก/ย้ายห้อง/จัดห้อง ไปต่อที่หน้าต่างจดเลขมิเตอร์
  Object.assign(u, { name: n, email: m, tel: $('#f_t').value.trim() });
  if (w) u.pw = w;
  const done = () => {
    lg('แก้ไขผู้เช่า ' + n);
    save();
    cm();
    R();
    tt('✓ บันทึกข้อมูลผู้เช่าแล้ว');
  };
  if (go2 && !u.out && u.room)
    return mvo(u.id, (f, room) => {
      lg('แก้ไขผู้เช่า ' + n);
      save();
      cm();
      R();
      tt(mvoMsg(room, f));
    });
  if (go2 && !u.room) u.out = u.out || Date.now();
  if (!go2 && u.out) undoOut(u);
  if (!go2 && u.room && r && r != u.room) {
    save();
    return mvr(u.id, r);
  }
  if (!go2 && !u.room && r) {
    save();
    return asr(u.id, r);
  }
  done();
}
function eb(id) {
  const i = gi(id);
  if (plock(i.per)) return alert(LKM(i.per));
  if (i.s != 'unpaid')
    return alert('บิลนี้รอตรวจสอบหรือชำระแล้ว จึงแก้ไขไม่ได้\n(ถ้าผู้เช่าส่งสลิปผิด ให้ปฏิเสธสลิปก่อน แล้วค่อยแก้ไขบิล)');
  const last = !D.inv.some(k => k.room == i.room && k.per > i.per);
  mo(
    `<h3>แก้ไขบิล ${id}</h3><label>เลขมิเตอร์ก่อนหน้า 🔒</label><input value="${i.pv}" disabled><label>เลขมิเตอร์ล่าสุด</label><input id="eb_m" type="number" value="${i.pv + i.u}" ${last ? '' : 'disabled'}>${last ? '' : '<small class="mu">แก้เลขมิเตอร์ไม่ได้ เพราะออกบิลรอบถัดไปของห้องนี้แล้ว</small>'}<label>ค่าใช้จ่ายเพิ่มเติม (บาท)</label><input id="xa" type="number" value="${i.x || ''}"><label>หมายเหตุ</label><input id="xb" value="${e(i.xn || '')}"><div class="note">แก้ไขได้จนกว่าผู้เช่าจะแจ้งชำระ หรือปิดรอบบิล (เกินวันที่ 10 ของเดือนถัดไป)</div><button class="b" onclick="ebs('${id}')">บันทึก</button> <button class="b b2" onclick="cm()">ยกเลิก</button>`
  );
}
function ebs(id) {
  const i = gi(id);
  if (plock(i.per)) return alert(LKM(i.per));
  if (i.s != 'unpaid') return alert('บิลนี้รอตรวจสอบหรือชำระแล้ว จึงแก้ไขไม่ได้');
  const last = !D.inv.some(k => k.room == i.room && k.per > i.per),
    m = $('#eb_m'),
    xr = $('#xa').value.trim(),
    x = xr === '' ? 0 : Number(xr);
  // ตรวจทุกช่องก่อน แล้วค่อยแก้บิล (เดิมแก้เลขมิเตอร์ไปก่อน แล้วค่อยเจอค่าใช้จ่ายติดลบ บิลค้างครึ่งทาง)
  if (!(x >= 0)) return alert('ค่าใช้จ่ายเพิ่มเติมต้องเป็นตัวเลขและไม่ติดลบ');
  if (last && m && m.value !== '') {
    const v = +m.value;
    if (!Number.isInteger(v) || v < i.pv)
      return alert('เลขมิเตอร์ล่าสุดต้องเป็นจำนวนเต็มและไม่น้อยกว่าเลขก่อนหน้า (' + i.pv + ')');
    const rt = brate(i),
      r = D.rooms.find(x => x.n == i.room);
    i.u = v - i.pv;
    i.el = Math.round(i.u * rt * 100) / 100;
    if (r) r.m = v;
  }
  i.x = x;
  i.xn = $('#xb').value.trim();
  lg('แก้ไขบิล ' + id);
  save();
  cm();
  R();
  tt('✓ แก้ไขบิลแล้ว');
}
function BLD(z) {
  return `<i class="ci" style="width:${z}px;height:${z}px;flex:0 0 auto"><svg viewBox="0 0 24 24" width="${Math.round(z * 0.56)}" height="${Math.round(z * 0.56)}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16"/><path d="M14 10h5a1 1 0 0 1 1 1v10"/><path d="M3 21h18"/><path d="M8 8h2M8 12h2M8 16h2M17 14h.01M17 17h.01"/></svg></i>`;
}

/* 13_public_stats_dashboard.js — ข้อมูลสรุปแดชบอร์ดตัวอย่างหน้าต้อนรับ (public_stats)
   (แยกมาจาก script.js บรรทัด 1071-1082; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
// ---- ข้อมูลสรุปแบบสาธารณะ (ไม่มีชื่อผู้เช่า) สำหรับแดชบอร์ดตัวอย่างหน้าต้อนรับ: โหลดใหม่ทุก 1 ชั่วโมง ----
var PUBD = null,
  PUBT = 0;
function withPub(f) {
  const o = { rooms: D.rooms, users: D.users, inv: D.inv, set: D.set };
  D.rooms = PUBD.rooms;
  D.users = PUBD.users;
  D.inv = PUBD.inv;
  D.set = Object.assign({}, o.set);
  Object.keys(PUBD.set).forEach(k => {
    if (PUBD.set[k] !== undefined) D.set[k] = PUBD.set[k];
  });
  try {
    return f();
  } finally {
    D.rooms = o.rooms;
    D.users = o.users;
    D.inv = o.inv;
    D.set = o.set;
  }
}
function pubBuild(d) {
  const rr = d.rooms || [],
    occ = new Set(rr.filter(r => r.st == 'occ').map(r => +r.n)),
    s = d.set || {};
  return {
    rooms: rr.map(r => ({
      n: +r.n,
      m: 0,
      st: r.st == 'busy' || r.st == 'maint' ? r.st : undefined,
    })),
    users: [...occ].map(n => ({ id: 'p' + n, name: 'ห้อง ' + n, role: 'tenant', room: n })),
    inv: (d.inv || [])
      .filter(v => v && typeof v == 'object' && /^\d{4}-\d{2}$/.test(v.per || '') && +v.room > 0)
      .map(v => ({
        id: v.code,
        room: +v.room,
        uid: 'p' + v.room,
        per: v.per,
        pv: 0,
        u: 0,
        el: +v.el || 0,
        x: +v.x || 0,
        xn: '',
        rent: +v.rent || 0,
        fine: +v.fine || 0,
        s: v.s == 'overdue' ? 'unpaid' : v.s,
        iss: v.iss ? Date.parse(v.iss) : 0,
        paid: v.paid ? Date.parse(v.paid) : undefined,
      })),
    set: {
      rent: +s.rent || undefined,
      rate: +s.rate || undefined,
      dep: +s.dep || undefined,
      due: +s.due || undefined,
      max: +s.max || undefined,
      fpd: +s.fpd || undefined,
      name: s.name || undefined,
    },
  };
}
const PUB_STATS = false; /* ปิดแดชบอร์ดสาธารณะ: หน้าต้อนรับใช้ข้อมูลตัวอย่าง ไม่ดึงข้อมูลจริง (เปิดได้โดยรันไฟล์ 06 แล้วเปลี่ยนเป็น true) */
async function pubLoad(force) {
  if (!PUB_STATS || !SBON || !SBX.cl || U) return;
  if (!force && PUBD && Date.now() - PUBT < 36e5) return;
  try {
    const { data, error } = await SBX.cl.rpc('public_stats');
    if (error || !data) return;
    PUBD = pubBuild(data);
    PUBT = Date.now();
    if (!U && P == 'home') R();
  } catch (x) {}
}
setInterval(() => pubLoad(true), 36e5);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) pubLoad();
});

/* 14_admin_meter_billing.js — ผู้ดูแล: จดมิเตอร์ ล็อกรอบบิล ออกบิล
   (แยกมาจาก script.js บรรทัด 1083-1095; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
function pall() {
  const c = pcur(),
    pv = padd(c, -1),
    ks = D.inv
      .map(i => i.per)
      .filter(Boolean)
      .sort(),
    e0 = ks.length && ks[0] < pv ? ks[0] : pv,
    o = [];
  let p = c,
    n = 0;
  while (p >= e0 && n < 60) {
    o.push(p);
    p = padd(p, -1);
    n++;
  }
  return o;
}
function mbl() {
  document.querySelectorAll('.mn table').forEach(t => {
    const hr = [...t.rows].find(r => r.querySelector('th'));
    if (!hr) return;
    const hs = [...hr.cells].map(c => c.textContent.trim());
    t.classList.add('rt');
    [...t.rows].forEach(r => {
      if (r === hr) {
        r.classList.add('rh');
        return;
      }
      let i = 0;
      [...r.cells].forEach(c => {
        if (c.colSpan > 1) {
          i += c.colSpan;
          return;
        }
        if (hs[i]) c.setAttribute('data-l', hs[i]);
        i++;
      });
    });
  });
}
const LKM = p =>
  'รอบบิล ' +
  mon(p) +
  ' ปิดแล้ว (เกินวันที่ 10 ของเดือนถัดไป) ไม่สามารถออกบิลย้อนหลังหรือแก้ไขเลขมิเตอร์/ค่าใช้จ่ายได้';
let MV = {},
  MK = '';
function mtick() {
  if (!U || P != 'met') return;
  const k = pall()
    .map(p => p + (plock(p) ? 'L' : 'O'))
    .join();
  if (MK && k != MK) {
    const busy =
      getComputedStyle($('#mo')).display != 'none' ||
      /INPUT|SELECT|TEXTAREA/.test((document.activeElement || {}).tagName || '');
    if (busy) return;
    MK = k;
    // เปิดหน้านี้ค้างไว้จนขึ้นรอบใหม่: ถ้ายังดูเดือนที่ระบบเลือกให้ ให้เลื่อนไปเดือนปัจจุบัน
    if (PER == PERA) PER = PERA = pcur();
    R();
  } else MK = k;
}
setInterval(mtick, 30000);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) mtick();
});
// เลขก่อนหน้า (ล็อก ไม่ให้พิมพ์แก้)
// - บิลแรกของสัญญา: เลขมิเตอร์ตอนย้ายเข้า (ไม่รวมไฟของผู้เช่าคนก่อน/ช่วงห้องว่าง)
// - ต่อจากนั้น: เลขล่าสุดของบิลล่าสุดของห้อง (รวมบิลย้ายออก)
const cBills = (t, n) =>
  D.inv.filter(i => i.uid == t.id && i.room == n && !i.fin && (i.iss || 0) >= (t.cs || 0) - 864e5);
function pvOf(r) {
  const t = act(r.n);
  if (t && t.sm != null && !cBills(t, r.n).length) return t.sm;
  const l = D.inv
    .filter(i => i.room == r.n)
    .sort((a, b) => (a.per < b.per ? 1 : a.per > b.per ? -1 : (b.iss || 0) - (a.iss || 0)))[0];
  return l ? l.pv + l.u : r.m;
}
// บิลสุดท้ายตอนย้ายออก: ค่าไฟจากเลขก่อนหน้าถึงเลขตอนย้ายออก (ไม่มีค่าเช่า)
// เรียกก่อนตั้งสถานะย้ายออก (ผู้เช่ายังเป็นผู้เช่าปัจจุบันของห้อง)
function finBill(u, end) {
  const r = D.rooms.find(x => x.n == u.room);
  if (!r || end == null) return null;
  const p0 = pvOf(r),
    units = end - p0;
  r.m = end;
  if (units <= 0) return null;
  const d = bk(),
    per = d.getFullYear() + '-' + pad(d.getMonth() + 1);
  let id = 'INV' + per.replace('-', '') + '-' + r.n + '-F' + pad(d.getDate());
  if (D.inv.some(i => i.id == id)) id += '-' + Date.now().toString(36).slice(-3);
  const inv = {
    id,
    room: r.n,
    uid: u.id,
    per,
    pv: p0,
    u: units,
    el: elc(units),
    x: 0,
    xn: '',
    rent: 0,
    fine: 0,
    s: 'unpaid',
    iss: Date.now(),
    fin: 1,
  };
  if (u._cid) inv._cid = u._cid;
  D.inv.push(inv);
  return inv;
}
function lv(n) {
  const r = D.rooms.find(x => x.n == n),
    v = $('#m' + n).value,
    u = v === '' ? null : +v - pvOf(r),
    x = +$('#x' + n).value || 0,
    el = u == null || u < 0 ? null : elc(u);
  $('#u' + n).textContent = u == null ? '-' : u;
  $('#a' + n).textContent = el == null ? '-' : '฿' + fm(el);
  $('#t' + n).textContent = el == null ? '-' : '฿' + fm(el + x + D.set.rent);
}
function iss() {
  if (plock(PER)) return alert(LKM(PER));
  const [y, m] = PER.split('-').map(Number);
  if (bk() < new Date(y, m - 1, 27))
    return cf('ยังไม่ถึงวันจดมิเตอร์ (27) ต้องการออกบิลต่อหรือไม่?', iss2);
  iss2();
}
function iss2() {
  let c = 0;
  if (plock(PER)) return alert(LKM(PER));
  // ตรวจทุกห้องให้ผ่านก่อน แล้วค่อยออกบิล (เดิมออกบิลห้องแรก ๆ ไปแล้วค่อยเจอห้องที่ผิด ข้อมูลค้างครึ่งทาง)
  const todo = [];
  for (const r of D.rooms.filter(r => tn(r.n))) {
    const el = $('#m' + r.n);
    if (!el || el.value.trim() === '') continue;
    // ห้องที่มีบิลรอบนี้แล้ว ข้าม (กันออกบิลซ้ำ)
    if (D.inv.some(i => i.room == r.n && i.per == PER && !i.fin)) continue;
    const raw = el.value.trim().replace(/,/g, ''),
      v = Number(raw),
      p0 = pvOf(r),
      xe = $('#x' + r.n),
      xr = xe ? xe.value.trim().replace(/,/g, '') : '',
      x = xr === '' ? 0 : Number(xr);
    if (D.inv.some(i => i.room == r.n && i.per > PER && !i.fin))
      return alert('ห้อง ' + r.n + ': มีบิลของเดือนถัดไปออกแล้ว ไม่สามารถออกบิลย้อนหลังได้');
    if (!/^\d+$/.test(raw)) return alert('ห้อง ' + r.n + ': เลขมิเตอร์ต้องเป็นจำนวนเต็ม');
    if (v < p0) return alert('ห้อง ' + r.n + ': เลขมิเตอร์ต้องไม่น้อยกว่าเดิม (' + p0 + ')');
    if (!(x >= 0)) return alert('ห้อง ' + r.n + ': ค่าใช้จ่ายเพิ่มเติมต้องเป็นตัวเลขและไม่ติดลบ');
    todo.push({ r, v, p0, x });
  }
  for (const { r, v, p0, x } of todo) {
    D.inv.push({
      id: 'INV' + PER.replace('-', '') + '-' + r.n,
      room: r.n,
      uid: act(r.n).id,
      per: PER,
      dd: (() => {
        const [y, m] = PER.split('-').map(Number),
          d = new Date(y, m, D.set.due);
        return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
      })(),
      pv: p0,
      u: v - p0,
      el: elc(v - p0),
      x,
      xn: $('#xn' + r.n).value.trim(),
      rent: D.set.rent,
      fine: 0,
      s: 'unpaid',
      iss: Date.now(),
    });
    r.m = v;
    c++;
  }
  if (c) {
    lg('ออกบิล ' + c + ' ห้อง รอบ ' + PER);
    save();
    tt('✓ ออกใบแจ้งหนี้ ' + c + ' ห้อง');
    R();
  } else alert('ยังไม่ได้กรอกเลขมิเตอร์ใหม่');
}

/* 15_tenant_pay_receipt.js — ผู้เช่า: บิลของฉัน แจ้งชำระ/สลิป ใบเสร็จ
   (แยกมาจาก script.js บรรทัด 1096-1152; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
// ---- tenant pages ----
pg.my = () => {
  const l = D.inv.filter(i => mine(i) && i.s != 'paid');
  return `<h2>ใบแจ้งหนี้ของฉัน</h2><p class="mu">${U.room ? 'ห้อง ' + U.room : U.out ? 'ย้ายออกแล้ว' : 'ยังไม่ได้จัดห้อง'} · ${e(U.name)}</p>${U.room || U.out ? '' : `<div class="note">${NI('info')}ลงทะเบียนสำเร็จแล้ว รอผู้ดูแลจัดห้องพักให้ จึงจะมีใบแจ้งหนี้</div>`}${U.out ? '<div class="note">คุณย้ายออกแล้ว · ชำระบิลที่ค้างอยู่ได้ที่หน้านี้ หลังชำระครบบัญชีจะเข้าใช้งานไม่ได้อีก</div>' : ''}<div class="note">${NI('cash')}ชำระผ่าน PromptPay QR · หากต้องการชำระเงินสด สามารถชำระได้ที่หน้าเคาน์เตอร์</div><div style="margin-top:14px;display:grid;gap:14px">${
    l
      .map(i => {
        const s = st(i);
        return `<div class="cd"><div style="display:flex;justify-content:space-between"><b>${mlab(i)}</b>${pill(i)}</div><div class="big">฿${fm(tot(i))}</div>${i.fin ? '' : `<div class="bd mu"><span>ค่าเช่า</span><span>฿${fm(i.rent)}</span></div>`}<div class="bd mu"><span>ค่าไฟ ${i.u} หน่วย × ${brate(i)}</span><span>฿${fm(i.el)}</span></div>${i.x ? `<div class="bd mu"><span>${e(i.xn || 'ค่าใช้จ่ายเพิ่มเติม')}</span><span>฿${fm(i.x)}</span></div>` : ''}${tot(i) > base(i) ? `<div class="bd" style="color:#fb7185"><span>ค่าปรับ</span><span>฿${fm(tot(i) - base(i))}</span></div>` : ''}<p class="mu">ครบกำหนด ${dt(due(i))}</p>${i.s == 'unpaid' && i.rj ? `<div class="note" style="background:#fee2e2;color:#b91c1c;border-color:#fecaca">${NI('warn')}สลิปถูกปฏิเสธ: ${e(i.rj)}<br>กรุณาตรวจสอบแล้วส่งสลิปใหม่</div>` : ''}${i.s == 'pending' ? '<span class="mu">รอผู้ดูแลตรวจสอบ · ส่งสลิปผิดแก้ไขได้ก่อนผู้ดูแลยืนยัน</span> ' : ''}<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="b" onclick="vi('${i.id}')">ดูใบแจ้งหนี้</button>${i.s == 'pending' && i.mt != 'cash' ? `<button class="b b2" onclick="pm('${i.id}')">แก้ไข/ส่งสลิปใหม่</button>` : ''}</div></div>`;
      })
      .join('') || `<div class="cd mu empty-ok">${NI('ok')}ไม่มีบิลค้างชำระ</div>`
  }</div>`;
};
pg.hist = () => {
  const l = D.inv.filter(i => mine(i) && i.s == 'paid');
  return `<h2>ประวัติ & ใบเสร็จ</h2><div class="cd sc" style="margin-top:14px"><table><tr><th>รอบบิล</th><th>ยอด</th><th>วันที่ชำระ</th><th></th></tr>${l.map(i => `<tr><td>${mlab(i)}</td><td>฿${fm(tot(i))}</td><td>${dt(i.paid)}</td><td><button class="b b2 sm rok" onclick="rc('${i.id}')">ใบเสร็จ</button></td></tr>`).join('') || '<tr><td colspan=4 class=mu>ยังไม่มีประวัติ</td></tr>'}</table></div>`;
};
const fz = i => (i.s == 'pending' ? i.fine || 0 : fine(i)); // ส่งสลิปใหม่: ค่าปรับคงตามวันที่แจ้งชำระครั้งแรก
function pm(id) {
  const i = gi(id),
    pd = i.s == 'pending',
    f = fz(i),
    t = base(i) + f;
  SLIP = null;
  SLIPQ = null;
  mo(`<div class="mh"><h3>${pd ? 'แก้ไขสลิป · ส่งสลิปใหม่' : 'ชำระเงินผ่าน PromptPay'}</h3><span class="mu">${i.id}</span></div>
 <div class="amt"><small>ยอดที่ต้องชำระ</small><div class="big">฿${fm(t)}</div><small>ครบกำหนด ${dt(due(i))}${late(i) > 0 ? ` · <b style="color:#fb7185">เลยกำหนด ${late(i)} วัน</b>` : ''}</small></div>
 <div class="bk">${i.fin ? '' : `<div class="bd"><span>ค่าเช่า</span><span>฿${fm(i.rent)}</span></div>`}<div class="bd"><span>ค่าไฟ ${i.u} หน่วย</span><span>฿${fm(i.el)}</span></div>${i.x ? `<div class="bd"><span>${e(i.xn || 'ค่าใช้จ่ายเพิ่มเติม')}</span><span>฿${fm(i.x)}</span></div>` : ''}${f ? `<div class="bd" style="color:#fb7185"><span>ค่าปรับ (นับถึงวันที่แจ้งชำระ)</span><span>฿${f}</span></div>` : ''}</div>
 ${pd ? '<div class="note">ผู้ดูแลยังไม่ได้ยืนยัน จึงส่งสลิปใหม่ได้ · เมื่อผู้ดูแลยืนยันแล้วจะแก้ไขไม่ได้</div>' : ''}${!pd && i.rj ? `<div class="note" style="background:#fee2e2;color:#b91c1c;border-color:#fecaca">${NI('warn')}สลิปครั้งก่อนถูกปฏิเสธ: ${e(i.rj)}</div>` : ''}<div class="st"><b>1</b> สแกน QR ด้วยแอปธนาคาร</div><div class="qrc"><div class="qr" id="qr"></div><small class="mu">ยอดเงินจะขึ้นอัตโนมัติ ไม่ต้องกรอกเอง</small><button class="b b2 sm qrsv" type="button" onclick="qrSave('${id}')">${IC.dl || ''}บันทึกรูป QR</button><small class="mu qrsv-h">จ่ายจากมือถือเครื่องนี้: บันทึกรูป QR แล้วเปิดแอปธนาคาร เลือกสแกนจากรูปในเครื่อง</small></div>
 <div class="st"><b>2</b> อัปโหลดสลิปโอนเงิน (JPG/PNG)</div><label class="drop" id="sfz" ondragover="event.preventDefault();this.classList.add('on')" ondragleave="this.classList.remove('on')" ondrop="slDrop(event)"><input type="file" id="sf" accept="image/jpeg,image/png" onchange="sl(this)"><img class="dz-pv" id="sfp" alt="ตัวอย่างสลิป" hidden><span class="dz-ic">${IC.up}</span><span class="dz-t"><b id="sfn">เลือกรูปสลิป</b><span class="dz-or"> หรือลากไฟล์มาวางที่นี่</span></span><small class="mu" id="sfh">JPG หรือ PNG ไม่เกิน 8 MB</small></label><div id="sfq" class="slq" hidden></div>
 <button class="b" style="width:100%" onclick="sub('${id}')">${pd ? 'ส่งสลิปใหม่' : 'แจ้งชำระเงิน'}</button>
 <div class="note">${NI('cash')}หากต้องการชำระเงินสด สามารถชำระได้ที่หน้าเคาน์เตอร์</div>
 <button class="b b2 sm" style="margin-top:8px" onclick="vi('${id}')">‹ กลับไปดูใบแจ้งหนี้</button>`);
  tm(id);
}
function tm(id) {
  const i = gi(id);
  try {
    const k = qrcode(0, 'M');
    k.addData(ppay(D.set.pp, base(i) + fz(i)));
    k.make();
    $('#qr').innerHTML = k.createSvgTag(5, 2);
  } catch (x) {
    $('#qr').textContent = 'สร้าง QR ไม่สำเร็จ';
  }
}
// บันทึกรูป QR ลงเครื่อง: จ่ายด้วยมือถือเครื่องเดียวกันได้ (แอปธนาคารสแกนจากรูปในเครื่อง)
async function qrSave(id) {
  const i = gi(id),
    amt = base(i) + fz(i);
  try {
    const k = qrcode(0, 'M');
    k.addData(ppay(D.set.pp, amt));
    k.make();
    const n = k.getModuleCount(),
      cs = 12,
      pad = 48,
      q = n * cs,
      W = q + pad * 2,
      H = q + pad * 2 + 110,
      c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const x = c.getContext('2d');
    x.fillStyle = '#fff';
    x.fillRect(0, 0, W, H);
    x.fillStyle = '#000';
    for (let r = 0; r < n; r++) for (let cc = 0; cc < n; cc++) if (k.isDark(r, cc)) x.fillRect(pad + cc * cs, pad + r * cs, cs, cs);
    x.textAlign = 'center';
    x.fillStyle = '#9e0f2c';
    x.font = 'bold 40px sans-serif';
    x.fillText('฿' + fm(amt), W / 2, q + pad + 58);
    x.fillStyle = '#555';
    x.font = '24px sans-serif';
    x.fillText((D.set.name || 'T&T Mansion') + ' · ' + id, W / 2, q + pad + 96);
    const blob = await new Promise(r => c.toBlob(r, 'image/png')),
      fn = 'qr-' + id + '.png';
    // มือถือที่แชร์ไฟล์ได้: เปิดเมนูแชร์ (มีปุ่มบันทึกรูปภาพ)
    try {
      const f = new File([blob], fn, { type: 'image/png' });
      if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) {
        await navigator.share({ files: [f] });
        return;
      }
    } catch (z) {
      if (z && z.name == 'AbortError') return;
    }
    const u = URL.createObjectURL(blob),
      a = document.createElement('a');
    a.href = u;
    a.download = fn;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      a.remove();
      URL.revokeObjectURL(u);
    }, 10000);
    tt('✓ บันทึกรูป QR แล้ว');
  } catch (z) {
    alert('บันทึกรูป QR ไม่สำเร็จ: ' + thErr(z));
  }
}
// ---------- ตรวจสลิปเบื้องต้นจาก QR มุมสลิป (mini QR ตามมาตรฐานธนาคารไทย) ----------
// ในQR มีรหัสธนาคารที่โอน + เลขอ้างอิงรายการ (ไม่มียอดเงิน) ใช้กันสลิปซ้ำ และให้ผู้ดูแลเห็นเลขอ้างอิง
// อ่านด้วย BarcodeDetector ของเบราว์เซอร์ถ้ามี ไม่มีจึงโหลด jsQR (ครั้งแรกที่ใช้)
let SLIPQ = null; // { ref, bank } | { none: 1 } | null (ยังอ่านไม่เสร็จ)
const BANKS = {
  '002': 'กรุงเทพ',
  '004': 'กสิกรไทย',
  '006': 'กรุงไทย',
  '011': 'ทหารไทยธนชาต',
  '014': 'ไทยพาณิชย์',
  '022': 'ซีไอเอ็มบี ไทย',
  '024': 'ยูโอบี',
  '025': 'กรุงศรีอยุธยา',
  '030': 'ออมสิน',
  '033': 'อาคารสงเคราะห์',
  '034': 'ธ.ก.ส.',
  '066': 'อิสลามแห่งประเทศไทย',
  '067': 'ทิสโก้',
  '069': 'เกียรตินาคินภัทร',
  '073': 'แลนด์ แอนด์ เฮ้าส์',
};
const bankName = c => (c ? 'ธนาคาร' + (BANKS[c] || ' รหัส ' + c) : '');
// อ่าน TLV (รหัส 2 หลัก + ความยาว 2 หลัก + ค่า)
function tlvRead(s) {
  const o = {};
  let i = 0;
  while (i + 4 <= s.length) {
    const t = s.slice(i, i + 2),
      n = +s.slice(i + 2, i + 4);
    if (!/^\d{2}$/.test(t) || isNaN(n) || i + 4 + n > s.length) return null;
    o[t] = s.slice(i + 4, i + 4 + n);
    i += 4 + n;
  }
  return i == s.length ? o : null;
}
function crc16(s) {
  let c = 0xffff;
  for (let i = 0; i < s.length; i++) {
    c ^= s.charCodeAt(i) << 8;
    for (let k = 0; k < 8; k++) c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xffff : (c << 1) & 0xffff;
  }
  return c.toString(16).toUpperCase().padStart(4, '0');
}
// คืน { ref, bank } ถ้าเป็น QR สลิปที่ถูกต้อง (มีเลขอ้างอิง + ค่าตรวจสอบ CRC ตรง) ไม่ใช่คืน null
function miniQR(txt) {
  const s = String(txt || '').trim(),
    top = tlvRead(s);
  if (!top || !top['00']) return null;
  if (top['91'] && crc16(s.slice(0, -4)).toUpperCase() != top['91'].toUpperCase()) return null;
  const sub = tlvRead(top['00']);
  if (!sub || !sub['02'] || !/^\d{3}$/.test(sub['01'] || '')) return null;
  return { ref: sub['02'].replace(/[^A-Za-z0-9]/g, ''), bank: sub['01'] };
}
let JSQR = null;
const loadJsQR = () =>
  JSQR ||
  (JSQR = new Promise((ok, no) => {
    if (window.jsQR) return ok(window.jsQR);
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js';
    s.integrity = 'sha384-b5Ya4Bq3qCyz39m2ISh+4DxjAIljdeFwK/BsXLuj9gugaNwAcj/ia15fxNZL9Nlx';
    s.crossOrigin = 'anonymous';
    s.onload = () => (window.jsQR ? ok(window.jsQR) : no());
    s.onerror = no;
    document.head.appendChild(s);
  }));
// หา QR ทั้งภาพก่อน ไม่เจอจึงลองขยายครึ่งล่างของภาพ (QR สลิปส่วนใหญ่อยู่มุมล่าง)
async function readSlipQR(img) {
  const tries = [
    [0, 0, 1, 1],
    [0, 0.45, 1, 0.55],
    [0.4, 0.5, 0.6, 0.5],
  ];
  if ('BarcodeDetector' in window) {
    try {
      const d = new BarcodeDetector({ formats: ['qr_code'] }),
        r = await d.detect(img);
      for (const x of r) {
        const q = miniQR(x.rawValue);
        if (q) return q;
      }
    } catch (x) {}
  }
  let J;
  try {
    J = await loadJsQR();
  } catch (x) {
    return null;
  }
  for (const [fx, fy, fw, fh] of tries) {
    const sw = img.width * fw,
      sh = img.height * fh,
      k = Math.min(1, 1400 / Math.max(sw, sh)) * (fw < 1 ? 1.6 : 1),
      c = document.createElement('canvas');
    c.width = Math.round(sw * Math.min(k, 2));
    c.height = Math.round(sh * Math.min(k, 2));
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, img.width * fx, img.height * fy, sw, sh, 0, 0, c.width, c.height);
    const r = J(g.getImageData(0, 0, c.width, c.height).data, c.width, c.height, {
      inversionAttempts: 'attemptBoth',
    });
    const q = r && miniQR(r.data);
    if (q) return q;
  }
  return null;
}
// แสดงผลการอ่าน QR ใต้กรอบสลิป
function slQRShow() {
  const z = document.getElementById('sfq');
  if (!z) return;
  z.hidden = false;
  if (!SLIPQ) {
    z.className = 'slq slq-ld';
    z.innerHTML = NI('info') + '<span>กำลังตรวจ QR บนสลิป…</span>';
  } else if (SLIPQ.ref) {
    z.className = 'slq slq-ok';
    z.innerHTML =
      NI('ok') +
      `<span>พบ QR ของสลิป · โอนจาก${e(bankName(SLIPQ.bank))}<br><small>เลขอ้างอิง ${e(SLIPQ.ref)}</small></span>`;
  } else {
    z.className = 'slq slq-wa';
    z.innerHTML = NI('warn') + '<span>ไม่พบ QR บนสลิป · ควรใช้รูปสลิปจากแอปธนาคารแบบเต็มใบ ไม่ตัดมุม</span>';
  }
}
// แสดงภาพตัวอย่างสลิปในกรอบ หลังย่อรูปเสร็จ
function slShow(name) {
  const z = document.getElementById('sfz'),
    p = document.getElementById('sfp');
  if (!z || !p) return;
  p.src = SLIP;
  p.hidden = false;
  z.classList.add('has');
  z.classList.remove('on');
  $('#sfn').textContent = name.length > 28 ? name.slice(0, 26) + '…' : name;
  $('#sfh').textContent = 'กดที่กรอบเพื่อเปลี่ยนรูป';
}
// ลากไฟล์มาวางในกรอบ
function slDrop(ev) {
  ev.preventDefault();
  const z = ev.currentTarget,
    inp = document.getElementById('sf'),
    fs = ev.dataTransfer && ev.dataTransfer.files;
  z.classList.remove('on');
  if (!fs || !fs[0] || !inp) return;
  try {
    inp.files = fs;
  } catch (x) {}
  sl(inp.files && inp.files[0] ? inp : { files: fs, value: '' });
}
function sl(el) {
  const f = el.files[0];
  if (!f) return;
  if (!/^image\/(jpeg|png)$/.test(f.type) || f.size > 8e6) {
    el.value = '';
    return alert('รองรับเฉพาะ JPG/PNG ไม่เกิน 8MB');
  }
  const r = new FileReader();
  r.onload = () => {
    const m = new Image();
    m.onload = () => {
      const k = Math.min(1, 1600 / Math.max(m.width, m.height)),
        c = document.createElement('canvas');
      c.width = m.width * k;
      c.height = m.height * k;
      c.getContext('2d').drawImage(m, 0, 0, c.width, c.height);
      SLIP = c.toDataURL('image/jpeg', 0.85);
      slShow(f.name);
      SLIPQ = null;
      slQRShow();
      const tok = (sl.tok = (sl.tok || 0) + 1);
      readSlipQR(m)
        .then(
          q => q,
          () => null
        )
        .then(q => {
          if (tok != sl.tok) return;
          SLIPQ = q || { none: 1 };
          slQRShow();
        });
    };
    m.src = r.result;
  };
  r.readAsDataURL(f);
}
// ก่อนส่ง: รอผลอ่าน QR · ไม่พบ QR ให้ยืนยันก่อน · คืน false ถ้าไม่ส่ง
async function slipGate() {
  for (let t = 0; !SLIPQ && t < 40; t++) await new Promise(r => setTimeout(r, 150));
  if (SLIPQ && SLIPQ.ref) return true;
  return confirm('ระบบไม่พบ QR บนรูปสลิปนี้\nผู้ดูแลอาจต้องใช้เวลาตรวจสอบนานขึ้น\n\nต้องการส่งสลิปนี้ต่อหรือไม่?');
}
async function sub(id) {
  const i = gi(id);
  if (!SLIP) return alert('กรุณาอัปโหลดสลิปโอนเงิน');
  if (!(await slipGate())) return;
  const ref = SLIPQ && SLIPQ.ref;
  if (ref && D.inv.some(x => x.id != id && x.sref == ref && x.s != 'unpaid'))
    return alert('สลิปนี้ถูกใช้ซ้ำ ใช้แจ้งชำระไม่ได้ กรุณาแนบสลิปของรายการโอนครั้งนี้');
  i.sref = ref || undefined;
  i.sbank = (SLIPQ && SLIPQ.bank) || undefined;
  if (i.s != 'pending') i.fine = fine(i);
  delete i.rj;
  i.mt = 'qr';
  i.sub = Date.now();
  i.slip = SLIP;
  i.s = 'pending';
  lg('แจ้งชำระ ' + id);
  save();
  cm();
  R();
  tt('✓ แจ้งชำระเงินแล้ว รอผู้ดูแลตรวจสอบ');
}
const ch = g => {
  const k = Object.keys(g).sort().slice(-6),
    m = Math.max(1, ...k.map(x => g[x].t));
  return k.length
    ? `<div class="cd" style="margin-top:14px"><h3>รายได้ 6 เดือนล่าสุด</h3><br>${k.map(x => `<div class="bd"><small class="mu" style="width:110px">${mon(x)}</small><div class="pb" style="flex:1;margin:8px 10px"><i style="width:${Math.round((g[x].p / m) * 100)}%"></i></div><small>฿${fm(g[x].p)}</small></div>`).join('')}<small class="mu">แถบ = ยอดที่ชำระแล้วเทียบกับยอดรวมสูงสุดของเดือน</small></div>`
    : '';
};
const nrc = () => {
  if (SBON) return '(กำลังออกเลขที่)';
  const d = bk();
  return (
    'RC' +
    d.getFullYear() +
    pad(d.getMonth() + 1) +
    '-' +
    String(D.inv.filter(x => x.rc).length + 1).padStart(4, '0')
  );
};
function bahtEn(n) {
  n = Math.round(n * 100) / 100;
  const o = [
      '',
      'one',
      'two',
      'three',
      'four',
      'five',
      'six',
      'seven',
      'eight',
      'nine',
      'ten',
      'eleven',
      'twelve',
      'thirteen',
      'fourteen',
      'fifteen',
      'sixteen',
      'seventeen',
      'eighteen',
      'nineteen',
    ],
    t = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'],
    w = x => (x < 20 ? o[x] : t[Math.floor(x / 10)] + (x % 10 ? '-' + o[x % 10] : '')),
    h = x =>
      x < 100 ? w(x) : o[Math.floor(x / 100)] + ' hundred' + (x % 100 ? ' ' + w(x % 100) : ''),
    m = x =>
      x < 1000
        ? h(x)
        : x < 1e6
          ? h(Math.floor(x / 1000)) + ' thousand' + (x % 1000 ? ' ' + h(x % 1000) : '')
          : m(Math.floor(x / 1e6)) + ' million' + (x % 1e6 ? ' ' + m(x % 1e6) : ''),
    b = Math.floor(n),
    s = Math.round((n - b) * 100);
  if (!b && !s) return 'Zero baht only';
  const r = (b ? m(b) + ' baht' : '') + (b && s ? ' and ' : '') + (s ? w(s) + ' satang' : ' only');
  return r.charAt(0).toUpperCase() + r.slice(1);
}
function bahtText(n) {
  if (LANG == 'en') return bahtEn(n);
  n = Math.round(n * 100) / 100;
  const N0 = ['ศูนย์', 'หนึ่ง', 'สอง', 'สาม', 'สี่', 'ห้า', 'หก', 'เจ็ด', 'แปด', 'เก้า'],
    PL = ['', 'สิบ', 'ร้อย', 'พัน', 'หมื่น', 'แสน'];
  const rd = x => {
      let r = '';
      const t = String(x);
      for (let k = 0; k < t.length; k++) {
        const d = +t[k],
          p = t.length - k - 1;
        if (!d) continue;
        if (p == 1) r += (d == 1 ? '' : d == 2 ? 'ยี่' : N0[d]) + 'สิบ';
        else if (p == 0) r += d == 1 && t.length > 1 ? 'เอ็ด' : N0[d];
        else r += N0[d] + PL[p];
      }
      return r;
    },
    mm = x => (x < 1e6 ? rd(x) : mm(Math.floor(x / 1e6)) + 'ล้าน' + (x % 1e6 ? rd(x % 1e6) : '')),
    b = Math.floor(n),
    sa = Math.round((n - b) * 100);
  return b || sa ? (b ? mm(b) + 'บาท' : '') + (sa ? rd(sa) + 'สตางค์' : 'ถ้วน') : 'ศูนย์บาทถ้วน';
}
// QR ตรวจสอบใบเสร็จ: ลิงก์ไปหน้า verify.html พร้อมเลขใบเสร็จและรหัสตรวจสอบ (12 ตัวแรกของรหัสการชำระเงินที่สุ่มไว้)
// มีเฉพาะใบเสร็จที่บันทึกในฐานข้อมูลแล้ว (โหมดทดลองที่ไม่มีฐานข้อมูลจะไม่แสดง QR)
function rcQR(i) {
  // เลขใบเสร็จออกโดยฐานข้อมูล: ระหว่างรอเลขจริง (เพิ่งอนุมัติ) ยังไม่แสดง QR
  if (!/^RC/.test(i.rc || '') || !i._pid || !window.qrcode) return '';
  try {
    let b = /^https?:\/\//.test(D.set.url || '')
      ? D.set.url
      : location.origin + location.pathname.replace(/[^/]*$/, '');
    if (!b.endsWith('/')) b += '/';
    const u =
        b +
        'verify.html?r=' +
        encodeURIComponent(i.rc) +
        '&k=' +
        String(i._pid).replace(/-/g, '').slice(0, 12),
      k = qrcode(0, 'M');
    k.addData(u);
    k.make();
    return `<img src="${k.createDataURL(3, 0)}" alt="QR ตรวจสอบใบเสร็จ" width="76" height="76" style="display:inline-block;image-rendering:pixelated">`;
  } catch (x) {
    return '';
  }
}
function rcpHTML(i) {
  const S = D.set,
    u = tu(i) || {},
    nm = S.name || 'T&T Mansion',
    pe = S.payee || nm,
    T = tot(i),
    g = '#1d7a4c',
    rows = [
      ...(i.fin ? [] : [['ค่าเช่าห้อง (' + mon(i.per) + ')', i.rent, '']]),
      [
        'ค่าไฟฟ้า',
        i.el,
        '(' + i.pv + ' - ' + (i.pv + i.u) + ') ใช้ ' + i.u + ' หน่วย × ' + B(brate(i)) + '/หน่วย',
      ],
    ];
  if (i.x) rows.push([i.xn || 'ค่าใช้จ่ายเพิ่มเติม', i.x, '']);
  if (i.fine) rows.push(['ค่าปรับล่าช้า', i.fine, '']);
  const vq = rcQR(i),
    nf = v => Number(v).toLocaleString(LOCF(), { minimumFractionDigits: 2 }),
    td = 'padding:8px 4px;border-bottom:1px solid #eee7e3',
    th = 'padding:6px 4px;border-bottom:2px solid #a8a29e';
  return `<div class="doc" style="font-family:Anuphan,Tahoma,Arial,sans-serif;max-width:520px;margin:0 auto;background:#fff;color:#1c1917;padding:22px;border-radius:14px;border:1px solid #e7e0dc;text-align:left;font-size:13px;position:relative;overflow:hidden">
${docHead('ใบเสร็จรับเงิน', 'Receipt')}
<table style="width:100%;border-collapse:collapse;font-size:12px;border:1px solid #e7e0dc;border-radius:10px"><tr style="color:#78716c"><td style="padding:8px 12px 0">เลขที่ใบเสร็จ</td><td style="padding:8px 12px 0;text-align:center">อ้างอิงใบแจ้งหนี้</td><td style="padding:8px 12px 0;text-align:right">วันที่รับเงิน</td></tr><tr style="font-weight:700"><td style="padding:2px 12px 8px">${e(i.rc || '-')}</td><td style="padding:2px 12px 8px;text-align:center">${e(i.id)}</td><td style="padding:2px 12px 8px;text-align:right">${dt(i.paid)}</td></tr></table>
<table style="width:100%;border-collapse:collapse;margin-top:10px"><tr>${DOC_BOX('ผู้รับเงิน', '<b style="color:#1c1917;font-size:14px">' + e(pe) + '</b>' + (S.tax ? '<br>เลขประจำตัวผู้เสียภาษี ' + e(S.tax) : ''), 'padding-right:5px')}${DOC_BOX('ผู้จ่ายเงิน', '<b style="color:#1c1917;font-size:14px">คุณ' + e(u.name || '-') + '</b><br>ห้อง ' + i.room + (u.tel ? ' · โทร ' + e(u.tel) : ''), 'padding-left:5px')}</tr></table>
<table style="width:100%;border-collapse:collapse;margin-top:14px;font-size:12px"><tr style="color:#78716c"><td style="${th};width:42px">ลำดับ</td><td style="${th}">รายการ</td><td style="${th};text-align:right">จำนวนเงิน (บาท)</td></tr>${rows.map((r, k) => `<tr><td style="${td};vertical-align:top">${k + 1}</td><td style="${td}">${e(r[0])}${r[2] ? '<div style="font-size:11px;color:#78716c">' + e(r[2]) + '</div>' : ''}</td><td style="${td};text-align:right;font-weight:700;vertical-align:top;font-variant-numeric:tabular-nums">${nf(r[1])}</td></tr>`).join('')}</table>
<table style="width:100%;border-collapse:collapse;margin-top:12px"><tr><td style="vertical-align:middle"><div style="font-size:15px;font-weight:700">ยอดเงินที่ได้รับ</div><div style="font-size:11px;color:#78716c">(${bahtText(T)})</div></td><td style="text-align:right;vertical-align:middle;white-space:nowrap"><span style="display:inline-block;vertical-align:middle;border:3px double ${g};color:${g};border-radius:8px;padding:3px 10px;font-weight:700;font-size:14px;letter-spacing:.06em;transform:rotate(-8deg);margin-right:14px;text-align:center;line-height:1.15">ชำระแล้ว<span style="display:block;font-size:9px;letter-spacing:.04em;font-weight:600">${dt(i.paid)}</span></span><span style="font-size:20px;font-weight:700;color:${DOC_C};font-variant-numeric:tabular-nums;vertical-align:middle">${nf(T)} บาท</span></td></tr></table>
<div style="background:#f3f7f4;border:1px solid #d7e8dc;border-radius:10px;padding:10px 12px;margin-top:14px;font-size:12px;color:#365a44">ได้รับชำระเงินเรียบร้อยแล้ว · ช่องทาง ${i.mt == 'qr' ? 'โอนเงินผ่านพร้อมเพย์' : 'เงินสด'}</div>
<table style="width:100%;border-collapse:collapse"><tr>${DOC_SIGN(u.name || '-', 'ผู้จ่ายเงิน')}${DOC_SIGN(pe, 'ผู้รับเงิน')}</tr></table>
${
  vq
    ? `<table style="width:100%;border-collapse:collapse;margin-top:14px;border-top:1px dashed #e7e0dc"><tr><td style="vertical-align:middle;font-size:11px;color:#78716c;line-height:1.6;padding-top:10px"><b style="color:#1c1917;font-size:12px">ตรวจสอบใบเสร็จ</b><br>สแกน QR เพื่อตรวจว่าใบเสร็จนี้ออกโดยระบบจริง<br>และจำนวนเงินตรงกับข้อมูลของหอพัก</td><td style="width:84px;text-align:right;vertical-align:middle;padding-top:10px">${vq}</td></tr></table>`
    : ''
}
<div style="text-align:center;font-size:11px;color:#a8a29e;margin-top:14px">ขอบคุณที่ใช้บริการ ${e(nm)} · เอกสารนี้ออกโดยระบบ</div></div>`;
}
let RCA = 0,
  RCF = 'all';
function goSlips(f) {
  RCF = f;
  RCA = 0;
  go('rep');
  setTimeout(() => {
    const t = document.getElementById('slips');
    if (t && t.scrollIntoView) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 80);
}
function rcTable() {
  const all = D.inv.filter(i => i.slip || i.s == 'paid'),
    L = all
      .filter(i => RCF == 'all' || st(i) == RCF)
      .sort((a, b) => (b.sub || b.paid || 0) - (a.sub || a.paid || 0)),
    V = RCA ? L : L.slice(0, 20),
    fb = (k, t) =>
      `<button class="b ${RCF == k ? '' : 'b2'} sm" onclick="RCF='${k}';RCA=0;R()">${t}</button>`;
  return `<div id="slips" class="cd sc" style="margin-top:14px"><h3 style="margin-bottom:6px">สลิปโอนเงินและใบเสร็จของผู้เช่า</h3><small class="mu">สลิปที่ผู้เช่าส่งมาทุกห้อง และใบเสร็จเมื่อผู้ดูแลยืนยันการชำระแล้ว</small><div class="fl" style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0">${fb('all', 'ทั้งหมด')}${fb('pending', 'รอตรวจสอบ')}${fb('paid', 'ชำระแล้ว')}</div><table><tr><th>ห้อง</th><th>ผู้เช่า</th><th>รอบบิล</th><th>ยอด</th><th>ช่องทาง</th><th>วันที่แจ้งชำระ</th><th>สถานะ</th><th>สลิปที่ผู้เช่าส่ง</th><th></th></tr>${
    V.map(i => {
      const u = tu(i) || {};
      return `<tr><td>${e(i.room)}</td><td>${e(u.name || '-')}</td><td>${mlab(i)}</td><td>฿${fm(tot(i))}</td><td>${i.mt == 'qr' ? 'QR' : i.mt == 'cash' ? 'เงินสด' : '-'}</td><td>${i.sub ? dt(i.sub) : '-'}</td><td>${pill(i)}</td><td>${i.slip ? `<img class="slt" loading="lazy" decoding="async" width="48" height="64" data-sid="${i.id}" alt="สลิปห้อง ${e(i.room)}" onclick="vsl('${i.id}')">` : `<small class="mu">${i.mt == 'cash' ? 'เงินสด' : '-'}</small>`}</td><td style="white-space:nowrap">${i.slip ? `<button class="b b2 sm rok" onclick="vsl('${i.id}')">ดูสลิป</button> ` : ''}${i.s == 'paid' ? `<button class="b b2 sm rok" onclick="rc('${i.id}')">ใบเสร็จ</button>` : ''}</td></tr>`;
    }).join('') || '<tr><td colspan=9 class=mu>ยังไม่มีรายการ</td></tr>'
  }</table>${!RCA && L.length > 20 ? `<div style="margin-top:10px"><button class="b b2 sm" onclick="RCA=1;R()">ดูทั้งหมด (${L.length} รายการ)</button></div>` : ''}</div>`;
}
function rc(id) {
  const i = gi(id);
  if (i.s == 'paid' && !i.rc && U.role != 'owner') {
    i.rc = nrc();
    save();
  }
  mo(
    `<div id="rcimg" style="background:#fff;padding:2px;border-radius:14px">${rcpHTML(i)}</div><br><div class="np" style="display:flex;gap:8px;flex-wrap:wrap"><button class="b gr" onclick="si('${id}')">⬇ บันทึกรูปใบเสร็จ</button>${innerWidth > 800 ? '<button class="b b2" onclick="try{window.print()}catch(x){}">พิมพ์</button>' : ''}<button class="b b2" onclick="cm()">ปิด</button></div>`
  );
  if (innerWidth > 734) $('#mc').style.maxWidth = '560px';
}
async function si(id) {
  const i = gi(id),
    el = $('#rcimg');
  if (!window.html2canvas) return alert('โหลดตัวสร้างรูปไม่สำเร็จ กรุณารีเฟรชหน้าแล้วลองใหม่');
  tt('กำลังสร้างรูปใบเสร็จ...');
  try {
    const c = await html2canvas(el, { scale: 2, backgroundColor: '#ffffff' }),
      blob = await new Promise(r => c.toBlob(r, 'image/png')),
      fn = 'receipt-' + (i.rc || id) + '.png';
    let dl = null;
    try {
      dl = window.claude && (await claude.use('downloads'));
    } catch (x) {}
    if (dl) {
      try {
        await dl.save({ filename: fn, data: blob });
        tt('✓ บันทึกรูปใบเสร็จแล้ว');
        return;
      } catch (x) {
        if (x && x.code == 'declined') return;
      }
    }
    try {
      const u = URL.createObjectURL(blob),
        a = document.createElement('a');
      a.href = u;
      a.download = fn;
      a.rel = 'noopener';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        a.remove();
        URL.revokeObjectURL(u);
      }, 10000);
      tt('✓ บันทึกรูปใบเสร็จลงเครื่องแล้ว');
      return;
    } catch (x) {}
    mo(
      `<img src="${c.toDataURL('image/png')}" style="width:100%;border-radius:10px" alt="ใบเสร็จรับเงิน"><p class="mu" style="font-size:13px">กดค้างที่รูป (มือถือ) หรือคลิกขวา (คอมพิวเตอร์) แล้วเลือกบันทึกรูปภาพ</p><button class="b b2" onclick="cm()">ปิด</button>`
    );
  } catch (x) {
    alert('สร้างรูปไม่สำเร็จ: ' + thErr(x));
  }
}

/* 16_profile_documents.js — โปรไฟล์/รูป, เอกสารใบแจ้งหนี้-ใบเสร็จ, สัญญา, ส่งออก CSV
   (แยกมาจาก script.js บรรทัด 1153-1210; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
pg.prof = () => {
  const ad = U.role != 'tenant';
  return `<h2>โปรไฟล์ของฉัน</h2><p class="mu">ดูและแก้ไขข้อมูลส่วนตัว</p><div class="pf" style="margin-top:14px"><div class="cd" style="text-align:center;display:grid;gap:10px;justify-items:center;align-content:start">${av(U, 120)}<h3>${e(U.name)}</h3><span class="pl ${ad ? 'p' : 'g'}">${U.role == 'owner' ? 'เจ้าของกิจการ' : ad ? 'ผู้ดูแลระบบ' : 'ผู้เช่า'}</span>${ad ? '' : `<p class="mu" style="margin:0">${U.room ? 'ห้อง ' + U.room : 'รอผู้ดูแลจัดห้อง'}<br>เงินแรกเข้า ฿${fm(udep(U))}</p>`}<input type="file" id="pf" accept="image/jpeg,image/png,image/webp" hidden onchange="pa(this)"><div><button class="b" onclick="$('#pf').click()">เปลี่ยนรูปโปรไฟล์</button>${U.av ? ` <button class="b b2" onclick="pr()">ลบรูป</button>` : ''}</div><small class="mu">JPG / PNG / WebP · ไม่เกิน 5MB · ครอปรูปได้ก่อนบันทึก</small></div>
<div style="display:grid;gap:14px"><div class="cd"><h3>ข้อมูลส่วนตัว</h3><br><label>ชื่อ - นามสกุล</label><input id="p_n" maxlength="80" autocomplete="name" value="${e(U.name)}"><div class="row"><div><label>เบอร์โทร</label><input id="p_t" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" value="${e(U.tel || '')}" placeholder="08x-xxx-xxxx"></div><div><label>อีเมล</label><input id="p_e" type="email" inputmode="email" autocomplete="email" value="${e(U.email)}"></div></div><label>เพศ</label><select id="p_g">${['', 'ชาย', 'หญิง', 'อื่นๆ'].map(v => `<option value="${v}" ${U.g == v ? 'selected' : ''}>${v || 'ไม่ระบุ'}</option>`).join('')}</select>${ad ? '' : `<label>ห้องพัก (แก้ไขได้โดยผู้ดูแล)</label><input value="${U.room || 'รอผู้ดูแลจัดห้อง'}" disabled>`}<button class="b" onclick="ps()">บันทึกข้อมูล</button></div>
<div class="cd"><h3>เปลี่ยนรหัสผ่าน</h3><br><label>รหัสผ่านปัจจุบัน</label><input id="p_o" type="password" autocomplete="current-password"><div class="row"><div><label>รหัสผ่านใหม่ (อย่างน้อย 8 ตัว)</label><input id="p_w" type="password" autocomplete="new-password"></div><div><label>ยืนยันรหัสผ่านใหม่</label><input id="p_c" type="password" autocomplete="new-password"></div></div><button class="b b2" onclick="pc()">เปลี่ยนรหัสผ่าน</button></div></div></div>`;
};
let CR = null;
function pa(el) {
  const f = el.files[0];
  el.value = '';
  if (!f) return;
  if (!/^image\/(jpeg|png|webp)$/.test(f.type)) return alert('รองรับเฉพาะไฟล์ JPG / PNG / WebP');
  if (f.size > 5 * 1024 * 1024) return alert('ไฟล์ใหญ่เกิน 5MB กรุณาเลือกรูปที่เล็กกว่านี้');
  const rd = new FileReader();
  rd.onload = () => {
    const m = new Image();
    m.onload = () => {
      const z = Math.max(280 / m.width, 280 / m.height);
      CR = { m, s: z, min: z, x: (280 - m.width * z) / 2, y: (280 - m.height * z) / 2 };
      mo(
        `<h3>ครอปรูปโปรไฟล์</h3><small class="mu">ลากเพื่อจัดตำแหน่ง · เลื่อนแถบเพื่อซูม</small><canvas id="cvx" width="280" height="280" style="width:100%;max-width:280px;display:block;margin:12px auto;border-radius:12px;touch-action:none;cursor:grab"></canvas><label>ซูม</label><input id="czs" type="range" min="1" max="4" step="0.01" value="1" oninput="crz(this.value)"><button class="b" onclick="crs()">ใช้รูปนี้</button> <button class="b b2" onclick="CR=null;cm()">ยกเลิก</button>`
      );
      const c = $('#cvx');
      c.onpointerdown = e => {
        c.setPointerCapture(e.pointerId);
        CR.d = [e.clientX, e.clientY];
      };
      c.onpointermove = e => {
        if (!CR || !CR.d) return;
        const k = 280 / c.getBoundingClientRect().width;
        CR.x += (e.clientX - CR.d[0]) * k;
        CR.y += (e.clientY - CR.d[1]) * k;
        CR.d = [e.clientX, e.clientY];
        crd();
      };
      c.onpointerup = c.onpointercancel = () => {
        if (CR) CR.d = null;
      };
      crd();
    };
    m.src = rd.result;
  };
  rd.readAsDataURL(f);
}
function crd() {
  const c = $('#cvx');
  if (!c || !CR) return;
  const x = c.getContext('2d'),
    m = CR.m;
  CR.x = Math.min(0, Math.max(280 - m.width * CR.s, CR.x));
  CR.y = Math.min(0, Math.max(280 - m.height * CR.s, CR.y));
  x.clearRect(0, 0, 280, 280);
  x.drawImage(m, CR.x, CR.y, m.width * CR.s, m.height * CR.s);
  x.fillStyle = 'rgba(0,0,0,.58)';
  x.beginPath();
  x.rect(0, 0, 280, 280);
  x.moveTo(270, 140);
  x.arc(140, 140, 130, 0, Math.PI * 2, true);
  x.closePath();
  x.fill('evenodd');
  x.strokeStyle = '#fff';
  x.lineWidth = 2;
  x.beginPath();
  x.arc(140, 140, 130, 0, Math.PI * 2);
  x.stroke();
}
function crz(v) {
  const o = CR.s;
  CR.s = CR.min * v;
  const k = CR.s / o;
  CR.x = 140 - (140 - CR.x) * k;
  CR.y = 140 - (140 - CR.y) * k;
  crd();
}
function crs() {
  const o = document.createElement('canvas');
  o.width = o.height = 256;
  o.getContext('2d').drawImage(
    CR.m,
    (10 - CR.x) / CR.s,
    (10 - CR.y) / CR.s,
    260 / CR.s,
    260 / CR.s,
    0,
    0,
    256,
    256
  );
  U.av = o.toDataURL('image/jpeg', 0.85);
  CR = null;
  lg('เปลี่ยนรูปโปรไฟล์');
  save();
  cm();
  R();
  tt('✓ เปลี่ยนรูปโปรไฟล์แล้ว');
}
function pr() {
  cf('ลบรูปโปรไฟล์?', () => {
    delete U.av;
    lg('ลบรูปโปรไฟล์');
    save();
    R();
    tt('✓ ลบรูปแล้ว');
  });
}
function ps() {
  const n = $('#p_n').value.trim(),
    m = $('#p_e').value.trim().toLowerCase(),
    t = $('#p_t').value.trim();
  if (!n || !m) return alert('กรอกชื่อและอีเมล');
  if (!MAILOK(m)) return alert(MAILMSG);
  if (D.users.some(x => x.id != U.id && x.email == m)) return alert('อีเมลนี้ถูกใช้แล้ว');
  if (t && !TELOK(t)) return alert('เบอร์โทรไม่ถูกต้อง');
  Object.assign(U, { name: n, email: m, tel: t, g: $('#p_g').value });
  lg('แก้ไขโปรไฟล์');
  save();
  R();
  tt('✓ บันทึกข้อมูลแล้ว');
}
function pc() {
  const o = $('#p_o').value,
    w = $('#p_w').value;
  if (o != U.pw) return alert('รหัสผ่านปัจจุบันไม่ถูกต้อง');
  if (pwBad(w, U.email)) return alert(pwBad(w, U.email));
  if (w != $('#p_c').value) return alert('ยืนยันรหัสผ่านไม่ตรงกัน');
  U.pw = w;
  lg('เปลี่ยนรหัสผ่าน');
  save();
  R();
  alert('เปลี่ยนรหัสผ่านสำเร็จ\nครั้งต่อไปให้เข้าสู่ระบบด้วยรหัสผ่านใหม่');
}

const B = n =>
  '฿' + Number(n).toLocaleString(LOCF(), { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// หัวกระดาษของเอกสาร (ใบแจ้งหนี้/ใบเสร็จ): โลโก้ ชื่อ ที่อยู่ เลขผู้เสียภาษี + ชื่อเอกสารด้านขวา
// ใช้ inline style ทั้งหมด เพื่อให้บันทึกเป็นรูป (html2canvas) และพิมพ์ได้เหมือนบนจอ
const DOC_C = '#9e0f2c';
function docHead(th, en) {
  const S = D.set,
    nm = S.name || 'T&T Mansion';
  return `<table style="width:100%;border-collapse:collapse"><tr><td style="vertical-align:top"><table style="border-collapse:collapse"><tr><td style="vertical-align:top;padding-right:10px;width:46px;min-width:46px"><img src="${LG}" alt="" width="46" height="46" style="display:block;width:46px;min-width:46px;max-width:none;height:46px;object-fit:cover;border-radius:10px"></td><td style="vertical-align:top"><div style="font-size:17px;font-weight:700;color:${DOC_C};letter-spacing:.02em">${e(nm)}</div><div style="font-size:11px;color:#57534e;line-height:1.6">${S.addr ? e(S.addr) + '<br>' : ''}${S.tel ? 'โทร ' + e(S.tel) : ''}${S.tax ? (S.tel ? ' · ' : '') + 'เลขประจำตัวผู้เสียภาษี ' + e(S.tax) : ''}</div></td></tr></table></td><td style="vertical-align:top;text-align:right;white-space:nowrap"><div style="font-size:22px;font-weight:700;color:${DOC_C}">${th}</div><div style="font-size:11px;color:#78716c;letter-spacing:.12em;text-transform:uppercase">${en}</div></td></tr></table><div style="height:3px;background:linear-gradient(90deg,${DOC_C},#c08a3e);border-radius:2px;margin:12px 0 14px"></div>`;
}
const DOC_BOX = (h, b, pd) =>
  `<td style="width:50%;vertical-align:top;${pd}"><div style="border:1px solid #e7e0dc;border-radius:10px;padding:10px 12px;font-size:12px;color:#57534e;line-height:1.6;min-height:70px"><div style="color:#78716c">${h}</div>${b}</div></td>`;
const DOC_SIGN = (n, r) =>
  `<td style="width:50%;text-align:center;font-size:11px;color:#57534e;padding:0 14px"><div style="border-top:1px solid #a8a29e;margin:36px 0 6px"></div>( ${e(n)} )<br>${r}</td>`;
function docHTML(i, k, nl) {
  if (k == 'rcp') return rcpHTML(i);
  const S = D.set,
    u = tu(i) || {},
    nm = S.name || 'T&T Mansion',
    T = base(i),
    nf = v => Number(v).toLocaleString(LOCF(), { minimumFractionDigits: 2 }),
    rows = [
      ...(i.fin ? [] : [['ค่าเช่าห้อง (' + mon(i.per) + ')', i.rent, '']]),
      [
        'ค่าไฟฟ้า',
        i.el,
        'เลขมิเตอร์ ' +
          i.pv +
          ' ถึง ' +
          (i.pv + i.u) +
          ' ใช้ ' +
          i.u +
          ' หน่วย × ' +
          B(brate(i)) +
          '/หน่วย',
      ],
    ],
    td = 'padding:8px 4px;border-bottom:1px solid #eee7e3',
    th = 'padding:6px 4px;border-bottom:2px solid #a8a29e';
  if (i.x) rows.push([i.xn || 'ค่าใช้จ่ายเพิ่มเติม', i.x, '']);
  return `<div class="doc" style="font-family:Anuphan,Tahoma,Arial,sans-serif;max-width:520px;margin:0 auto;background:#fff;color:#1c1917;padding:22px;border-radius:14px;border:1px solid #e7e0dc;text-align:left;font-size:13px">
${docHead('ใบแจ้งหนี้', 'Invoice')}
<table style="width:100%;border-collapse:collapse;font-size:12px;border:1px solid #e7e0dc;border-radius:10px"><tr style="color:#78716c"><td style="padding:8px 12px 0">เลขที่</td><td style="padding:8px 12px 0;text-align:center">รอบบิล</td><td style="padding:8px 12px 0;text-align:right">ครบกำหนดชำระ</td></tr><tr style="font-weight:700"><td style="padding:2px 12px 8px">${e(i.id)}</td><td style="padding:2px 12px 8px;text-align:center">${mlab(i)}</td><td style="padding:2px 12px 8px;text-align:right;color:${DOC_C}">${dt(due(i))}</td></tr></table>
<table style="width:100%;border-collapse:collapse;margin-top:10px"><tr>${DOC_BOX('เรียน (ผู้เช่า)', '<b style="color:#1c1917;font-size:14px">คุณ' + e(u.name || '-') + '</b><br>ห้อง ' + i.room + (u.tel ? ' · โทร ' + e(u.tel) : ''), 'padding-right:5px')}${DOC_BOX('ช่องทางชำระเงิน', 'สแกน PromptPay QR ในระบบ แล้วแนบสลิป' + (S.pp ? '<br>พร้อมเพย์ <b style="color:#1c1917">' + e(S.pp) + '</b>' : '') + '<br>หรือชำระเงินสดที่เคาน์เตอร์', 'padding-left:5px')}</tr></table>
<table style="width:100%;border-collapse:collapse;margin-top:14px;font-size:12px"><tr style="color:#78716c"><td style="${th};width:42px">ลำดับ</td><td style="${th}">รายการ</td><td style="${th};text-align:right">จำนวนเงิน (บาท)</td></tr>${rows.map((r, n) => `<tr><td style="${td};vertical-align:top">${n + 1}</td><td style="${td}">${e(r[0])}${r[2] ? '<div style="font-size:11px;color:#78716c">' + e(r[2]) + '</div>' : ''}</td><td style="${td};text-align:right;font-weight:700;vertical-align:top;font-variant-numeric:tabular-nums">${nf(r[1])}</td></tr>`).join('')}</table>
<table style="width:100%;border-collapse:collapse;margin-top:12px"><tr><td style="vertical-align:middle"><div style="font-size:15px;font-weight:700">ยอดที่ต้องชำระ</div><div style="font-size:11px;color:#78716c">(${bahtText(T)})</div></td><td style="text-align:right;vertical-align:middle;white-space:nowrap"><span style="font-size:20px;font-weight:700;color:${DOC_C};font-variant-numeric:tabular-nums">${nf(T)} บาท</span></td></tr></table>
<div style="background:#fbf3ea;border:1px solid #f0dfc8;border-radius:10px;padding:10px 12px;margin-top:14px;font-size:12px;color:#7c5a1e;line-height:1.6">กรุณาชำระภายในวันที่ ${dt(due(i))} · หากชำระหลังวันครบกำหนด คิดค่าปรับวันละ ${fm(S.fpd || 50)} บาท สูงสุดไม่เกิน ${fm(S.max)} บาท${i.fin ? '' : ' · หากพ้นวันที่ ' + dt(new Date(due(i).getTime() + 5 * 864e5)) + ' ถือว่าผิดนัดชำระตามสัญญาเช่า'}</div>
<table style="width:100%;border-collapse:collapse"><tr>${DOC_SIGN(u.name || '-', 'ผู้เช่า')}${DOC_SIGN(S.payee || nm, 'ผู้ออกใบแจ้งหนี้')}</tr></table>
<div style="text-align:center;font-size:11px;color:#a8a29e;margin-top:14px">เอกสารนี้ออกโดยระบบ ${e(nm)}</div></div>`;
}
const vi = id => {
  const i = gi(id),
    can = U && U.role == 'tenant' && i.s == 'unpaid' && mine(i),
    can2 = U && U.role == 'tenant' && i.s == 'pending' && i.mt != 'cash' && mine(i);
  mo(
    docHTML(i, 'inv', 1) +
      '<br><div class="np" style="display:flex;gap:8px;flex-wrap:wrap">' +
      (can ? `<button class="b" onclick="pm('${id}')">ชำระเงิน</button>` : '') +
      (can2 ? `<button class="b" onclick="pm('${id}')">แก้ไข/ส่งสลิปใหม่</button>` : '') +
      '<button class="b b2" onclick="cm()">ปิด</button></div>'
  );
};
pg.con = () => {
  const ad = U.role == 'admin',
    t = D.users
      .filter(u => u.role == 'tenant' && u.room && (U.role != 'tenant' || u.id == U.id))
      .sort((a, b) => !!a.out - !!b.out || a.room - b.room);
  return `<h2>สัญญาเช่า</h2><input type="file" id="cpi" accept="application/pdf" hidden onchange="cpf(this)"><p class="mu">เงินแรกเข้า ฿${fm(D.set.dep)} (มัดจำ + ค่าเช่าล่วงหน้า) บันทึกครั้งเดียว ณ วันเริ่มสัญญา</p><div class="cd sc" style="margin-top:14px"><table><tr><th>ห้อง</th><th>ผู้เช่า</th><th>เริ่มสัญญา</th><th>สิ้นสุด</th><th>เงินแรกเข้า</th><th>สถานะ</th><th>ไฟล์สัญญา (PDF)</th>${ad ? '<th></th>' : ''}</tr>${t.map(u => `<tr><td>${u.room}</td><td>${e(u.name)}</td><td>${dt(u.cs || u.id)}</td><td>${u.ce ? dt(u.ce) : 'ไม่กำหนด'}</td><td>฿${fm(udep(u))}</td><td>${u.out ? '<span class="pl r">สิ้นสุดสัญญา</span>' : '<span class="pl g">มีผลบังคับใช้</span>'}</td><td>${pdfc(u, ad)}</td>${ad ? `<td><button class="b b2 sm" onclick="ec(${u.id})">แก้ไขวันที่</button></td>` : ''}</tr>`).join('') || '<tr><td colspan=8 class=mu>ไม่มีข้อมูล</td></tr>'}</table></div>`;
};
const iv = ts =>
  ts ? new Date(ts - new Date(ts).getTimezoneOffset() * 6e4).toISOString().slice(0, 10) : '';
function ec(id) {
  const u = D.users.find(x => x.id == id);
  mo(
    `<h3>สัญญาเช่า ห้อง ${u.room}</h3><label>วันเริ่มสัญญา</label><input id="c_s" type="date" value="${iv(u.cs || u.id)}"><label>วันสิ้นสุดสัญญา (เว้นว่างได้)</label><input id="c_e" type="date" value="${iv(u.ce)}"><button class="b" onclick="sc2(${id})">บันทึก</button> <button class="b b2" onclick="cm()">ยกเลิก</button>`
  );
}
function sc2(id) {
  const u = D.users.find(x => x.id == id),
    a = $('#c_s').value,
    b = $('#c_e').value;
  if (!a) return alert('ระบุวันเริ่มสัญญา');
  if (b && b < a) return alert('วันสิ้นสุดต้องไม่ก่อนวันเริ่มสัญญา');
  u.cs = new Date(a + 'T00:00:00').getTime();
  if (b) u.ce = new Date(b + 'T00:00:00').getTime();
  else delete u.ce;
  lg('แก้ไขสัญญา ห้อง ' + u.room);
  save();
  cm();
  R();
  tt('✓ บันทึกสัญญาแล้ว');
}
function th(id) {
  const u = D.users.find(x => x.id == id),
    l = D.inv
      .filter(i => (i.uid ? i.uid == id : i.room == u.room))
      .sort((a, b) => b.per.localeCompare(a.per));
  mo(
    `<h3>ประวัติชำระ ${e(u.name)}</h3><small class="mu">ห้อง ${u.room}</small><div class="sc"><table><tr><th>รอบบิล</th><th>ยอด</th><th>สถานะ</th><th>วันที่ชำระ</th></tr>${l.map(i => `<tr><td>${mlab(i)}</td><td>฿${fm(tot(i))}</td><td>${pill(i)}</td><td>${i.paid ? dt(i.paid) : '-'}</td></tr>`).join('') || '<tr><td colspan=4 class=mu>ยังไม่มีบิล</td></tr>'}</table></div><br><button class="b b2" onclick="cm()">ปิด</button>`
  );
}
async function xc() {
  const h = [
      'เลขที่บิล',
      'ห้อง',
      'ผู้เช่า',
      'รอบบิล',
      'ค่าเช่า',
      'ค่าไฟ',
      'อื่นๆ',
      'ค่าปรับ',
      'ยอดสุทธิ',
      'สถานะ',
      'วิธีชำระ',
      'วันที่ชำระ',
    ],
    p2 = n => String(n).padStart(2, '0'),
    // กันสูตรใน Excel: ข้อความที่ขึ้นต้นด้วย = + - @ ให้ใส่ ' นำหน้า (ตัวเลขไม่แตะ)
    q = v => {
      let s = String(v ?? '');
      if (typeof v != 'number' && /^[=+\-@\t\r]/.test(s)) s = "'" + s;
      return '"' + s.replace(/"/g, '""') + '"';
    },
    rows = D.inv.map(i => [
      i.id,
      i.room,
      (tu(i) || {}).name,
      i.per,
      i.rent,
      i.el,
      i.x || 0,
      tot(i) - base(i),
      tot(i),
      SL[st(i)][0],
      i.mt == 'qr' ? 'QR' : i.mt == 'cash' ? 'เงินสด' : '',
      // วันที่ชำระ เช่น "29 ต.ค. 2569 11:21 น." (เป็นข้อความ Excel จึงแสดงครบ ไม่กลายเป็น ####) · ยังไม่ชำระ = ว่าง
      i.paid && st(i) == 'paid'
        ? (d =>
            d.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' }) +
            ' ' +
            p2(d.getHours()) +
            ':' +
            p2(d.getMinutes()) +
            ' น.')(new Date(i.paid))
        : '',
    ]),
    txt = '\ufeff' + [h, ...rows].map(x => x.map(q).join(',')).join('\n'),
    blob = new Blob([txt], { type: 'text/csv;charset=utf-8' });
  let dl = null;
  try {
    dl = window.claude && (await claude.use('downloads'));
  } catch (x) {}
  if (dl) {
    try {
      await dl.save({ filename: 'ttm-report.csv', data: blob });
      tt('✓ ส่งออกแล้ว');
      return;
    } catch (x) {
      if (x && x.code == 'declined') return;
    }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'ttm-report.csv';
  a.click();
}
function cwh(ev) {
  const w = ev.target.closest && ev.target.closest('.cw');
  document.querySelectorAll('.cw.on').forEach(x => {
    if (x !== w) {
      x.classList.remove('on');
      x.querySelector('.tp').style.display = 'none';
      x.querySelectorAll('.hv,.hd').forEach(n => n.setAttribute('opacity', 0));
    }
  });
  if (!w) return;
  const sv = w.querySelector('svg'),
    r = sv.getBoundingClientRect(),
    v = JSON.parse(w.dataset.v),
    l = JSON.parse(w.dataset.l),
    n = v.length,
    mx = Math.max(...v, 1),
    px = ((ev.clientX - r.left) / r.width) * 600,
    X = i => 70 + 520 * (n > 1 ? i / (n - 1) : 0.5);
  let k = 0,
    bd = 1e9;
  for (let i = 0; i < n; i++) {
    const d = Math.abs(X(i) - px);
    if (d < bd) {
      bd = d;
      k = i;
    }
  }
  const cx = X(k),
    cy = 8 + 166 * (1 - v[k] / mx),
    hv = w.querySelector('.hv'),
    hd = w.querySelector('.hd'),
    tp = w.querySelector('.tp');
  hv.setAttribute('x1', cx);
  hv.setAttribute('x2', cx);
  hv.setAttribute('opacity', 1);
  hd.setAttribute('cx', cx);
  hd.setAttribute('cy', cy);
  hd.setAttribute('opacity', 1);
  tp.innerHTML = `<b>${l[k]}</b><div><i style="background:${w.dataset.c}"></i>${w.dataset.n} <b>฿${fm(v[k])}</b></div>`;
  tp.style.display = 'block';
  w.classList.add('on');
  const tw = tp.offsetWidth,
    lx = (cx / 600) * r.width;
  tp.style.left = Math.max(0, Math.min(r.width - tw, lx - tw / 2)) + 'px';
  tp.style.top = Math.max(0, (cy / 200) * r.height - tp.offsetHeight - 14) + 'px';
}
['pointermove', 'pointerdown'].forEach(t => document.addEventListener(t, cwh));
document.addEventListener('mouseout', ev => {
  if (!ev.relatedTarget) cwh({ target: document.body });
});

/* 17_help_news_contacts.js — ช่วยเหลือ/ข่าวสาร/ติดต่อ, LINE, มอบหมายห้อง (ส่วนเสริม)
   (แยกมาจาก script.js บรรทัด 1211-1248; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
let LQ = '',
  TKI = [];
const okImg = f => /^image\/(jpeg|png|webp)$/.test(f.type) && f.size <= 5 * 1024 * 1024,
  rz = (f, max, type, q, cb) => {
    const rd = new FileReader();
    rd.onload = () => {
      const m = new Image();
      m.onload = () => {
        const k = Math.min(1, max / Math.max(m.width, m.height)),
          c = document.createElement('canvas');
        c.width = m.width * k;
        c.height = m.height * k;
        c.getContext('2d').drawImage(m, 0, 0, c.width, c.height);
        cb(c.toDataURL(type, q));
      };
      m.src = rd.result;
    };
    rd.readAsDataURL(f);
  },
  TKS = { open: ['รอดำเนินการ', 'y'], prog: ['กำลังดำเนินการ', 'p'], done: ['เสร็จสิ้น', 'g'] };
// ลิงก์เพิ่มเพื่อน: บัญชี OA (@xxxx) ใช้ /R/ti/p/%40xxxx · LINE ส่วนตัวใช้ /ti/p/~id
const lnUrl = id => {
    id = String(id || '').trim();
    return id.startsWith('@')
      ? 'https://line.me/R/ti/p/' + encodeURIComponent(id)
      : 'https://line.me/ti/p/~' + encodeURIComponent(id);
  },
  lnBotId = v => {
    v = String(v || '')
      .trim()
      .replace(/\s+/g, '');
    return v && !v.startsWith('@') ? '@' + v : v;
  },
  lnBotRow = ad => {
    const b = (D.set.lineBot || '').trim();
    if (!b && !ad) return '';
    return `<div class="lnbt"><div><b>LINE แจ้งเตือน (บอท)</b> ${b ? `<span class="rch">${e(b)}</span>` : '<small class="mu">ยังไม่ได้ตั้งค่า</small>'}<br><small class="mu">ส่งแจ้งเตือนบิล วันครบกำหนด และใบเสร็จให้อัตโนมัติ · ตอบคำถามไม่ได้ · เพิ่มเพื่อนแล้วเชื่อมบัญชีได้ที่หน้าโปรไฟล์</small></div>${b ? `<a class="b b2 sm" target="_blank" rel="noopener" href="${lnUrl(b)}">เพิ่มเพื่อนบอท</a>` : ''}</div>`;
  };
pg.help = () => {
  TKI = [];
  const S = D.set,
    ad = U.role == 'admin',
    tk = (D.tk = D.tk || []).filter(t => ad || t.uid == U.id).sort((a, b) => b.t - a.t),
    id = (S.line || '').trim();
  return `<div class="hd2"><div><h2>ศูนย์ช่วยเหลือ</h2><p class="mu" style="margin:2px 0">แจ้งปัญหาหรือสอบถามผู้ดูแลได้ที่นี่ ผู้ดูแลจะตอบกลับในหน้านี้</p></div></div>
<div class="hlp" style="max-width:780px"><h3 style="margin:18px 0 4px">ช่องทางการติดต่อ</h3><p class="mu" style="margin:0 0 12px">ติดต่อหอพักได้ทางโทรศัพท์หรือ LINE</p>
<div class="ln2"><div class="lnh"><i class="lni"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.5 3 2 6.6 2 11c0 2.5 1.4 4.7 3.7 6.2-.2.8-.7 2.7-.8 3.1 0 0-.1.3.2.4.2.1.4 0 .4 0 .5-.1 3-2 4.1-2.8.8.1 1.6.2 2.4.2 5.5 0 10-3.6 10-8S17.5 3 12 3z"/></svg></i><b>LINE ติดต่อสอบถาม</b></div><div class="lnb"><div class="lq">${S.lineqr ? `<img src="${S.lineqr}" alt="QR LINE">` : 'พื้นที่ใส่ QR LINE<br>' + (ad ? '(กดแก้ไขเพื่อเพิ่ม)' : '(ผู้ดูแลยังไม่ได้เพิ่ม)')}</div><div class="lnx"><h3 class="lid">${id ? e(id) : 'ยังไม่ได้ตั้งค่า LINE ID'}</h3><small class="mu lns">ติดต่อสอบถาม · ${PN()}</small><p class="mu lnt">สแกน QR หรือค้นหา LINE ID เพื่อพูดคุยกับผู้ดูแลหอพัก</p><div class="lna">${id ? `<a class="b lgb" target="_blank" rel="noopener" href="${lnUrl(id)}">เพิ่มเพื่อนใน LINE</a>` : ''}${ad ? '<button class="b b2 sm" onclick="le()">แก้ไข LINE</button>' : ''}</div></div></div>${lnBotRow(ad)}</div>
${ad ? '' : contactCard()}${ad ? '' : `<h3 style="margin:28px 0 12px">ส่งคำขอใหม่</h3><div class="cd"><label>หมวดหมู่</label><select id="tkc"><option value="">เลือกหมวดหมู่</option>${['ปัญหาการชำระเงิน', 'ใบแจ้งหนี้ / ค่าไฟ', 'ซ่อมบำรุง', 'บัญชีผู้ใช้', 'อื่นๆ'].map(x => `<option>${x}</option>`).join('')}</select><label>หัวข้อ</label><input id="tkt" placeholder="อธิบายปัญหาโดยย่อ" maxlength="100"><label>รายละเอียด</label><textarea id="tkb" rows="4" maxlength="2000" placeholder="กรุณาอธิบายปัญหาอย่างละเอียด..."></textarea><label>แนบรูปภาพ (ไม่บังคับ)</label><div style="margin:6px 0"><input type="file" id="tkf" accept="image/jpeg,image/png,image/webp" multiple hidden onchange="tki(this)"><button class="b b2 sm" onclick="$('#tkf').click()">แนบรูปภาพ</button> <small class="mu">สูงสุด 5 รูป (JPEG, PNG, WebP) · ไม่เกิน 5MB ต่อรูป</small></div><div id="tkp" class="fl"></div><div style="text-align:right"><button class="b" onclick="tks()">ส่งคำขอ</button></div></div>`}
<h3 style="margin:28px 0 12px">${ad ? 'คำขอความช่วยเหลือจากผู้ใช้' : 'คำขอของฉัน'}</h3>${
    tk
      .map(
        t =>
          `<div class="cd" style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><div><b>${e(t.title)}</b> <span class="rch">${e(t.cat)}</span><br><small class="mu">${e(t.name)}${t.room ? ' · ห้อง ' + t.room : ''} · ${dt(t.t)}</small></div>${
            ad
              ? `<select style="width:auto;margin:0" onchange="tkst('${t.id}',this.value)">${Object.entries(
                  TKS
                )
                  .map(
                    ([k, v]) =>
                      `<option value="${k}" ${t.s == k ? 'selected' : ''}>${v[0]}</option>`
                  )
                  .join('')}</select>`
              : `<span class="pl ${TKS[t.s][1]}">${TKS[t.s][0]}</span>`
          }</div><p style="white-space:pre-line;margin:10px 0">${e(t.body)}</p>${(t.imgs || []).map((x, i) => `<img class="tmb" src="${x}" onclick="tkv('${t.id}',${i})"> `).join('')}${t.reply ? `<div class="note" style="margin-top:10px">ตอบกลับจากผู้ดูแลระบบ${t.rby ? ' (' + e(t.rby) + ')' : ''}<br>${e(t.reply)}</div>` : ''}${ad ? `<textarea maxlength="2000" id="rp_${t.id}" rows="2" placeholder="พิมพ์ข้อความตอบกลับ…" style="margin-top:10px">${e(t.reply || '')}</textarea><div style="text-align:right"><button class="b sm" onclick="tkrp('${t.id}')">ส่งคำตอบ</button></div>` : ''}</div>`
      )
      .join('') || '<div class="cd mu" style="text-align:center">ยังไม่มีคำขอ</div>'
  }</div>`;
};
function tkr() {
  $('#tkp').innerHTML = TKI.map(
    (x, i) =>
      `<span style="position:relative"><img class="tmb" src="${x}"><b onclick="TKI.splice(${i},1);tkr()" style="position:absolute;top:-6px;right:-6px;background:#dc2626;color:#fff;border-radius:50%;width:18px;height:18px;text-align:center;font-size:12px;cursor:pointer;line-height:18px">×</b></span>`
  ).join('');
}
function tki(el) {
  [...el.files].forEach(f => {
    if (TKI.length >= 5) return alert('แนบได้สูงสุด 5 รูป');
    if (!okImg(f)) return alert('รองรับ JPEG / PNG / WebP ไม่เกิน 5MB ต่อรูป');
    rz(f, 640, 'image/jpeg', 0.6, u => {
      if (TKI.length < 5) {
        TKI.push(u);
        tkr();
      }
    });
  });
  el.value = '';
}
function tks() {
  const c = $('#tkc').value,
    t = $('#tkt').value.trim(),
    b = $('#tkb').value.trim();
  if (!c || !t || !b) return alert('กรอกหมวดหมู่ หัวข้อ และรายละเอียดให้ครบ');
  D.tk.unshift({
    id: 'TK' + Date.now(),
    uid: U.id,
    name: U.name,
    room: U.room || null,
    cat: c,
    title: t,
    body: b,
    imgs: TKI.slice(),
    t: Date.now(),
    s: 'open',
  });
  lg('ส่งคำขอช่วยเหลือ: ' + t);
  save();
  R();
  tt('✓ ส่งคำขอแล้ว');
}
function tkst(id, v) {
  const t = D.tk.find(x => x.id == id);
  t.s = v;
  lg('เปลี่ยนสถานะคำขอ ' + t.title);
  save();
  R();
  tt('✓ อัปเดตสถานะแล้ว');
}
function tkv(id, i) {
  mo(
    `<img src="${D.tk.find(x => x.id == id).imgs[i]}" style="width:100%;border-radius:12px"><br><br><button class="b b2" onclick="cm()">ปิด</button>`
  );
}
function le() {
  const S = D.set;
  LQ = S.lineqr || '';
  mo(
    `<h3>LINE ติดต่อสอบถาม</h3><label>LINE ID สำหรับพูดคุย (LINE ส่วนตัว หรือ OA ที่มีคนตอบ)</label><input id="l_id" maxlength="60" value="${e(S.line || '')}" placeholder="เช่น myline หรือ @ttmansion"><label>รูป QR Code LINE</label><div class="lq" style="margin:6px 0 10px" id="l_pv">${S.lineqr ? `<img src="${S.lineqr}">` : 'ยังไม่มีรูป'}</div><input type="file" id="l_f" accept="image/jpeg,image/png,image/webp" hidden onchange="lqf(this)"><button class="b b2 sm" onclick="$('#l_f').click()">เลือกรูป QR</button> <button class="b b2 sm" onclick="LQ='';$('#l_pv').textContent='ลบรูปแล้ว'">ลบรูป</button><h3 style="margin-top:22px">LINE แจ้งเตือน (บอท)</h3><label>Bot basic ID ของบอทแจ้งเตือน (ดูได้ใน LINE Developers แท็บ Messaging API)</label><input id="l_bot" value="${e(S.lineBot || '')}" placeholder="เช่น @130kmbel"><br><br><button class="b" onclick="ls()">บันทึก</button> <button class="b b2" onclick="cm()">ยกเลิก</button>`
  );
}
function lqf(el) {
  const f = el.files[0];
  el.value = '';
  if (!f) return;
  if (!okImg(f)) return alert('รองรับ JPEG / PNG / WebP ไม่เกิน 5MB');
  rz(f, 480, 'image/png', 1, u => {
    LQ = u;
    $('#l_pv').innerHTML = `<img src="${u}">`;
  });
}
function ls() {
  D.set.line = $('#l_id').value.trim();
  D.set.lineBot = lnBotId($('#l_bot').value);
  if (LQ) D.set.lineqr = LQ;
  else delete D.set.lineqr;
  lg('แก้ไขช่องทาง LINE');
  save();
  cm();
  R();
  tt('✓ บันทึกแล้ว');
}
pg.news = () => {
  const ad = U.role == 'admin',
    n = (D.news = D.news || []).slice().sort((a, b) => b.t - a.t);
  return `<div class="hd2"><i class="ci" style="width:44px;height:44px;font-size:20px">▣</i><div style="flex:1"><h2>ข่าวสาร</h2><p class="mu" style="margin:2px 0">ประกาศและข่าวสารจาก ${PN()}</p></div>${ad ? '<button class="b" onclick="nw()">+ ประกาศข่าว</button>' : ''}<button class="b b2 sm np" onclick="R()" title="รีเฟรช">⟳</button></div><div style="max-width:780px">${n.map(x => `<div class="cd" style="margin-bottom:12px"><div class="ch"><b style="font-size:17px">${e(x.title)}</b>${ad ? `<button class="b b2 sm" onclick="nd('${x.id}')">ลบ</button>` : ''}</div><small class="mu">${dt(x.t)} · ${e(x.by || '')}</small><p style="white-space:pre-line;margin:10px 0 0">${e(x.body)}</p></div>`).join('') || `<div class="mu" style="text-align:center;padding:70px 0"><div class="ci" style="width:56px;height:56px;margin:0 auto 12px;font-size:24px;border-radius:50%">▣</div>ยังไม่มีข่าวสาร</div>`}</div>`;
};
function nw() {
  mo(
    `<h3>ประกาศข่าว</h3><label>หัวข้อ</label><input id="n_t" maxlength="100"><label>รายละเอียด</label><textarea id="n_b" rows="5" maxlength="3000"></textarea><button class="b" onclick="ns()">ประกาศ</button> <button class="b b2" onclick="cm()">ยกเลิก</button>`
  );
}
function ns() {
  const t = $('#n_t').value.trim(),
    b = $('#n_b').value.trim();
  if (!t || !b) return alert('กรอกหัวข้อและรายละเอียด');
  D.news.unshift({ id: 'N' + Date.now(), t: Date.now(), title: t, body: b, by: U.name });
  lg('ประกาศข่าว: ' + t);
  save();
  cm();
  R();
  tt('✓ ประกาศข่าวแล้ว');
}
function nd(id) {
  cf('ลบข่าวนี้?', () => {
    D.news = D.news.filter(x => x.id != id);
    lg('ลบข่าว');
    save();
    R();
  });
}
const NVA = [
  ['dash', 'แดชบอร์ด', '▦'],
  ['rooms', 'ห้องพัก', '⌂'],
  ['ten', 'ผู้เช่า', PI],
  ['con', 'สัญญาเช่า', '▥'],
  ['met', 'มิเตอร์ & ออกบิล', '◔'],
  ['pay', 'รับชำระเงิน', '▤'],
  ['rep', 'รายงาน', '☰'],
  ['set', 'ตั้งค่า', '⚙'],
  ['help', 'ช่วยเหลือ', '◍'],
  ['news', 'ข่าวสาร', '▣'],
  ['prof', 'โปรไฟล์', '◉'],
];
// ไฟล์สัญญาเช่า PDF: เก็บแยกต่อสัญญา (ผู้เช่าแต่ละคน) ไม่เขียนทับสัญญาของผู้เช่าคนก่อน
let CPU = 0;
const pdfc = (u, ad) => {
  const f = u && u.cpdf,
    id = u && u.id;
  return f
    ? `<button class="b b2 sm" style="border:1px solid var(--ac);color:var(--ac);max-width:100%;text-align:left" title="${e(f.name)}" onclick="cpv(${id})">${NI('doc')}${e(f.name.length > 24 ? f.name.slice(0, 22) + '…' : f.name)}</button><br><small class="mu">${Math.round(f.size / 1024)} KB</small>${ad ? ` <button class="b b2 sm" onclick="CPU=${id};$('#cpi').click()">เปลี่ยน</button> <button class="b b2 sm" onclick="cpd(${id})">ลบ</button>` : ''}`
    : ad
      ? `<button class="b b2 sm" onclick="CPU=${id};$('#cpi').click()">อัปโหลด PDF</button>`
      : '<small class="mu">ยังไม่มีไฟล์</small>';
};
function cpf(el) {
  const f = el.files[0];
  el.value = '';
  if (!f) return;
  if (f.type != 'application/pdf' && !/\.pdf$/i.test(f.name)) return alert('รองรับเฉพาะไฟล์ PDF');
  if (f.size > 2 * 1024 * 1024)
    return alert('ไฟล์ใหญ่เกิน 2MB (พื้นที่จัดเก็บของเบราว์เซอร์จำกัด)');
  const rd = new FileReader();
  rd.onload = () => {
    const u = D.users.find(x => x.id == CPU);
    if (!u) return;
    const old = u.cpdf;
    u.cpdf = { name: f.name, size: f.size, data: rd.result, t: Date.now() };
    try {
      localStorage.setItem(K, JSON.stringify(D));
    } catch (x) {
      if (old) u.cpdf = old;
      else delete u.cpdf;
      return alert('พื้นที่จัดเก็บเต็ม ไม่สามารถเก็บไฟล์นี้ได้');
    }
    lg('อัปโหลดไฟล์สัญญา ห้อง ' + u.room + ' (' + u.name + ')');
    R();
    tt('✓ อัปโหลดไฟล์สัญญา ห้อง ' + u.room + ' แล้ว');
  };
  rd.readAsDataURL(f);
}
function cpd(id) {
  const u = D.users.find(x => x.id == id);
  if (!u) return;
  cf('ลบไฟล์สัญญาของ ' + u.name + ' (ห้อง ' + u.room + ')?', () => {
    delete u.cpdf;
    lg('ลบไฟล์สัญญา ห้อง ' + u.room + ' (' + u.name + ')');
    save();
    R();
  });
}
function cpv(id) {
  const u = D.users.find(x => x.id == id);
  if (!u || !u.cpdf) return;
  const b = atob(u.cpdf.data.split(',')[1]),
    a = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
  const url = URL.createObjectURL(new Blob([a], { type: 'application/pdf' }));
  mo(
    `<h3>สัญญาเช่า ห้อง ${u.room}</h3><small class="mu">${e(u.name)} · ${e(u.cpdf.name)}</small><iframe src="${url}" style="width:100%;height:62vh;border:1px solid var(--ln);border-radius:12px;margin:10px 0"></iframe><a class="b b2" target="_blank" rel="noopener" href="${url}">เปิดในแท็บใหม่</a> <button class="b b2" onclick="cm()">ปิด</button>`
  );
  $('#mc').style.maxWidth = '860px';
}
const UN = () => D.users.filter(u => u.role == 'tenant' && !u.room && !u.out);
const contactsOf = () => {
  const L =
    D.contacts && D.contacts.length
      ? D.contacts
      : D.users
          .filter(u => u.role == 'admin' || u.role == 'owner')
          .map(u => ({ role: u.role, name: u.name, phone: u.tel }));
  const f = x => L.find(y => y.role == x) || {};
  return { owner: f('owner'), admin: f('admin') };
};
function contactCard() {
  const C = contactsOf(),
    rows =
      U.role == 'tenant'
        ? [
            ['เจ้าของกิจการ', C.owner],
            ['ผู้ดูแลระบบ', C.admin],
          ]
        : [['ผู้ดูแลระบบ', C.admin]];
  return `<h3 style="margin:28px 0 12px">เบอร์โทรติดต่อ</h3><div class="cd">${rows.map((x, i) => `<div class="bd" style="padding:10px 0;align-items:center;${i ? 'border-top:1px solid var(--ln)' : ''}"><span><b>${i + 1}. ${x[0]}</b><br><small class="mu">${e(x[1].name || '')}</small></span>${x[1].phone ? `<a class="b sm" style="text-decoration:none" href="tel:${e(x[1].phone)}">โทร ${e(x[1].phone)}</a>` : '<small class="mu">ยังไม่ได้ตั้งค่าเบอร์โทร</small>'}</div>`).join('')}</div>`;
}
function tkrp(id) {
  const t = D.tk.find(x => x.id == id),
    v = $('#rp_' + id).value.trim();
  if (!v) return alert('พิมพ์ข้อความตอบกลับ');
  t.reply = v;
  t.rby = U.name;
  t.rt = Date.now();
  if (t.s == 'open') t.s = 'prog';
  lg('ตอบคำขอ ' + t.title);
  save();
  R();
  tt('✓ ส่งคำตอบแล้ว');
}

/* 18_shell_render_v2_helpers.js — โครงหน้า R(), ชุดไอคอน SVG, สลับธีม/เมนู, skeleton
   (แยกมาจาก script.js บรรทัด 1249-1292; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
// ---- shell ----
function R() {
  const o = document.querySelector('.sb'),
    l = o ? o.scrollLeft : 0;
  if (P == 'met')
    document.querySelectorAll('#app input[id^=m],#app input[id^=x]').forEach(i => {
      if (/^(m|x|xn)\d+$/.test(i.id)) MV[PER + i.id] = i.value;
    });
  R0();
  mbl();
  if (P == 'met')
    Object.keys(MV).forEach(k => {
      if (k.startsWith(PER)) {
        const i = document.getElementById(k.slice(PER.length));
        if (i && i.value === '' && MV[k] !== '') {
          i.value = MV[k];
          const n = +k.slice(PER.length).replace(/^\D+/, '');
          if (n && document.getElementById('u' + n)) lv(n);
        }
      }
    });
  const n = document.querySelector('.sb');
  if (n) {
    // แถบเมนูวาดใหม่ทุกครั้ง: กลับไปตำแหน่งเดิมทันที (instant) ไม่ให้เห็นแถบไหล
    n.scrollTo({ left: l, behavior: 'instant' });
    const t = n.querySelector('.nv.on');
    // เมนูที่กดอยู่ตำแหน่งเดิม ไม่เลื่อนแถบ; เลื่อนให้เห็นเฉพาะเมื่อเมนูที่เลือกอยู่นอกจอทั้งชิ้น
    // (เช่น เปิดหน้าจากลิงก์ในแดชบอร์ด)
    if (t) {
      const A = n.getBoundingClientRect(),
        B = t.getBoundingClientRect();
      if (B.right <= A.left)
        n.scrollTo({ left: n.scrollLeft - (A.left + 8 - B.left), behavior: 'instant' });
      else if (B.left >= A.right)
        n.scrollTo({ left: n.scrollLeft + B.right - (A.right - 8), behavior: 'instant' });
    }
  }
}

// ===== V2 (ปรับดีไซน์): ชุดไอคอน SVG เดียวกัน + ตัวช่วยธีม/ภาษา/เมนู/สถานะโหลด — ไม่แตะลอจิกธุรกิจเดิม =====
const SV = (p, c) =>
  `<svg${c ? ` class="${c}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC = {
  dash: SV(
    '<rect x="3" y="3" width="7" height="9" rx="1.6"/><rect x="14" y="3" width="7" height="5" rx="1.6"/><rect x="14" y="12" width="7" height="9" rx="1.6"/><rect x="3" y="16" width="7" height="5" rx="1.6"/>'
  ),
  rooms: SV('<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5h4v5"/>'),
  ten: SV(
    '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M18.2 14.9c1.9.7 3.3 2.3 3.3 5.1"/>'
  ),
  con: SV(
    '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'
  ),
  met: SV(
    '<path d="M4 18a8 8 0 1 1 16 0"/><path d="m12 18 4-6"/><circle cx="12" cy="18" r="1.2" fill="currentColor"/>'
  ),
  pay: SV('<rect x="2.5" y="5" width="19" height="14" rx="2.6"/><path d="M2.5 10h19M6.5 15h4"/>'),
  rep: SV('<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>'),
  set: SV(
    '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>'
  ),
  help: SV(
    '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1.1 1-1.1 1.8M12 17h.01"/>'
  ),
  news: SV(
    '<path d="M4 5h13v14a1 1 0 0 0 1 1H6a2 2 0 0 1-2-2z"/><path d="M17 9h3v9a2 2 0 0 1-2 2M8 9h5M8 13h5M8 17h3"/>'
  ),
  prof: SV('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>'),
  my: SV('<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'),
  hist: SV('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>'),
  out: SV('<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>'),
  mail: SV('<rect x="3" y="5" width="18" height="14" rx="2.4"/><path d="m3.5 7 8.5 6 8.5-6"/>'),
  key: SV('<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3M14 9l2 2"/>'),
  lock: SV(
    '<rect x="4.5" y="10.5" width="15" height="10" rx="2.4"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'
  ),
  chev: SV('<path d="m15 18-6-6 6-6"/>'),
  cash: SV(
    '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/>'
  ),
  warn: SV('<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.2h.01"/>'),
  doc: SV('<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>'),
  ok: SV('<circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.7 2.7L16.2 9.5"/>'),
  info: SV('<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.8h.01"/>'),
  up: SV('<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>'),
  dl: SV('<path d="M12 4v12M7 11l5 5 5-5"/><path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>'),
  top: SV('<path d="m6 15 6-6 6 6"/>'),
  sun: SV(
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    's'
  ),
  moon: SV('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>', 'm'),
};
const IG = {
  '⌂': IC.rooms,
  '▥': IC.con,
  '◔': IC.met,
  '▤': IC.my,
  '฿': IC.pay,
  '☰': IC.rep,
  '✉': IC.mail,
  '🔑': IC.key,
  '🔒': IC.lock,
};
// ไอคอนเส้นเล็กสำหรับวางหน้าข้อความ (แทนอีโมจิ)
const NI = n => `<i class="ni">${IC[n]}</i>`;
const T2 = s => (LANG == 'en' ? tl(s) : s);
const THB = () =>
  `<button class="thm" type="button" onclick="toggleTheme()" aria-label="สลับธีม" data-tip="${T2('สลับธีม')}">${IC.sun}${IC.moon}</button>`;
const TGL = c =>
  `<span class="tgl ${c || ''}"><span class="seg"><span class="${LANG == 'th' ? 'on' : ''}" onclick="setPf('lang','th')">TH</span><span class="${LANG == 'en' ? 'on' : ''}" onclick="setPf('lang','en')">EN</span></span>${THB()}</span>`;
function applyTheme(v) {
  /* สลับธีมแบบ cross-fade ทั้งหน้า (View Transitions) -> เนียนเท่ากันทุกองค์ประกอบ รวมถึงพื้นหลังไล่สี
     ถ้าเบราว์เซอร์ไม่รองรับ หรือผู้ใช้ตั้งลดการเคลื่อนไหว จะใช้ transition สีแบบเดียวกันทั้งหน้าแทน */
  const r = document.documentElement;
  if (r.dataset.theme === v && THEME === v) return;
  THEME = v;
  const commit = () => {
    r.dataset.theme = v;
    try {
      localStorage.setItem('ttm_theme', v);
    } catch (x) {}
    let mt = document.querySelector('meta[name=theme-color]');
    if (!mt) {
      mt = document.createElement('meta');
      mt.name = 'theme-color';
      document.head.appendChild(mt);
    }
    mt.content = v == 'dark' ? '#110f1d' : '#fbf6f0';
    syncThemeUI();
  };
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (document.startViewTransition && !calm) {
    clearTimeout(applyTheme.t);
    r.classList.remove('theme-anim');
    r.classList.add('theme-vt');
    let t;
    try {
      t = document.startViewTransition(commit);
    } catch (x) {
      t = null;
    }
    if (t) {
      const done = () => r.classList.remove('theme-vt');
      t.finished.then(done, done);
      return;
    }
    r.classList.remove('theme-vt');
  }
  r.classList.add('theme-anim');
  commit();
  clearTimeout(applyTheme.t);
  applyTheme.t = setTimeout(() => r.classList.remove('theme-anim'), 520);
}
function toggleTheme() {
  applyTheme(THEME == 'dark' ? 'light' : 'dark');
}
function syncThemeUI() {
  const dk = THEME == 'dark';
  document.querySelectorAll('.tsw').forEach(el => {
    el.classList.toggle('on', dk);
    el.setAttribute('onclick', "setPf('theme','" + (dk ? 'light' : 'dark') + "')");
    const b = el.previousElementSibling;
    if (b && b.tagName == 'B') b.textContent = dk ? 'โหมดกลางคืน' : 'โหมดกลางวัน';
  });
  document.querySelectorAll('.thm').forEach(b => b.setAttribute('aria-pressed', dk));
}
function toggleSb() {
  const m = document.documentElement.classList.toggle('sb-mini');
  try {
    localStorage.setItem('ttm_sb', m ? '1' : '0');
  } catch (x) {}
}
function snapForm() {
  const a = document.activeElement,
    s = {
      y: window.scrollY,
      f: [],
      a: a && a.id ? { id: a.id, s: a.selectionStart, e: a.selectionEnd } : null,
    };
  document.querySelectorAll('#app input,#app textarea,#app select').forEach(el => {
    if (el.id && el.type != 'file')
      s.f.push([el.id, el.type == 'checkbox' || el.type == 'radio' ? el.checked : el.value]);
  });
  return s;
}
function restoreForm(s) {
  s.f.forEach(([id, v]) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (el.type == 'checkbox' || el.type == 'radio') {
      el.checked = v;
    } else if (el.value !== v) el.value = v;
  });
  window.scrollTo(0, s.y);
  if (s.a) {
    const el = document.getElementById(s.a.id);
    if (el) {
      el.focus({ preventScroll: true });
      try {
        el.setSelectionRange(s.a.s, s.a.e);
      } catch (x) {}
    }
  }
}
function skel() {
  const a = $('#app');
  if (!a) return;
  a.innerHTML = `<div class="app"><div class="sb np sk-sb"><i class="sk sk-logo"></i>${'<i class="sk sk-nv"></i>'.repeat(7)}</div><div class="mn"><div class="sk sk-top"></div><div class="sk sk-h"></div><div class="dg3"><div class="cd sk"></div><div class="cd sk"></div><div class="cd sk"></div></div><div class="cd sk" style="height:240px"></div></div></div>`;
}
function R0() {
  const a = $('#app');
  if (!U) {
    if (!['home', 'login', 'forgot', 'recover'].includes(P)) P = 'home';
    a.innerHTML = { home, login, reg: login, forgot, recover }[P]();
    if (P == 'home') lp();
    a.onpointermove = e => {
      a.style.setProperty('--mx', ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
      a.style.setProperty('--my', ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
    };
    return;
  }
  a.onpointermove = null;
  a.style.removeProperty('--mx');
  a.style.removeProperty('--my');
  const ad = U.role == 'admin',
    ow = U.role == 'owner',
    nv = ow
      ? [
          ['dash', 'แดชบอร์ด', '▦'],
          ['rooms', 'ห้องพัก', '⌂'],
          ['con', 'สัญญาเช่า', '▥'],
          ['debt', 'ติดตามหนี้ค้าง', '⚑'],
          ['rep', 'รายงาน', '☰'],
          ['help', 'ช่วยเหลือ', '◍'],
          ['news', 'ข่าวสาร', '▣'],
          ['prof', 'โปรไฟล์', '◉'],
        ]
      : ad
        ? window.TTM_PV
          ? // โหมดตัวอย่าง: แอดมินเห็นเฉพาะเมนูเหล่านี้ (ไม่แสดง รายงาน ตั้งค่า ช่วยเหลือ ข่าวสาร)
            NVA.filter(n => ['dash', 'rooms', 'ten', 'con', 'met', 'pay', 'debt', 'prof'].includes(n[0]))
          : NVA
        : [
            ['my', 'ใบแจ้งหนี้ของฉัน', '▤'],
            ['hist', 'ประวัติ & ใบเสร็จ', '☰'],
            ['con', 'สัญญาเช่า', '▥'],
            ['help', 'ช่วยเหลือ', '◍'],
            ['news', 'ข่าวสาร', '▣'],
            ['prof', 'โปรไฟล์', '◉'],
          ];
  if (!nv.some(n => n[0] == P)) P = nv[0][0];
  a.innerHTML = `<div class="app"><div class="sb np"><div class="logo" style="margin-bottom:14px"><img class="lgi" src="${LG}" alt=""><div>T&T MANSION<br><small class="ac">PAYMENT SYSTEM</small></div></div>${nv.map(n => `<div class="nv ${P == n[0] ? 'on' : ''}" onclick="go('${n[0]}')" data-tip="${T2(n[1])}"><i>${IC[n[0]] || n[2]}</i><span>${n[1]}</span></div>`).join('')}<button class="sbt np" type="button" onclick="toggleSb()" data-tip="${T2('ย่อ/ขยายเมนู')}">${IC.chev}<span>ย่อเมนู</span></button></div><div class="mn${ow ? ' ro' : ''}" data-pg="${P}"><div class="top np">${ad ? `<input type="search" enterkeyhint="search" placeholder="ค้นหาห้อง ผู้เช่า หรือเลขที่บิล (กด Enter)" value="${e(Q)}" onkeydown="if(event.key=='Enter'){Q=this.value;F='all';go('pay')}">` : '<span style="flex:1"></span>'}<span class="me" onclick="go('prof')" data-tip="${T2('โปรไฟล์ของฉัน')}">${av(U, 36)}<b>${e(U.name)}</b></span>${THB()}<span class="seg"><span class="${LANG == 'th' ? 'on' : ''}" onclick="setPf('lang','th')">TH</span><span class="${LANG == 'en' ? 'on' : ''}" onclick="setPf('lang','en')">EN</span></span><button class="b b2 sm lo" onclick="askOut()" data-tip="${T2('ออกจากระบบ')}">${IC.out}<span class="lbl">ออกจากระบบ</span></button></div>${pg[P]()}<p class="mu np appv">เวอร์ชันระบบ ${APP_V}</p></div></div>`;
}

/* 19_supabase_boot.js — Supabase: เริ่มต้น เข้าสู่ระบบ รีเซ็ต
   (แยกมาจาก script.js บรรทัด 1293-1320; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
// ===================== Supabase mode (ใช้เมื่อกรอก URL + anon key ที่ด้านบนไฟล์) =====================
const SBX = {
    cl: null,
    snap: {},
    q: Promise.resolve(),
    t: null,
    rt: null,
    ch: null,
    uid: null,
    recov: false,
  },
  NEWID = () =>
    window.crypto && crypto.randomUUID
      ? crypto.randomUUID()
      : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
          const r = (Math.random() * 16) | 0;
          return (c == 'x' ? r : (r & 3) | 8).toString(16);
        }),
  ISO = t => (t ? new Date(t).toISOString() : null),
  tsv = v => (v ? new Date(v).getTime() : undefined),
  DD = t =>
    t ? new Date(t - new Date(t).getTimezoneOffset() * 6e4).toISOString().slice(0, 10) : null,
  D2T = s => (s ? new Date(s + 'T00:00:00').getTime() : undefined),
  pubUrl = (b, p) => (p ? SBX.cl.storage.from(b).getPublicUrl(p).data.publicUrl : undefined),
  d2b = u => {
    const [h, b] = u.split(','),
      m = h.match(/:(.*?);/)[1],
      s = atob(b),
      a = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i);
    return new Blob([a], { type: m });
  },
  SB_ORD = [
    'app_settings',
    'rooms',
    'users',
    'tenants',
    'contracts',
    'meter_readings',
    'invoices',
    'invoice_items',
    'payments',
    'support_tickets',
    'news',
  ];
const forgotSB = () =>
    auth(
      'ลืมรหัสผ่าน',
      'กรอกอีเมลที่ลงทะเบียนไว้ ระบบจะส่งลิงก์ตั้งรหัสผ่านใหม่ให้ทางอีเมล',
      `<div class="ah"><span class="ib">${IC.key}</span><div><h2>ลืมรหัสผ่าน</h2><small class="mu">ส่งลิงก์รีเซ็ตทางอีเมล</small></div><b class="ac bk" onclick="go('login')">‹ กลับ</b></div>${fld('em', 'อีเมล', '✉', 'email')}<button class="b go" style="width:100%" onclick="fp()">ส่งลิงก์ตั้งรหัสผ่านใหม่ →</button>`,
      'จำรหัสผ่านได้แล้ว?',
      'เข้าสู่ระบบ',
      'login'
    ),
  recover = () =>
    auth(
      'ตั้งรหัสผ่านใหม่',
      'กรอกรหัสผ่านใหม่ของคุณ',
      `<div class="ah"><span class="ib">${IC.key}</span><div><h2>ตั้งรหัสผ่านใหม่</h2><small class="mu">จากลิงก์ในอีเมล</small></div></div>${fld('pw', 'รหัสผ่านใหม่ (อย่างน้อย 8 ตัว)', '🔑', 'password')}${fld('pw2', 'ยืนยันรหัสผ่านใหม่', '🔑', 'password')}<button class="b go" style="width:100%" onclick="rp()">บันทึกรหัสผ่านใหม่ →</button>`,
      'ยกเลิก?',
      'เข้าสู่ระบบ',
      'login'
    );

async function sbInit() {
  await new Promise((ok, no) => {
    if (window.supabase) return ok();
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
    // ตรวจว่าไฟล์จาก CDN ไม่ถูกแก้ไข (Subresource Integrity)
    s.integrity = 'sha384-0w2KAL2YHP6wKOkUDzkCDGgVvfmHnj02DHeQ6XcHOgTfFsGyonKOpShMH1x6nk9o';
    s.crossOrigin = 'anonymous';
    s.onload = ok;
    s.onerror = () => no(new Error('โหลดไลบรารี supabase-js ไม่สำเร็จ'));
    document.head.appendChild(s);
  });
  SBX.cl = supabase.createClient(SB_CFG.url, SB_CFG.key, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true },
  });
  SBX.cl.auth.onAuthStateChange(ev => {
    if (ev == 'PASSWORD_RECOVERY') {
      SBX.recov = true;
      P = 'recover';
      R();
    }
    // หลุดจากระบบเองระหว่างใช้งาน (ออกจากระบบ/เปลี่ยนรหัสจากเครื่องอื่น หรือเซสชันหมดอายุ)
    // กดออกจากระบบเองจะล้าง U ก่อน จึงไม่เข้าเงื่อนไขนี้
    if (ev == 'SIGNED_OUT') setTimeout(sbExpired, 0);
  });
}
// พากลับหน้าเข้าสู่ระบบ พร้อมบอกเหตุผล (แทนที่จะค้างหน้าเดิมแล้วบันทึกอะไรไม่ได้)
async function sbExpired() {
  if (!U || SBX.recov) return;
  try {
    const {
      data: { session },
    } = await SBX.cl.auth.getSession();
    if (session) return;
  } catch (_) {}
  if (!U) return;
  try {
    sbReset();
  } catch (_) {}
  U = null;
  P = 'login';
  try {
    localStorage.removeItem('ttm_s');
  } catch (_) {}
  try {
    $('#mo').style.display = 'none';
  } catch (_) {}
  try {
    pubLoad();
  } catch (_) {}
  R();
  alert('การเข้าสู่ระบบหมดอายุ หรือมีการออกจากระบบจากเครื่องอื่น\nกรุณาเข้าสู่ระบบใหม่');
}
async function sbBoot() {
  await sbInit();
  // ไม่ได้ใช้งานเกินเวลาที่กำหนดตั้งแต่ครั้งก่อน: ออกจากระบบก่อนเปิดหน้า (32_idle_timeout.js)
  if (typeof idleBoot == 'function') await idleBoot();
  pubLoad(true);
  pubInfoLoad();
  const {
    data: { session },
  } = await SBX.cl.auth.getSession();
  if (session && !SBX.recov) {
    skel();
    try {
      await sbEnter();
    } catch (x) {
      alert(thErr(x));
    }
    if (!U) R();
  }
}
async function sbEnter(fresh) {
  await sbLoad();
  U = D.users.find(u => u._uid == SBX.uid) || null;
  if (!U) {
    await SBX.cl.auth.signOut();
    return alert('ไม่พบข้อมูลบัญชีในระบบ');
  }
  // ผู้เช่าที่ย้ายออกแล้วเข้าได้เฉพาะเมื่อยังมีบิลค้าง (เช่น บิลย้ายออก) เพื่อชำระให้เสร็จ
  if (U.out && !D.inv.some(i => i.uid == U.id && i.s != 'paid')) {
    await SBX.cl.auth.signOut();
    U = null;
    sbReset();
    return alert('บัญชีนี้ย้ายออกแล้ว กรุณาติดต่อผู้ดูแล');
  }
  sbRT();
  enter(U, 0, fresh);
}
function sbReset() {
  const d = seed();
  Object.assign(D, d, { users: [], log: [], inv: [], tk: [], news: [], contacts: [] });
  SBX.snap = {};
  SBX.uid = null;
  const ch = SBX.ch;
  SBX.ch = null;
  clearTimeout(SBX.rtr);
  if (ch && SBX.cl) SBX.cl.removeChannel(ch);
  SBX.rtok = undefined;
}

/* 20_supabase_load_rows.js — Supabase: โหลดข้อมูลมาเป็นโครงสร้างหน้าเว็บ + แปลงเป็นแถวตาราง
   (แยกมาจาก script.js บรรทัด 1321-1389; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
// ---------- โหลดข้อมูลจากฐานข้อมูลมาเป็นโครงสร้างที่หน้าเว็บใช้ (RLS กรองให้ตามบทบาท) ----------
async function sbLoad() {
  const c = SBX.cl;
  // หลังบันทึกไม่สำเร็จ (SBX.drop) ไม่ส่งซ้ำ ให้โหลดของจริงทับเลย
  if (U && !SBX.drop) await sbFlush();
  SBX.drop = 0;
  const au = (await c.auth.getUser()).data.user;
  if (!au) throw new Error('ยังไม่ได้เข้าสู่ระบบ');
  SBX.uid = au.id;
  // ดึงทีละ 1000 แถวจนครบ: API ของ Supabase ส่งได้ไม่เกิน 1000 แถวต่อครั้ง
  // (เดิมดึงครั้งเดียว พอรายการในบิลเกิน 1000 แถว บิลเก่าจะหายยอดไปเงียบๆ)
  const PG = 1000,
    q = async (t, f, lim) => {
      if (lim) {
        const r = await f(c.from(t).select('*')).limit(lim);
        if (r.error) throw r.error;
        return r.data || [];
      }
      let all = [];
      for (let from = 0; ; from += PG) {
        const r = await f(c.from(t).select('*'))
          .order('id')
          .range(from, from + PG - 1);
        if (r.error) throw r.error;
        const d = r.data || [];
        all = all.concat(d);
        if (d.length < PG) break;
      }
      return all;
    };
  const me = (await q('users', x => x.eq('id', au.id)))[0];
  if (!me) throw new Error('ไม่พบข้อมูลบัญชีในระบบ');
  const ad = me.role == 'admin',
    stf = me.role != 'tenant';
  const [st, us, tn_, rm_, ct, mr, iv, it, pm_, tk, nw, lgs] = await Promise.all([
    q('app_settings', x => x),
    q('users', x => x),
    q('tenants', x => x),
    q('rooms', x => x.order('room_no')),
    q('contracts', x => x),
    q('meter_readings', x => x),
    q('invoices', x => x.order('billing_month', { ascending: false })),
    q('invoice_items', x => x),
    q('payments', x => x),
    q('support_tickets', x => x.order('created_at', { ascending: false })),
    q('news', x => x.order('created_at', { ascending: false })),
    stf ? q('audit_logs', x => x.order('created_at', { ascending: false }), 50) : [],
  ]);
  const S = st[0] || {},
    rn = id => {
      const r = rm_.find(x => x.id == id);
      return r ? +r.room_no : null;
    };
  D.set = {
    rent: +S.rent_rate || 0,
    rate: +S.electricity_rate || 0,
    dep: +S.default_deposit || 0,
    due: +S.due_day || 5,
    max: +S.max_fine || 0,
    fpd: +S.fine_per_day || 50,
    pp: S.promptpay_id || '',
    name: S.dorm_name || '',
    addr: S.address || '',
    tel: S.phone || '',
    tax: S.tax_id || '',
    payee: S.payee_name || '',
    url: S.system_url || '',
    line: S.line_id || '',
    lineBot: S.line_bot_id || '',
    _id: S.id,
  };
  D.set._lqp = S.line_qr_path || undefined;
  if (S.line_qr_path)
    D.set.lineqr = pubUrl('branding', S.line_qr_path) + '?v=' + (tsv(S.updated_at) || 0);
  D.rooms = rm_.map(r => ({
    n: +r.room_no,
    m: +r.current_meter,
    st: r.occupancy_status == 'free' ? undefined : r.occupancy_status,
    _id: r.id,
  }));
  const avU = u => (u.avatar_path ? pubUrl('avatars', u.avatar_path) : undefined),
    L = [];
  us.filter(u => u.role != 'tenant').forEach(u =>
    L.push({
      id: +u.app_id,
      name: u.full_name || u.email,
      email: u.email,
      role: u.role,
      tel: u.phone || '',
      g: u.gender || '',
      av: avU(u),
      _avp: u.avatar_path,
      pf: { lang: u.lang || 'th' },
      _uid: u.id,
    })
  );
  tn_.forEach(t => {
    const u = us.find(x => x.id == t.user_id) || {},
      c0 = ct
        .filter(x => x.tenant_id == t.id)
        .sort(
          (a, b) =>
            (a.status == 'active' ? 0 : 1) - (b.status == 'active' ? 0 : 1) ||
            String(b.created_at).localeCompare(String(a.created_at))
        )[0];
    const o = {
      id: +t.app_id,
      name: t.full_name,
      email: t.email || u.email || '',
      role: 'tenant',
      tel: t.phone || '',
      g: t.gender || '',
      av: avU(u),
      _avp: u.avatar_path,
      pf: { lang: u.lang || 'th' },
      cs: tsv(t.created_at),
      _uid: t.user_id,
      _tid: t.id,
      room: null,
    };
    if (c0) {
      o.room = rn(c0.room_id);
      o.cs = D2T(c0.start_date);
      if (c0.end_date) o.ce = D2T(c0.end_date);
      if (c0.status == 'ended') o.out = tsv(c0.moved_out_at) || Date.now();
      if (c0.deposit_amount != null) o.dep = +c0.deposit_amount; // เงินแรกเข้าของสัญญานี้
      if (c0.start_meter != null) o.sm = +c0.start_meter; // เลขมิเตอร์ตอนย้ายเข้า
      if (c0.end_meter != null) o.em = +c0.end_meter; // เลขมิเตอร์ตอนย้ายออก
      if (c0.pdf_path)
        o.cpdf = {
          name: c0.pdf_name || 'สัญญาเช่า.pdf',
          size: c0.pdf_size || 0,
          path: c0.pdf_path,
        };
      o._cid = c0.id;
      o._crm = o.room;
    }
    L.push(o);
  });
  D.users = L;
  // ห้องที่มีผู้เช่า ฐานข้อมูลเก็บ busy ไว้ · ในหน้าเว็บสถานะนี้มาจากผู้เช่า ไม่ใช่ค่าที่แอดมินตั้ง
  D.rooms.forEach(r => {
    if (r.st == 'busy' && tn(r.n)) r.st = undefined;
  });
  const itBy = {},
    pmBy = {};
  it.forEach(x => (itBy[x.invoice_id] = itBy[x.invoice_id] || []).push(x));
  pm_.forEach(x => (pmBy[x.invoice_id] = pmBy[x.invoice_id] || []).push(x));
  D.inv = iv.map(v => {
    const its = itBy[v.id] || [],
      g = t => its.find(x => x.item_type == t),
      m = mr.find(x => x.id == (g('electricity') || {}).meter_reading_id) || {},
      c0 = ct.find(x => x.id == v.contract_id) || {},
      tn0 = tn_.find(x => x.id == c0.tenant_id) || {},
      p = (pmBy[v.id] || [])
        .filter(x => x.verify_status != 'rejected')
        .sort((a, b) => String(b.submitted_at).localeCompare(String(a.submitted_at)))[0];
    const i = {
      id: v.code,
      // บิลของห้องเก่า (ผู้เช่าไม่เห็นข้อมูลห้องนั้นแล้ว) ใช้เลขห้องจากรหัสบิล INVyyyymm-ห้อง
      room: rn(c0.room_id) ?? (+String(v.code).split('-')[1] || null),
      uid: tn0.app_id == null ? undefined : +tn0.app_id,
      per: v.billing_month,
      dd: v.due_date || undefined,
      pv: v.kind == 'final' ? +v.meter_from || 0 : +m.previous_reading || 0,
      u: v.kind == 'final' ? +v.meter_to - +v.meter_from || 0 : +m.units_used || 0,
      el: +(g('electricity') || {}).amount || 0,
      x: +(g('other') || {}).amount || 0,
      xn: (g('other') || {}).description || '',
      rent: +(g('rent') || {}).amount || 0,
      fine: +(g('fine') || {}).amount || 0,
      s: v.status == 'overdue' ? 'unpaid' : v.status,
      iss: tsv(v.created_at),
      _id: v.id,
      _cid: v.contract_id,
      _mid: m.id,
    };
    if (v.kind == 'final') i.fin = 1; // บิลสุดท้ายตอนย้ายออก (ค่าไฟอย่างเดียว)
    if (p) {
      i.mt = p.payment_method;
      i.sub = tsv(p.submitted_at);
      if (p.slip_url) i.slip = p.slip_url;
      if (p.slip_ref) i.sref = p.slip_ref;
      if (p.slip_bank) i.sbank = p.slip_bank;
      if (p.receipt_no) i.rc = p.receipt_no;
      if (p.verify_status == 'approved') i.paid = tsv(p.paid_at || p.verified_at);
      i._pid = p.id;
    }
    const rjp = (pmBy[v.id] || [])
      .filter(x => x.verify_status == 'rejected')
      .sort((a, b) => String(b.submitted_at).localeCompare(String(a.submitted_at)))[0];
    if (!p && rjp && i.s == 'unpaid') i.rj = rjp.reject_reason || 'ไม่ระบุเหตุผล';
    return i;
  });
  D.tk = [];
  for (const t of tk) {
    let imgs = [];
    if ((t.image_paths || []).length) {
      const r = await c.storage.from('attachments').createSignedUrls(t.image_paths, 3600);
      imgs = ((r && r.data) || []).map(x => x.signedUrl).filter(Boolean);
    }
    const a0 = D.users.find(x => x._uid == t.author_id);
    D.tk.push({
      id: t.code,
      uid: a0 ? a0.id : null,
      name: t.author_name,
      room: t.author_room ? +t.author_room : null,
      cat: t.category,
      title: t.title,
      body: t.body,
      imgs,
      imgp: t.image_paths || [],
      t: tsv(t.created_at),
      s: t.status,
      reply: t.admin_reply || undefined,
      rby: t.replied_by || undefined,
      rt: tsv(t.replied_at),
      _id: t.id,
      _au: t.author_id,
    });
  }
  D.news = nw.map(n => ({
    id: n.id,
    t: tsv(n.created_at),
    title: n.title,
    body: n.body,
    by: n.author_name,
    _id: n.id,
  }));
  D.log = lgs.map(l => ({ t: tsv(l.created_at), by: l.actor_name, a: l.action }));
  D.contacts = [];
  if (!ad) {
    const r = await c.rpc('get_contacts');
    D.contacts = ((r && r.data) || []).map(x => ({
      role: x.role,
      name: x.full_name,
      phone: x.phone,
    }));
  }
  if (U) {
    const n = D.users.find(x => x._uid == SBX.uid);
    if (n) U = n;
  }
  SBX.snap = sbRows();
}

// ---------- แปลงข้อมูลในหน้าเว็บเป็นแถวของตาราง (ใช้เทียบหาสิ่งที่เปลี่ยนแล้วบันทึกกลับ) ----------
function sbPrep() {
  if (!U || U.role != 'admin') return;
  D.users.forEach(u => {
    if (u.role == 'tenant' && u._tid && u.room && (!u._cid || u._crm != u.room)) {
      u._oldc = u._cid && u._crm != u.room ? u._cid : null;
      u.dep = D.set.dep; // สัญญาใหม่ใช้เงินแรกเข้าตามค่าตั้งตอนเปิดสัญญา
      u._cid = NEWID();
      u._crm = u.room;
    }
  });
  D.inv.forEach(i => {
    i._id = i._id || NEWID();
    if (!i.fin) i._mid = i._mid || NEWID();
    if (!i._cid) {
      const u = D.users.find(x => x.id == i.uid);
      i._cid = u && u._cid;
    }
    if ((i.mt || i.slip || i.s == 'paid') && !i._pid) i._pid = NEWID();
  });
  D.news.forEach(n => {
    n._id = n._id || NEWID();
  });
}
function sbRows() {
  const o = {},
    A = (t, k, r) => ((o[t] = o[t] || {})[k] = r),
    S = D.set,
    ad = U && U.role == 'admin';
  if (S._id)
    A('app_settings', S._id, {
      id: S._id,
      rent_rate: S.rent,
      electricity_rate: S.rate,
      default_deposit: S.dep,
      fine_per_day: S.fpd || 50,
      max_fine: S.max,
      due_day: S.due,
      promptpay_id: S.pp || null,
      dorm_name: S.name || null,
      address: S.addr || null,
      phone: S.tel || null,
      tax_id: S.tax || null,
      payee_name: S.payee || null,
      system_url: S.url || null,
      line_id: S.line || null,
      line_bot_id: S.lineBot || null,
    });
  D.rooms.forEach(
    r =>
      r._id &&
      A('rooms', r._id, {
        id: r._id,
        room_no: String(r.n),
        // มีผู้เช่า = busy · ไม่มีผู้เช่า = ค่าที่แอดมินตั้ง (ว่าง/ไม่ว่าง/ปิดปรับปรุง)
        occupancy_status: r.st || (tn(r.n) ? 'busy' : 'free'),
        current_meter: r.m,
      })
  );
  D.users.forEach(u => {
    if (u._uid && (ad || u._uid == SBX.uid))
      A('users', u._uid, {
        id: u._uid,
        full_name: u.name,
        phone: u.tel || null,
        gender: u.g || null,
        lang: (u.pf && u.pf.lang) || 'th',
      });
    if (u.role == 'tenant' && u._tid) {
      A('tenants', u._tid, {
        id: u._tid,
        full_name: u.name,
        phone: u.tel || null,
        gender: u.g || null,
      });
      const rr = u.room && D.rooms.find(x => x.n == u.room);
      if (rr && u._cid)
        A('contracts', u._cid, {
          id: u._cid,
          tenant_id: u._tid,
          room_id: rr._id,
          start_date: DD(u.cs),
          end_date: u.ce ? DD(u.ce) : null,
          deposit_amount: udep(u),
          status: u.out ? 'ended' : 'active',
          moved_out_at: u.out ? ISO(u.out) : null,
          start_meter: u.sm ?? null,
          end_meter: u.out ? (u.em ?? null) : null,
          pdf_path: (u.cpdf && u.cpdf.path) || null,
          pdf_name: (u.cpdf && u.cpdf.name) || null,
          pdf_size: (u.cpdf && u.cpdf.size) || null,
        });
    }
  });
  D.inv.forEach(i => {
    if (!i._id) return;
    const g = (t, r) => A('invoice_items', i._id + ':' + t, r),
      rm0 = D.rooms.find(r => r.n == i.room) || {};
    A('invoices', i._id, {
      id: i._id,
      code: i.id,
      contract_id: i._cid,
      billing_month: i.per,
      issue_date: DD(i.iss),
      due_date: DD(due(i).getTime()),
      status: i.s,
      total_amount: base(i) + (i.fine || 0),
      kind: i.fin ? 'final' : 'monthly',
      meter_from: i.fin ? i.pv : null,
      meter_to: i.fin ? i.pv + i.u : null,
    });
    if (i._mid && !i.fin)
      A('meter_readings', i._mid, {
        id: i._mid,
        room_id: rm0._id,
        billing_month: i.per,
        previous_reading: i.pv,
        current_reading: i.pv + i.u,
      });
    if (!i.fin)
      g('rent', { invoice_id: i._id, item_type: 'rent', description: null, amount: i.rent });
    g('electricity', {
      invoice_id: i._id,
      item_type: 'electricity',
      meter_reading_id: (!i.fin && i._mid) || null,
      description: null,
      amount: i.el,
    });
    if (i.x)
      g('other', { invoice_id: i._id, item_type: 'other', description: i.xn || null, amount: i.x });
    if (i.fine)
      g('fine', { invoice_id: i._id, item_type: 'fine', description: null, amount: i.fine });
    if (i._pid && (i.mt || i.slip || i.s == 'paid'))
      A('payments', i._pid, {
        id: i._pid,
        invoice_id: i._id,
        receipt_no: i.rc && i.rc[0] != '(' ? i.rc : null,
        payment_method: i.mt || 'cash',
        slip_url: i.slip || null,
        amount_paid: base(i) + (i.fine || 0),
        verify_status: i.s == 'paid' ? 'approved' : 'pending',
        submitted_at: ISO(i.sub),
        paid_at: i.paid ? ISO(i.paid) : null,
        verified_at: i.paid ? ISO(i.paid) : null,
      });
  });
  D.tk.forEach(t => {
    if (t._id)
      A('support_tickets', t._id, {
        id: t._id,
        code: t.id,
        author_id: t._au,
        author_name: t.name || null,
        author_room: t.room ? String(t.room) : null,
        category: t.cat,
        title: t.title,
        body: t.body,
        status: t.s,
        admin_reply: t.reply || null,
        replied_by: t.rby || null,
        replied_at: t.rt ? ISO(t.rt) : null,
        image_paths: t.imgp || [],
        created_at: ISO(t.t),
      });
  });
  D.news.forEach(n => {
    if (n._id)
      A('news', n._id, {
        id: n._id,
        title: n.title,
        body: n.body,
        author_name: n.by || null,
        created_at: ISO(n.t),
      });
  });
  return o;
}

/* 21_supabase_save_audit.js — Supabase: บันทึกกลับ (insert/update) และ audit log
   (แยกมาจาก script.js บรรทัด 1390-1416; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
// ---------- บันทึกกลับ: เทียบกับสถานะล่าสุดที่โหลดมา แล้ว insert/update/ลบ เฉพาะส่วนที่เปลี่ยน ----------
// บันทึกไม่สำเร็จ: แจ้งเป็นกล่องข้อความ (toast หายเร็ว คนอาจไม่ทันเห็น)
// แล้วโหลดข้อมูลจริงจากฐานข้อมูลกลับมา หน้าจอจะได้ไม่แสดงสิ่งที่ยังไม่ได้บันทึก
const sbFail = async er => {
  // ถ้าบันทึกไม่ได้เพราะหลุดจากระบบ → พากลับหน้าเข้าสู่ระบบ ไม่ขึ้นว่า "ไม่มีสิทธิ์"
  try {
    const {
      data: { session },
    } = await SBX.cl.auth.getSession();
    if (!session && U) return sbExpired();
  } catch (_) {}
  const m = thErr(er);
  alert('⚠ บันทึกไม่สำเร็จ\n' + m + '\n\nระบบจะแสดงข้อมูลล่าสุดที่บันทึกไว้');
  SBX.drop = 1;
  setTimeout(() => U && sbRefresh(), 300);
};
const sbFlush = () => {
  clearTimeout(SBX.t);
  return (SBX.q = SBX.q.then(sbPush).catch(sbFail));
};
function sbSync() {
  clearTimeout(SBX.t);
  SBX.t = setTimeout(() => {
    SBX.q = SBX.q.then(sbPush).catch(sbFail);
  }, 250);
}
async function sbPush() {
  if (!U || !SBX.cl) return;
  sbPrep();
  const c = SBX.cl,
    now = sbRows(),
    old = SBX.snap,
    ad = U.role == 'admin';
  let payChg = false;
  const ok = (t, k) =>
    ad ||
    (t == 'users'
      ? k == SBX.uid
      : t == 'tenants'
        ? k == U._tid
        : t == 'support_tickets'
          ? now[t][k].author_id == SBX.uid
          : false);
  const sel = (b, t, k) => {
    if (t == 'invoice_items') {
      const [a, y] = k.split(':');
      return b.eq('invoice_id', a).eq('item_type', y);
    }
    return b.eq('id', k);
  };
  const upd = async (t, k, row) => {
    const r = await sel(c.from(t).update(row), t, k);
    if (r.error) throw r.error;
  };
  if (ad)
    for (const u of D.users)
      if (u._oldc) {
        const r = await c
          .from('contracts')
          .update({
            status: 'ended',
            moved_out_at: new Date().toISOString(),
            end_meter: u._oldem ?? null,
          })
          .eq('id', u._oldc);
        if (r.error) throw r.error;
        u._oldc = null;
        delete u._oldem;
      }
  for (const t of SB_ORD) {
    const nr = now[t] || {},
      or = old[t] || {};
    let ks = Object.keys(nr);
    if (t == 'contracts')
      ks.sort((a, b) => (nr[a].status == 'ended' ? 0 : 1) - (nr[b].status == 'ended' ? 0 : 1));
    for (const k of ks) {
      if (!ok(t, k)) continue;
      const row = nr[k];
      if (!(k in or)) {
        if (t == 'users' || t == 'tenants') continue;
        const r = await c.from(t).insert(row);
        if (r.error) {
          if (r.error.code == '23505') await upd(t, k, row);
          else throw r.error;
        }
        if (t == 'payments') payChg = true;
      } else if (JSON.stringify(or[k]) !== JSON.stringify(row)) {
        await upd(t, k, row);
        if (t == 'payments') payChg = true;
      }
    }
    if (ad)
      for (const k in or) {
        if (k in nr) continue;
        if (t == 'payments') {
          const v = D.inv.find(x => x._pid == k);
          await upd(t, k, { verify_status: 'rejected', reject_reason: (v && v._rjr) || null });
          payChg = true;
          if (v) {
            delete v._pid;
            delete v._rjr;
          }
        } else if (t == 'invoice_items') {
          const [a, y] = k.split(':'),
            r = await c.from(t).delete().eq('invoice_id', a).eq('item_type', y);
          if (r.error) throw r.error;
        } else if (t == 'news') {
          const r = await c.from(t).delete().eq('id', k);
          if (r.error) throw r.error;
        }
      }
  }
  SBX.snap = sbRows();
  if (payChg && ad)
    setTimeout(() => {
      if (U) sbRefresh();
    }, 1200); // โหลดเลขใบเสร็จที่ฐานข้อมูลออกให้
}
function sbAudit(a) {
  if (SBX.cl && SBX.uid && U)
    SBX.cl
      .from('audit_logs')
      .insert({ actor_id: SBX.uid, actor_name: U.name, action: a })
      .then(() => {});
}

/* 22_supabase_realtime_hooks.js — Supabase: เรียลไทม์ + เชื่อมการทำงานเมื่อใช้ฐานข้อมูลจริง
   (แยกมาจาก script.js บรรทัด 1417-1524; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
// ---------- เรียลไทม์ ----------
function sbRT() {
  if (SBX.ch || !SBX.cl) return;
  const ch = SBX.cl.channel('ttm-live-' + Date.now());
  SBX.ch = ch;
  ch.on('postgres_changes', { event: '*', schema: 'public' }, () => {
    clearTimeout(SBX.rt);
    SBX.rt = setTimeout(sbRefresh, 400);
  }).subscribe(st => {
    if (SBX.ch !== ch) return; // ช่องเก่าที่ปิดไปแล้ว ไม่ต้องสนใจ
    if (st == 'SUBSCRIBED') {
      const back = SBX.rtok === 0;
      SBX.rtok = 1;
      SBX.rtn = 0;
      // ต่อกลับมาได้หลังหลุด: โหลดสิ่งที่เปลี่ยนระหว่างหลุด
      if (back) sbRefresh();
    } else if (st == 'CHANNEL_ERROR' || st == 'TIMED_OUT' || st == 'CLOSED') {
      SBX.rtok = 0;
      sbRTRetry();
    }
  });
}
// มีช่องที่กรอกค้างไว้แต่ยังไม่บันทึกไหม (เช่น กรอกเลขมิเตอร์ไปครึ่งหนึ่งแล้วลุกไปดูอย่างอื่น)
// ถ้ามี ยังไม่โหลดหน้าใหม่ ไม่งั้นค่าที่พิมพ์ไว้จะหาย
function pgDirty() {
  return [...document.querySelectorAll('.mn input, .mn textarea, .mn select')].some(x =>
    x.type == 'checkbox' || x.type == 'radio'
      ? x.checked != x.defaultChecked
      : x.tagName == 'SELECT'
        ? x.selectedIndex != Math.max(0, [...x.options].findIndex(o => o.defaultSelected))
        : x.type != 'file' && x.value != x.defaultValue
  );
}
async function sbRefresh() {
  if (!U) return;
  const busy =
    getComputedStyle($('#mo')).display != 'none' ||
    /INPUT|SELECT|TEXTAREA/.test((document.activeElement || {}).tagName || '') ||
    pgDirty();
  if (busy) {
    clearTimeout(SBX.rt);
    SBX.rt = setTimeout(sbRefresh, 3000);
    return;
  }
  try {
    await sbLoad();
    SBX.last = Date.now();
    // อัปเดตจากเรียลไทม์: วาดหน้าใหม่แบบเงียบ ไม่เล่นแอนิเมชันเข้าหน้าซ้ำ (กราฟ/การ์ดไม่กระพริบ)
    document.documentElement.classList.add('rtq');
    R();
  } catch (x) {}
}
// ปิดช่องเดิม (ล้างตัวแปรก่อน เพื่อให้สัญญาณ "ปิด" ของช่องเดิมถูกมองข้าม)
function sbRTDrop() {
  const c = SBX.ch;
  SBX.ch = null;
  if (c)
    try {
      SBX.cl.removeChannel(c);
    } catch (x) {}
}
// เรียลไทม์หลุด (มือถือพักหน้าจอ/สลับแอป/เน็ตหลุด): ต่อใหม่เอง แล้วโหลดข้อมูลล่าสุดที่อาจพลาดไป
function sbRTRetry() {
  if (!SBX.cl || !U) return;
  clearTimeout(SBX.rtr);
  SBX.rtr = setTimeout(() => {
    if (!U) return;
    sbRTDrop();
    sbRT();
  }, Math.min(30000, 1000 * 2 ** (SBX.rtn = (SBX.rtn || 0) + 1)));
}
// กลับมาที่หน้าเว็บ / เน็ตกลับมา: ดึงข้อมูลล่าสุดทันที และต่อเรียลไทม์ใหม่ถ้าหลุด
function sbWake() {
  if (!SBON || !U || !SBX.cl) return;
  if (!SBX.rtok) {
    SBX.rtn = 0;
    sbRTDrop();
    sbRT();
  }
  if (Date.now() - (SBX.last || 0) > 5000) {
    clearTimeout(SBX.rt);
    SBX.rt = setTimeout(sbRefresh, 150);
  }
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState == 'visible') sbWake();
});
window.addEventListener('online', sbWake);
window.addEventListener('pageshow', e => e.persisted && sbWake());
// กันพลาด: ถ้าเรียลไทม์ใช้ไม่ได้ ดึงข้อมูลใหม่ทุก 30 วินาที (เฉพาะตอนเปิดหน้าอยู่)
setInterval(() => {
  if (SBON && U && document.visibilityState == 'visible' && !SBX.rtok && Date.now() - (SBX.last || 0) > 25000)
    sbRefresh();
}, 30000);

if (SBON) {
  document.body.classList.add('sbon');
  dl = async function () {
    const em = $('#em').value.trim().toLowerCase(),
      pw = $('#pw').value;
    if (!em || !pw) return alert('กรอกอีเมลและรหัสผ่าน');
    const { error } = await SBX.cl.auth.signInWithPassword({ email: em, password: pw });
    if (error)
      return alert(
        /confirm/i.test(error.message)
          ? 'กรุณายืนยันอีเมลก่อนเข้าสู่ระบบ (ตรวจสอบกล่องจดหมายของคุณ)'
          : 'อีเมลหรือรหัสผ่านไม่ถูกต้อง'
      );
    try {
      await sbEnter(1);
    } catch (x) {
      alert(thErr(x));
    }
  };
  fp = async function () {
    const m = $('#em').value.trim().toLowerCase();
    if (!m) return alert('กรอกอีเมล');
    if (!MAILOK(m)) return alert(MAILMSG);
    const { error } = await SBX.cl.auth.resetPasswordForEmail(m, {
      redirectTo: location.href.split('#')[0].split('?')[0],
    });
    if (error) return alert(thErr(error));
    go('login');
    alert('ส่งลิงก์ตั้งรหัสผ่านใหม่ไปที่อีเมลแล้ว กรุณาตรวจสอบกล่องจดหมาย');
  };
  rp = async function () {
    const w = $('#pw').value;
    if (pwBad(w)) return alert(pwBad(w));
    if (w != $('#pw2').value) return alert('ยืนยันรหัสผ่านไม่ตรงกัน');
    const { error } = await SBX.cl.auth.updateUser({ password: w });
    if (error) return alert(thErr(error));
    SBX.recov = false;
    await SBX.cl.auth.signOut();
    try {
      history.replaceState(null, '', location.pathname);
    } catch (x) {}
    sbReset();
    go('login');
    alert('ตั้งรหัสผ่านใหม่สำเร็จ กรุณาเข้าสู่ระบบ');
  };
  out = function () {
    const r = U && U.role,
      purge = () => {
        try {
          Object.keys(localStorage)
            .filter(k => /^sb-.*-auth-token/.test(k))
            .forEach(k => localStorage.removeItem(k));
        } catch (x) {}
      };
    try {
      const p = SBX.cl.auth.signOut();
      if (p && p.catch) p.catch(() => {});
    } catch (x) {}
    try {
      sbReset();
    } catch (x) {}
    U = null;
    P = 'home';
    try {
      localStorage.removeItem('ttm_s');
    } catch (x) {}
    lout(r);
    setTimeout(purge, 1500);
    try {
      pubLoad();
    } catch (x) {}
  };
  pc = async function () {
    const o = $('#p_o').value,
      w = $('#p_w').value;
    if (pwBad(w, U.email)) return alert(pwBad(w, U.email));
    if (w != $('#p_c').value) return alert('ยืนยันรหัสผ่านไม่ตรงกัน');
    const a = await SBX.cl.auth.signInWithPassword({ email: U.email, password: o });
    if (a.error) return alert('รหัสผ่านปัจจุบันไม่ถูกต้อง');
    const { error } = await SBX.cl.auth.updateUser({ password: w });
    if (error) return alert(thErr(error));
    lg('เปลี่ยนรหัสผ่าน');
    R();
    alert('เปลี่ยนรหัสผ่านสำเร็จ\nครั้งต่อไปให้เข้าสู่ระบบด้วยรหัสผ่านใหม่');
  };
  ps = function () {
    const n = $('#p_n').value.trim(),
      t = $('#p_t').value.trim();
    if (!n) return alert('กรอกชื่อ');
    if (t && !TELOK(t)) return alert('เบอร์โทรไม่ถูกต้อง');
    Object.assign(U, { name: n, tel: t, g: $('#p_g').value });
    lg('แก้ไขโปรไฟล์');
    save();
    R();
    tt('✓ บันทึกข้อมูลแล้ว');
  };
  {
    const _p = pg.prof;
    pg.prof = () => _p().replace('id="p_e"', 'id="p_e" disabled');
  }
  {
    const _e = et;
    et = function (id) {
      _e(id);
      const w = $('#f_w'),
        m = $('#f_e');
      if (w) {
        w.previousElementSibling.style.display = 'none';
        w.style.display = 'none';
      }
      if (m) m.disabled = true;
    };
  }
  // แก้ไขผู้เช่า: ใช้ขั้นตอนเดียวกับโหมดปกติ (ย้ายออก/ย้ายห้อง/จัดห้อง ต้องจดเลขมิเตอร์และออกบิลสุดท้าย)
  // เดิมโหมดฐานข้อมูลจริงตั้งย้ายออกตรงๆ ไม่ผ่านหน้าจดมิเตอร์ ไม่ออกบิลสุดท้าย
  ss = function () {
    const er = ssCheck();
    if (er) return alert(er);
    const s = D.set;
    ['rent', 'rate', 'dep', 'due', 'max'].forEach(k => (s[k] = +$('#s_' + k).value || 0));
    ['pp', 'tax', 'name', 'payee', 'tel', 'addr', 'url'].forEach(
      k => (s[k] = $('#s_' + k).value.trim())
    );
    lg('แก้ไขการตั้งค่า');
    save();
    tt('✓ บันทึกแล้ว');
  R(); // แสดงค่าที่บันทึกแล้ว (ช่องไม่ถือว่ายังแก้ค้าง)
  };
  sub = async function (id) {
    // กันกดส่งซ้ำระหว่างกำลังอัปโหลด (เดิมได้ไฟล์สลิปซ้ำค้างในที่เก็บ)
    if (sub.busy) return;
    sub.busy = 1;
    try {
      return await sub0(id);
    } finally {
      sub.busy = 0;
    }
  };
  const sub0 = async function (id) {
    const i = gi(id),
      pd = i.s == 'pending';
    if (!SLIP) return alert('กรุณาอัปโหลดสลิปโอนเงิน');
    if (!(await slipGate())) return;
    const path = i._id + '/' + Date.now() + '.jpg',
      up = await SBX.cl.storage
        .from('slips')
        .upload(path, d2b(SLIP), { contentType: 'image/jpeg' });
    if (up.error) return alert('อัปโหลดสลิปไม่สำเร็จ: ' + thErr(up.error));
    const { error } = await SBX.cl.rpc('submit_payment', {
      p_invoice: i._id,
      p_slip: path,
      p_ref: (SLIPQ && SLIPQ.ref) || null,
      p_bank: (SLIPQ && SLIPQ.bank) || null,
    });
    if (error) {
      SBX.cl.storage.from('slips').remove([path]);
      return alert(thErr(error));
    }
    lg((pd ? 'ส่งสลิปใหม่ ' : 'แจ้งชำระ ') + id);
    cm();
    await sbLoad();
    R();
    tt(pd ? '✓ ส่งสลิปใหม่แล้ว รอผู้ดูแลตรวจสอบ' : '✓ แจ้งชำระเงินแล้ว รอผู้ดูแลตรวจสอบ');
  };
  // ไฟล์สัญญา: Storage contracts/<contract_id>.pdf + บันทึกชื่อไฟล์ในแถวสัญญา
  cpf = async function (el) {
    const f = el.files[0];
    el.value = '';
    if (!f) return;
    if (f.type != 'application/pdf' && !/\.pdf$/i.test(f.name)) return alert('รองรับเฉพาะไฟล์ PDF');
    if (f.size > 5 * 1024 * 1024) return alert('ไฟล์ใหญ่เกิน 5MB');
    const u = D.users.find(x => x.id == CPU);
    if (!u || !u._cid) return alert('ไม่พบสัญญาของผู้เช่าคนนี้');
    const path = u._cid + '.pdf';
    const up = await SBX.cl.storage
      .from('contracts')
      .upload(path, f, { upsert: true, contentType: 'application/pdf' });
    if (up.error) return alert('อัปโหลดไม่สำเร็จ: ' + thErr(up.error));
    u.cpdf = { name: f.name, size: f.size, path };
    lg('อัปโหลดไฟล์สัญญา ห้อง ' + u.room + ' (' + u.name + ')');
    save();
    R();
    tt('✓ อัปโหลดไฟล์สัญญา ห้อง ' + u.room + ' แล้ว');
  };
  cpd = function (id) {
    const u = D.users.find(x => x.id == id);
    if (!u || !u.cpdf) return;
    cf('ลบไฟล์สัญญาของ ' + u.name + ' (ห้อง ' + u.room + ')?', async () => {
      await SBX.cl.storage.from('contracts').remove([u.cpdf.path]);
      delete u.cpdf;
      lg('ลบไฟล์สัญญา ห้อง ' + u.room + ' (' + u.name + ')');
      save();
      R();
    });
  };
  cpv = async function (id) {
    const u = D.users.find(x => x.id == id);
    if (!u || !u.cpdf) return;
    const s = await SBX.cl.storage.from('contracts').createSignedUrl(u.cpdf.path, 600);
    if (!s.data) return alert('เปิดไฟล์ไม่สำเร็จ');
    const url = s.data.signedUrl;
    mo(
      `<h3>สัญญาเช่า ห้อง ${u.room}</h3><small class="mu">${e(u.name)} · ${e(u.cpdf.name)}</small>${innerWidth > 800 ? `<iframe src="${url}" style="width:100%;height:62vh;border:1px solid var(--ln);border-radius:12px;margin:10px 0"></iframe>` : '<br><br>'}<a class="b" style="display:inline-block;text-decoration:none" target="_blank" rel="noopener" href="${url}">เปิดไฟล์สัญญา</a> <button class="b b2" onclick="cm()">ปิด</button>`
    );
    $('#mc').style.maxWidth = '860px';
  };
  crs = async function () {
    if (!CR) return; // กดซ้ำระหว่างอัปโหลด
    const o = document.createElement('canvas');
    o.width = o.height = 256;
    o.getContext('2d').drawImage(
      CR.m,
      (10 - CR.x) / CR.s,
      (10 - CR.y) / CR.s,
      260 / CR.s,
      260 / CR.s,
      0,
      0,
      256,
      256
    );
    const blob = d2b(o.toDataURL('image/jpeg', 0.85));
    CR = null;
    const path = SBX.uid + '.' + Date.now() + '.jpg',
      old = U._avp;
    const up = await SBX.cl.storage
      .from('avatars')
      .upload(path, blob, { contentType: 'image/jpeg' });
    if (up.error) return alert('อัปโหลดรูปไม่สำเร็จ: ' + thErr(up.error));
    const r = await SBX.cl.from('users').update({ avatar_path: path }).eq('id', SBX.uid);
    if (r.error) return alert(thErr(r.error));
    U.av = pubUrl('avatars', path);
    U._avp = path;
    if (old) SBX.cl.storage.from('avatars').remove([old]);
    lg('เปลี่ยนรูปโปรไฟล์');
    cm();
    R();
    tt('✓ เปลี่ยนรูปโปรไฟล์แล้ว');
  };
  pr = function () {
    cf('ลบรูปโปรไฟล์?', async () => {
      const old = U._avp;
      const r = await SBX.cl.from('users').update({ avatar_path: null }).eq('id', SBX.uid);
      if (r.error) return alert(thErr(r.error));
      if (old) SBX.cl.storage.from('avatars').remove([old]);
      delete U.av;
      U._avp = null;
      lg('ลบรูปโปรไฟล์');
      R();
      tt('✓ ลบรูปแล้ว');
    });
  };
  ls = async function () {
    const id = $('#l_id').value.trim(),
      bot = lnBotId($('#l_bot').value),
      upd = { line_id: id || null, line_bot_id: bot || null, updated_at: new Date().toISOString() };
    if (/^data:/.test(LQ)) {
      const np = 'line_qr_' + Date.now() + '.png',
        up = await SBX.cl.storage
          .from('branding')
          .upload(np, d2b(LQ), { contentType: 'image/png' });
      if (up.error) return alert('อัปโหลดไม่สำเร็จ: ' + thErr(up.error));
      upd.line_qr_path = np;
    } else if (!LQ) {
      upd.line_qr_path = null;
    }
    const r = await SBX.cl.from('app_settings').update(upd).eq('id', D.set._id);
    if (r.error) return alert(thErr(r.error));
    const oq = D.set._lqp;
    if (upd.line_qr_path !== undefined && oq && oq !== upd.line_qr_path)
      SBX.cl.storage
        .from('branding')
        .remove([oq])
        .catch(() => {});
    if (upd.line_qr_path !== undefined) D.set._lqp = upd.line_qr_path || undefined;
    D.set.line = id;
    D.set.lineBot = bot;
    if (upd.line_qr_path) D.set.lineqr = pubUrl('branding', upd.line_qr_path) + '?v=' + Date.now();
    else if (upd.line_qr_path === null) delete D.set.lineqr;
    lg('แก้ไขช่องทาง LINE');
    cm();
    R();
    tt('✓ บันทึกแล้ว');
  };
  tks = async function () {
    if (tks.busy) return; // กันส่งคำขอซ้ำระหว่างอัปโหลดรูป
    tks.busy = 1;
    try {
      return await tks0();
    } finally {
      tks.busy = 0;
    }
  };
  const tks0 = async function () {
    const c = $('#tkc').value,
      t = $('#tkt').value.trim(),
      b = $('#tkb').value.trim();
    if (!c || !t || !b) return alert('กรอกหมวดหมู่ หัวข้อ และรายละเอียดให้ครบ');
    const code = 'TK' + Date.now(),
      paths = [];
    let k = 0;
    for (const d of TKI) {
      const p = SBX.uid + '/' + code + '/' + k++ + '.jpg',
        up = await SBX.cl.storage
          .from('attachments')
          .upload(p, d2b(d), { contentType: 'image/jpeg' });
      if (up.error) return alert('อัปโหลดรูปไม่สำเร็จ: ' + thErr(up.error));
      paths.push(p);
    }
    D.tk.unshift({
      id: code,
      uid: U.id,
      name: U.name,
      room: U.room || null,
      cat: c,
      title: t,
      body: b,
      imgs: TKI.slice(),
      imgp: paths,
      t: Date.now(),
      s: 'open',
      _id: NEWID(),
      _au: SBX.uid,
    });
    lg('ส่งคำขอช่วยเหลือ: ' + t);
    save();
    R();
    tt('✓ ส่งคำขอแล้ว');
  };
}

applyPf(U);
R();
try {
  const lo = sessionStorage.getItem('ttm_lo');
  if (lo) {
    sessionStorage.removeItem('ttm_lo');
    setTimeout(() => tt('✓ ออกจากระบบสำเร็จ' + (RL[lo] ? ' · ' + RL[lo] : '')), 400);
  }
} catch (x) {}
if (SBON) sbBoot().catch(x => alert('เชื่อมต่อระบบไม่สำเร็จ: ' + thErr(x)));

/* 23_ui_polish_effects.js — เอฟเฟกต์เสริม (UI polish) ไม่แตะลอจิกเดิม
   (แยกมาจาก script.js บรรทัด 1525-1579; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
/* ===== UI POLISH LAYER (เอฟเฟกต์เสริม) — ไม่แตะลอจิกเดิม ถ้าส่วนนี้ขัดข้อง หน้าเว็บยังทำงานตามเดิม ===== */
(function () {
  try {
    const RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches),
      body = document.body;
    body.classList.add('ttm-js');
    let lastKey = null,
      enterT = 0,
      sched = 0;
    const pageKey = () => {
      try {
        return P + '|' + (U ? U.role : '');
      } catch (x) {
        return '';
      }
    };
    const fmt = (v, d) =>
      v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
    const mem = {};
    // นับตัวเลขสถิติ: จบด้วยข้อความเดิมของระบบเสมอ (ตัวเลขจริงไม่ถูกเปลี่ยน)
    const animate = (el, pre, a, b, d, suf, raw) => {
      const t0 = performance.now(),
        T = 650;
      el.dataset.cuA = '1';
      const step = now => {
        if (!el.isConnected) return;
        const p = Math.min(1, (now - t0) / T),
          k = 1 - Math.pow(1 - p, 3);
        if (p < 1) {
          el.textContent = pre + fmt(a + (b - a) * k, d) + suf;
          requestAnimationFrame(step);
        } else {
          el.textContent = raw;
          setTimeout(() => {
            delete el.dataset.cuA;
          }, 0);
        }
      };
      requestAnimationFrame(step);
    };
    const counts = () => {
      let idx = 0;
      document.querySelectorAll('#app .k,#app .big').forEach(el => {
        const i = idx++;
        if (el.dataset.cu || el.children.length) return;
        el.dataset.cu = '1';
        const raw = el.textContent,
          m = /^([^\d\-]*)(-?\d{1,3}(?:,\d{3})+(?:\.\d+)?|-?\d+(?:\.\d+)?)([^\d]*)$/.exec(
            raw.trim()
          );
        if (!m) return;
        const n = parseFloat(m[2].replace(/,/g, ''));
        if (!isFinite(n)) return;
        const key = lastKey + '#' + i,
          prev = mem[key];
        mem[key] = n;
        const from = prev === undefined ? 0 : prev;
        if (RM || from === n) return;
        animate(el, m[1], from, n, (m[2].split('.')[1] || '').length, m[3], raw);
      });
    };
    const tick = () => {
      const k = pageKey();
      if (k !== lastKey) {
        lastKey = k;
        if (!RM) {
          body.classList.add('ttm-enter');
          clearTimeout(enterT);
          enterT = setTimeout(() => body.classList.remove('ttm-enter'), 1000);
        }
      }
      counts();
    };
    const app = document.querySelector('#app');
    if (app)
      new MutationObserver(recs => {
        if (sched || recs.every(r => r.target.dataset && r.target.dataset.cuA)) return;
        sched = requestAnimationFrame(() => {
          sched = 0;
          tick();
        });
      }).observe(app, { childList: true, subtree: true });
    // Toast: เปลี่ยน ✓ / ⚠ นำหน้าข้อความ เป็นไอคอนวงกลม
    new MutationObserver(recs =>
      recs.forEach(r =>
        r.addedNodes.forEach(n => {
          if (n.nodeType !== 1 || !n.classList.contains('ts')) return;
          const t = n.textContent,
            m = /^\s*([✓⚠])\s*/.exec(t);
          if (m) {
            n.dataset.k = m[1] === '✓' ? 'ok' : 'er';
            n.textContent = t.replace(/^\s*[✓⚠]\s*/, '');
          }
        })
      )
    ).observe(body, { childList: true });
    // Ripple เมื่อกดปุ่ม
    document.addEventListener(
      'pointerdown',
      e => {
        if (RM) return;
        const b = e.target.closest && e.target.closest('.b,.hb');
        if (!b || b.disabled || b.dataset.busy) return;
        const r = b.getBoundingClientRect(),
          s = Math.max(r.width, r.height) * 2;
        if (getComputedStyle(b).position === 'static') b.classList.add('ttm-rel');
        let c = [...b.children].find(x => x.classList && x.classList.contains('rpc'));
        if (!c) {
          c = document.createElement('span');
          c.className = 'rpc';
          b.appendChild(c);
        }
        const rp = document.createElement('span');
        rp.className = 'rp';
        rp.style.cssText =
          'width:' +
          s +
          'px;height:' +
          s +
          'px;left:' +
          (e.clientX - r.left - s / 2) +
          'px;top:' +
          (e.clientY - r.top - s / 2) +
          'px';
        c.appendChild(rp);
        setTimeout(() => rp.remove(), 600);
      },
      { passive: true }
    );
    // กันกดซ้ำ: ปุ่มที่เรียกฟังก์ชัน async จะถูกล็อกและหมุนจนกว่าจะทำงานเสร็จ (ฟังก์ชันเดิมทำงานเหมือนเดิมทุกอย่าง)
    let cur = null;
    document.addEventListener(
      'click',
      e => {
        const b = e.target.closest && e.target.closest('button[onclick],a.b[onclick]');
        if (!b) return;
        if (b.dataset.busy) {
          e.stopImmediatePropagation();
          e.preventDefault();
          return;
        }
        const m = /^\s*([A-Za-z_$][\w$]*)\s*\(/.exec(b.getAttribute('onclick') || '');
        if (!m) return;
        const n = m[1],
          f = window[n];
        if (typeof f !== 'function') return;
        if (!f.__ttm) {
          if (f.constructor.name !== 'AsyncFunction') return;
          const w = async function (...a) {
            const btn = cur;
            cur = null;
            if (btn) {
              btn.dataset.busy = '1';
              btn.classList.add('is-loading');
            }
            try {
              return await f.apply(this, a);
            } finally {
              if (btn) {
                delete btn.dataset.busy;
                btn.classList.remove('is-loading');
              }
            }
          };
          w.__ttm = 1;
          window[n] = w;
        }
        cur = b;
        setTimeout(() => {
          if (cur === b) cur = null;
        }, 0);
      },
      true
    );
    tick();
  } catch (x) {
    try {
      console.warn('UI polish layer:', x);
    } catch (y) {}
  }
})();

/* 24_v2_runtime.js — V2 runtime เอฟเฟกต์เสริมฝั่งหน้าเว็บ
   (แยกมาจาก script.js บรรทัด 1580-1625; โหลดเรียงตามเลขหน้าชื่อไฟล์ใน index.html) */
/* ===== V2 runtime (เอฟเฟกต์เสริมฝั่งหน้าเว็บ) — ห่อ try/catch ถ้าขัดข้องหน้าเว็บยังทำงานตามเดิม ===== */
(function () {
  try {
    const RM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches),
      body = document.body;
    // 1) แถบบนเปลี่ยนรูปแบบเมื่อเลื่อน + ปุ่มกลับขึ้นบน
    const up = document.createElement('button');
    up.className = 'totop np';
    up.type = 'button';
    up.innerHTML = IC.top;
    up.setAttribute('aria-label', 'กลับขึ้นด้านบน');
    up.onclick = () => window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
    body.appendChild(up);
    let sf = 0;
    const onScroll = () => {
      if (sf) return;
      sf = requestAnimationFrame(() => {
        sf = 0;
        const y = window.scrollY;
        document.querySelectorAll('.top').forEach(t => t.classList.toggle('is-scrolled', y > 8));
        up.classList.toggle('show', y > 420);
        up.dataset.tip = T2('กลับขึ้นด้านบน');
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    // 2) เนื้อหาส่วนล่างค่อยๆ ปรากฏเมื่อเลื่อนมาถึง (เฉพาะส่วนที่อยู่นอกจอตอนเรนเดอร์)
    const io =
      'IntersectionObserver' in window && !RM
        ? new IntersectionObserver(
            es =>
              es.forEach(en => {
                if (en.isIntersecting) {
                  en.target.classList.add('in');
                  io.unobserve(en.target);
                }
              }),
            { rootMargin: '0px 0px -6% 0px' }
          )
        : null;
    const reveal = () => {
      if (!io) return;
      document
        .querySelectorAll('#app .mn>*:not(.top):not(h2):not(p),#app .dg3b>.cd')
        .forEach(el => {
          if (el.dataset.rv) return;
          el.dataset.rv = '1';
          if (document.documentElement.classList.contains('rtq')) return;
          if (el.getBoundingClientRect().top > innerHeight * 0.92) {
            el.classList.add('rv');
            io.observe(el);
          }
        });
    };
    // 3) คำอธิบายสั้นๆ ของตัวเลขสถิติ (tooltip)
    const TIPS = [
      [
        'รายได้เดือนนี้',
        'Revenue this month',
        'ยอดรวมใบเรียกเก็บที่ชำระแล้วของรอบบิลปัจจุบัน',
        'Total of paid invoices in the current billing cycle',
      ],
      [
        'ยังไม่ชำระ',
        'Unpaid',
        'ใบเรียกเก็บที่ผู้เช่ายังไม่แจ้งชำระ',
        'Invoices the tenant has not paid yet',
      ],
      [
        'ผิดนัดชำระ',
        'Overdue',
        'ใบเรียกเก็บที่เลยวันครบกำหนดมาเกิน 5 วันและยังไม่ชำระ',
        'Unpaid invoices past the 10th of the following month',
      ],
      [
        'อัตราการเข้าพัก',
        'Occupancy rate',
        'สัดส่วนห้องที่มีผู้เช่าต่อห้องทั้งหมด',
        'Share of rooms with a tenant out of all rooms',
      ],
      ['ห้องทั้งหมด', 'Total rooms', 'จำนวนห้องพักทั้งหมดในระบบ', 'All rooms in the system'],
      [
        'เดือนที่แล้ว',
        'Last month',
        'รายได้ที่ชำระแล้วของรอบบิลก่อนหน้า',
        'Paid revenue of the previous billing cycle',
      ],
      [
        'รวมทั้งปี',
        'Year to date',
        'รายได้ที่ชำระแล้วสะสมตั้งแต่ต้นปี',
        'Paid revenue accumulated since January',
      ],
      [
        'เทียบเดือนก่อน',
        'Vs last month',
        'เปอร์เซ็นต์การเปลี่ยนแปลงของรายได้เทียบกับเดือนก่อน',
        'Percentage change in revenue vs last month',
      ],
    ];
    const tips = () => {
      const en = LANG == 'en';
      document.querySelectorAll('#app small.mu,#app .mu,#app h3').forEach(el => {
        if (el.dataset.tp || el.children.length > 1) return;
        const t = el.textContent.trim(),
          r = TIPS.find(x => t === x[0] || t === x[1]);
        if (r) {
          el.dataset.tp = '1';
          const c = el.closest('.cd,div') || el;
          c.title = en ? r[3] : r[2];
        }
      });
    };
    // 4) ตรวจข้อมูลแบบเรียลไทม์ใต้ช่องกรอก (อีเมล เบอร์โทร รหัสผ่านใหม่)
    const RULES = {
      em: [v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'รูปแบบอีเมลไม่ถูกต้อง'],
      ae: [v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'รูปแบบอีเมลไม่ถูกต้อง'],
      p_e: [v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'รูปแบบอีเมลไม่ถูกต้อง'],
      at: [v => !v || TELOK(v), 'เบอร์โทรไม่ถูกต้อง'],
      af_t: [v => !v || TELOK(v), 'เบอร์โทรไม่ถูกต้อง'],
      f_t: [v => !v || TELOK(v), 'เบอร์โทรไม่ถูกต้อง'],
      p_t: [v => !v || TELOK(v), 'เบอร์โทรไม่ถูกต้อง'],
      ap: [v => !pwBad(v), 'รหัสผ่านอย่างน้อย 8 ตัว มีตัวอักษรและตัวเลข'],
    };
    const mark = el => {
      const r = RULES[el.id];
      if (!r) return;
      const v = el.value.trim(),
        ok = el.id == 'em' ? !v || r[0](v) : r[0](v),
        host = el.closest('.fi') || el;
      let m = host.nextElementSibling;
      if (!(m && m.classList.contains('fld-msg'))) {
        m = null;
      }
      el.classList.toggle('is-invalid', !ok && (v !== '' || el.dataset.t));
      el.classList.toggle('is-valid', ok && v !== '');
      if (!ok && (v !== '' || el.dataset.t)) {
        if (!m) {
          m = document.createElement('div');
          m.className = 'fld-msg';
          host.after(m);
        }
        m.textContent = T2(r[1]);
      } else if (m) m.remove();
    };
    document.addEventListener('input', e => {
      const el = e.target;
      if (el && el.id && RULES[el.id]) {
        el.dataset.t = el.dataset.t || (el.value.length > 0 ? '1' : '');
        mark(el);
      }
    });
    document.addEventListener('focusout', e => {
      const el = e.target;
      if (el && el.id && RULES[el.id] && el.value !== '') {
        el.dataset.t = '1';
        mark(el);
      }
    });
    // 5) แถบความคืบหน้าด้านบน: แสดงเฉพาะตอนมีการโหลด/บันทึกข้อมูลจริงเท่านั้น
    let bz = 0,
      bt = 0;
    const busy = d => {
      bz += d;
      clearTimeout(bt);
      if (bz > 0) body.classList.add('is-busy');
      else bt = setTimeout(() => body.classList.remove('is-busy'), 250);
    };
    ['sbLoad', 'sbPush'].forEach(n => {
      const f = window[n];
      if (typeof f !== 'function' || f.__bz) return;
      const w = async function (...a) {
        busy(1);
        try {
          return await f.apply(this, a);
        } finally {
          busy(-1);
        }
      };
      w.__bz = 1;
      window[n] = w;
    });
    // 4) หน้าต้อนรับ: ลูกเล่นตอนเลื่อน (การ์ดโผล่ทีละใบ ตัวเลขนับขึ้น เส้นขั้นตอน ภาพเอียง)
    const apFx = () => {
      const root = document.querySelector('.apl');
      if (!root || root.dataset.fx) return;
      root.dataset.fx = '1';
      if (RM || !('IntersectionObserver' in window)) return;
      document.documentElement.classList.add('ap-js');
      // ตัวเลขนับขึ้นจาก 0 (คงคำนำหน้า/ต่อท้าย เช่น ฿)
      const count = b => {
        if (!b) return;
        const t0 = b.textContent,
          m = t0.match(/^(\D*)([\d,]+)(.*)$/);
        if (!m) return;
        const n = +m[2].replace(/,/g, ''),
          st = performance.now(),
          dur = 1100;
        const f = now => {
          const k = Math.min(1, (now - st) / dur),
            v = Math.round(n * (1 - Math.pow(1 - k, 3)));
          b.textContent = m[1] + v.toLocaleString('en-US') + m[3];
          if (k < 1) requestAnimationFrame(f);
          else b.textContent = t0;
        };
        requestAnimationFrame(f);
      };
      root.querySelectorAll('.ap-r').forEach(el => {
        const sib = [...el.parentElement.children].filter(x => x.classList.contains('ap-r'));
        el.style.setProperty('--d', Math.min(sib.indexOf(el), 6) * 90 + 'ms');
        if (el.matches('.ap-sec h2')) el.classList.add('ap-fxh');
      });
      const ob = new IntersectionObserver(
        es =>
          es.forEach(en => {
            if (!en.isIntersecting) return;
            const el = en.target;
            ob.unobserve(el);
            if (el.matches('.ap-ol')) return el.classList.add('ap-line');
            el.classList.add('ap-on');
            if (el.matches('.ap-st > div')) count(el.querySelector('b'));
            // เล่นจบแล้วคืนสไตล์ปกติ (ให้เอฟเฟกต์ตอนชี้เมาส์ทำงานตามเดิม)
            setTimeout(
              () => {
                el.classList.remove('ap-r', 'ap-on');
                el.classList.add('ap-done');
              },
              1600 + (parseFloat(el.style.getPropertyValue('--d')) || 0)
            );
          }),
        { rootMargin: '0px 0px -10% 0px', threshold: 0.12 }
      );
      root.querySelectorAll('.ap-r, .ap-ol').forEach(el => ob.observe(el));
      apTilt();
      // 4) หัวข้อใหญ่: บรรทัดแรกโผล่ทีละคำ แล้วบรรทัดสีปาดเข้ามา
      const h1 = root.querySelector('.ap-hero h1');
      if (h1) {
        const seg =
          window.Intl && Intl.Segmenter ? new Intl.Segmenter(document.documentElement.lang || 'th', { granularity: 'word' }) : null;
        let k = 0;
        [...h1.childNodes].forEach(n => {
          if (n.nodeType != 3 || !n.textContent.trim()) return;
          const parts = seg ? [...seg.segment(n.textContent)].map(x => x.segment) : n.textContent.split(/(\s+)/),
            fr = document.createDocumentFragment();
          parts.forEach(t => {
            if (!t.trim()) return fr.appendChild(document.createTextNode(t));
            const sp = document.createElement('span');
            sp.className = 'ap-w';
            sp.textContent = t;
            sp.style.setProperty('--d', 120 + k++ * 110 + 'ms');
            fr.appendChild(sp);
          });
          n.replaceWith(fr);
        });
        const em = h1.querySelector('em');
        if (em) {
          em.classList.add('ap-wipe');
          em.style.setProperty('--d', 200 + k * 110 + 'ms');
        }
      }
      // 3) แถบระยะการเลื่อน
      const nav = root.querySelector('.ap-nav');
      if (nav && !nav.querySelector('.ap-prog')) {
        const pr = document.createElement('i');
        pr.className = 'ap-prog';
        nav.appendChild(pr);
      }
      apScroll();
      // 2) การ์ดเอียงตามเมาส์ (เฉพาะอุปกรณ์ที่มีเมาส์)
      if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
        const sel = '.ap-tile, .ap-ol li, .ap-st > div';
        root.addEventListener('pointermove', ev => {
          const c = ev.target.closest && ev.target.closest(sel);
          if (!c || c.classList.contains('ap-r')) return;
          const r = c.getBoundingClientRect(),
            x = (ev.clientX - r.left) / r.width,
            y = (ev.clientY - r.top) / r.height;
          c.style.setProperty('--ry', ((x - 0.5) * 12).toFixed(2) + 'deg');
          c.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(2) + 'deg');
          c.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
          c.style.setProperty('--my', (y * 100).toFixed(1) + '%');
          c.classList.add('ap-tl');
        });
        root.addEventListener('pointerout', ev => {
          const c = ev.target.closest && ev.target.closest(sel);
          if (c && !c.contains(ev.relatedTarget)) c.classList.remove('ap-tl');
        });
      }
      // 7) จอตัวอย่างระบบเลื่อนให้ดูเอง: เลื่อนเฉพาะเนื้อหาแดชบอร์ด เมนูข้างและแถบค้นหาอยู่กับที่
      //    (หยุดเมื่อชี้เมาส์ หรือเลื่อนหน้าผ่านไปแล้ว)
      const box = root.querySelector('.ap-dev .pvx'),
        mn = box && box.querySelector('.pvd .mn'),
        tb = mn && mn.querySelector(':scope > .top');
      if (box && mn && tb && !mn.querySelector(':scope > .ap-scr')) {
        const scr = document.createElement('div');
        scr.className = 'ap-scr';
        [...mn.children].filter(x => x != tb).forEach(x => scr.appendChild(x));
        mn.appendChild(scr);
        box.scrollTop = 0;
        const pvd = box.querySelector('.pvd'),
          f = pvd.getBoundingClientRect().height / Math.max(1, pvd.offsetHeight) || 0.85, // ภาพย่อด้วย zoom
          z = parseFloat(getComputedStyle(pvd).zoom) || 1,
          seen = box.clientHeight / z - scr.offsetTop, // ความสูงที่มองเห็นของเนื้อหา (หน่วยในภาพ)
          d = Math.max(0, scr.offsetHeight - seen + 24);
        if (d > 40) {
          scr.style.setProperty('--ph', d.toFixed(0) + 'px');
          scr.style.setProperty('--pt', Math.round(10 + d / 120) + 's');
          scr.classList.add('ap-auto');
          let vis = true,
            hov = false;
          const upd = () => scr.classList.toggle('ap-hold', !vis || hov);
          new IntersectionObserver(es => ((vis = es[0].isIntersecting), upd())).observe(box);
          box.addEventListener('pointerenter', () => ((hov = true), upd()));
          box.addEventListener('pointerleave', () => ((hov = false), upd()));
        }
      }
    };
    // 3) + 6) แถบระยะการเลื่อน และไฮไลต์เมนูตามส่วนที่กำลังดู
    const apScroll = () => {
      const root = document.querySelector('.apl');
      if (!root) return;
      const de = document.documentElement,
        p = Math.max(0, Math.min(1, scrollY / Math.max(1, de.scrollHeight - innerHeight))),
        pr = root.querySelector('.ap-prog');
      if (pr) pr.style.setProperty('--p', p.toFixed(4));
      // ตำแหน่งแต่ละส่วนคำนวณครั้งเดียว (คำนวณใหม่เมื่อหน้าเปลี่ยนขนาด) ไม่อ่านทุกเฟรม
      const de2 = document.documentElement;
      if (!apScroll.c || apScroll.c.h != de2.scrollHeight || apScroll.c.r != root) {
        const top = id => {
          const el = document.getElementById(id);
          return el ? el.getBoundingClientRect().top + scrollY : 1e9;
        };
        apScroll.c = { h: de2.scrollHeight, r: root, hf: top('hf'), hst: top('hst'), hq: top('hq') };
      }
      const c = apScroll.c,
        y = scrollY + innerHeight * 0.4,
        on = p > 0.98 || y >= c.hq ? 3 : y >= c.hst ? 2 : y >= c.hf ? 1 : 0;
      if (apScroll.on !== on || apScroll.r2 != root) {
        apScroll.on = on;
        apScroll.r2 = root;
        root.querySelectorAll('.ap-links a').forEach((a, i) => a.classList.toggle('on', i == on));
      }
    };
    // ภาพตัวอย่างระบบเอียง ~14° ตอนอยู่บนสุด แล้วค่อยๆ ตั้งตรงเมื่อเลื่อนลง
    let apTk = 0;
    const apTilt = () => {
      apTk = 0;
      const f = scrollY > 40;
      if (apTilt.f !== f) {
        apTilt.f = f;
        document.documentElement.classList.toggle('ap-flat', f);
      }
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!apTk)
          apTk = requestAnimationFrame(() => {
            apTilt();
            apScroll();
          });
      },
      { passive: true }
    );
    // เรียกซ้ำทุกครั้งที่หน้าถูกวาดใหม่
    const after = () => {
      reveal();
      apFx();
      tips();
      onScroll();
      syncThemeUI && syncThemeUI();
    };
    const app = document.querySelector('#app');
    if (app)
      new MutationObserver(() => {
        requestAnimationFrame(after);
      }).observe(app, { childList: true });
    after();
  } catch (x) {
    try {
      console.warn('V2 runtime:', x);
    } catch (y) {}
  }
})();

/* 25_slip_viewer.js — ดูสลิปโอนเงินที่ผู้เช่าส่งมา (รูปจริงจาก Storage) สำหรับเจ้าของ ผู้ดูแล และผู้เช่า
   - vsl(id): หน้าต่างแสดงรูปสลิป + ยอด วันที่แจ้ง สถานะ และปุ่มไปใบแจ้งหนี้/ใบเสร็จ
   - slipSrc(i): คืน URL ของรูปสลิป (โหมดทดลอง = data URL, โหมด Supabase = signed URL อายุ 1 ชม. เก็บแคชไว้)
   - fillSlips(): ใส่รูปย่อสลิปในตาราง (img.slt[data-sid]) แบบขอ URL ทีเดียวทั้งชุด
   vs(id) ที่ปุ่มเดิมเรียก ชี้มาที่หน้าต่างนี้ */
const SLIPC = {};
async function slipSrc(i) {
  const p = i && i.slip;
  if (!p) return null;
  // โหมดเชื่อมฐานข้อมูล: รูปสลิปต้องมาจากที่เก็บสลิปเท่านั้น ไม่เปิดลิงก์จากเว็บอื่น
  if (/^data:|^https?:/.test(p)) return SBON ? null : p;
  const c = SLIPC[p];
  if (c && c.exp > Date.now()) return c.url;
  if (!SBON || !SBX.cl) return null;
  const r = await SBX.cl.storage.from('slips').createSignedUrl(p, 3600);
  const url = r && r.data && r.data.signedUrl;
  if (url) SLIPC[p] = { url, exp: Date.now() + 55 * 60e3 };
  return url || null;
}
async function fillSlips() {
  const imgs = [...document.querySelectorAll('img.slt[data-sid]:not([src])')];
  if (!imgs.length) return;
  const need = [];
  for (const im of imgs) {
    const i = gi(im.dataset.sid),
      p = i && i.slip;
    if (!p) continue;
    if (/^data:|^https?:/.test(p)) {
      if (!SBON) im.src = p;
      continue;
    }
    const c = SLIPC[p];
    if (c && c.exp > Date.now()) {
      im.src = c.url;
      continue;
    }
    need.push([im, p]);
  }
  if (!need.length || !SBON || !SBX.cl) return;
  try {
    const paths = [...new Set(need.map(x => x[1]))];
    const r = await SBX.cl.storage.from('slips').createSignedUrls(paths, 3600);
    const m = {};
    ((r && r.data) || []).forEach(x => {
      if (x.signedUrl) {
        m[x.path] = x.signedUrl;
        SLIPC[x.path] = { url: x.signedUrl, exp: Date.now() + 55 * 60e3 };
      }
    });
    need.forEach(([im, p]) => {
      if (m[p]) im.src = m[p];
      else im.classList.add('slt-x');
    });
  } catch (x) {
    need.forEach(([im]) => im.classList.add('slt-x'));
  }
}
async function vsl(id) {
  const i = gi(id);
  if (!i) return;
  const u = tu(i) || {},
    mt = i.mt == 'qr' ? 'PromptPay QR' : i.mt == 'cash' ? 'เงินสด (เคาน์เตอร์)' : '-';
  const info = `<div class="slv-info">
        <div><small class="mu">ห้อง</small><b>${e(i.room)}</b></div>
        <div><small class="mu">ผู้เช่า</small><b>${e(u.name || '-')}</b></div>
        <div><small class="mu">รอบบิล</small><b>${mlab(i)}</b></div>
        <div><small class="mu">ยอดที่แจ้งชำระ</small><b class="ac">฿${fm(tot(i))}</b></div>
        <div><small class="mu">ช่องทาง</small><b>${mt}</b></div>
        <div><small class="mu">วันที่แจ้งชำระ</small><b>${i.sub ? dt(i.sub) : '-'}</b></div>
        <div><small class="mu">สถานะ</small>${pill(i)}</div>
    </div>${
      i.slip && i.mt != 'cash'
        ? i.sref
          ? `<div class="slq slq-ok">${NI('ok')}<span>QR บนสลิปถูกต้อง · โอนจาก${e(bankName(i.sbank))}<br><small>เลขอ้างอิง ${e(i.sref)} · ไม่ซ้ำกับสลิปอื่นในระบบ</small><br><small>ยอดเงินยังต้องตรวจกับรายการเงินเข้าบัญชี หรือสแกน QR ด้วยแอปธนาคาร</small></span></div>`
          : `<div class="slq slq-ld" id="slvq">${NI('info')}<span>กำลังอ่าน QR บนรูปสลิป…</span></div>`
        : ''
    }`;
  const btns = `<div class="np acts" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px">
        <button class="b b2" onclick="vi('${id}')">ใบแจ้งหนี้</button>
        ${i.s == 'paid' ? `<button class="b b2" onclick="rc('${id}')">ใบเสร็จ</button>` : ''}
        ${U && U.role == 'admin' && i.s == 'pending' && typeof ap == 'function' ? `<button class="b" onclick="cm();ap('${id}',1)">อนุมัติ</button>` : ''}
        <button class="b" onclick="cm()">ปิด</button></div>`;
  const body = i.slip
    ? `<div class="slv-img"><div class="slv-ld">กำลังโหลดรูปสลิป…</div><img id="slvimg" decoding="async" alt="สลิปโอนเงินห้อง ${e(i.room)}" style="display:none"></div>`
    : `<div class="slv-none">${i.mt == 'cash' ? NI('cash') + 'ชำระเป็นเงินสดที่เคาน์เตอร์ — ไม่มีสลิปโอนเงิน' : 'ผู้เช่ายังไม่ได้ส่งสลิปโอนเงินสำหรับบิลนี้'}</div>`;
  mo(`<h3>สลิปโอนเงินที่ผู้เช่าส่งมา</h3><small class="mu">${e(i.id)}</small>${body}${info}${btns}`);
  if (innerWidth > 734) $('#mc').style.maxWidth = '520px';
  if (!i.slip) return;
  const src = await slipSrc(i),
    im = $('#slvimg'),
    ld = document.querySelector('.slv-ld');
  if (!im) return;
  if (!src) {
    if (ld) ld.textContent = 'เปิดรูปสลิปไม่สำเร็จ';
    return;
  }
  im.onload = () => {
    if (ld) ld.remove();
    im.style.display = 'block';
  };
  im.onerror = () => {
    if (ld) ld.textContent = 'เปิดรูปสลิปไม่สำเร็จ';
  };
  im.onclick = () => window.open(src, '_blank');
  im.src = src;
  if (!i.sref && i.mt != 'cash') slvScan(i, src);
}
// สลิปที่ไม่มีผลตรวจเก็บไว้ (เช่น ส่งก่อนมีระบบตรวจ QR) → อ่าน QR จากรูปตอนเปิดดู
async function slvScan(i, src) {
  const box = () => $('#slvq');
  const show = (cls, ic, html) => {
    const z = box();
    if (!z) return;
    z.className = 'slq ' + cls;
    z.innerHTML = NI(ic) + '<span>' + html + '</span>';
  };
  let q = null;
  try {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.src = src;
    await im.decode();
    q = typeof readSlipQR == 'function' ? await readSlipQR(im) : null;
  } catch (x) {
    q = null;
  }
  if (!q)
    return show('slq-wa', 'warn', 'ไม่พบ QR บนรูปสลิปนี้ · ควรตรวจกับรายการเงินเข้าบัญชีอย่างละเอียด');
  const dup = D.inv.find(x => x.id != i.id && x.sref == q.ref);
  if (dup)
    return show(
      'slq-wa',
      'warn',
      `เลขอ้างอิงบนสลิปนี้ซ้ำกับสลิปของห้อง ${e(dup.room)} (${e(dup.id)})<br><small>เลขอ้างอิง ${e(q.ref)} · ควรตรวจสอบก่อนอนุมัติ</small>`
    );
  show(
    'slq-ok',
    'ok',
    `QR บนสลิปถูกต้อง · โอนจาก${e(bankName(q.bank))}<br><small>เลขอ้างอิง ${e(q.ref)} · ไม่ซ้ำกับสลิปอื่นในระบบ</small><br><small>ยอดเงินยังต้องตรวจกับรายการเงินเข้าบัญชี หรือสแกน QR ด้วยแอปธนาคาร</small>`
  );
}
// vs(id) = ปุ่ม "สลิป" เดิมในหน้ารับชำระเงิน/ประวัติ/รายงาน → ใช้หน้าต่างดูสลิปนี้
function vs(id) {
  return vsl(id);
}
// เติมรูปย่อสลิปหลังวาดหน้าใหม่ทุกครั้ง
new MutationObserver(() => {
  if (document.querySelector('img.slt[data-sid]:not([src])')) fillSlips();
}).observe(document.getElementById('app'), { childList: true, subtree: true });

/* 26_add_tenant.js — ผู้ดูแลเพิ่มผู้เช่า: สร้างบัญชี (อีเมล + รหัสผ่านเริ่มต้น) + เลือกห้อง + เปิดสัญญาเช่า ในหน้าต่างเดียว
   และแจ้งเตือนผู้เช่าให้เปลี่ยนรหัสผ่านหลังเข้าสู่ระบบครั้งแรก (จนกว่าจะเปลี่ยนในหน้าโปรไฟล์)
   - โหมด Supabase: เรียก Edge Function "create-tenant" (ตรวจสิทธิ์แอดมิน สร้างบัญชี เปิดสัญญาในขั้นตอนเดียว)
   - โหมดทดลอง: บันทึกลงเบราว์เซอร์เหมือนเดิม
   at0() = ปุ่ม "+ เพิ่มผู้เช่า" ในหน้าผู้เช่า */

const todayISO = () => {
  const d = bk(); // วันที่ตามเวลาไทย
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
};
const atfRooms = () => D.rooms.filter(r => vac(r));

// ---------- หน้าต่างเพิ่มผู้เช่า ----------
function atf(n) {
  if (!U || U.role != 'admin') return;
  const f = atfRooms();
  if (!f.length) return alert('ไม่มีห้องว่างสำหรับเพิ่มผู้เช่า');
  if (!f.some(r => r.n == n)) n = f[0].n;
  const S = D.set;
  mo(`<h3>เพิ่มผู้เช่า</h3><small class="mu">สร้างบัญชีเข้าสู่ระบบให้ผู้เช่า พร้อมเปิดสัญญาเช่า</small>
    <div class="atf">
      <div class="atf-sec"><b>1 · ห้องพัก</b>
        <label>เลือกห้องว่าง</label><select id="af_r" onchange="$('#af_m').value=smDef(+this.value)">${f.map(r => `<option value="${r.n}" ${r.n == n ? 'selected' : ''}>ห้อง ${r.n}</option>`).join('')}</select>
        ${smIn('af_m', n)}
      </div>
      <div class="atf-sec"><b>2 · ข้อมูลผู้เช่า</b>
        <label>ชื่อ - นามสกุล *</label><input id="af_n" autocomplete="off">
        <label>เบอร์โทร</label><input id="af_t" type="tel" inputmode="tel" placeholder="08x-xxx-xxxx" autocomplete="off">
      </div>
      <div class="atf-sec"><b>3 · บัญชีเข้าสู่ระบบ</b>
        <label>อีเมล *</label><input id="af_e" type="email" inputmode="email" placeholder="name@example.com" autocomplete="off">
        <label>รหัสผ่านเริ่มต้น * <small class="mu">(อย่างน้อย 8 ตัว มีตัวอักษรและตัวเลข)</small></label>
        <div class="atf-pw"><input id="af_p" value="${genPw()}" autocomplete="new-password" spellcheck="false"><button type="button" class="b b2 sm" onclick="$('#af_p').value=genPw()">สุ่มใหม่</button></div>
        <small class="mu">ผู้เช่าจะได้รับการแจ้งเตือนให้เปลี่ยนรหัสผ่านเองหลังเข้าสู่ระบบครั้งแรก</small>
      </div>
      <div class="atf-sec"><b>4 · สัญญาเช่า</b>
        <div class="atf-2"><div><label>วันเริ่มสัญญา *</label><input id="af_s" type="date" value="${todayISO()}"></div>
        <div><label>วันสิ้นสุดสัญญา</label><input id="af_x" type="date"></div></div>
        <small class="mu">เว้นวันสิ้นสุดว่างไว้ = ไม่กำหนด · ค่าเช่า ฿${fm(S.rent)}/เดือน · เงินแรกเข้า ฿${fm(S.dep)} (บันทึกครั้งเดียว ณ วันเริ่มสัญญา)</small>
        <label>ไฟล์สัญญาเช่า (PDF ไม่บังคับ)</label><input id="af_f" type="file" accept="application/pdf,.pdf">
      </div>
    </div>
    <div class="acts" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:16px">
      <button class="b b2" onclick="cm()">ยกเลิก</button>
      <button class="b" id="af_go" onclick="atfGo()">สร้างบัญชีและเปิดสัญญา</button>
    </div>`);
  if (innerWidth > 734) $('#mc').style.maxWidth = '560px';
}

async function atfGo() {
  const n = +$('#af_r').value,
    name = $('#af_n').value.trim(),
    tel = $('#af_t').value.trim(),
    em = $('#af_e').value.trim().toLowerCase(),
    pw = $('#af_p').value,
    s = $('#af_s').value,
    x = $('#af_x').value,
    fEl = $('#af_f'),
    file = fEl && fEl.files[0];
  if (!name) return alert('กรุณากรอกชื่อ - นามสกุล');
  if (!/^\S+@\S+\.\S+$/.test(em)) return alert('รูปแบบอีเมลไม่ถูกต้อง');
  if (pwBad(pw, em)) return alert(pwBad(pw, em));
  if (tel && !TELOK(tel)) return alert('เบอร์โทรไม่ถูกต้อง (ขึ้นต้นด้วย 0 ยาว 9–10 หลัก)');
  if (!s) return alert('กรุณาระบุวันเริ่มสัญญา');
  const sm = smRead('af_m', n);
  if (sm == null) return;
  if (x && x < s) return alert('วันสิ้นสุดสัญญาต้องไม่ก่อนวันเริ่มสัญญา');
  if (file && file.type != 'application/pdf' && !/\.pdf$/i.test(file.name))
    return alert('ไฟล์สัญญารองรับเฉพาะ PDF');
  if (file && file.size > 5 * 1024 * 1024) return alert('ไฟล์สัญญาใหญ่เกิน 5MB');
  const btn = $('#af_go');
  if (btn) {
    btn.disabled = true;
    btn.textContent = 'กำลังสร้างบัญชี…';
  }
  const done = () => {
    if (btn) {
      btn.disabled = false;
      btn.textContent = 'สร้างบัญชีและเปิดสัญญา';
    }
  };
  const D2T0 = v => new Date(v + 'T00:00:00').getTime();

  if (SBON) {
    const r = await SBX.cl.functions.invoke('create-tenant', {
      body: {
        email: em,
        password: pw,
        full_name: name,
        phone: tel,
        room_no: String(n),
        start_date: s,
        end_date: x || null,
        start_meter: sm,
      },
    });
    if (r.error) {
      let msg = r.error.message;
      try {
        const j = await r.error.context.json();
        if (j && j.error) msg = j.error;
      } catch (e2) {}
      done();
      return alert(thErr(msg));
    }
    await sbLoad();
    if (file) {
      CPU = (D.users.find(u => u.email == em) || {}).id;
      const dt = new DataTransfer();
      dt.items.add(file);
      const tmp = document.createElement('input');
      tmp.type = 'file';
      tmp.files = dt.files;
      try {
        await cpf(tmp);
      } catch (e2) {}
    }
    R();
  } else {
    if (D.users.some(u => u.email == em)) {
      done();
      return alert('อีเมลนี้มีบัญชีอยู่แล้ว');
    }
    D.users.push({
      id: Date.now(),
      name,
      email: em,
      pw,
      role: 'tenant',
      room: n,
      tel,
      cs: D2T0(s),
      ce: x ? D2T0(x) : undefined,
      sm,
      mcp: 1,
    });
    lg('เพิ่มผู้เช่า ห้อง ' + n);
    save();
    if (file) {
      CPU = (D.users.find(u => u.email == em) || {}).id;
      const dt = new DataTransfer();
      dt.items.add(file);
      const tmp = document.createElement('input');
      tmp.type = 'file';
      tmp.files = dt.files;
      cpf(tmp);
    }
    R();
  }
  atfDone({ n, name, em, pw, s, x });
}

// ---------- สรุปบัญชีที่สร้าง + คัดลอกส่งให้ผู้เช่า ----------
function atfDone(o) {
  const url = D.set.url || location.href.split('#')[0].split('?')[0];
  const txt = `${D.set.name || 'T&T Mansion'} — บัญชีผู้เช่าห้อง ${o.n}\nชื่อ: ${o.name}\nเว็บ: ${url}\nอีเมลเข้าสู่ระบบ: ${o.em}\nรหัสผ่านเริ่มต้น: ${o.pw}\n\nกรุณาเปลี่ยนรหัสผ่านเป็นของคุณเองที่เมนู "โปรไฟล์" หลังเข้าสู่ระบบครั้งแรก`;
  ATF_TXT = txt;
  mo(`<h3>✓ สร้างบัญชีผู้เช่าแล้ว</h3><small class="mu">ห้อง ${o.n} · สัญญาเริ่ม ${dt(o.s)}${o.x ? ' ถึง ' + dt(o.x) : ' (ไม่กำหนดวันสิ้นสุด)'}</small>
    <div class="atf-cred">
      <div><small class="mu">ชื่อผู้เช่า</small><b>${e(o.name)}</b></div>
      <div><small class="mu">อีเมลเข้าสู่ระบบ</small><b>${e(o.em)}</b></div>
      <div><small class="mu">รหัสผ่านเริ่มต้น</small><b class="atf-mono">${e(o.pw)}</b></div>
    </div>
    <div class="note" style="margin-top:12px">ส่งข้อมูลนี้ให้ผู้เช่า (เช่น ทาง LINE) · เมื่อผู้เช่าเข้าสู่ระบบ ระบบจะแจ้งเตือนให้เปลี่ยนรหัสผ่านเป็นของตัวเอง</div>
    <div class="acts" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:14px">
      <button class="b b2" onclick="cm()">ปิด</button>
      <button class="b" onclick="atfCopy(this)">คัดลอกข้อมูลส่งผู้เช่า</button>
    </div>`);
}
var ATF_TXT = '';
async function atfCopy(b) {
  try {
    await navigator.clipboard.writeText(ATF_TXT);
    b.textContent = '✓ คัดลอกแล้ว';
  } catch (x) {
    prompt('คัดลอกข้อความนี้ส่งให้ผู้เช่า', ATF_TXT);
  }
}

// ปุ่ม "+ เพิ่มผู้เช่า" (หน้าผู้เช่า) → เปิดฟอร์มใหม่
function at0() {
  const f = atfRooms();
  if (!f.length) return alert('ไม่มีห้องว่างสำหรับเพิ่มผู้เช่า');
  atf(f[0].n);
}

// ---------- แจ้งเตือนให้เปลี่ยนรหัสผ่าน (ผู้เช่าที่ใช้รหัสผ่านเริ่มต้นจากแอดมิน) ----------
var PWN = false,
  PWN_SHOWN = false,
  PWN_PATCHED = false;
function pwnPatch() {
  // เมื่อเปลี่ยนรหัสผ่านสำเร็จ (หน้าโปรไฟล์ หรือ ลิงก์รีเซ็ต) ให้ล้างธงแจ้งเตือนในบัญชีด้วย
  if (PWN_PATCHED || !SBON || !SBX.cl) return;
  PWN_PATCHED = true;
  const a = SBX.cl.auth,
    uu = a.updateUser.bind(a);
  a.updateUser = async (attrs, opt) => {
    if (attrs && attrs.password)
      attrs = Object.assign({}, attrs, {
        data: Object.assign({}, attrs.data || {}, { must_change_pw: false }),
      });
    const r = await uu(attrs, opt);
    if (!r.error && attrs && attrs.password) {
      PWN = false;
      document.querySelectorAll('.pwn').forEach(x => x.remove());
    }
    return r;
  };
}
async function pwnCheck() {
  if (!U || U.role != 'tenant') {
    PWN = false;
    return;
  }
  if (SBON) {
    try {
      pwnPatch();
      const { data } = await SBX.cl.auth.getUser();
      PWN = !!(
        data &&
        data.user &&
        data.user.user_metadata &&
        data.user.user_metadata.must_change_pw
      );
    } catch (x) {
      PWN = false;
    }
  } else PWN = !!U.mcp;
  if (PWN) {
    pwnBanner();
    if (!PWN_SHOWN) {
      PWN_SHOWN = true;
      setTimeout(pwnModal, 500);
    }
  }
}
function pwnModal() {
  if (!PWN || !U) return;
  if (getComputedStyle($('#mo')).display != 'none') return;
  mo(`<div class="pwn-ico">${IC.lock}</div><h3 style="text-align:center">อย่าลืมเปลี่ยนรหัสผ่าน</h3>
    <p class="mu" style="text-align:center;margin:8px 0 0">คุณกำลังใช้รหัสผ่านเริ่มต้นที่ผู้ดูแลตั้งให้<br>เพื่อความปลอดภัยของบัญชี กรุณาเปลี่ยนเป็นรหัสผ่านของคุณเองที่หน้า <b>โปรไฟล์</b></p>
    <div class="acts" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:16px">
      <button class="b b2" onclick="cm()">ไว้ทีหลัง</button>
      <button class="b" onclick="cm();pwnGo()">เปลี่ยนรหัสผ่านตอนนี้</button>
    </div>`);
}
function pwnGo() {
  go('prof');
  setTimeout(() => {
    const el = $('#p_o');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.focus({ preventScroll: true });
    }
  }, 150);
}
function pwnBanner() {
  if (!PWN || !U || U.role != 'tenant' || P == 'prof') return;
  const mn = document.querySelector('.mn');
  if (!mn || mn.querySelector('.pwn')) return;
  const h = mn.querySelector(':scope > h2');
  if (!h) return;
  const d = document.createElement('div');
  d.className = 'note pwn';
  d.innerHTML =
    NI('lock') + 'คุณยังใช้รหัสผ่านเริ่มต้นจากผู้ดูแล อย่าลืมเปลี่ยนรหัสผ่านเป็นของคุณเอง <button class="b sm" onclick="pwnGo()">เปลี่ยนรหัสผ่าน</button>';
  const sub =
    h.nextElementSibling && h.nextElementSibling.matches('p,small,.mu') ? h.nextElementSibling : h;
  sub.after(d);
}
// ตรวจทุกครั้งที่เข้าสู่ระบบ
const _enter0 = enter;
enter = function (u, pg2, how) {
  const r = _enter0(u, pg2, how);
  PWN_SHOWN = false;
  pwnCheck();
  return r;
};
// เติมแถบแจ้งเตือนทุกครั้งที่วาดหน้าใหม่
new MutationObserver(() => {
  if (PWN) pwnBanner();
}).observe(document.getElementById('app'), { childList: true, subtree: true });
// โหมดทดลอง: เปลี่ยนรหัสผ่านสำเร็จ → ล้างธง
if (!SBON && typeof pc == 'function') {
  const _pc0 = pc;
  pc = function () {
    const before = U && U.pw;
    _pc0();
    if (U && U.pw != before) {
      U.mcp = 0;
      save();
      PWN = false;
      document.querySelectorAll('.pwn').forEach(x => x.remove());
    }
  };
}

/* 28_move_in_out.js — จดเลขมิเตอร์ตอนย้ายเข้า/ย้ายออก (ผู้ดูแล)
   - ย้ายเข้า: ทุกเส้นทาง (เพิ่มผู้เช่าใหม่ / จัดผู้เช่าเข้าห้อง / ย้ายห้อง) ต้องกรอกเลขมิเตอร์ตอนเข้าพัก
     บิลแรกของสัญญาจะคิดค่าไฟจากเลขนี้ (ไม่รวมไฟของผู้เช่าคนก่อน/ช่วงห้องว่าง)
   - ย้ายออก: กรอกเลขมิเตอร์ตอนย้ายออก → ออกบิลสุดท้าย (ค่าไฟอย่างเดียว) ให้ชำระเงินสด/QR ได้ตามปกติ
     เว้นว่างได้ = ไม่ออกบิลสุดท้าย
   ใช้ร่วมกับ pvOf() / finBill() ใน 14_admin_meter_billing.js */

// ---------- ช่องกรอกเลขมิเตอร์ตอนย้ายเข้า ----------
const smDef = n => {
  const r = D.rooms.find(x => x.n == n);
  return r ? pvOf(r) : 0;
};
const smIn = (id, n) =>
  `<label>เลขมิเตอร์ตอนย้ายเข้า *</label><input id="${id}" type="number" inputmode="numeric" min="0" step="1" value="${smDef(n)}"><small class="mu">จดจากมิเตอร์จริงในวันที่เข้าพัก · บิลแรกจะคิดค่าไฟจากเลขนี้</small>`;
// ตรวจเลขย้ายเข้า: จำนวนเต็ม และไม่น้อยกว่าเลขล่าสุดที่ระบบรู้ของห้องนั้น
function smRead(id, n) {
  const el = $('#' + id);
  if (!el || el.value === '') {
    alert('กรุณากรอกเลขมิเตอร์ตอนย้ายเข้า');
    return null;
  }
  const v = +el.value,
    p0 = smDef(n);
  if (!Number.isInteger(v) || v < 0) {
    alert('เลขมิเตอร์ต้องเป็นจำนวนเต็มไม่ติดลบ');
    return null;
  }
  if (v < p0) {
    alert('เลขมิเตอร์ตอนย้ายเข้าต้องไม่น้อยกว่าเลขล่าสุดของห้อง ' + n + ' (' + p0 + ')');
    return null;
  }
  return v;
}

// ---------- หน้าต่างย้ายออก ----------
let MVO = null;
function mvo(id, after, title) {
  const u = D.users.find(x => x.id == id);
  if (!u || !u.room) return;
  const r = D.rooms.find(x => x.n == u.room),
    p0 = pvOf(r),
    k = D.inv.filter(i => (i.uid ? i.uid == id : i.room == u.room) && i.s != 'paid').length;
  MVO = { id, after, p0 };
  mo(`<h3>${title || 'ย้ายออก'} · ห้อง ${u.room}</h3><div class="mu" style="font-size:13px;margin-bottom:4px">${e(u.name)}</div>
    <label>เลขมิเตอร์ตอนย้ายออก</label><input id="mo_m" type="number" inputmode="numeric" min="${p0}" step="1" placeholder="ไม่น้อยกว่า ${p0}" oninput="mvoCalc()">
    <div class="bd mu" style="margin-top:10px"><span>เลขก่อนหน้า 🔒</span><span>${p0}</span></div>
    <div class="bd mu"><span>หน่วยที่ใช้</span><span id="mo_u">-</span></div>
    <div class="bd"><span>ค่าไฟช่วงสุดท้าย</span><b id="mo_a">-</b></div>
    <small class="mu">ระบบจะออกบิลสุดท้าย (ค่าไฟอย่างเดียว) ให้ผู้เช่าชำระเงินสดหรือผ่าน QR · เว้นว่าง = ไม่ออกบิลสุดท้าย</small>
    ${k ? `<div class="note">มีบิลค้างชำระ ${k} รายการ จะยังอยู่ในประวัติของผู้เช่าคนนี้</div>` : ''}
    <div class="acts" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:14px">
      <button class="b b2" onclick="cm()">ยกเลิก</button>
      <button class="b" onclick="mvoGo()">ยืนยันย้ายออก</button>
    </div>`);
}
function mvoCalc() {
  if (!MVO) return;
  const v = $('#mo_m').value,
    n = v === '' ? null : +v - MVO.p0;
  $('#mo_u').textContent = n == null ? '-' : n < 0 ? 'ต้องไม่น้อยกว่า ' + MVO.p0 : n;
  $('#mo_a').textContent = n == null || n < 0 ? '-' : '฿' + fm(elc(n));
}
function mvoGo() {
  if (!MVO) return;
  const { id, after, p0 } = MVO,
    u = D.users.find(x => x.id == id),
    v = $('#mo_m').value;
  let end = null;
  if (v !== '') {
    end = +v;
    if (!Number.isInteger(end) || end < p0)
      return alert('เลขมิเตอร์ตอนย้ายออกต้องเป็นจำนวนเต็มและไม่น้อยกว่าเลขก่อนหน้า (' + p0 + ')');
  }
  const room = u.room,
    f = end == null ? null : finBill(u, end);
  if (end != null) u.em = end;
  u.out = Date.now();
  lg('ย้ายออก ห้อง ' + room + (f ? ' · ออกบิลสุดท้าย ' + f.id : ''));
  MVO = null;
  after(f, room);
}
const mvoMsg = (room, f) =>
  '✓ ย้ายออกแล้ว ห้อง ' + room + ' ว่าง' + (f ? ' · ออกบิลสุดท้าย ฿' + fm(f.el) : '');

// ปุ่ม "ย้ายออก" (หน้าผู้เช่า)
function mv(id) {
  mvo(id, (f, room) => {
    save();
    cm();
    R();
    tt(mvoMsg(room, f));
  });
}

// ย้ายกลับเข้าพัก: ยกเลิกบิลสุดท้ายที่ยังไม่ชำระ และคืนเลขมิเตอร์ของห้อง
function undoOut(u) {
  const fs = D.inv.filter(i => i.uid == u.id && i.fin && i.s == 'unpaid');
  fs.forEach(i => {
    const r = D.rooms.find(x => x.n == i.room);
    if (r && r.m == i.pv + i.u) r.m = i.pv;
  });
  D.inv = D.inv.filter(i => !fs.includes(i));
  delete u.em;
  delete u.out;
  return fs.length;
}
function rv(id) {
  const u = D.users.find(x => x.id == id),
    rr = D.rooms.find(x => x.n == u.room);
  if (act(u.room)) return alert('ห้อง ' + u.room + ' มีผู้เช่าอยู่แล้ว');
  if (rr.st)
    return alert('ห้อง ' + u.room + ' ไม่ว่าง/ปิดปรับปรุง กรุณาเปลี่ยนสถานะห้องเป็นว่างก่อน');
  const k = D.inv.filter(i => i.uid == u.id && i.fin && i.s == 'unpaid').length,
    run = () => {
      undoOut(u);
      lg('ย้ายกลับเข้าพัก ห้อง ' + u.room);
      save();
      R();
      tt('✓ ย้ายกลับเข้าพักแล้ว');
    };
  if (k) return cf('ย้ายกลับเข้าพัก ห้อง ' + u.room + '?\nบิลย้ายออกที่ยังไม่ชำระจะถูกยกเลิก', run);
  run();
}

// ---------- จัดผู้เช่า (ที่ยังไม่มีห้อง) เข้าห้อง ----------
function asg(uid, n) {
  const u = D.users.find(x => x.id == uid),
    r = D.rooms.find(x => x.n == n);
  if (!u || !r) return;
  if (!vac(r)) return alert('ห้องนี้ไม่ว่างแล้ว');
  const sm = smRead('as_m', n);
  if (sm == null) return;
  u.room = n;
  u.cs = Date.now();
  u.sm = sm;
  delete u.em;
  lg('จัดห้อง ' + n + ' ให้ ' + u.name);
  save();
  cm();
  R();
  tt('✓ จัดห้อง ' + n + ' ให้ ' + u.name + ' แล้ว');
}
function asr(uid, n0) {
  const u = D.users.find(x => x.id == uid),
    f = D.rooms.filter(vac);
  if (!f.length) return alert('ไม่มีห้องว่างสำหรับเพิ่มผู้เช่า');
  const n = f.some(r => r.n == n0) ? n0 : f[0].n;
  mo(
    `<h3>จัดห้องให้ ${e(u.name)}</h3><div class="mu" style="font-size:13px;margin-bottom:4px">${e(u.tel || u.email)}</div><label>เลือกห้องว่าง</label><select id="as_r" onchange="$('#as_m').value=smDef(+this.value)">${f.map(r => `<option ${r.n == n ? 'selected' : ''}>${r.n}</option>`).join('')}</select>${smIn('as_m', n)}<div style="margin-top:12px"><button class="b" onclick="asg(${uid},+$('#as_r').value)">จัดห้อง</button> <button class="b b2" onclick="cm()">ยกเลิก</button></div>`
  );
}

// ---------- ย้ายห้อง (ผู้เช่าที่มีห้องอยู่แล้ว) ----------
let MVR = null;
function mvr(id, to) {
  const u = D.users.find(x => x.id == id),
    r = D.rooms.find(x => x.n == u.room),
    p0 = pvOf(r);
  MVR = { id, to, p0 };
  mo(`<h3>ย้ายห้อง ${u.room} → ${to}</h3><div class="mu" style="font-size:13px;margin-bottom:4px">${e(u.name)}</div>
    <div class="atf-sec" style="margin-top:12px"><b>ห้องเดิม ${u.room}</b>
      <label>เลขมิเตอร์ตอนย้ายออก</label><input id="mr_o" type="number" inputmode="numeric" min="${p0}" step="1" placeholder="ไม่น้อยกว่า ${p0}">
      <small class="mu">เลขก่อนหน้า ${p0} · ระบบออกบิลสุดท้าย (ค่าไฟอย่างเดียว) ของห้องเดิม · เว้นว่าง = ไม่ออกบิล</small>
    </div>
    <div class="atf-sec" style="margin-top:12px"><b>ห้องใหม่ ${to}</b>${smIn('mr_n', to)}</div>
    <div class="acts" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:14px">
      <button class="b b2" onclick="cm()">ยกเลิก</button>
      <button class="b" onclick="mvrGo()">ยืนยันย้ายห้อง</button>
    </div>`);
}
function mvrGo() {
  if (!MVR) return;
  const { id, to, p0 } = MVR,
    u = D.users.find(x => x.id == id),
    v = $('#mr_o').value;
  let end = null;
  if (v !== '') {
    end = +v;
    if (!Number.isInteger(end) || end < p0)
      return alert('เลขมิเตอร์ตอนย้ายออกต้องเป็นจำนวนเต็มและไม่น้อยกว่าเลขก่อนหน้า (' + p0 + ')');
  }
  const tr = D.rooms.find(x => x.n == to);
  if (!tr || !vac(tr)) return alert('ห้อง ' + to + ' ไม่ว่างแล้ว');
  const sm = smRead('mr_n', to);
  if (sm == null) return;
  const from = u.room,
    f = end == null ? null : finBill(u, end);
  u._oldem = end;
  u.room = to;
  u.cs = Date.now();
  u.sm = sm;
  delete u.em;
  lg('ย้ายห้อง ' + from + ' → ' + to + ' ' + u.name + (f ? ' · ออกบิลสุดท้าย ' + f.id : ''));
  MVR = null;
  save();
  cm();
  R();
  tt('✓ ย้ายห้อง ' + from + ' → ' + to + ' แล้ว' + (f ? ' · ออกบิลสุดท้าย ฿' + fm(f.el) : ''));
}

/* 29_line.js — แจ้งเตือนทาง LINE: การ์ดเชื่อมบัญชีในหน้าโปรไฟล์ + หน้าติดตามหนี้ค้าง
   ข้อมูลจากฐานข้อมูล: line_links (สถานะการเชื่อม), notify_log (การเตือนล่าสุด)
   RPC: line_link_code(), line_unlink(), line_remind(p_invoice), line_remind_overdue() */
const LN = { lk: {}, nl: {}, code: null, exp: 0, tm: null };
IC.debt = SV('<path d="M5 21V4"/><path d="M5 4h12l-2.5 4.5L17 13H5"/>');

// โหลดสถานะ LINE ต่อท้ายการโหลดข้อมูลหลัก (ไม่ให้ล้มทั้งหน้าถ้าตารางนี้มีปัญหา)
{
  const _ld = sbLoad;
  sbLoad = async function () {
    await _ld();
    await lnLoad();
  };
}
async function lnLoad() {
  const c = SBX.cl;
  if (!c || !SBX.uid) return;
  const me = D.users.find(x => x._uid == SBX.uid);
  try {
    const r = await c.from('line_links').select('user_id, linked_at');
    LN.lk = {};
    ((r && r.data) || []).forEach(x => (LN.lk[x.user_id] = x.linked_at));
    if (me && me.role != 'tenant') {
      const n = await c
        .from('notify_log')
        .select('invoice_id, kind, ok, sent_at')
        .in('kind', ['due_soon', 'overdue', 'last_day', 'manual'])
        .order('sent_at', { ascending: false })
        .limit(500);
      LN.nl = {};
      ((n && n.data) || []).forEach(x => {
        if (x.invoice_id && !LN.nl[x.invoice_id]) LN.nl[x.invoice_id] = x;
      });
    }
  } catch (_) {
    /* ไม่มีข้อมูล LINE ก็ใช้งานส่วนอื่นได้ตามปกติ */
  }
}
const lnOn = uid => !!(uid && LN.lk[uid]);
const lnAdd = () => {
  const id = lnBotId(D.set.lineBot);
  return id ? lnUrl(id) : '';
};

// ---------- การ์ดในหน้าโปรไฟล์ (ผู้เช่า + ผู้ดูแลระบบ + เจ้าของกิจการ) ----------
function lnCard() {
  const h = '<h3>แจ้งเตือนทาง LINE</h3>';
  if (!SBX.cl)
    return `<div class="cd" id="lnc">${h}<p class="mu" style="margin:8px 0 0">ใช้ได้เมื่อเชื่อมฐานข้อมูลจริง</p></div>`;
  const what =
    U.role == 'tenant'
      ? 'รับแจ้งเตือนเมื่อบิลออก ใกล้ครบกำหนด เลยกำหนด และเมื่อใบเสร็จออกแล้ว'
      : 'รับแจ้งเตือนทันทีเมื่อมีผู้เช่าส่งสลิปชำระเงิน';
  const at = LN.lk[SBX.uid];
  if (at)
    return `<div class="cd" id="lnc">${h}<p class="mu" style="margin:6px 0 12px">${what}</p><div class="bd"><span><span class="pl g">เชื่อมแล้ว</span> <small class="mu">ตั้งแต่ ${dt(at)}</small></span><button class="b b2 sm" onclick="lnUnlink()">ยกเลิกการเชื่อม</button></div></div>`;
  const add = lnAdd(),
    live = LN.code && LN.exp > Date.now();
  return `<div class="cd" id="lnc">${h}<p class="mu" style="margin:6px 0 12px">${what}</p><ol style="margin:0 0 14px;padding-left:20px;line-height:1.9"><li>เพิ่มเพื่อนบอทแจ้งเตือนของหอพัก ${add ? `<a class="b b2 sm" href="${add}" target="_blank" rel="noopener">เพิ่มเพื่อน ${e(lnBotId(D.set.lineBot))}</a>` : '<small class="mu">(ผู้ดูแลยังไม่ได้ตั้งค่าบอทในหน้าช่วยเหลือ)</small>'}</li><li>กดขอรหัส แล้วพิมพ์รหัส 6 หลักส่งในแชทของบอท</li></ol>${
    live
      ? `<div style="text-align:center;padding:12px;border:1px dashed var(--ac);border-radius:12px"><small class="mu">รหัสเชื่อมบัญชี</small><div style="font-size:32px;font-weight:700;letter-spacing:8px;color:var(--ac)">${LN.code}</div><small class="mu">หมดอายุใน <b id="lnt">${lnLeft()}</b> · ระบบจะเปลี่ยนสถานะให้เองเมื่อเชื่อมสำเร็จ</small></div><br><button class="b b2 sm" onclick="lnCode()">ขอรหัสใหม่</button> <button class="b b2 sm" onclick="lnCheck(1)">ตรวจสถานะ</button>`
      : `<button class="b" onclick="lnCode()">ขอรหัส</button>`
  }</div>`;
}
const lnLeft = () => {
  const s = Math.max(0, Math.ceil((LN.exp - Date.now()) / 1000));
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
};
{
  const _p = pg.prof;
  pg.prof = () => _p().replace(/<\/div><\/div>$/, lnCard() + '</div></div>');
}
async function lnCode() {
  const r = await SBX.cl.rpc('line_link_code');
  if (r.error) return alert('ขอรหัสไม่สำเร็จ: ' + thErr(r.error));
  LN.code = r.data;
  LN.exp = Date.now() + 10 * 60e3;
  clearInterval(LN.tm);
  let k = 0;
  LN.tm = setInterval(() => {
    const t = $('#lnt');
    if (!t || LN.exp <= Date.now()) {
      clearInterval(LN.tm);
      LN.code = null;
      if (t) R();
      return;
    }
    t.textContent = lnLeft();
    if (++k % 4 == 0) lnCheck(0);
  }, 1000);
  R();
}
async function lnCheck(say) {
  const r = await SBX.cl.from('line_links').select('linked_at').eq('user_id', SBX.uid);
  const x = ((r && r.data) || [])[0];
  if (x) {
    LN.lk[SBX.uid] = x.linked_at;
    LN.code = null;
    clearInterval(LN.tm);
    if (P == 'prof') R();
    tt('✓ เชื่อม LINE เรียบร้อยแล้ว');
  } else if (say) tt('ยังไม่ได้รับรหัสในแชท LINE');
}
function lnUnlink() {
  cf('ยกเลิกการเชื่อม LINE?\nจะไม่ได้รับแจ้งเตือนทาง LINE อีกจนกว่าจะเชื่อมใหม่', async () => {
    const r = await SBX.cl.rpc('line_unlink');
    if (r.error) return alert('ยกเลิกไม่สำเร็จ: ' + thErr(r.error));
    delete LN.lk[SBX.uid];
    R();
    tt('ยกเลิกการเชื่อม LINE แล้ว');
  });
}

// ---------- หน้าติดตามหนี้ค้าง (ผู้ดูแลส่งเตือนได้ · เจ้าของกิจการดูอย่างเดียว) ----------
pg.debt = () => {
  const ad = U.role == 'admin',
    L = D.inv.filter(i => i.s == 'unpaid' && late(i) > 0).sort((a, b) => late(b) - late(a)),
    sum = L.reduce((s, i) => s + tot(i), 0),
    nLk = L.filter(i => lnOn((tu(i) || {})._uid)).length;
  const row = i => {
    const u = tu(i) || {},
      on = lnOn(u._uid),
      n = LN.nl[i._id];
    return `<tr><td>ห้อง ${i.room}</td><td>${e(u.name || '-')}</td><td>${mlab(i)}</td><td><b>฿${fm(tot(i))}</b></td><td><span class="pl ${late(i) > 5 ? 'p' : 'r'}">เกิน ${late(i)} วัน</span></td><td>${on ? '<span class="pl g">เชื่อมแล้ว</span>' : '<span class="mu">ยังไม่เชื่อม</span>'}</td><td>${n ? dt(n.sent_at) + (n.ok ? '' : ' <small class="mu">(ส่งไม่สำเร็จ)</small>') : '-'}</td>${ad ? `<td><button class="b b2 sm" ${on && SBX.cl ? `onclick="lnRemind('${i.id}')"` : 'disabled'}>ส่งเตือน</button></td>` : ''}</tr>`;
  };
  return `<h2>ติดตามหนี้ค้าง</h2><p class="mu">บิลที่เลยวันครบกำหนดแล้วยังไม่ชำระ · ระบบส่งเตือนทาง LINE อัตโนมัติก่อนครบกำหนด 2 วัน หลังเลยกำหนด 1 วัน และ 5 วัน</p>${SBX.cl ? '' : '<p class="mu">การส่งเตือนทาง LINE ใช้ได้เมื่อเชื่อมฐานข้อมูลจริง</p>'}<div class="cd" style="margin-top:14px"><div class="bd" style="flex-wrap:wrap;gap:10px"><span>ค้างชำระ <b>${L.length}</b> บิล · รวม <b>฿${fm(sum)}</b> · เชื่อม LINE แล้ว <b>${nLk}</b> บิล</span>${ad ? `<button class="b" ${nLk && SBX.cl ? 'onclick="lnRemindAll()"' : 'disabled'}>ส่งเตือนทุกบิลที่เชื่อม LINE</button>` : ''}</div></div><div class="cd sc" style="margin-top:14px"><table><tr><th>ห้อง</th><th>ผู้เช่า</th><th>รอบบิล</th><th>ยอดค้าง</th><th>เลยกำหนด</th><th>LINE</th><th>เตือนล่าสุด</th>${ad ? '<th></th>' : ''}</tr>${L.map(row).join('') || `<tr><td colspan=${ad ? 8 : 7} class=mu>ไม่มีบิลค้างชำระ</td></tr>`}</table></div>`;
};
async function lnRemind(code) {
  const i = D.inv.find(x => x.id == code);
  if (!i || lnRemind[code]) return; // กันกดส่งเตือนซ้ำ
  lnRemind[code] = 1;
  setTimeout(() => delete lnRemind[code], 5000);
  const r = await SBX.cl.rpc('line_remind', { p_invoice: i._id });
  if (r.error) return alert('ส่งเตือนไม่สำเร็จ: ' + thErr(r.error));
  tt('✓ ส่งเตือนห้อง ' + i.room + ' แล้ว');
  setTimeout(lnAfter, 2500);
}
function lnRemindAll() {
  cf('ส่งเตือนทาง LINE ให้ทุกบิลที่เลยกำหนดและผู้เช่าเชื่อม LINE แล้ว?', async () => {
    const r = await SBX.cl.rpc('line_remind_overdue');
    if (r.error) return alert('ส่งเตือนไม่สำเร็จ: ' + thErr(r.error));
    tt('✓ ส่งเตือนแล้ว ' + (r.data || 0) + ' บิล');
    setTimeout(lnAfter, 2500);
  });
}
async function lnAfter() {
  await lnLoad();
  if (P == 'debt') R();
}

// เมนู: ผู้ดูแลระบบต่อจาก "รับชำระเงิน" · เจ้าของกิจการต่อจาก "สัญญาเช่า"
NVA.splice(NVA.findIndex(n => n[0] == 'pay') + 1, 0, ['debt', 'ติดตามหนี้ค้าง', '⚑']);

/* 27_ux_polish.js — ปรับความลื่นและใช้งานง่าย (ไม่เปลี่ยนการทำงานของระบบ)
   1) เปลี่ยนหน้าแล้วเลื่อนขึ้นบนสุด + เฟดเข้าหน้าใหม่ (เฉพาะตอนเปลี่ยนหน้า ไม่ใช่ตอนข้อมูลอัปเดต)
   2) (เลิกใช้) เมนูล่างบนมือถือไม่เลื่อนเองเมื่อกด — อยู่ตำแหน่งเดิม
   3) กด Esc เพื่อปิดหน้าต่างป๊อปอัป
   4) กันการกดปุ่มซ้ำเร็วๆ (ดับเบิลแทป) เช่น อนุมัติ/ออกบิล/ส่งสลิป ซ้ำสองครั้ง
   5) ใส่ป้ายชื่อ (aria-label) ให้ปุ่มที่มีแต่ไอคอน เพื่อโปรแกรมอ่านหน้าจอ
   6) แป้นพิมพ์ตัวเลขบนมือถือสำหรับช่องเลขมิเตอร์/จำนวนเงิน/เบอร์โทร
   7) โหลดตัวสร้างรูปใบเสร็จ (html2canvas) เมื่อกด "บันทึกรูปใบเสร็จ" เท่านั้น ทำให้เปิดเว็บเร็วขึ้น */

(function () {
  const app = document.getElementById('app');
  let lastP = typeof P != 'undefined' ? P : null,
    lastU = null;

  // ---------- 1) หลังวาดหน้าใหม่ ----------
  function afterRender() {
    const curU = U && U.id;
    const pageChanged = P !== lastP || curU !== lastU;
    if (pageChanged) {
      lastP = P;
      lastU = curU;
      if (getComputedStyle(document.getElementById('mo')).display == 'none' && !location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      }
      const mn = app.querySelector('.mn') || app.firstElementChild;
      if (mn && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        mn.classList.remove('pg-in');
        void mn.offsetWidth;
        mn.classList.add('pg-in');
      }
    }
    labelIcons();
    numericInputs();
  }
  let raf = 0;
  new MutationObserver(() => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(afterRender);
  }).observe(app, { childList: true });

  // ---------- 3) Esc ปิดหน้าต่าง ----------
  document.addEventListener('keydown', ev => {
    if (ev.key != 'Escape') return;
    const mo = document.getElementById('mo');
    if (mo && getComputedStyle(mo).display != 'none') {
      ev.preventDefault();
      cm();
    }
  });

  // ---------- 4) กันกดซ้ำ ----------
  const lastClick = new WeakMap();
  document.addEventListener(
    'click',
    ev => {
      const b = ev.target.closest && ev.target.closest('button.b, .b[onclick]');
      if (!b || b.closest('.seg, .fl, .tabs')) return;
      const now = Date.now(),
        t = lastClick.get(b) || 0;
      if (now - t < 700) {
        ev.stopPropagation();
        ev.preventDefault();
        return;
      }
      lastClick.set(b, now);
    },
    true
  );

  // ---------- 5) ป้ายชื่อปุ่มไอคอน ----------
  function labelIcons() {
    app.querySelectorAll('[data-tip]:not([aria-label])').forEach(el => {
      if (!(el.innerText || '').trim() || el.matches('.thm, .lo, .me, .sbt, .nv'))
        el.setAttribute('aria-label', el.getAttribute('data-tip'));
    });
    app
      .querySelectorAll('.top .lo:not([aria-label])')
      .forEach(el => el.setAttribute('aria-label', 'ออกจากระบบ'));
  }

  // ---------- 6) แป้นตัวเลข ----------
  function numericInputs() {
    document
      .querySelectorAll('input[type=number]:not([inputmode])')
      .forEach(i => i.setAttribute('inputmode', i.step && i.step != '1' ? 'decimal' : 'numeric'));
    document
      .querySelectorAll('input[type=tel]:not([inputmode])')
      .forEach(i => i.setAttribute('inputmode', 'tel'));
    document.querySelectorAll('input[type=email]:not([inputmode])').forEach(i => {
      i.setAttribute('inputmode', 'email');
      i.setAttribute('autocapitalize', 'off');
    });
  }
  new MutationObserver(() => {
    numericInputs();
  }).observe(document.getElementById('mc'), { childList: true });

  // ---------- 7) โหลด html2canvas เมื่อจำเป็น ----------
  let h2c = null;
  // html2canvas 1.4.1 อ่านสีแบบใหม่ (color-mix / color()) ของดีไซน์ไม่ได้ จะหยุดทำงานกลางคัน
  // ใบเสร็จ/ใบแจ้งหนี้ใช้สไตล์ในตัว (inline) อยู่แล้ว จึงถอดสไตล์ชีตของเว็บออกจาก "สำเนา" ที่ใช้ถ่ายรูป เหลือแค่ฟอนต์
  function wrapH2C() {
    const o = window.html2canvas;
    if (!o || o.__ttm) return;
    const w = function (el, opt) {
      opt = Object.assign({}, opt);
      const user = opt.onclone;
      opt.onclone = function (doc, cel) {
        doc.querySelectorAll('style, link[rel=stylesheet]').forEach(n => {
          if (!/fonts\.googleapis|fontsource/.test(n.href || '')) n.remove();
        });
        const st = doc.createElement('style');
        st.textContent =
          'html,body{background:#fff!important;color:#0f172a}*{box-shadow:none!important;text-shadow:none!important}' +
          ".doc,.doc *{font-family:'Noto Sans Thai','IBM Plex Sans Thai',Tahoma,sans-serif!important}" +
          '.pl{display:inline-block;padding:3px 10px;border-radius:999px;font-weight:600;font-size:12px}' +
          '.pl.g{color:#0e7a4b;background:#e9f6ef}.pl.y{color:#8f5f00;background:#fcf4dd}.pl.r{color:#a8122c;background:#fbecee}.pl.p{color:#5f2ba0;background:#f2ecfb}';
        doc.head.appendChild(st);
        if (user) return user(doc, cel);
      };
      return o(el, opt);
    };
    w.__ttm = 1;
    window.html2canvas = w;
  }
  window.loadH2C = function () {
    if (window.html2canvas) {
      wrapH2C();
      return Promise.resolve();
    }
    if (h2c) return h2c;
    h2c = new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
      s.integrity = 'sha384-ZZ1pncU3bQe8y31yfZdMFdSpttDoPmOZg2wguVK9almUodir1PghgT0eY7Mrty8H';
      s.crossOrigin = 'anonymous';
      s.onload = () => {
        wrapH2C();
        ok();
      };
      s.onerror = () => {
        h2c = null;
        no(new Error('load'));
      };
      document.head.appendChild(s);
    });
    return h2c;
  };
  if (typeof si == 'function') {
    const _si = si;
    si = async function (id) {
      if (!window.html2canvas) tt('กำลังเตรียมรูปใบเสร็จ…');
      try {
        await loadH2C();
      } catch (x) {
        return alert('โหลดตัวสร้างรูปไม่สำเร็จ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองใหม่');
      }
      return _si(id);
    };
  }
  // โหลดล่วงหน้าแบบเงียบๆ ตอนเครื่องว่าง เพื่อให้กดบันทึกใบเสร็จได้ทันที
  (window.requestIdleCallback || (f => setTimeout(f, 4000)))(
    () => {
      if (U) loadH2C().catch(() => {});
    },
    { timeout: 8000 }
  );

  afterRender();
})();

/* จำตำแหน่งที่กดล่าสุด ให้การสลับธีมขยายเป็นวงกลมออกจากปุ่มที่กด (ดู 25_premium.css หมวด 30) */
(function () {
  const r = document.documentElement;
  document.addEventListener(
    'pointerdown',
    e => {
      const x = e.clientX,
        y = e.clientY,
        rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      r.style.setProperty('--vt-x', x + 'px');
      r.style.setProperty('--vt-y', y + 'px');
      r.style.setProperty('--vt-r', Math.ceil(rad) + 'px');
    },
    { capture: true, passive: true }
  );
})();

/* การแจ้งเตือน: เพิ่มไอคอน + ประเภท (สำเร็จ/ผิดพลาด/เตือน/ข้อมูล) ให้ toast และกล่องข้อความ (ดู 25_premium.css หมวด 39)
   ไม่เปลี่ยนข้อความหรือการทำงานเดิม แค่ตกแต่ง */
(function () {
  const ICO = {
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    er: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M7 7l10 10M17 7L7 17"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 7.5v6"/><circle cx="12" cy="17" r="0.6" fill="currentColor"/></svg>',
    in: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 11v6"/><circle cx="12" cy="7.5" r="0.6" fill="currentColor"/></svg>',
    q: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M9.2 9a3 3 0 1 1 4.3 2.7c-.9.4-1.5 1.2-1.5 2.2v.4"/><circle cx="12" cy="17.6" r="0.6" fill="currentColor"/></svg>',
  };
  const kind = m => {
    const s = String(m || '');
    if (/ไม่สำเร็จ|ล้มเหลว|ผิดพลาด|ไม่ถูกต้อง|ผิด|error|failed|incorrect|invalid/i.test(s))
      return 'er';
    if (/^\s*[✓✔]|สำเร็จ|เรียบร้อย|บันทึก|แล้ว|saved|success|done/i.test(s)) return 'ok';
    if (/กรุณา|โปรด|ต้อง|ไม่ได้|ไม่พบ|ยังไม่|เกิน|please|required|must|not found/i.test(s))
      return 'wa';
    return 'in';
  };
  if (typeof tt === 'function') {
    const TS = new MutationObserver(ms => {
      for (const m of ms)
        for (const n of m.addedNodes) {
          if (
            n.nodeType !== 1 ||
            !n.classList ||
            !n.classList.contains('ts') ||
            n.querySelector('i')
          )
            continue;
          const txt = n.textContent.replace(/^\s*[✓✔⚠]\s*/, '');
          const k = n.dataset.k || kind(n.textContent);
          n.dataset.k = k;
          n.textContent = '';
          const i = document.createElement('i');
          i.innerHTML = ICO[k];
          const s = document.createElement('span');
          s.textContent = txt;
          n.append(i, s);
          setTimeout(() => n.classList.add('out'), 2650);
        }
    });
    TS.observe(document.body, { childList: true });
  }
  if (typeof dg === 'function') {
    const DG = document.getElementById('dg');
    if (DG)
      new MutationObserver(() => {
        const c = DG.querySelector(':scope > .cd');
        if (!c || c.querySelector('.dgi')) return;
        const p = c.querySelector('p');
        const isQ = !!DG.querySelector('#dn');
        const msg = p ? p.textContent : '';
        const k = isQ
          ? /ลบ|ยกเลิก|ย้ายออก|ปฏิเสธ|รีเซ็ต|delete|remove/i.test(msg)
            ? 'wa'
            : 'q'
          : kind(msg);
        DG.dataset.k = k === 'q' ? 'in' : k;
        const i = document.createElement('div');
        i.className = 'dgi';
        i.innerHTML = ICO[k];
        c.prepend(i);
      }).observe(DG, { childList: true });
  }
})();

/* เปลี่ยนภาษา: เลื่อนตัวเลือกในแคปซูลไปก่อน แล้วค่อยเปลี่ยนภาษา (หน้าเว็บวาดใหม่) — ดู 25_premium.css หมวด 40 */
(function () {
  if (typeof setPf !== 'function') return;
  const orig = setPf;
  setPf = function (k, v) {
    if (k === 'lang' && v !== (typeof LANG !== 'undefined' ? LANG : v)) {
      document.querySelectorAll('.seg').forEach(s => {
        s.classList.remove('to-en', 'to-th');
        s.classList.add(v === 'en' ? 'to-en' : 'to-th');
      });
      return setTimeout(() => orig(k, v), 230);
    }
    return orig(k, v);
  };
})();

/* 30_refine_motion.js — ความลื่นตอนใช้งาน (ไม่เปลี่ยนการทำงาน)
   · ตัวเลขสรุปในหน้า (.k / .big) นับขึ้นสั้น ๆ เฉพาะตอนเปิดหน้าใหม่ ไม่เล่นซ้ำตอนข้อมูลอัปเดต
   ผู้ใช้ที่ตั้งค่าลดการเคลื่อนไหวในเครื่อง จะไม่เห็นภาพเคลื่อนไหว */
(() => {
  const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const countUp = () => {
    if (calm()) return;
    document.querySelectorAll('#app .mn .k, #app .mn .big').forEach(el => {
      if (el.children.length) return;
      const t = el.textContent,
        m = t.match(/^(\D*?)(\d[\d,]*(?:\.\d+)?)(\D*)$/);
      if (!m) return;
      const v = +m[2].replace(/,/g, '');
      if (!(v >= 2)) return;
      const dec = (m[2].split('.')[1] || '').length,
        f = n =>
          n.toLocaleString('en-US', {
            minimumFractionDigits: dec,
            maximumFractionDigits: dec,
            useGrouping: m[2].includes(','),
          }),
        d = 650;
      let t0 = 0;
      const step = now => {
        if (!el.isConnected) return;
        if (!t0) t0 = now; // เริ่มนับจากเฟรมแรกจริง (กันค่าเวลาก่อนเริ่มทำให้ตัวเลขติดลบ)
        const k = Math.min(1, Math.max(0, (now - t0) / d)),
          z = 1 - Math.pow(1 - k, 3);
        el.textContent = k < 1 ? m[1] + f(v * z) + m[3] : t;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      // กันกรณีแท็บอยู่เบื้องหลังแล้วภาพเคลื่อนไหวหยุดกลางทาง: คืนค่าจริงเสมอ
      setTimeout(() => {
        if (el.isConnected) el.textContent = t;
      }, d + 150);
    });
  };
  const R_ = R;
  let lastP = null;
  // eslint-disable-next-line no-global-assign
  R = function () {
    const r = R_.apply(this, arguments);
    try {
      if (!U) lastP = null;
      else if (P !== lastP) {
        lastP = P;
        countUp();
      }
    } catch (x) {}
    return r;
  };
})();

/* 31_overlay_scrollbar.js — แถบเลื่อนหน้าแบบลอย (คอม/โน้ตบุ๊ก)
   ซ่อนแถบเลื่อนของเบราว์เซอร์ที่กินพื้นที่ขอบขวา แล้วใช้ตัวจับเรียวมนลอยทับรูปพื้นหลังแทน (พื้นโปร่งใส)
   ลากได้ · คลิกที่ร่องเพื่อเลื่อนไปตำแหน่งนั้น · ซ่อนเองเมื่อไม่ได้เลื่อน
   มือถือ/แท็บเล็ต (จอสัมผัส) ใช้แถบเลื่อนของเครื่องตามเดิม */
(() => {
  try {
    if (!window.matchMedia || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const de = document.documentElement;
    de.classList.add('osb');
    const rail = document.createElement('div'),
      th = document.createElement('i');
    rail.className = 'osb-r np';
    rail.setAttribute('aria-hidden', 'true');
    rail.appendChild(th);
    document.body.appendChild(rail);
    let hideT = 0,
      drag = null,
      raf = 0;
    const geo = () => {
      const H = de.scrollHeight,
        V = innerHeight,
        pad = 6,
        track = V - pad * 2,
        h = Math.max(36, (track * V) / H),
        max = Math.max(1, H - V);
      return { H, V, pad, track, h, max };
    };
    const draw = () => {
      raf = 0;
      const g = geo();
      if (g.H <= g.V + 2) {
        rail.classList.add('off');
        return;
      }
      rail.classList.remove('off');
      const y = g.pad + ((g.track - g.h) * Math.min(1, scrollY / g.max));
      th.style.height = g.h + 'px';
      th.style.transform = 'translateY(' + y + 'px)';
    };
    const show = () => {
      rail.classList.add('on');
      clearTimeout(hideT);
      hideT = setTimeout(() => !drag && !rail.matches(':hover') && rail.classList.remove('on'), 1100);
    };
    const req = () => raf || (raf = requestAnimationFrame(draw));
    addEventListener('scroll', () => (req(), show()), { passive: true });
    addEventListener('resize', req, { passive: true });
    new ResizeObserver(req).observe(document.body);
    rail.addEventListener('mouseenter', () => rail.classList.add('on'));
    rail.addEventListener('mouseleave', show);
    th.addEventListener('pointerdown', e => {
      e.preventDefault();
      th.setPointerCapture(e.pointerId);
      drag = { y: e.clientY, s: scrollY };
      rail.classList.add('drag', 'on');
    });
    th.addEventListener('pointermove', e => {
      if (!drag) return;
      const g = geo();
      scrollTo(0, drag.s + ((e.clientY - drag.y) * g.max) / Math.max(1, g.track - g.h));
    });
    const end = () => {
      drag = null;
      rail.classList.remove('drag');
      show();
    };
    th.addEventListener('pointerup', end);
    th.addEventListener('pointercancel', end);
    rail.addEventListener('pointerdown', e => {
      if (e.target !== rail) return;
      const g = geo();
      scrollTo({ top: ((e.clientY - g.pad - g.h / 2) / Math.max(1, g.track - g.h)) * g.max, behavior: 'smooth' });
    });
    draw();
  } catch (x) {}
})();

/* 31_preview_mode.js — โหมดตัวอย่างระบบ (?preview)
   ให้คนทั่วไป เช่น อาจารย์ ดูหน้าตาภายในระบบได้โดยไม่ต้องมีบัญชี
   - ทำงานแบบออฟไลน์ในแท็บนี้เท่านั้น (sessionStorage) ไม่ต่อฐานข้อมูลจริง ไม่ส่ง LINE
   - ข้อมูลทั้งหมดเป็นข้อมูลสมมติ สร้างใหม่ทุกครั้งที่เปิดโหมดตัวอย่าง
   - กดออกจากโหมดตัวอย่าง หรือปิดแท็บ ข้อมูลตัวอย่างจะหายไป */

// ---------- ปุ่มในหน้าเข้าสู่ระบบ ----------
function pvLoginBox() {
  if (!window.TTM_PV)
    return `<div class="pvb"><small class="mu">อยากดูหน้าตาระบบก่อน? ไม่ต้องมีบัญชี</small><button class="b b2" style="width:100%" onclick="pvOpen()">ดูตัวอย่างระบบ (ข้อมูลสมมติ)</button></div>`;
  return `<div class="pvb on"><b>โหมดตัวอย่างระบบ</b><small class="mu">ข้อมูลทั้งหมดเป็นข้อมูลสมมติ · ดูได้อย่างเดียว แก้ไขไม่ได้ · เลือกมุมมองที่อยากดู</small><div class="pvr"><button class="b" onclick="pvEnter('admin')">ผู้ดูแลระบบ</button><button class="b" onclick="pvEnter('tenant')">ผู้เช่า</button></div><span class="ac" style="cursor:pointer;font-size:13px" onclick="pvExit()">ออกจากโหมดตัวอย่าง</span></div>`;
}
function pvOpen() {
  location.href = location.pathname + '?preview';
}
function pvExit() {
  try {
    ['ttm_pv', 'ttm_pv_d', 'ttm_s'].forEach(k => sessionStorage.removeItem(k));
  } catch (x) {}
  location.href = location.pathname;
}
function pvEnter(role) {
  const u =
    role == 'tenant'
      ? D.users.find(x => x.role == 'tenant' && x.room == 102 && !x.out)
      : D.users.find(x => x.role == role);
  if (u) enter(u, 0, 1);
}

// ---------- ข้อมูลสมมติ ----------
function pvSeed() {
  const now = Date.now(),
    DAY = 864e5,
    per0 = pcur(),
    perAdd = (p, k) => {
      const [y, m] = p.split('-').map(Number),
        d = new Date(y, m - 1 + k, 1);
      return d.getFullYear() + '-' + pad(d.getMonth() + 1);
    },
    pers = [perAdd(per0, -2), perAdd(per0, -1), per0];
  D.set = {
    rent: 3600,
    rate: 8,
    dep: 7600,
    due: 5,
    max: 250,
    fpd: 50,
    pp: 'xxx-xxx-xxxx (ตัวอย่าง)',
    name: 'T&T Mansion (ตัวอย่าง)',
    addr: '99/9 ถนนตัวอย่าง ตำบลตัวอย่าง อำเภอเมือง จังหวัดตัวอย่าง 10000',
    tel: '080-000-0000',
    tax: '',
    payee: 'หอพักตัวอย่าง',
    url: '',
    line: '@example',
  };
  D.rooms = ROOMS.map((n, i) => ({ n, m: 1000 + i * 37 }));
  D.rooms.find(r => r.n == 309).st = 'maint';
  const T = [
    [101, 'สมชาย ใจดี', 'm', 14],
    [102, 'สมหญิง รักเรียน', 'f', 11],
    [103, 'อนันต์ มั่นคง', 'm', 9],
    [105, 'มาลี ศรีสุข', 'f', 7],
    [201, 'กิตติ มีสุข', 'm', 13],
    [202, 'วรัญญา แสงทอง', 'f', 10],
    [204, 'ธนพล ใจงาม', 'm', 5],
    [206, 'ปิยะนุช บุญมา', 'f', 4],
    [301, 'ณัฐพล ศรีสุข', 'm', 12],
    [303, 'ชลธิชา พรหมดี', 'f', 3],
  ];
  D.users = [
    { id: 1, name: 'ผู้ดูแลตัวอย่าง', email: 'admin@example.com', pw: 'preview', role: 'admin' },
    { id: 99, name: 'เจ้าของหอตัวอย่าง', email: 'owner@example.com', pw: 'preview', role: 'owner' },
    ...T.map((x, i) => ({
      id: i + 2,
      name: x[1],
      email: 'tenant' + x[0] + '@example.com',
      pw: 'preview',
      role: 'tenant',
      room: x[0],
      g: x[2],
      tel: '08000' + String(x[0]).padStart(5, '0'),
      cs: now - x[3] * 30 * DAY,
      // 1 ห้องสัญญาใกล้หมด ให้เห็นการแจ้งเตือนสัญญา
      ce: x[0] == 204 ? now + 40 * DAY : now + (12 - (x[3] % 12)) * 30 * DAY + 365 * DAY,
      sm: 1000,
    })),
    // อดีตผู้เช่า 1 คน
    {
      id: 30,
      name: 'วิชัย ย้ายออกแล้ว',
      email: 'old@example.com',
      pw: 'preview',
      role: 'tenant',
      room: 104,
      g: 'm',
      tel: '0800000104',
      cs: now - 400 * DAY,
      out: now - 60 * DAY,
    },
  ];
  // บิล 3 รอบล่าสุด: 2 รอบก่อนชำระแล้วเกือบหมด · รอบปัจจุบันมีทุกสถานะ
  const mkSlip = (ref, amt) => {
    const c = document.createElement('canvas');
    c.width = 360;
    c.height = 560;
    const x = c.getContext('2d');
    x.fillStyle = '#f3f6f9';
    x.fillRect(0, 0, 360, 560);
    x.fillStyle = '#1e3a5f';
    x.fillRect(0, 0, 360, 84);
    x.fillStyle = '#fff';
    x.font = 'bold 24px sans-serif';
    x.fillText('โอนเงินสำเร็จ', 108, 52);
    x.fillStyle = '#c0392b';
    x.font = 'bold 18px sans-serif';
    x.fillText('สลิปตัวอย่าง · ไม่ใช่สลิปจริง', 60, 130);
    x.fillStyle = '#222';
    x.font = '18px sans-serif';
    x.fillText('ไปยัง หอพักตัวอย่าง', 30, 190);
    x.fillText('จำนวนเงิน', 30, 250);
    x.font = 'bold 36px sans-serif';
    x.fillText(amt + ' บาท', 30, 300);
    x.font = '15px sans-serif';
    x.fillText('เลขที่รายการ ' + ref, 30, 370);
    return c.toDataURL('image/jpeg', 0.8);
  };
  let rcn = 0;
  const units = (room, k) => 80 + ((room * 7 + k * 13) % 70),
    plan = {
      // รอบปัจจุบัน: สถานะของแต่ละห้อง
      101: 'paid',
      102: 'unpaid',
      103: 'pending',
      105: 'paid',
      201: 'pending',
      202: 'unpaid',
      204: 'paid',
      206: 'unpaid',
      301: 'paid',
      303: 'unpaid',
    };
  D.inv = [];
  const meter = {};
  T.forEach(t => (meter[t[0]] = 1000));
  pers.forEach((per, k) => {
    T.forEach(t => {
      const room = t[0];
      // ผู้เช่าที่เพิ่งเข้า ไม่มีบิลรอบเก่า
      if (t[3] < 3 - k) return;
      const u = D.users.find(x => x.room == room && x.role == 'tenant' && !x.out),
        n = units(room, k),
        pv = meter[room];
      meter[room] = pv + n;
      let s = k == 2 ? plan[room] : 'paid';
      // ห้อง 202 ค้างรอบก่อนด้วย ให้เห็นหน้าติดตามหนี้ค้าง
      if (room == 202 && k == 1) s = 'unpaid';
      const i = {
        id: 'INV' + per.replace('-', '') + '-' + room,
        room,
        uid: u.id,
        per,
        pv,
        u: n,
        el: n * D.set.rate,
        x: room == 201 && k == 1 ? 350 : 0,
        xn: room == 201 && k == 1 ? 'ค่าซ่อมก๊อกน้ำ' : '',
        rent: D.set.rent,
        fine: 0,
        s,
        iss: new Date(...per.split('-').map((v, j) => (j ? +v - 1 : +v)), 28).getTime(),
      };
      if (s == 'paid' || s == 'pending') {
        const cash = (room == 105 || room == 301) && k != 1;
        i.mt = cash ? 'cash' : 'qr';
        i.sub = i.iss + (3 + (room % 5)) * DAY;
        if (!cash) {
          i.slip = mkSlip('DEMO' + per.replace('-', '') + room, fm(tot(i)));
          i.sref = 'DEMO' + per.replace('-', '') + room;
          i.sbank = '004';
        }
        if (s == 'paid') {
          i.paid = i.sub + DAY;
          rcn++;
          i.rc = 'RC' + per.replace('-', '') + '-' + String(rcn).padStart(4, '0');
        }
      }
      D.inv.push(i);
    });
  });
  // บิลของอดีตผู้เช่า (ชำระครบก่อนย้ายออก)
  D.inv.push({
    id: 'INV' + pers[0].replace('-', '') + '-104',
    room: 104,
    uid: 30,
    per: pers[0],
    pv: 2100,
    u: 95,
    el: 95 * D.set.rate,
    x: 0,
    xn: '',
    rent: D.set.rent,
    fine: 0,
    s: 'paid',
    mt: 'cash',
    iss: now - 75 * DAY,
    sub: now - 72 * DAY,
    paid: now - 72 * DAY,
    rc: 'RC' + pers[0].replace('-', '') + '-' + String(++rcn).padStart(4, '0'),
  });
  // เลขมิเตอร์ล่าสุดของห้อง = เลขสุดท้ายในบิล
  D.rooms.forEach(r => {
    if (meter[r.n]) r.m = meter[r.n];
  });
  D.news = [
    {
      id: 'N2',
      t: now - 2 * DAY,
      title: 'แจ้งปิดน้ำชั่วคราว (ตัวอย่าง)',
      body: 'วันเสาร์นี้ เวลา 09:00–12:00 น. จะปิดน้ำเพื่อล้างแท็งก์ ขออภัยในความไม่สะดวก',
      by: 'ผู้ดูแลตัวอย่าง',
    },
    {
      id: 'N1',
      t: now - 20 * DAY,
      title: 'ชำระค่าเช่าผ่าน QR ได้แล้ว (ตัวอย่าง)',
      body: 'ผู้เช่าสามารถสแกน QR ในระบบเพื่อชำระเงิน แล้วแนบสลิปได้ทันที ไม่ต้องส่งสลิปทางแชท',
      by: 'ผู้ดูแลตัวอย่าง',
    },
  ];
  D.tk = [
    {
      id: 'TK2',
      uid: 4,
      name: 'อนันต์ มั่นคง',
      room: 103,
      cat: 'ซ่อมบำรุง',
      title: 'แอร์ไม่เย็น (ตัวอย่าง)',
      body: 'แอร์ห้อง 103 เปิดแล้วไม่ค่อยเย็นตั้งแต่เมื่อวาน รบกวนช่วยตรวจสอบด้วยครับ',
      imgs: [],
      t: now - DAY,
      s: 'open',
    },
  ];
  D.log = [
    { t: now - 3 * 36e5, by: 'ผู้ดูแลตัวอย่าง', a: 'อนุมัติ INV' + per0.replace('-', '') + '-101' },
    { t: now - 26 * 36e5, by: 'ผู้ดูแลตัวอย่าง', a: 'ออกบิล 10 ห้อง รอบ ' + per0 },
    { t: now - 2 * DAY, by: 'ผู้ดูแลตัวอย่าง', a: 'ประกาศข่าว: แจ้งปิดน้ำชั่วคราว (ตัวอย่าง)' },
  ];
  D._pv = 2; // เปลี่ยนเลขเมื่อแก้ข้อมูลตัวอย่าง เพื่อให้แท็บที่เปิดค้างไว้โหลดข้อมูลใหม่
  save();
}

// ---------- เริ่มโหมดตัวอย่าง ----------
if (window.TTM_PV) {
  // QR ชำระเงินในโหมดตัวอย่าง: ไม่ใช่ QR พร้อมเพย์ สแกนด้วยแอปธนาคารแล้วจ่ายไม่ได้
  // กันคนสแกนแล้วโอนเงินไปเบอร์สมมติที่อาจเป็นของคนอื่นจริง
  tm = function (id) {
    const z = $('#qr');
    if (!z) return;
    try {
      const k = qrcode(0, 'M');
      k.addData('T&T Mansion preview - sample only, not a payment QR');
      k.make();
      z.innerHTML =
        '<div class="pvqr">' +
        k.createSvgTag(5, 2) +
        '<b>' +
        T2('QR ตัวอย่าง') +
        '</b><small>' +
        T2('สแกนจ่ายเงินไม่ได้') +
        '</small></div>';
    } catch (x) {
      z.textContent = T2('QR ตัวอย่าง');
    }
  };
  document.documentElement.classList.add('pv-mode');
  if ((D._pv || 0) < 2) pvSeed();
  // เปิดลิงก์ ?preview ครั้งแรก: ไปหน้าเลือกมุมมองเลย
  if (!U && P == 'home') {
    P = 'login';
    R();
  }
  // ---------- ดูได้อย่างเดียว ----------
  // ปุ่มที่แก้ข้อมูล (อนุมัติ รับเงิน ออกบิล เพิ่ม/แก้ผู้เช่า ตั้งค่า ข่าว แนบสลิป เปลี่ยนรหัส ฯลฯ)
  // จะถูกล็อก กดแล้วขึ้นข้อความแจ้งแทน · ปุ่มดูข้อมูล (ใบแจ้งหนี้ ใบเสร็จ สลิป ประวัติ) ยังกดได้
  const PV_LOCK = new Set(
    (
      'ap apr cs rsv rm mv mvrGo mvoGo asg asr at0 atf atfGo et eu ec sc2 rv cpf cpd iss eb ebs ' +
      'ss le lqf nw ns nd tks tkst tkrp tki pa pr pc crs sub sl slDrop lnCode lnUnlink lnRemind ' +
      'lnRemindAll fp dl fl'
    ).split(' ')
  );
  const pvFn = el => {
    const a = (el.getAttribute('onclick') || el.getAttribute('onchange') || '').trim(),
      m = a.match(/^(?:return\s+)?([A-Za-z_$][\w$]*)\s*\(/);
    return m ? m[1] : '';
  };
  const pvLocked = el =>
    !!el &&
    (PV_LOCK.has(pvFn(el)) ||
      el.matches('input[type=file], label.drop, #sfz') ||
      !!el.closest('label.drop'));
  const pvSay = () => tt('🔒 ' + T2('โหมดตัวอย่าง: ดูได้อย่างเดียว ไม่สามารถแก้ไขข้อมูลได้'));
  const pvBlock = ev => {
    let el = ev.target;
    while (el && el !== document.body) {
      if (el.nodeType == 1 && (el.hasAttribute('onclick') || el.hasAttribute('onchange') || el.matches('input[type=file], label.drop'))) break;
      el = el.parentElement;
    }
    if (el && el !== document.body && pvLocked(el)) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      if (ev.type == 'click') pvSay();
      else R();
    }
  };
  ['click', 'change', 'drop'].forEach(t => document.addEventListener(t, pvBlock, true));
  // ทำให้ปุ่มที่ล็อกดูเป็นปุ่มกดไม่ได้
  const pvMark = () =>
    document.querySelectorAll('[onclick],[onchange],label.drop,input[type=file]').forEach(el => {
      if (!el.classList.contains('pv-lock') && pvLocked(el)) {
        el.classList.add('pv-lock');
        el.title = T2('โหมดตัวอย่าง: ดูได้อย่างเดียว');
      }
    });
  new MutationObserver(pvMark).observe(document.body, { childList: true, subtree: true });
  // กันพลาด: ถ้ามีทางไหนแก้ข้อมูลได้ จะไม่บันทึก และคืนข้อมูลตัวอย่างเดิมทันที
  save = function () {
    try {
      const d = JSON.parse(STO.getItem(K));
      if (d) {
        const id = U && U.id;
        D = d;
        if (id) U = D.users.find(u => u.id == id) || U;
      }
    } catch (x) {}
    setTimeout(() => R(), 0);
  };
  // ป้าย "โหมดตัวอย่าง" บนแถบด้านบนทุกหน้าในระบบ
  const _pvR = R;
  R = function () {
    const r = _pvR.apply(this, arguments);
    try {
      const top = document.querySelector('.mn .top');
      if (top && !top.querySelector('.pvtag')) {
        const s = document.createElement('span');
        s.className = 'pvtag';
        s.innerHTML =
          '<b>' +
          T2('โหมดตัวอย่าง') +
          '</b><small>' +
          T2('ข้อมูลสมมติ') +
          '</small><button type="button" onclick="pvExit()">' +
          (LANG == 'en' ? 'Exit' : 'ออก') +
          '</button>';
        top.insertBefore(s, top.firstChild);
      }
    } catch (x) {}
    return r;
  };
  R();
}

/* 32_idle_timeout.js — ออกจากระบบอัตโนมัติเมื่อไม่ได้ใช้งาน
   แอดมิน/เจ้าของกิจการ 15 นาที · ผู้เช่า 60 นาที (นับรวมตอนพับจอ สลับแอป ปิดแท็บ)
   · ใช้งานอยู่ (แตะ คลิก พิมพ์ เลื่อน) นับเวลาใหม่ทุกครั้ง · หลายแท็บใช้เวลาร่วมกัน
   · ก่อนหมดเวลา 1 นาที เตือนให้กด "ใช้งานต่อ"
   · เปิดเว็บใหม่หลังหมดเวลาแล้ว ต้องเข้าสู่ระบบใหม่
   ใช้เฉพาะฐานข้อมูลจริง (ไม่ใช้กับโหมดตัวอย่างระบบ) */
const IDLE_MIN = { admin: 15, owner: 15, tenant: 60 },
  IDK = 'ttm_act';
const idleOn = () => (SBON && !window.TTM_PV) || window.IDLE_TEST;
const idleLim = r => (IDLE_MIN[r] || 15) * 60000;
const idleGet = () => {
  try {
    const v = JSON.parse(localStorage.getItem(IDK) || 'null');
    return v && v.t ? v : null;
  } catch (x) {
    return null;
  }
};
let idleLast = 0,
  idleWarn = 0,
  idleU = null;
function idleMark(force) {
  if (!U || !idleOn()) return;
  const n = Date.now();
  if (!force && n - idleLast < 10000) return;
  idleLast = n;
  try {
    localStorage.setItem(IDK, JSON.stringify({ t: n, r: U.role }));
  } catch (x) {}
  if (idleWarn) {
    idleWarn = 0;
    const d = $('#dg');
    if (d && d.dataset.idle) {
      d.style.display = 'none';
      delete d.dataset.idle;
    }
  }
}
// เปิดเว็บใหม่ (ยังมีการเข้าสู่ระบบค้างอยู่): ถ้าไม่ได้ใช้งานเกินเวลา ให้ออกจากระบบก่อน
async function idleBoot() {
  if (!idleOn()) return false;
  const v = idleGet();
  if (!v || Date.now() - v.t < idleLim(v.r)) return false;
  // ไม่มีการเข้าสู่ระบบค้างอยู่ (ออกจากระบบเองไปแล้ว) ไม่ต้องแจ้ง
  let has = 0;
  try {
    has = !!(await SBX.cl.auth.getSession()).data.session;
  } catch (x) {}
  if (!has) {
    try {
      localStorage.removeItem(IDK);
    } catch (x) {}
    return false;
  }
  try {
    localStorage.removeItem(IDK);
    await SBX.cl.auth.signOut();
  } catch (x) {}
  try {
    Object.keys(localStorage)
      .filter(k => /^sb-.*-auth-token/.test(k))
      .forEach(k => localStorage.removeItem(k));
    localStorage.removeItem('ttm_s');
  } catch (x) {}
  setTimeout(() => alert(idleMsg(v.r)), 300);
  return true;
}
const idleMsg = r => 'ออกจากระบบอัตโนมัติ เพราะไม่ได้ใช้งานเกิน ' + IDLE_MIN[r] + ' นาที\nกรุณาเข้าสู่ระบบใหม่';
function idleCheck() {
  if (!idleOn()) return;
  if (!U) {
    idleU = null;
    return;
  }
  // เพิ่งเข้าสู่ระบบ: เริ่มนับเวลาจากตอนนี้
  if (idleU !== U.id) {
    idleU = U.id;
    idleMark(1);
    return;
  }
  const v = idleGet(),
    last = Math.max(idleLast, v ? v.t : 0),
    lim = idleLim(U.role),
    gone = Date.now() - last;
  if (gone >= lim) {
    const r = U.role;
    idleWarn = 0;
    try {
      localStorage.removeItem(IDK);
      $('#dg').style.display = 'none';
      $('#mo').style.display = 'none';
    } catch (x) {}
    idleU = null;
    out();
    setTimeout(() => {
      if (!U) go('login');
      alert(idleMsg(r));
    }, 500);
  } else if (gone >= lim - 60000 && !idleWarn && $('#dg').style.display != 'flex') {
    // ไม่ทับกล่องยืนยันที่เปิดค้างอยู่ (เช่น ยืนยันอนุมัติสลิป)
    idleWarn = 1;
    alert('ยังใช้งานอยู่ไหม?\nระบบจะออกจากระบบอัตโนมัติในอีก 1 นาที ถ้าไม่ได้ใช้งาน\nกด "ตกลง" เพื่อใช้งานต่อ');
    const d = $('#dg');
    if (d) d.dataset.idle = '1';
  }
}
['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'].forEach(ev =>
  addEventListener(ev, () => idleMark(), { passive: true, capture: true })
);
document.addEventListener('visibilitychange', () => document.visibilityState == 'visible' && idleCheck());
addEventListener('pageshow', idleCheck);
setInterval(idleCheck, 15000);
// ออกจากระบบเอง: ล้างเวลาใช้งานล่าสุด (เปิดเว็บครั้งหน้าจะไม่ขึ้นข้อความหมดเวลา)
const idleOut0 = out;
// eslint-disable-next-line no-global-assign
out = function () {
  try {
    localStorage.removeItem(IDK);
  } catch (x) {}
  idleU = null;
  idleWarn = 0;
  return idleOut0.apply(this, arguments);
};

