"use client";

import React, { useState, useMemo, useEffect, useCallback, useRef } from "react";
import {
  ResponsiveContainer, ComposedChart, BarChart, Bar, Line, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ReferenceLine, ReferenceDot, Cell,
} from "recharts";
// Font loaded via next/font or <link> in layout — uses system stack as fallback
const LOGO_SRC = "data:image/png;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAAUDBAQEAwUEBAQFBQUGBwwIBwcHBw8LCwkMEQ8SEhEPERETFhwXExQaFRERGCEYGh0dHx8fExciJCIeJBweHx7/2wBDAQUFBQcGBw4ICA4eFBEUHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh4eHh7/wAARCADeAQEDASIAAhEBAxEB/8QAHQAAAQQDAQEAAAAAAAAAAAAAAAEGBwgCBAUDCf/EAEIQAAEDAwMCBAIHBQUHBQAAAAEAAgMEBREGByESMQgTQVEiYRQycYGRwdEVI0KhsRZSYoLhJDM1NnKS8SZzwtLw/8QAGgEBAAMBAQEAAAAAAAAAAAAAAAEDBAIFBv/EACURAAIDAAIDAAICAwEAAAAAAAABAgMREiEEEzEiMiNBBRRRQv/aAAwDAQACEQMRAD8AuQlHZIhAB7IQhACEIUaAQhLwpAiEpCQNGVKAIR6oXKekaCEIUkghCEAIShCARCUpEI0EIQg0EIKEJBCEIAQhCAEIQgBCEIAQhCAEIQgBCEKGAR64QkdyM9lHwA4hvc4WIJIyOyXOG5cMpvap1LRWaAvlmaJPRuVXZ5EYLs5lNQ+ncmqYoWkyvDB80sEwlYHsPU09iFD9Bf7nq2/iKIllOx2ePUfcpdoIPIpGR5z0hVUWOZCmpGyCPvQMoyCO2CvKeWKIZkd0t9SStR3uI9QQRkJOoZxnlMPWO5+lNMNf9Ir43yN/gDlDGsvE3Twyhtqpy9o9RgqSr2rS0gIzheUtTBF/vJWt+1RfsluLJrmwyzSxmOXGQePb5KvW/wDrLVNr1jLR01wkiizwAT8/mhMrEXKkvVrjOHV0IP2rD+0Fnzj9oQZ+1fOafWGpZCfNu83PbD3fqpZ2hssmsqcQTakljqT6ea/9UK43Jlw2Xy0v4FfCT9q9o7hRSHDKmN32FQXFsjeo48x6jmBHbMjzn+a9YtqNZU/NPqFxx2z1n80Lt0ncSMJwHArJQhT6Q3LoHZiuzJgPeMn+pTgs824NI4NrIPNaPUMA/NASgQkwm3b73cfhjrKRzX+vZd2CVk7QSHNP2odHuhAAAwEIAQhCAEIQgBCEIAQhCAEIQgBCEjBhxcShD0XPOFi8/CQ7hKT/ABeiZ2vtTwWigkDZR55BwAVT5FqrjpxZPgjDXesqaz0zooZAZcYwoJvd3q7zWulqpHdBPw8ryvFzqrlVPnnkJJPAJWrT4dMxh/vBfKeT5k7bEkeXb5ErJJE2bK2vybcapzQS7GD9ykphDWvJPATZ21gbDpqDHq0LLX+p6XTNlmrppWs8tpLQT3X03gwyvTfWsjp6a01lZ9L2t9XcKhjOkZDc8lVP3Z38vF6qZKCyPMFP26wmButr666vvs07ql7aVriGsB4KY2ectySfVavhVO9vo26+5VtbO6atqZKmRx5cXFamTjjHIS4aOHEHPolY1zm5w8NA/uppRHWy2ng4Y79izlzs8dvuUR+Jv4tfTdQwAf1Uv+DrP7Em6WfafuUUeJinmqdwnQUsZfI92AAPtTS6cXw1EOAjHV0k4PC6+lr/AF2nLrDcKGZ7SHAluV3KTbbWVREx8dslLDyCGn9F7jarWT34Nsm/7T+iaVQhIttsfupQattjKWoqGtrIwAWu4zwpa62FuWvaQO+Cvn3bNK7haTqvptFRVLXN9A13P8l36bfTXlqk+i3CKWNw79RI/JdGuFmLGXnH1PhPfnKUDj4iD9ypra/EtfI3gVUBeG8dyfyTxs/ieoJHNjrKUt9+HKCVfHcZZjy4yM9Lc/Yla0N7YUPWHf3R9c5rJZvJcfdv6lPm2a90vcwPo91pTn0dK0fmo0u5xHQSMoHK1qavo52jyaqnkae3TIDlbHU30P4IOSFRhZDBQeFJ0YoQlQCIQhACEIQAhCEALE9yFksJThpzwMZyjeLRuHI1Vd4rRa3zvfgge/Krfqi8T3i5vnlkcQHHpHyT03g1C6przb4ZfhYcHBUZOdyeV8r/AJHzG5cUeP5V+vEZPdmQP9R6LKnf0zsdnjqC8S5YF5jaD815FTyabMkHktZZvbaoZJpaF2eGt5VWvFdrSruOoTZYZ3sgjdggHup72Sujau1vonP56cY+5Vr8U+m6m0axfX9LnRzO7/evtfCs2CPWUtgRAMB2ME4XrQ0tTWTeVBEck8cLXc4h4AP1h3W7QXGWkP8As7sSe5Woyb2SDpHby3StZUX+4QU8fcgvGf5p0awZtvbNOGltbmz1gbjqIHfn1ChesulwqnYqamR3+EHhabgXMJJf29ShakW88H7ybPU47E8AduyjLfu6OtO6IrGMa/y3gkH71I/g3/4DMM//ALCiXxOH/wBfSj5/qhbKT9Y4IPEbdqOmZT0tFG1rGgdz7LIeJe/5BNMz8SoFOAOVi4t9kKoWtItft74hKW93OK3XmjaTK4NDiDgZ4Xt4mdv6G4WB2oLRA1pDes9AVT6CqdSVsM8ZLXska7I+RV5ds7lFrTacU7yJHiDpdnn0Xa+F1eT7KKDzIxg5yOCCsnMaW9bmglOLcWzvsGrayje3DXSlzePTKbvPm4PbC5ZnnFKRgWtxkcFe9LVVVMeqGpkjP+ErxPJQFAUmh4af3J1ZY3MNPdJ5GM4DXP4Uybe+JCrbUR0t7jLicDIyQq1OZ1DjugYyHdXS9vqharT6Z6TvdNfrVFcaV2WPGcFdk8qu/hI1U64Wk22aXqdGMAE/PCsNg5JyujZXLRUeqEIdsEISHOOBkoSGR7oSfH/c/khAZJcJEp7IBFw9ZXA0FjqJg7DsEBdrPKjbe2udTWgxtdjrCzeXY4Q6KrnkSEb9Vvqrm+dziS53K0XHt8yvF0hcOo98obJ8WSvjbv5J9ngXdyPTDi1zgDhq83vAaOoZyu7YKMVlmqSBl4GQm1I4uBB4LSuZVvU/+ES3od22V9dZ79GZHHynPAODjhSRvjpKm1no2WrpGNdMGFzDjPooF854LXxkgg91OOzOsoa2AWSscC4DjqXueB5OfizfTNtYykl0oKi110tFVRls8TzkEei1i4FnU0D54CtF4nNqjI6XUlohy4NzIGD0H/lVdDXRSSU72Fj2nkFfQdNaiycFvRk3q6QQQ4e/ssXfVxk9krCA3pb29UjvyXPZVyalhbfwbECyzNwc4/JRJ4nv+f5ft/VSz4OP+ETfZ+SibxO/8/S/b+q6NU3lfRE45HPukIBSt7IUMyR7MXDEZx3yrJeD/VLaeskstU8gPGA0n5YVbi0uxjuOU6trr2bLrKkrjIWAPAPPzUpllSe9EpeLbTJpNQNuUEf7uTgkDsoEeSJOojhoHPur07j6Vg3K0LEaGeMzuhBByM5wq8XHw560p2jyT5nJ9B2QtnTvZDbi0njskyfQZUgXHZ7XVJkPt7ndPqAuBV6E1XR5821TnHsCoKnXIb+HlwLWluO+fVYua0uIIJz7Fb09lu9Nnz7dUN9/hK03RPYfiglYfm0ocOEiVPDNqL9ja0ZTvlPRIQO+MclXvoZRNSxPa4ODmg5+5fM3TFd+zL3S1LHlrhJzwvohthdI7rpGjna7qcGDP4BdG2jUOlCAhDSwKMZ4QgjIwhIdA/xfihGB7lCAF41VQyCFz3EcL2KZ2510FrtIk6ukuI/qobwjR100jZomyNPBUN+IGdzDHHngj81Juh6v6ZYIJ85y1Rh4hYHGFk2Fg8zuBn8n9SFur0Q5+YuO+V4tdhrT7rESY9eMr5jj+Z4kv2H5tdIyaeWkf/G0hNbU9DLbbxPDKC0dRx81noy5G3X6OUuw0uCkrdnTzLlao73RAPJaCelboVqSZo4ckQ6HAMweCecL3tdwnt1U2qpXlj2nOQVpOd1PLnjpLOCFg49OX5+E+iyxi656VqfBlnNu9V23VlkFvr/LMhb0ua4/WUAeITZ+qtdXNfLRG58DiXFrWrn2G8z2Wtjq6N7mlrskBWM0JrC16zs4orn5Ymx0ljj39F7/AIvl8lhtqs5lBHMdG4sLCxw4cCMFYnGM+wVlN/NkZKZ0180/HlpOXMYFXCaCakqJKeohcyVmQQ4YXqbq0Th+RbDwcAmzTOb2x6/Yom8TrXf2+lyB39/mVK/g4LjZ53fVGO33KKfErHJPuHKyN3xZ/VQvhdNfxkTsAOR2I90YOfT8V26bSl6qmgsbER6ZcupS7daiqB+7ZT/96hmaK6GefhcDkoYXNkD2cEHIOU+htXq3GGQQuz7Pz+S8pNqdbx/ELaJB8sn8kRC5J9GxovdPVGmXxiOsfNAw/wC7LuMKwu33iLtF1dFTXaMU0nAJwT/VVhr9DauosumskzSB/CxxH9E35qSqgmIqqN9PI31LSEL1OWH0ps18st7gbJQVdPK1w7Zblbz7dQztIlpYSf8ApC+dWktc6i0vUie3XCQBp+r1YCsltL4hqS6Oht9+Z01LsDzDk/1Ul8Zpk31WkNP1YIqLbC7Pf4VwbltLoysyTaoWk+wT2oKuCtp2T07+uN4y13uvdv1lBcoJkK3fw8aPqn+ZCz6O4HOWsz+akbQemY9LWxtBTzulYOAXDCcrjn0SNOPRdCMMMkIQh2CEIQBlCEIAKhjxJ1xprXAwOxl36KZyq++K2o6KanZ9qqubSKrpcV0P3Yq6suGkoow4FzAAVjvbaXVun5J2gkRj0USeGzVbKKuNvnlwHnABPyVkL3RsuNtlpXAFkjCqZRU4FSfsjhTGVxb8P904Xk52W9K7mvrLU2LUVTG+MiEuPT+KbhkyvmvIqcJ6jyL4OMj185wcCDgj1U4bO6jpbzbH6er3guDSAXfYoGe7lbVmu9TZq+KspnFpY4F2PVaPHml9LKbP6Hxuvoyo0/XSVEDHPpnvyCB2UfdeH5dkj2HZWZ0hqCx7gafFNVOZ5/l9Ja485UPbk6Auenbi+opYXTUee4C02VRmui6dUZLUhjPByO2D7ei97Vdqy1VzKunmLXMP8JWoQS5wJLQeHA+i1yWsJbnIKyVwnUzLFTrf0sttrubbr9SMtd4dGHvHSST3TN392UZd4ZLzp2MCQNLi1g7+qhmGeSkkEsMhjc05BBwpz2i3aiaxtBfpM5+EdRXseP5afTN1N8ZdMx8JtsuFst9RTV9M+KVnDsjHooe8S5LdfyvicGkHuPvV1LOy1yxOrLaIgJhk9Ax3VN/FBa6yHWMlUKWQxE8u9PVegnq1GmzuPRFEN5ukTcR107R8nLbg1RfoTmO6VI/zrikHJPohQjEnxY6KbXmrITmK8TAevU8rr2/eDWlC8A3ESNH95xKYOPgzgnlPzbx2hp5Y6fUEnlyOIGS/H5KX9Ok230Om07/XaJ4Fzo4qpnrluU44NxNtdWt+i3qzw0k8nHmMY0J4WXZbb7UdA2ptlwY8OGB0yHv+C5uofC5F5bpbbcWdXoPiyoNCrbRG2v8AbC3vpn3PSdWyqgcOry2nJH4KL9O9VHqmmjqYnRvjkAcCPmFL1bt9uPt5J59I2avouesdJIx95Ud6ylirqltfBCaasY4GRh98/JdIhQaZd/TV5dQ7cU9yooHTGKIYaBnI5UfTeIOalrHR1en6tjWnl3QMLb8NepXXXQRozH580EeCw85OPZc7U2rrhb7nNT12gfOp2k/E2CPn71JdGbR0qbxIaZ6gKqCWL7cBdml3/wBDytBfVBv+YKM59YaEqAf2poeWH3wIx+S5k132ZqXfvLRUU5/91o/oEI9jJui3x0JMD03OJrh6OeF0rNuvo+61baSkuUL5XcAB47quFTNsoCZGSTBx7AT/AOia9LPppmvqE6bmka0zN4Mmf4ghKtL4QyCVjXt5a4ZWY7crn6dc42WlLj8RYF0TyPsQuTEQhCE6BVd/FrG/6JTyDsMqxBUIeKigfUaabUgcR91Xf+pR5EfxKx6ZvEtpvNPXROLehwLvxV2NsdVUuqNPwSxStMvQOoZ9VQx04yAG/CpB2d3CqNKXlkb5SKV7gDk8ALJXPPpkonxZZfeLRjbzaX1NOwGpYOCAqx3Cmloqh8NQC1zXFpBGOyuXpu+W3UdqjqqWVsjXNBcFHW7O2NPeqeS4W1gjmZklo9Sq7/HU1pbdVzWlbXPaHd8/Jeb3nqDh6LavFvq7bVvp6qndG9pxkjuucX5XkOpxZ5nr4s62nr7XWW5srKSYxuDgSB2P3KyOg9dWPWlr/Z1ydGKgtw7qxyqpuccr2t9wqLdVtnpJHxyNOSQVrpszpmiuzOictyNopGma42bPl46ukHOVDFyoqm31Lqarhcxw9SFMu2G9DWhltvw6mH4WvKf2oNIaY15b3VVC+JszhkFuO61SrVq6LZxU10VLlcA/pcCfmsC/pcSH4I5BHCfOutt75p+pkLKd0tO09wEwahrgS18Ra8HBWT/Xdb0yep1vSSNrt07jp2eOnq5jJS5APVzge6n6aLSu5dj6JBDIZGfXGAQVTRzgMAjg9129J6tuemq5k1PUP8oHIjB4K20+R1hprv3o6e8GzF00vVSVdvhfPRkkgt9FDxY8Fwe0sc04LSry6B3JsWsLZ+zrv5bZS0BzX+v4qP8AezY2CenfeNNMByC4tat8JaWyr1aVXcMN5dnPt6LE4JHoR2I7rfutsq7bVOpayB0UrDggjutEjBUsp3gyRdmNwLnpXU1M0zvdRueOprjkfzV79N3envVsguFO4ObIwE4PY4XzMDiw9YcQR2wp/wBj98oNM29tsuvW9nYEg8Iaq7kXBmp45g5krY5GkchzQQoQ3x2bt97ts9xtUAgqGguIYMZ+4J16e3j0bc2tLa5kZ9cnH5p40V9s1zgL6e5QSMePq9Y/Vdl7afZUrw63Sp0vrKSyV0hjIf0/Fxk8KW9zL1r623XzrTZ4K6kcMj92w8fevHdXZuW8XB9+09UthrOrrwwgcpnQXLerT0X0T6AKxkfDS5w/RCpxPKfcfVbMi4aGY8DviFn6LlVG48UziKnQhafXDGj8l1Z9ytzIeKvSTJMd+M//ABWu7cvU7/8AfaGBd/0H/wCqEYcGq1zb5WP8nRDnOz8I6G/ouBp+tkuu4tCXWoUB8wHoLR7j2T9bqTcK54+haRihc71I7fiF3dutsNWV2rI9RajjZEA7qDARx2/RAq22WOsoLbbTNLezAt7kO55BTK1Bq+HT13pLZNgNkwAU8aOobUQMlbyHjIKGlHthCVCEmHKZW8FmF60hV04bkhmU98LwrqeOopnwSAYe0hRJaiLFqPm9doJaK4z0RBaYnELS81rwG4UqeI7RtRp7VEtbAzEEricgKIHyAuy3gD1WCUcZ5U4uL0k/aTdS6aOrmwSPfJSZ5jJOFb7QeuLNq6iZNS1EbZekFzSex9l88nydQ+FwyuzpTV1403WMmt1U+MA5LQ7GVbCX/S6q7OmXs19t3Z9UUznOgjiqMcSAclVx13tnetPyufDE+aEE849PuT72s8QVDWxR0V+xG8YHWfVTnQ3CyalocxSQ1Ebh2zlTOmNqNEq43IofMJYZSySPDh3DuFgZD0kY+H5K2Gutm7PejJNRRiCQgkYAHKgjV+1+orDIfKp3yxD1wSsVlHH4YraHH4MN72uaB1EgdvknXo3X160xOx0NVK6EH6ueE2KyCejf0TQFpHcYWtJI4t+EfcqYznAoUpwfZbHR+6lh1PRsobsyLrkGCH9lzNe7Q2y+ROuem5WNLh1dDMYVXI55oXCSKR0cgPHSpL283dvOmnR0tXI6aDIzznha4WqzpmpXRmsY2NW6TvVgqnx1tLIGDjqa0kJtt57Ht6O4VwbRqrRu4FGIqzyGyubyHYzlR9uRsd8ElfYHdbDz0sSdCXwh+MpLUyA6KtqKWrbUU0zoZmHIc091YDZzelgLLTfnkjHT1v8AVQFfLRcLPUugraZ8RjP1iMZXMMpaA8cHPDgorbiziDlS+y3u5+1WnteW43SziBlT0FzXsxk+qp9rfSd40rdpKSvp3joJAcQek/epZ2f3auGm6yKjuMr5qNxA5Oen0VgtT6e0tuhpl0sIikmezLXtwXNK3RsUlho9itW4UDBGSeSD/IpJG/u+MOJ9U+Nz9vbrou6SRTRF1J3a/CYzQQ/PVhpXSi49sqcHDseGitub9qiB0locGn5OwnI7Q27GmHedTVNQ2OIZwHcf0WrtDdL1bi4268im54aZMKUbjrfXBt8kE01NVRFp+PqJ9E0tUuhnaS341jp6q+j3wvm8s9Lg5xP5KT7d4mrVLGPpdLg45HSVV/VVRUVF2mfVNAe9+TjsuQ5rGvA6AQmkO3C6NP4hdHVOBNTMH+U/qunFvbt+9mXBjT/0/wCqo2QwH6oQceyaPeXUr/ELo2ia8UbMuHb4P9Uz7n4mHTV8NJb6PIkcG5HV7qrRawAukDU5dr7PU3nWFJFBD1MbICePTITR7mWC3UvlTdKmw18o6JHlh78qxmjHvl03RPcSD5bc/PhVd3cAg1ZYrX5gBicwYz81aTRwI07Rj0ETf6Ls11vTsoQhC4QLE4cSPVqyCRxaOfVA0MfdbRdNq7Ts0EkTfPDfgOOVRfcDR100fcpaa4UsrYuvEb8YBC+jpAfye/smVuZoG36wtb4Z4Y/OxwenkFVThpntpUkfO8lgw3qALuxQT88kKRN1dp79pGskkipnzUuThwGcBRk9z2OLXgtI4wVS4YefKtxZsB7mu6mOIPuE8NF7lap0tI10FVJLGD9XJPH4pj9fCQOcOWkgfNQlL+jrlKPwt5t54krbUxRwX5vkvOAXEgYUx2TW+i9SxBkFypJy7jpJyvm889RBa7BHstu2Xm526oElFXSxuac4DirVJL9i+Fq/9H0F1Vtfpy/xuljp2tc4cOjAAUK6z2HvlFI+a0fv2ejA0kqOtD7/AOprG6KKqL52NPckH+qnXRXiN09dQyK6ObTSnglx4USdcuixyrn0V8vWkNRWd7/p1sqIyD3cFwHFzXFk7Sx3zV8ae5aN1VTNxNSVHWPQAFMnW2yNkvAdU2/pY88gNP6KiXitdxKbPD/uJU623Cst0zZaOd7HA9wVL232+FxtEkdJdnCogOAfs+9cbV2zGo7SXyU8LpIm9sBRpcbfW2+V0VbSyQuae7goU3H8WZkp1sttPPt5uNRGJslNHVvb2yM5P3KFtyNlrxZ5Hz2qGWopu46QSMKK7ddK23VbKmiqpInMOc9RwVN22m+s0LmUGoOiaE/Dl7QpS00wlGfTIJraeoo6g01VG+GRv95Pzavcy56RuETZnyOpS4A88YU86r0RpHcW0urLKYmVZGQGn9FWvcDRF50nVugq4nOhYeHdK6S4vSHFQl0Wyq/7MbraSdHE6B9VIzGO5BVQN1Nvbxoy6zRVUD/oRcS14GP5re2s13X6R1FDUxyvMBcA5pPACttX0lj3T0YZY2RyTOi57ZBwFojZz6LF/J0UEjnkYP3M0kQ92uwtyO9XlsfRFX1DmjuPMK726Wi63Rt/lp5o3eR1EtOPdNRhzKXMOGYXWFMljw9pJ5Jz5kri5x5OViT96wBGODkI59kK3HTP7kucLFHKBSRvWGOhnubBWvDKYH4iSp80frzbXRtH1W+JlRWBv1uppwfwUDWmwXi8SYt9K6QfJPCw7MatuUzf9nMIceer/wAoWxaOvTakqdf7t0tTEzMTZQeB25V5bBC+ntNLEeOmNufwUG7I7I02l52XKvlZ9Ibg4JU+sfGGsb1tGOAAV2bKz2QkyPcIQvEQhCAEDBBHqhGAeRwQgNC7WygudM6mrKdj2kY5blQRul4dbPeWvqrQBBOcu491YYF3qB+Kxc3jnkoVyr0+c+uto9YaZmc51M+phHbA/RMCoZWUz+iqpJYvtYV9UKygo62Ly6umZI0+hCY2q9oNH35rhLboYnH1azP5riUdKJ+Pp843yBnLTjPusfMGcE5P2K3+rvCzbqhzn2uoMfqBgBRbqTw26st/U+jkMwHpkfkFz6yl0tEJeYARjhKZ+g9TZC0/JOm9bZaztkh860SPDe7mhx/JNqstF3pHkVNsqG/bG79FDXE4cJL4dSz6uvlqe2SirpWub2+IqWtEeJHUtmbHBXuM0QwDlQI8SNd8cDmfaCEj5MtwAPxUazpTki9mkvEVpO9NjhubWwvcOSRlPKssugdb0nmRzUjjIPRzQV844Xlv1HOa73C7dj1Zf7O9rrdXzNcD6uwF0n0XRsTXZajXHh6wZJ7HUhzTkhoGVBuqdHah03UOZWW+WRrTw8A/knXoXxI6ktTWU1yBqGDAJLicfyU3aa3f0JrimbRXeGGOV4wS8Y/qVw4aVyrUitWjNc3zS9eyWlnkDc5MZKslpHXGltzLMbbfGRRVxbgEjuVy9cbGWG+07q/S1XD5xBIDXN/VQLqLSWrdC3MSvhqGvjdnrY0kfjhcccOVHOhz7zbS1+mJ33C2NM1A74st5wvPYDcer0vqCOkqnuFK9waQ4p+7S7sUt7oRprVjWyCX4A6T0TV3w2mqbNKL7YneZSuPmDysHGefT7V0kdJE6br6PtO4mkf2hRBj5ujqbgc5VQLnpCe23CWknaWPY4g5Vg/C3uCKiP8AYNxf8bctHWVl4kNIfR5hdKNmOo5cWjg8rRH4Jx6K5tskIWbbRCF0nOBJ4IWOR3XaMzWGo210w7tXoLbTAfVXuHvz6YXo0uI9PxXRzunR07dqiwx5onDq9sLvM1/qUfHBU9BPoAE2aCiqa+pbBTU7nyOOB0glTltbsq6pbHX30ENyHBuMlDRXBjV0ndtxdQVbWU804YT9bHCn/QumL3Swxz3atfJIOekp2WDT9uslOI6GFrW++MFdU5BBDiflhVm6MMNP6K/3P4oW91lCHfEEIQh0CEIQAhCEAJShIhOgQSOFiBxh4ys0ZymkNaac9vopwRLSteD3yO64V32/0tcmn6TbIDn/AAJ0HJ4yMfJAAHHJ+1Q1pHFIiO8bCaHuBcRQRtJ9mBMbUPhb09UhxoJXwu9MABWKrHVbc/RgCfThNy43u/ULyXUfmNH91qcDhxTKqXzwq3ynLpKGtMgzwC7/AETJvWweurd1ObTiVrfbJVzX7jOgd01NrqB7nAwvSDcnTc3wVQEZPcPIUcUVyoT7PnzctFaotrnMqLXOPTIYVxzHV2+TMkc8MoPfGML6RyXbQt0HTOKBwPuAuFdtuduL8HdMdIXO9WgfopwrdWFMdD7s6s0xM10VyllpwRlpeeFYXRe+Gk9aUjbZqmmYJXjp65B+qz1T4XLJci6W2Vhi9g1xA/oom1Z4cdX2YultznStj5BaDlcNdjiSLuPs5QV1KL9oitjLx8YjicPyRtnr+ops6R1pE5rXDy2mUcfz+xRRpLV+4O29yY25UlU6kYcODxxj8VM9Be9Bbs0jA2Snobu0cEEA9Xb0UqJ0ojQ3B0fVaG1XT6nsbR+zpHhxMfYZ/wDKnuaSDW+2PncPIhzn2OCmlb7dV0tvdpfUTXT0xB8mZ/I+XJ+5d7aaimtYrrHK4imwfLB9Rj/Vdo7ceiql7ppKC6zUsmctfhaTn89Ke++VAyg1hP5belpkP9UxHnkv9PddIwWrGegJJz2YO4904NGabumpq9sFFTP6MgFwC6O2Wg7lq+4xhkbxTA/E4DhW60Doq26ToI4oYmOmwMuwml1VI3dr9rrdp6jZVVUAfU4B7KT4GtbE34ekey9MnHGEnOPiwfsUabVBIEISqDsRCEIRoIRhCEghCEAIQhACEJcFAIhCMoAHdKUmUAlAHSfQ4KR0bXDEjWu+5ZE8JOPZAadRa6CduJKOM/5QuLcdEafrAeulDXH1bx+ScwJz2wEDPuhDjpFd62kpJwXUNXJCRz9dyZtz211ZbS6S318jwO2C4/mrCOaSfiOQlDWgY6QR80OXAqlcLpuPp+T942eRo9QD+qWl3z1BbAI7lRiRvY9UY/NWjrLdRVcZZPTxuB75aEzNSbWaYvML2Po2xud/EEK3GS+EOv3f0LqFv0a+WaLqcPicAwcfguRU6I28vVQLnpK+C21w+IR+a7GfsGAulrfw3PLZJLPVFp7gYUMan2213pmUvjpqgtYfrsef6BCpymix2hau+0XTbL9Gy4xA4jna0A4+05Kl+htNJFTtqIW9Ehbk9XJVCLPuHrTS0zfNdMQ09pGdvxUx6O8Tn+z/AEe90+HdOA4fYhKsb6OB4mHxDV7nAgDqOfxXE2p0HcNWXaM+W76J1DJxwtq4x1G6evhPQxOfSvkyfkMhW0240nS6XscNJDC0SdIy7HKD18jb0VpS2aatsdPSxBrw0Bx+acXSB8TucJA3L+ewCUZ6SChqXwVCEISCEIQAhCEBkkKVIQgEQlwjCARCXCRACUlIgAoAxlGPksghAY4QlKRACEIQAhCEJBCEqECISoQaIfq8LWqqKkqmFtTTMkHsQtrA9kmecYCEYmR/q3arSGoWuNXb42Pd6taoU1h4Xg6rM9lqAyLOQOArVFox2BHsjpyO5A9kOfWvpF+ye21Loy1Q/SGNfVhmHOx6qUGEkE459EnSBgjusjkkH1Q6SwEIQhIIQhACEIQAhCEB/9k=";
import { supabase as sb } from "../lib/supabase/client";

// ─── PALETA ───────────────────────────────────────────────────────────────
const C = {
  bg:          "#F3F5F4",
  sidebar:     "#0B1712",
  sidebarActive:"rgba(255,255,255,0.07)",
  card:        "#FFFFFF",
  border:      "#E3E8E5",
  borderSoft:  "#EEF1EF",
  head:        "#F7F9F8",   // encabezado de tablas
  text:        "#111A15",
  text2:       "#3B4741",
  muted:       "#66736C",
  faint:       "#97A29C",
  green:       "#1D6F42",
  greenSoft:   "#E6F2EA",
  greenStrong: "#14532D",
  lime:        "#74B72E",
};
const SOMBRA = "0 1px 2px rgba(16,24,20,0.04), 0 1px 3px rgba(16,24,20,0.03)";
const MONO = "var(--font-mono)";

// Colores de series para gráficas: orden fijo, validado para daltonismo (ΔE ≥ 9 entre vecinos)
const SERIE = { azul: "#2a78d6", naranja: "#eb6834", aqua: "#1baf7a", amarillo: "#eda100", magenta: "#e87ba4", verde: "#008300", violeta: "#6250d6", rojo: "#e34948" };
const SERIES_ORDEN = Object.values(SERIE);
const GRIS_SERIE = "#A3ADA7";

// Cada tipo de gasto conserva su color en toda la app (no depende de su lugar en el ranking)
const COLOR_TIPO_GASTO = {
  Combustible: SERIE.azul, "Nómina": SERIE.naranja, Caseta: SERIE.aqua, Mantenimiento: SERIE.amarillo,
  Llantas: SERIE.magenta, Estacionamiento: SERIE.verde, Gasolina: SERIE.violeta, Impuesto: SERIE.rojo,
  "Préstamo otorgado": "#5E6B64", "Pago de préstamo": "#5E6B64", Otro: GRIS_SERIE,
};
const COLOR_TIPO_UNIDAD = { Moto: SERIE.azul, "Sedán": SERIE.naranja, "Small Van": SERIE.aqua, Van: SERIE.amarillo, "Large Van": SERIE.magenta };

// Etiquetas de estatus: fondo suave, texto oscuro del mismo tono y punto de color
const TONOS = {
  bien:   { bg: "#E8F4EC", color: "#17603A", dot: "#1FA055" },
  aviso:  { bg: "#FDF3E2", color: "#8A4A0B", dot: "#E39B1B" },
  critico:{ bg: "#FCEBEA", color: "#A3271F", dot: "#D93A30" },
  info:   { bg: "#E9F1FC", color: "#1D4F91", dot: "#3B7DDD" },
  neutro: { bg: "#EFF2F0", color: "#4A5650", dot: "#97A29C" },
  violeta:{ bg: "#EFEDFB", color: "#4636A8", dot: "#6250d6" },
};
const CHIP_MAP = {
  // estatus pago gastos
  Pagado:         TONOS.bien,
  "Por pagar":    TONOS.aviso,
  "En revisión":  TONOS.info,
  // estatus ingresos
  Activo:         TONOS.bien,
  Pendiente:      TONOS.aviso,
  Vencido:        TONOS.critico,
  Cancelado:      TONOS.neutro,
  "En taller":    TONOS.aviso,
  Inactivo:       TONOS.neutro,
  Vacaciones:     TONOS.info,
  Baja:           TONOS.critico,
  // propiedad
  Tercera:        TONOS.violeta,
  Propia:         TONOS.bien,
};

// ─── HELPERS ──────────────────────────────────────────────────────────────
const fmt = (n) =>
  "$" + parseFloat(n || 0).toLocaleString("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const inRange = (fecha, desde, hasta) => {
  if (!fecha) return true;
  if (desde && fecha < desde) return false;
  if (hasta && fecha > hasta) return false;
  return true;
};

// Lo que el cliente paga a VDL por servicio (sin IVA). Se usa cuando el cliente
// no tiene una tarifa propia capturada para ese tipo de unidad.
const IVA_PCT = 16;
const TARIFAS_BASE = { Moto: 1300, "Sedán": 1500, "Small Van": 2500, Van: 3000, "Large Van": 3500 };
const TARIFA_MANIOBRA = 800;

// Impuesto que se paga sobre los ingresos sin IVA, según el contador
const TASA_SAT = 0.025;

// ─── CORTES DEL CLIENTE ───────────────────────────────────────────────────
// El cliente corta del 26 del mes anterior al 25 del mes: el corte "2026-04" va
// del 26 mar al 25 abr. Facturas, gastos y utilidad se agrupan por corte.
const CORTE_NOTA = "nota"; // factura que no es ingreso de operación: solo va en notas
const MESES_ES  = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const MES_CORTO = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
const ymStr = (y, m) => `${y}-${String(m).padStart(2, "0")}`;
const corteDeFecha = (fecha) => {
  let [y, m, d] = fecha.split("-").map(Number);
  if (d >= 26) { m++; if (m > 12) { m = 1; y++; } }
  return ymStr(y, m);
};
const corteMover = (c, delta) => {
  let [y, m] = c.split("-").map(Number);
  m += delta;
  while (m > 12) { m -= 12; y++; }
  while (m < 1)  { m += 12; y--; }
  return ymStr(y, m);
};
const inicioCorte = (c) => `${corteMover(c, -1)}-26`;
const finCorte    = (c) => `${c}-25`;
const nombreCorte = (c) => `${MES_CORTO[+c.slice(5, 7) - 1]} ${c.slice(0, 4)}`;
const rangoCorte  = (c) => `26 ${MES_CORTO[+corteMover(c, -1).slice(5, 7) - 1].toLowerCase()} – 25 ${MES_CORTO[+c.slice(5, 7) - 1].toLowerCase()}`;

// Lee el corte de la descripción de una factura: "Primer corte Mayo 2026",
// "Cuartoseptiembre2026", "DEL 26 DE MARZO AL 10 DE ABRIL", "DEL 11-25 DE ENERO"
const RX_MES = [...MESES_ES, "setiembre"].join("|");
function corteDeTexto(txt, fcarga) {
  const t = (txt || "").toLowerCase();
  const num = (mes) => mes === "setiembre" ? 9 : MESES_ES.indexOf(mes) + 1;
  let r = t.match(new RegExp(`(?:corte|primer|segundo|tercer|cuarto|quinto)\\D{0,12}?(${RX_MES})\\D{0,6}(\\d{4})`));
  if (r) return ymStr(+r[2], num(r[1]));
  // Rango de fechas: el corte lo define el día final
  r = t.match(new RegExp(`(?:al|-)\\s*(\\d{1,2})\\s*de\\s*(${RX_MES})(?:\\D{0,6}(\\d{4}))?`));
  if (!r) return null;
  const m = num(r[2]), fy = +fcarga.slice(0, 4), fm = +fcarga.slice(5, 7);
  const y = r[3] ? +r[3] : (m > fm + 1 ? fy - 1 : fy); // "diciembre" facturado en enero es del año anterior
  return corteDeFecha(`${ymStr(y, m)}-${String(Math.min(+r[1], 28)).padStart(2, "0")}`);
}

// Corte sugerido para una factura: el de su descripción (si es posible por su fecha) o,
// si no se entiende, el de 3 días antes de su fecha (se factura después de cerrar el corte).
// Un ingreso sin IVA no es un servicio facturado (p. ej. un pago de más): va a notas.
function sugerirCorte(x) {
  const siniva = parseFloat(x.siniva) || 0;
  if (x.tipo !== "NC" && siniva > 0 && Math.abs((parseFloat(x.coniva) || 0) - siniva) < 0.01) return CORTE_NOTA;
  if (!x.fcarga) return null;
  for (const txt of [x.periodo, x.notas]) {
    const c = corteDeTexto(txt, x.fcarga);
    if (c && inicioCorte(c) <= x.fcarga) return c;
  }
  const d = new Date(x.fcarga + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() - 3);
  return corteDeFecha(d.toISOString().slice(0, 10));
}
const corteFactura = (x) => x.mes_corte || sugerirCorte(x);

// Gastos que son préstamos: no son gasto de operación
const GASTO_PRESTAMO_OTORGADO = "Préstamo otorgado"; // dinero prestado a alguien (por cobrar)
const GASTO_PAGO_PRESTAMO     = "Pago de préstamo";  // liquidación de un préstamo recibido (capital + interés)
const GASTO_IMPUESTO          = "Impuesto";          // pago al SAT: el resultado ya trae el impuesto estimado

// Supabase devuelve máximo 1000 filas por consulta: pedir por páginas hasta traer todo
const PAGE_SIZE = 1000;
async function fetchAll(table, columns = "*") {
  const all = [];
  // Avanza según lo que devolvió el servidor y termina con una página vacía,
  // así funciona aunque el límite configurado en Supabase sea menor a PAGE_SIZE
  while (true) {
    const { data, error } = await sb.from(table).select(columns)
      .order("created_at", { ascending: false })
      .order("id", { ascending: true })
      .range(all.length, all.length + PAGE_SIZE - 1);
    if (error) return { data: null, error };
    if (!data || data.length === 0) return { data: all, error: null };
    all.push(...data);
  }
}

// Genera el siguiente ID consultando el máximo real en la BD al momento de guardar
async function getNextRutaId() {
  const { data } = await fetchAll("rutas", "id, created_at");
  const nums = (data || [])
    .map(r => parseInt((r.id || "").replace("RTA-", "")) || 0)
    .filter(n => n > 0 && isFinite(n));
  return `RTA-${(nums.length > 0 ? Math.max(...nums) : 1000) + 1}`;
}

// Inserta rutas con IDs consecutivos en un solo insert: o se guardan todas o ninguna,
// así un error a medio guardado ya no deja rutas sueltas que al reintentar se duplican.
// Si otra sesión tomó los mismos IDs en ese instante, la BD lo rechaza (ID único,
// supabase/rutas_id_unico.sql) y se reintenta con IDs nuevos.
async function insertRutas(rows) {
  for (let intento = 0; intento < 5; intento++) {
    const first = parseInt((await getNextRutaId()).replace("RTA-", ""));
    const { error } = await sb.from("rutas").insert(rows.map((r, i) => ({ ...r, id: `RTA-${first + i}` })));
    if (!error) return;
    if (error.code !== "23505" || !(error.details || "").includes("(id)")) throw error;
  }
  throw new Error("No se pudo asignar un ID único a la ruta. Intenta de nuevo.");
}

// Rutas ya guardadas en la BD con el mismo operador y cliente en esas fechas
async function findRutasExistentes(fechas, operador, cliente_id) {
  const { data, error } = await sb.from("rutas").select("id, fecha")
    .in("fecha", fechas).eq("operador", operador).eq("cliente_id", cliente_id);
  if (error) throw error;
  return data || [];
}

// ─── SHARED STYLES ────────────────────────────────────────────────────────
const inputStyle = {
  padding: "8px 11px", borderRadius: 8, border: "1px solid #D8DFDB",
  fontSize: 13, lineHeight: "18px", color: "#111A15", background: "#FFFFFF",
  outline: "none", fontFamily: "inherit", width: "100%", boxSizing: "border-box",
  boxShadow: "0 1px 0 rgba(16,24,20,0.03)", transition: "border-color .15s, box-shadow .15s",
};
const selectStyle = {
  ...inputStyle,
  appearance: "none", WebkitAppearance: "none",
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='none' stroke='%2366736C' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' d='M3 4.5l3 3 3-3'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat", backgroundPosition: "right 10px center",
  paddingRight: 32, cursor: "pointer",
};
// Tarjetas, botones y tablas: un solo estilo en toda la app
const cardStyle = { background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, boxShadow: SOMBRA };
const tablaWrap = { ...cardStyle, overflowX: "auto" };
const btnPrimario = { display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 8, border: "1px solid transparent", background: C.green, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", boxShadow: "0 1px 2px rgba(16,24,20,0.12)", fontFamily: "inherit" };
const btnSecundario = { display: "inline-flex", alignItems: "center", gap: 6, padding: "8px 14px", borderRadius: 8, border: `1px solid #D8DFDB`, background: "#FFFFFF", color: C.text2, fontSize: 13, fontWeight: 500, cursor: "pointer", boxShadow: "0 1px 0 rgba(16,24,20,0.03)", fontFamily: "inherit" };
const eyebrow = { fontSize: 11, fontWeight: 600, color: C.muted, textTransform: "uppercase", letterSpacing: "0.06em" };

// ─── BASE COMPONENTS ──────────────────────────────────────────────────────

function Chip({ label }) {
  if (!label) return <span style={{ color: C.faint, fontSize: 12 }}>—</span>;
  // Estatus: tono suave. Tipos de gasto y de unidad: neutro con el punto de su color fijo
  const cat = COLOR_TIPO_GASTO[label] || COLOR_TIPO_UNIDAD[label];
  const s = CHIP_MAP[label] || { ...TONOS.neutro, color: C.text2, dot: cat || TONOS.neutro.dot };
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "2px 8px 2px 7px", borderRadius: 999, fontSize: 12, fontWeight: 500, lineHeight: "18px", background: s.bg, color: s.color, whiteSpace: "nowrap" }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: s.dot, flexShrink: 0 }} />
      {label}
    </span>
  );
}

function IdBadge({ id }) {
  if (!id) return <span style={{ color: C.faint }}>—</span>;
  return <span style={{ fontFamily: MONO, fontSize: 11.5, background: "#F3F5F4", color: C.text2, padding: "2px 6px", borderRadius: 5, border: `1px solid ${C.border}`, whiteSpace: "nowrap" }}>{id}</span>;
}

function Select({ value, onChange, options, placeholder = "Seleccionar...", disabled = false }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)} disabled={disabled}
      style={{ ...selectStyle, color: value ? C.text : C.muted, opacity: disabled ? 0.5 : 1, cursor: disabled ? "not-allowed" : "pointer" }}>
      <option value="">{placeholder}</option>
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  );
}

function Field({ label, children, span2 = false }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, gridColumn: span2 ? "span 2" : undefined }}>
      <label style={{ fontSize: 12.5, fontWeight: 500, color: C.text2 }}>{label}</label>
      {children}
    </div>
  );
}

function Input(props) { return <input style={inputStyle} {...props} />; }
function Textarea(props) { return <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 64 }} {...props} />; }

function EmptyRow({ cols, msg }) {
  return <tr><td colSpan={cols} style={{ textAlign: "center", padding: "40px 20px", color: C.muted, fontSize: 13 }}>{msg || "Sin registros"}</td></tr>;
}

function Th({ children }) {
  return <th style={{ padding: "10px 12px", textAlign: "left", fontSize: 12, fontWeight: 500, color: C.muted, background: C.head, borderBottom: `1px solid ${C.border}`, whiteSpace: "nowrap" }}>{children}</th>;
}
const thOrden = { padding: "10px 12px", textAlign: "left", fontSize: 12, fontWeight: 600, color: C.text2, background: C.head, borderBottom: `1px solid ${C.border}`, cursor: "pointer", userSelect: "none", whiteSpace: "nowrap" };

function Td({ children, bold }) {
  // Fechas, montos y nombres cortos no se parten en dos renglones
  const corto = typeof children === "string" && children.length <= 24;
  return <td style={{ padding: "10px 12px", fontSize: 13, color: C.text, borderBottom: `1px solid ${C.borderSoft}`, fontWeight: bold ? 600 : 400, verticalAlign: "middle", whiteSpace: corto ? "nowrap" : undefined }}>{children}</td>;
}

function PagoModal({ open, onConfirm, onCancel }) {
  const [fecha, setFecha] = React.useState(new Date().toISOString().split("T")[0]);
  React.useEffect(() => { if (open) setFecha(new Date().toISOString().split("T")[0]); }, [open]);
  if (!open) return null;
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(11,23,18,0.45)", backdropFilter: "blur(2px)" }}
      onClick={e => { if (e.target === e.currentTarget) onCancel(); }}>
      <div style={{ background: "#fff", borderRadius: 14, padding: "24px 24px 20px", width: 340, boxShadow: "0 24px 60px rgba(11,23,18,0.25)", border: `1px solid ${C.border}` }}>
        <p style={{ fontWeight: 600, fontSize: 16, color: C.text, marginBottom: 4, letterSpacing: "-0.01em" }}>Registrar pago</p>
        <p style={{ fontSize: 13, color: C.muted, marginBottom: 18 }}>Selecciona la fecha en que se realizó el pago.</p>
        <input
          type="date"
          value={fecha}
          onChange={e => setFecha(e.target.value)}
          style={{ ...inputStyle, padding: "10px 12px", fontSize: 14, accentColor: C.green }}
        />
        <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
          <button onClick={onCancel} style={{ ...btnSecundario, flex: 1, justifyContent: "center" }}>Cancelar</button>
          <button onClick={() => fecha && onConfirm(fecha)} disabled={!fecha} style={{ ...btnPrimario, flex: 1, justifyContent: "center", opacity: fecha ? 1 : 0.5, cursor: fecha ? "pointer" : "not-allowed" }}>Confirmar pago</button>
        </div>
      </div>
    </div>
  );
}

function RowActions({ onEdit, onDelete }) {
  const [open, setOpen] = useState(false);
  const ref = React.useRef(null);
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);
  const item = { display: "flex", alignItems: "center", gap: 8, width: "100%", padding: "8px 12px", textAlign: "left", background: "transparent", border: "none", fontSize: 13, cursor: "pointer", borderRadius: 6 };
  return (
    <td style={{ padding: "6px 12px", borderBottom: `1px solid ${C.borderSoft}`, whiteSpace: "nowrap" }}>
      <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
        <button onClick={() => setOpen(o => !o)} title="Acciones" style={{
          width: 30, height: 30, borderRadius: 7, border: `1px solid ${open ? "#D8DFDB" : "transparent"}`,
          background: open ? "#F3F5F4" : "transparent", cursor: "pointer", color: C.muted,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "#F3F5F4"; }}
        onMouseLeave={e => { if (!open) e.currentTarget.style.background = "transparent"; }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><circle cx="3.5" cy="8" r="1.3"/><circle cx="8" cy="8" r="1.3"/><circle cx="12.5" cy="8" r="1.3"/></svg>
        </button>
        {open && (
          <div style={{
            position: "absolute", right: 0, top: 34, zIndex: 100, padding: 4,
            background: "#FFFFFF", border: `1px solid ${C.border}`, borderRadius: 10,
            boxShadow: "0 12px 32px rgba(16,24,20,0.14)", minWidth: 150,
          }}>
            <button onClick={() => { setOpen(false); onEdit(); }} style={{ ...item, color: C.text }}
            onMouseEnter={e => e.currentTarget.style.background = "#F3F5F4"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M11 2.5l2.5 2.5L6 12.5 3 13l.5-3L11 2.5z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/></svg>
              Editar
            </button>
            <button onClick={() => { setOpen(false); onDelete(); }} style={{ ...item, color: "#B42318" }}
            onMouseEnter={e => e.currentTarget.style.background = "#FEF3F2"}
            onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Eliminar
            </button>
          </div>
        )}
      </div>
    </td>
  );
}

function FormPanel({ visible, title, isEdit, children }) {
  if (!visible) return null;
  const acento = isEdit ? "#D97706" : C.green;
  return (
    <div style={{ ...cardStyle, borderTop: `3px solid ${acento}`, padding: "18px 20px 20px", marginBottom: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 600, color: C.text, letterSpacing: "-0.01em", marginBottom: 16, paddingBottom: 12, borderBottom: `1px solid ${C.borderSoft}` }}>
        {isEdit && <span style={{ fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 999, background: TONOS.aviso.bg, color: TONOS.aviso.color }}>Editando</span>}
        {title}
      </div>
      {children}
    </div>
  );
}

function BtnRow({ onCancel, onSave, isEdit, loading }) {
  return (
    <div style={{ display: "flex", gap: 8, marginTop: 20, paddingTop: 16, borderTop: `1px solid ${C.borderSoft}`, justifyContent: "flex-end" }}>
      <button onClick={onCancel} disabled={loading} style={btnSecundario}>
        Cancelar
      </button>
      <button onClick={onSave} disabled={loading}
        style={{ ...btnPrimario, background: isEdit ? "#B45309" : C.green, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1 }}>
        {loading ? "Guardando..." : isEdit ? "Guardar cambios" : "Guardar"}
      </button>
    </div>
  );
}

function AddBtn({ onClick, label }) {
  return (
    <button onClick={onClick} style={{ ...btnPrimario, marginBottom: 14 }}>
      {label}
    </button>
  );
}

function EmptyHint({ msg }) {
  return <div style={{ padding: "10px 14px", borderRadius: 8, border: `1px dashed #D8DFDB`, fontSize: 12.5, color: C.muted, background: "#FAFBFA" }}>{msg}</div>;
}

function GreenBanner({ children }) {
  return (
    <div style={{ gridColumn: "span 2", display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", padding: "9px 12px", borderRadius: 8, background: C.greenSoft, border: "1px solid #CFE6D6", fontSize: 12.5, color: C.greenStrong }}>
      {children}
    </div>
  );
}

// ─── ERROR BANNER ─────────────────────────────────────────────────────────
function ErrBanner({ msg }) {
  if (!msg) return null;
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "flex-start", padding: "10px 12px", borderRadius: 8, background: "#FEF3F2", border: "1px solid #FBD5D1", color: "#B42318", fontSize: 13, marginBottom: 12 }}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, marginTop: 1 }}><circle cx="8" cy="8" r="6.3" stroke="currentColor" strokeWidth="1.4"/><path d="M8 4.8v3.6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="8" cy="10.9" r=".85" fill="currentColor"/></svg>
      <span>{msg}</span>
    </div>
  );
}

// ─── LOADING SPINNER ──────────────────────────────────────────────────────
function Loading() {
  return (
    <tr><td colSpan={99} style={{ textAlign: "center", padding: "40px", color: C.muted, fontSize: 13 }}>
      Cargando…
    </td></tr>
  );
}

// ─── ÍCONOS DE ESTADO ─────────────────────────────────────────────────────
// Círculo con signo para alertas y avisos: el color nunca va solo, siempre con su forma
function IconoEstado({ nivel = "info", size = 18 }) {
  const t = { critica: TONOS.critico, aviso: TONOS.aviso, info: TONOS.info, bien: TONOS.bien }[nivel] || TONOS.info;
  const signo = nivel === "bien"
    ? <path d="M5.2 8.2l1.9 1.9 3.8-4.1" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    : nivel === "info"
    ? <><circle cx="8" cy="5" r=".95" fill="#fff"/><path d="M8 7.3v4" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"/></>
    : <><path d="M8 4.4v4.2" stroke="#fff" strokeWidth="1.6" strokeLinecap="round"/><circle cx="8" cy="11.2" r=".95" fill="#fff"/></>;
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ flexShrink: 0, display: "block" }}>
      <circle cx="8" cy="8" r="8" fill={t.dot} />
      {signo}
    </svg>
  );
}

// Monto grande con los centavos más discretos: "$1,234,567" + ".89"
function MontoGrande({ value }) {
  const m = typeof value === "string" && value.match(/^(.*?)(\.\d{2})$/);
  if (!m) return value;
  return <>{m[1]}<span style={{ fontSize: "0.62em", color: C.faint, fontWeight: 500, marginLeft: 1 }}>{m[2]}</span></>;
}

// ─── GRÁFICAS: ejes, cuadrícula, leyenda y tooltip comunes ───────────────
const EJE_Y = { tick: { fontSize: 11, fill: "#7A8680" }, tickLine: false, axisLine: false, width: 58 };
const EJE_X = { tick: { fontSize: 11, fill: "#7A8680" }, tickLine: false, axisLine: { stroke: "#D5DBD7" }, tickMargin: 8 };
const CUADRICULA = { stroke: "#EDF0EE", vertical: false };
const cajaTooltip = { background: "#FFFFFF", border: `1px solid ${C.border}`, borderRadius: 10, padding: "10px 12px", fontSize: 12.5, boxShadow: "0 12px 32px rgba(16,24,20,0.12)", minWidth: 220, lineHeight: 1.45, color: C.text };

// Muestra de la serie: barra (cuadro), línea (trazo), punteada (proyección) o área (relleno tenue)
function Muestra({ color, forma = "barra" }) {
  if (forma === "linea") return <span style={{ width: 14, height: 2, borderRadius: 2, background: color, flexShrink: 0 }} />;
  if (forma === "punteada") return <span style={{ width: 14, height: 0, borderTop: `2px dashed ${color}`, flexShrink: 0 }} />;
  if (forma === "area") return <span style={{ width: 10, height: 10, borderRadius: 2, background: color, opacity: 0.25, boxShadow: `inset 0 2px 0 ${color}`, flexShrink: 0 }} />;
  return <span style={{ width: 10, height: 10, borderRadius: 2, background: color, flexShrink: 0 }} />;
}

function Leyenda({ items }) {
  return (
    <div style={{ display: "flex", gap: "6px 16px", fontSize: 12.5, color: C.text2, flexWrap: "wrap", alignItems: "center" }}>
      {items.map(it => (
        <span key={it.label} style={{ display: "inline-flex", alignItems: "center", gap: 7, whiteSpace: "nowrap" }}>
          <Muestra color={it.color} forma={it.forma} />{it.label}
        </span>
      ))}
    </div>
  );
}

function FilaTooltip({ color, forma, label, valor, fuerte, colorValor }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
      <span style={{ display: "flex", alignItems: "center", gap: 7, color: fuerte ? C.text : C.muted, fontWeight: fuerte ? 500 : 400 }}>
        {color && <Muestra color={color} forma={forma} />}{label}
      </span>
      <span style={{ fontWeight: fuerte ? 600 : 500, color: colorValor || C.text, fontVariantNumeric: "tabular-nums" }}>{valor}</span>
    </div>
  );
}

// Tarjeta con título, subtítulo, algo a la derecha (leyenda, botones) y nota al pie
function Tarjeta({ titulo, sub, derecha, children, pie, style, eyebrowTxt }) {
  return (
    <div style={{ ...cardStyle, padding: "18px 20px", marginBottom: 16, ...style }}>
      {(titulo || derecha) && (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
          <div style={{ minWidth: 0 }}>
            {eyebrowTxt && <div style={{ ...eyebrow, color: C.green, marginBottom: 4 }}>{eyebrowTxt}</div>}
            <div style={{ fontSize: 15, fontWeight: 600, color: C.text, letterSpacing: "-0.01em" }}>{titulo}</div>
            {sub && <div style={{ fontSize: 12.5, color: C.muted, marginTop: 3, lineHeight: 1.5 }}>{sub}</div>}
          </div>
          {derecha}
        </div>
      )}
      {children}
      {pie && <div style={{ fontSize: 12, color: C.muted, marginTop: 10, lineHeight: 1.5 }}>{pie}</div>}
    </div>
  );
}

// Fila de cifras de apoyo sobre una gráfica (promedios, mejor y peor mes...)
function CifrasApoyo({ items }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 1, background: C.borderSoft, border: `1px solid ${C.borderSoft}`, borderRadius: 10, overflow: "hidden", marginBottom: 16 }}>
      {items.map(it => (
        <div key={it.label} style={{ background: "#FAFBFA", padding: "10px 12px", minWidth: 0 }}>
          <div style={{ fontSize: 11.5, color: C.muted, marginBottom: 3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.label}</div>
          <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.01em", color: it.color || C.text, whiteSpace: "nowrap" }}>{it.valor}</div>
          {it.nota && <div style={{ fontSize: 11.5, color: C.muted, marginTop: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{it.nota}</div>}
        </div>
      ))}
    </div>
  );
}

// Barra delgada de proporción por estatus, con 2px de separación entre partes
function BarraEstatus({ partes }) {
  const total = partes.reduce((s, p) => s + p.n, 0);
  if (!total) return null;
  return (
    <div style={{ display: "flex", gap: 2, height: 8, borderRadius: 4, overflow: "hidden", marginBottom: 14, background: "#F1F3F2" }}>
      {partes.filter(p => p.n > 0).map(p => <div key={p.label} title={`${p.label}: ${p.n}`} style={{ width: `${(p.n / total) * 100}%`, background: p.color }} />)}
    </div>
  );
}

// Control segmentado (pestañas compactas)
function Segmentos({ opciones, valor, onChange, chico }) {
  return (
    <div style={{ display: "inline-flex", gap: 2, padding: chico ? 2 : 3, borderRadius: chico ? 8 : 9, background: "#ECEFED", border: `1px solid ${C.border}` }}>
      {opciones.map(([k, label]) => (
        <button key={k} onClick={() => onChange(k)} style={{
          padding: chico ? "3px 9px" : "6px 14px", borderRadius: chico ? 6 : 7, fontSize: chico ? 12 : 13, fontWeight: valor === k ? 600 : 500, cursor: "pointer", border: "none", whiteSpace: "nowrap",
          background: valor === k ? "#FFFFFF" : "transparent", color: valor === k ? C.text : C.muted,
          boxShadow: valor === k ? "0 1px 2px rgba(16,24,20,0.1), 0 0 0 1px rgba(16,24,20,0.04)" : "none",
        }}>{label}</button>
      ))}
    </div>
  );
}

// ─── KPI CARD ─────────────────────────────────────────────────────────────
function KpiCard({ label, value, sub, badge, badgeType }) {
  const tonos = { up: TONOS.bien, down: TONOS.critico, neu: TONOS.neutro };
  const bc = tonos[badgeType] || tonos.neu;
  return (
    <div style={{ background: C.card, padding: "16px 18px", minWidth: 0, display: "flex", flexDirection: "column", alignItems: "flex-start", boxShadow: `inset -1px 0 0 ${C.border}, inset 0 -1px 0 ${C.border}` }}>
      <div style={{ fontSize: 12.5, fontWeight: 500, color: C.muted, marginBottom: 8, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" }}>{label}</div>
      <div style={{ fontSize: "clamp(18px, 1.55vw, 23px)", fontWeight: 600, color: C.text, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: 6, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "100%" }}><MontoGrande value={value} /></div>
      <div style={{ fontSize: 11.5, color: C.muted, lineHeight: 1.4, marginBottom: badge ? 10 : 0 }}>{sub}</div>
      {badge && <span style={{ marginTop: "auto", display: "inline-flex", alignItems: "center", gap: 5, padding: "1px 7px", borderRadius: 999, fontSize: 11, fontWeight: 500, background: bc.bg, color: bc.color, whiteSpace: "nowrap" }}>
        <span style={{ width: 5, height: 5, borderRadius: "50%", background: bc.dot }} />{badge}
      </span>}
    </div>
  );
}

// ─── DATE RANGE PICKER ────────────────────────────────────────────────────
function DateRangePicker({ desde, hasta, setDesde, setHasta }) {
  const hoy = new Date();
  const toStr = d => {
    const y = d.getFullYear(), m = String(d.getMonth()+1).padStart(2,"0"), dd = String(d.getDate()).padStart(2,"0");
    return `${y}-${m}-${dd}`;
  };
  const parseStr = s => s ? new Date(s + "T00:00:00") : null;

  const [open, setOpen]   = useState(false);
  const [viewY, setViewY] = useState(hoy.getFullYear());
  const [viewM, setViewM] = useState(hoy.getMonth());
  const [phase, setPhase] = useState(1); // 1=seleccionando inicio, 2=seleccionando fin
  const [hover, setHover] = useState(null);
  const ref = useRef(null);

  // Cerrar al click fuera
  useEffect(() => {
    if (!open) return;
    const handler = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);

  const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const DIAS  = ["lu","ma","mi","ju","vi","sá","do"];

  const prevMonth = () => { if (viewM === 0) { setViewM(11); setViewY(y => y-1); } else setViewM(m => m-1); };
  const nextMonth = () => { if (viewM === 11) { setViewM(0); setViewY(y => y+1); } else setViewM(m => m+1); };

  // Celdas del calendario (incluyendo días del mes anterior/siguiente para completar semanas)
  const cells = useMemo(() => {
    const first = new Date(viewY, viewM, 1);
    const dow = (first.getDay() + 6) % 7; // lunes=0
    const arr = [];
    for (let i = 0; i < dow; i++) {
      const d = new Date(viewY, viewM, 1 - (dow - i));
      arr.push({ date: d, out: true });
    }
    const total = new Date(viewY, viewM+1, 0).getDate();
    for (let i = 1; i <= total; i++) arr.push({ date: new Date(viewY, viewM, i), out: false });
    while (arr.length % 7 !== 0) {
      const last = arr[arr.length-1].date;
      const d = new Date(last); d.setDate(last.getDate()+1);
      arr.push({ date: d, out: true });
    }
    return arr;
  }, [viewY, viewM]);

  const clickDay = (d) => {
    const s = toStr(d);
    if (phase === 1) {
      setDesde(s); setHasta(""); setPhase(2);
    } else {
      if (desde && s < desde) { setDesde(s); setHasta(desde); }
      else setHasta(s);
      setPhase(1); setOpen(false);
    }
  };

  const inRange = (d) => {
    const s = toStr(d);
    const end = phase === 2 && hover ? (hover < desde ? desde : hover) : hasta;
    const start = phase === 2 && hover && hover < desde ? hover : desde;
    if (!start) return false;
    return s >= start && s <= (end || start);
  };
  const isStart = d => toStr(d) === desde;
  const isEnd   = d => toStr(d) === (phase === 2 && hover ? (hover < desde ? desde : hover) : hasta);

  const displayDesde = desde ? parseStr(desde)?.toLocaleDateString("es-MX", { day:"2-digit", month:"short" }) : "Inicio";
  const displayHasta = hasta ? parseStr(hasta)?.toLocaleDateString("es-MX", { day:"2-digit", month:"short" }) : (phase === 2 ? "Fin…" : "Fin");
  const activo = !!(desde || hasta);

  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
      <button
        onClick={() => { setOpen(o => !o); setPhase(desde && !hasta ? 2 : 1); }}
        style={{
          display: "flex", alignItems: "center", gap: 6,
          background: activo ? C.greenSoft : "#fff", border: `1px solid ${activo ? "#B9DCC4" : "#D8DFDB"}`,
          borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 13, boxShadow: "0 1px 0 rgba(16,24,20,0.03)",
          color: activo ? C.greenStrong : C.text2, fontFamily: "inherit", fontWeight: 500,
        }}
      >
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><rect x="1" y="3" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.4"/><path d="M5 1v4M11 1v4M1 7h14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
        <span style={{ color: desde ? C.text : C.muted }}>{displayDesde}</span>
        <span style={{ color: C.muted, fontSize: 11 }}>→</span>
        <span style={{ color: hasta ? C.text : C.muted }}>{displayHasta}</span>
        {activo && (
          <span
            onClick={e => { e.stopPropagation(); setDesde(""); setHasta(""); setPhase(1); setOpen(false); }}
            style={{ marginLeft: 4, color: C.muted, fontSize: 11, lineHeight: 1, cursor: "pointer", width: 18, height: 18, borderRadius: 4, display: "inline-flex", alignItems: "center", justifyContent: "center", background: "rgba(17,26,21,0.06)" }}
            title="Limpiar"
          >✕</span>
        )}
      </button>

      {open && (
        <div style={{
          position: "absolute", top: "calc(100% + 6px)", left: 0, zIndex: 9999,
          background: "#fff", borderRadius: 12, boxShadow: "0 16px 40px rgba(16,24,20,0.16)",
          border: `1px solid ${C.border}`, padding: "14px 16px", minWidth: 288,
        }}>
          {/* Encabezado mes */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
            <button onClick={prevMonth} style={{ border: "none", background: "none", cursor: "pointer", fontSize: 16, color: C.muted, padding: "2px 6px" }}>‹</button>
            <span style={{ fontSize: 14, fontWeight: 600, color: C.text, textTransform: "capitalize" }}>
              {MESES[viewM]} {viewY}
            </span>
            <button onClick={nextMonth} style={{ border: "none", background: "none", cursor: "pointer", fontSize: 16, color: C.muted, padding: "2px 6px" }}>›</button>
          </div>

          {/* Días semana */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2, marginBottom: 4 }}>
            {DIAS.map(d => (
              <div key={d} style={{ textAlign: "center", fontSize: 11, fontWeight: 600, color: C.muted, padding: "2px 0", textTransform: "uppercase" }}>{d}</div>
            ))}
          </div>

          {/* Celdas */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2 }}>
            {cells.map(({ date, out }, i) => {
              const s = toStr(date);
              const start = isStart(date);
              const end   = isEnd(date);
              const range = inRange(date);
              const isToday = s === toStr(hoy);
              return (
                <div
                  key={i}
                  onClick={() => !out && clickDay(date)}
                  onMouseEnter={() => phase === 2 && !out && setHover(s)}
                  onMouseLeave={() => phase === 2 && setHover(null)}
                  style={{
                    textAlign: "center", padding: "6px 2px", borderRadius: start || end ? 8 : range ? 0 : 8,
                    fontSize: 13, cursor: out ? "default" : "pointer",
                    color: out ? "#C9D0CC" : (start || end) ? "#fff" : range ? C.greenStrong : isToday ? C.green : C.text,
                    background: (start || end) ? C.green : range ? C.greenSoft : "transparent",
                    fontWeight: (start || end || isToday) ? 600 : 400, fontVariantNumeric: "tabular-nums",
                    borderRadius: start ? "8px 0 0 8px" : end ? "0 8px 8px 0" : range ? 0 : 8,
                    userSelect: "none",
                  }}
                >{date.getDate()}</div>
              );
            })}
          </div>

          {/* Hint */}
          <div style={{ marginTop: 10, fontSize: 11, color: C.muted, textAlign: "center" }}>
            {phase === 1 ? "Selecciona la fecha de inicio" : "Selecciona la fecha de fin"}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── BULK CALENDAR (inline, sin dropdown) ─────────────────────────────────
function BulkCalendar({ onAddFechas }) {
  const hoy = new Date();
  const toStr = d => {
    const y = d.getFullYear(), m = String(d.getMonth()+1).padStart(2,"0"), dd = String(d.getDate()).padStart(2,"0");
    return `${y}-${m}-${dd}`;
  };
  const [viewY, setViewY] = useState(hoy.getFullYear());
  const [viewM, setViewM] = useState(hoy.getMonth());
  const [phase, setPhase] = useState(1); // 1=elige inicio, 2=elige fin
  const [desde, setDesde] = useState("");
  const [hover, setHover] = useState(null);

  const MESES = ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
  const DIAS  = ["LU","MA","MI","JU","VI","SÁ","DO"];

  const prevMonth = () => { if (viewM === 0) { setViewM(11); setViewY(y => y-1); } else setViewM(m => m-1); };
  const nextMonth = () => { if (viewM === 11) { setViewM(0); setViewY(y => y+1); } else setViewM(m => m+1); };

  const cells = useMemo(() => {
    const first = new Date(viewY, viewM, 1);
    const dow = (first.getDay() + 6) % 7;
    const arr = [];
    for (let i = 0; i < dow; i++) {
      const d = new Date(viewY, viewM, 1 - (dow - i));
      arr.push({ date: d, out: true });
    }
    const total = new Date(viewY, viewM+1, 0).getDate();
    for (let i = 1; i <= total; i++) arr.push({ date: new Date(viewY, viewM, i), out: false });
    while (arr.length % 7 !== 0) {
      const last = arr[arr.length-1].date;
      const d = new Date(last); d.setDate(last.getDate()+1);
      arr.push({ date: d, out: true });
    }
    return arr;
  }, [viewY, viewM]);

  const clickDay = (d) => {
    const s = toStr(d);
    if (phase === 1) {
      setDesde(s); setPhase(2);
    } else {
      // Confirmar rango (o día solo si s === desde)
      const start = s < desde ? s : desde;
      const end   = s < desde ? desde : s;
      const nuevas = [];
      const cur = new Date(start + "T12:00:00");
      const endDate = new Date(end + "T12:00:00");
      while (cur <= endDate) { nuevas.push(cur.toISOString().slice(0, 10)); cur.setDate(cur.getDate()+1); }
      onAddFechas(nuevas);
      setDesde(""); setPhase(1); setHover(null);
    }
  };

  const effectiveEnd = phase === 2 && hover ? (hover < desde ? desde : hover) : "";
  const effectiveStart = phase === 2 && hover && hover < desde ? hover : desde;

  const isStart = s => s === (phase === 2 && hover && hover < desde ? hover : desde);
  const isEnd   = s => s === effectiveEnd;
  const inRng   = s => {
    if (!effectiveStart) return false;
    const e = effectiveEnd || effectiveStart;
    return s >= effectiveStart && s <= e;
  };

  return (
    <div style={{ background: "#fff", borderRadius: 10, border: `1px solid ${C.border}`, padding: "14px 16px", userSelect: "none" }}>
      {/* Encabezado mes */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <button onClick={prevMonth} style={{ border: "none", background: "none", cursor: "pointer", fontSize: 18, color: C.muted, padding: "2px 8px", borderRadius: 8 }}>‹</button>
        <span style={{ fontSize: 14, fontWeight: 600, color: C.text, textTransform: "capitalize" }}>
          {MESES[viewM]} {viewY}
        </span>
        <button onClick={nextMonth} style={{ border: "none", background: "none", cursor: "pointer", fontSize: 18, color: C.muted, padding: "2px 8px", borderRadius: 8 }}>›</button>
      </div>
      {/* Días semana */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2, marginBottom: 4 }}>
        {DIAS.map(d => <div key={d} style={{ textAlign: "center", fontSize: 10, fontWeight: 600, color: C.muted, padding: "2px 0" }}>{d}</div>)}
      </div>
      {/* Celdas */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2 }}>
        {cells.map(({ date, out }, i) => {
          const s = toStr(date);
          const start = isStart(s);
          const end   = isEnd(s);
          const range = inRng(s);
          const isToday = s === toStr(hoy);
          return (
            <div key={i}
              onClick={() => !out && clickDay(date)}
              onMouseEnter={() => phase === 2 && !out && setHover(s)}
              onMouseLeave={() => phase === 2 && setHover(null)}
              style={{
                textAlign: "center", padding: "7px 2px", fontSize: 13,
                cursor: out ? "default" : "pointer",
                color: out ? "#C9D0CC" : (start || end) ? "#fff" : range ? C.greenStrong : isToday ? C.green : C.text,
                background: (start || end) ? C.green : range ? C.greenSoft : "transparent",
                fontWeight: (start || end || isToday) ? 600 : 400, fontVariantNumeric: "tabular-nums",
                borderRadius: start ? "8px 0 0 8px" : end ? "0 8px 8px 0" : range ? 0 : 8,
              }}
            >{date.getDate()}</div>
          );
        })}
      </div>
      {/* Hint */}
      <div style={{ marginTop: 10, fontSize: 11, color: C.muted, textAlign: "center" }}>
        {phase === 1
          ? "Click en un día para iniciar selección"
          : `Desde ${desde} — click en otro día para el rango, o en el mismo para un solo día`}
      </div>
    </div>
  );
}

// SVG icons for nav
const NAV_ICONS = {
  dashboard:  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="6" height="6" rx="1.5" fill="currentColor" opacity=".9"/><rect x="9" y="1" width="6" height="6" rx="1.5" fill="currentColor" opacity=".6"/><rect x="1" y="9" width="6" height="6" rx="1.5" fill="currentColor" opacity=".6"/><rect x="9" y="9" width="6" height="6" rx="1.5" fill="currentColor" opacity=".6"/></svg>,
  consultas:  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 3h12M2 8h12M2 13h7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><circle cx="12" cy="13" r="2" stroke="currentColor" strokeWidth="1.4"/><path d="M14 15l1.5 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  ingresos:   <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="12" height="10" rx="2" stroke="currentColor" strokeWidth="1.4"/><path d="M5 7h4M5 9.5h6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><path d="M11 6l1.5 1.5L11 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  gastos:     <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4"/><path d="M8 5v2.5l2 1.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  clientes:   <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 13c0-2.2 2.686-4 6-4s6 1.8 6 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><circle cx="8" cy="5" r="3" stroke="currentColor" strokeWidth="1.4"/></svg>,
  operadores: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="6" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.4"/><path d="M1 13c0-2.2 2.239-4 5-4s5 1.8 5 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><path d="M11.5 7.5a2 2 0 1 0 0-4M14 13c0-1.657-1.119-3-2.5-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  rutas:      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 12h3M6 12h3M10 12h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><rect x="1.5" y="7" width="13" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><path d="M4.5 7V5.5a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1V7" stroke="currentColor" strokeWidth="1.4"/></svg>,
  unidades:   <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="6" width="14" height="7" rx="2" stroke="currentColor" strokeWidth="1.4"/><path d="M4 6V4.5A1.5 1.5 0 0 1 5.5 3h5A1.5 1.5 0 0 1 12 4.5V6" stroke="currentColor" strokeWidth="1.4"/><circle cx="4.5" cy="13" r="1.5" fill="currentColor"/><circle cx="11.5" cy="13" r="1.5" fill="currentColor"/></svg>,
  resultados: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="1.5" width="12" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><path d="M5 5h6M5 8h6M5 11h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  maniobras:  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="8" width="7" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/><path d="M12 14V3M12 3l-3 3M12 3l3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>,
  prestamos:  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="4" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.4"/><path d="M1 7h14" stroke="currentColor" strokeWidth="1.4"/><circle cx="5" cy="10.5" r="1" fill="currentColor"/><path d="M8 10h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  bitacora:   <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2.5" y="1.5" width="11" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><path d="M5 5h6M5 8h6M5 11h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/><circle cx="11.5" cy="11.5" r="2.2" fill="currentColor"/></svg>,
  alertas:    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1.8 14.5 13.5h-13L8 1.8Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/><path d="M8 6.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="8" cy="11.5" r=".8" fill="currentColor"/></svg>,
  cuenta:     <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="5.5" r="3" stroke="currentColor" strokeWidth="1.4"/><path d="M2.5 14c0-2.6 2.5-4.5 5.5-4.5s5.5 1.9 5.5 4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  tabulador:  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1.5" y="2.5" width="13" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><path d="M1.5 6h13M1.5 9.5h13M6 6v7.5" stroke="currentColor" strokeWidth="1.4"/></svg>,
};


const NAV_GROUPS = [
  { label: "GENERAL",        ids: ["dashboard", "resultados", "consultas"] },
  { label: "CAPTURA",        ids: ["ingresos", "gastos", "prestamos"] },
  { label: "OPERACIONES",    ids: ["clientes", "operadores", "tabulador", "rutas", "maniobras"] },
  { label: "CONFIGURACIÓN",  ids: ["unidades"] },
  { label: "ADMINISTRACIÓN", ids: ["alertas", "bitacora", "cuenta"] },
];

const NAV_LABELS = {
  dashboard:  "Dashboard",
  resultados: "Estado de resultados",
  consultas:  "Consultas",
  ingresos:   "Ingresos",
  gastos:     "Gastos",
  prestamos:  "Préstamos",
  clientes:   "Clientes",
  operadores: "Operadores",
  tabulador:  "Tabulador",
  rutas:      "Rutas",
  maniobras:  "Maniobras",
  unidades:   "Unidades",
  bitacora:   "Bitácora",
  alertas:    "Alertas",
  cuenta:     "Mi cuenta",
};

function NavItem({ id, active, onClick, badge, badgeColor }) {
  return (
    <button onClick={onClick} style={{
      position: "relative",
      display: "flex", alignItems: "center", gap: 10,
      width: "calc(100% - 16px)", margin: "1px 8px", padding: "8px 10px",
      background: active ? C.sidebarActive : "transparent",
      border: "none", borderRadius: 7,
      color: active ? "#fff" : "rgba(255,255,255,0.62)",
      fontSize: 13.5, fontWeight: active ? 500 : 400, letterSpacing: "-0.005em",
      cursor: "pointer", textAlign: "left",
      transition: "background 0.12s, color 0.12s",
    }}
    onMouseEnter={e => { if (!active) { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.color = "#fff"; }}}
    onMouseLeave={e => { if (!active) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "rgba(255,255,255,0.62)"; }}}
    >
      {active && <span style={{ position: "absolute", left: -8, top: 8, bottom: 8, width: 3, borderRadius: "0 3px 3px 0", background: C.lime }} />}
      <span style={{ flexShrink: 0, display: "flex", opacity: active ? 1 : 0.75, color: active ? "#A8D77A" : "currentColor" }}>{NAV_ICONS[id]}</span>
      <span>{NAV_LABELS[id]}</span>
      {badge > 0 && <span style={{ marginLeft: "auto", minWidth: 20, padding: "0 6px", lineHeight: "18px", borderRadius: 999, background: badgeColor || "#B45309", color: "#fff", fontSize: 11, fontWeight: 600, textAlign: "center", fontVariantNumeric: "tabular-nums" }}>{badge}</span>}
    </button>
  );
}


// ─── FILTER BAR ───────────────────────────────────────────────────────────
const MOD_META = {
  dashboard:  { title: "Dashboard",  sub: "Resumen completo de métricas del período" },
  resultados: { title: "Estado de resultados", sub: "Ingresos vs gastos y utilidad por corte del cliente (26 al 25) · sin IVA" },
  consultas:  { title: "Consultas",  sub: "Construye análisis personalizados sobre tus datos en tiempo real" },
  ingresos:   { title: "Flujo de trabajo",   sub: "Registro de facturas · solo las pagadas cuentan como ingreso" },
  gastos:     { title: "Gastos",     sub: "Control de egresos operativos" },
  prestamos:  { title: "Préstamos",  sub: "Registro de créditos y deudas · impactan el flujo de caja automáticamente" },
  clientes:   { title: "Clientes",   sub: "Tarifas por tipo de unidad y datos de contacto" },
  operadores: { title: "Operadores", sub: "Registro de conductores y asignación" },
  tabulador:  { title: "Tabulador",  sub: "Cuánto se le paga a cada operador por ruta, según el cliente y el tipo de unidad" },
  rutas:      { title: "Rutas",      sub: "Registro de viajes con flete automático" },
  maniobras:  { title: "Maniobras",  sub: "Servicio independiente cobrado al cliente · tarifa base $800 + IVA" },
  unidades:   { title: "Unidades",   sub: "Registro de vehículos de la flotilla" },
  bitacora:   { title: "Bitácora",   sub: "Quién cambió qué y cuándo, en todos los módulos" },
  alertas:    { title: "Alertas",    sub: "Notas de lo que hay que revisar · cada una lleva directo al dato" },
  cuenta:     { title: "Mi cuenta",  sub: "Tu nombre y tu contraseña" },
};


// ─── FILTER BAR ───────────────────────────────────────────────────────────
function FilterBar({ filters, setFilters, options }) {
  // options: array of { key, label, type: "select"|"text", choices: [] }
  return (
    <div style={{ ...cardStyle, display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: 12, marginBottom: 14, padding: "12px 14px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, alignSelf: "center", color: C.muted, fontSize: 12.5, fontWeight: 500, paddingRight: 4 }}>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M2 3.5h12M4.5 8h7M7 12.5h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
        Filtros
      </div>
      {options.map(opt => (
        <div key={opt.key} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <label style={{ fontSize: 12, fontWeight: 500, color: C.muted }}>{opt.label}</label>
          {opt.type === "select" ? (
            <select
              value={filters[opt.key] || ""}
              onChange={e => setFilters(f => ({ ...f, [opt.key]: e.target.value }))}
              style={{ ...selectStyle, width: "auto", minWidth: 140, fontSize: 13, padding: "6px 30px 6px 10px", color: filters[opt.key] ? C.text : C.muted }}
            >
              <option value="">Todos</option>
              {opt.choices.map(ch => <option key={ch} value={ch}>{ch}</option>)}
            </select>
          ) : (
            <input
              type="text"
              value={filters[opt.key] || ""}
              onChange={e => setFilters(f => ({ ...f, [opt.key]: e.target.value }))}
              placeholder={`Buscar ${opt.label.toLowerCase()}...`}
              style={{ ...inputStyle, width: "auto", minWidth: 180, fontSize: 13, padding: "6px 10px" }}
            />
          )}
        </div>
      ))}
      {Object.values(filters).some(v => v) && (
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <button
            onClick={() => setFilters({})}
            style={{ ...btnSecundario, padding: "6px 12px", fontSize: 12.5 }}
          >
            Limpiar filtros
          </button>
        </div>
      )}
    </div>
  );
}

// ─── MÓDULO UNIDADES ──────────────────────────────────────────────────────
// Columnas reales en Supabase:
// id (uuid), economico, placas, tipo_unidad, marca, modelo, anio, km_actual, rendimiento_km_l, estatus, created_at
function ModUnidades({ data, reload }) {
  const EMPTY = {
    economico: "", placas: "", tipo_unidad: "", marca: "",
    modelo: "", anio: "", km_actual: "", rendimiento_km_l: "", estatus: "",
  };
  const [open, setOpen]       = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [form, setForm]       = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [err, setErr]         = useState("");
  const isEdit = !!editRow;
  const [filters, setFilters] = useState({});

  const rows = useMemo(() => {
    let d = data || [];
    if (filters.tipo_unidad) d = d.filter(r => r.tipo_unidad === filters.tipo_unidad);
    if (filters.prop)        d = d.filter(r => r.prop        === filters.prop);
    if (filters.estatus)     d = d.filter(r => r.estatus     === filters.estatus);
    return d;
  }, [data, filters]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const openNew  = () => { setForm(EMPTY); setEditRow(null); setErr(""); setOpen(true); };
  const openEdit = (r) => {
    setForm({
      economico:        r.economico        || "",
      placas:           r.placas           || "",
      tipo_unidad:      r.tipo_unidad      || "",
      marca:            r.marca            || "",
      modelo:           r.modelo           || "",
      anio:             r.anio             || "",
      km_actual:        r.km_actual        || "",
      rendimiento_km_l: r.rendimiento_km_l || "",
      estatus:          r.estatus          || "",
    });
    setEditRow(r); setErr(""); setOpen(true);
  };
  const cancel = () => { setForm(EMPTY); setEditRow(null); setErr(""); setOpen(false); };

  const save = async () => {
    if (!form.economico) { setErr("El económico es obligatorio"); return; }
    setLoading(true); setErr("");
    try {
      const payload = {
        economico:        form.economico,
        placas:           form.placas           || null,
        tipo_unidad:      form.tipo_unidad      || null,
        marca:            form.marca            || null,
        modelo:           form.modelo           || null,
        anio:             form.anio             ? parseInt(form.anio) : null,
        km_actual:        form.km_actual        ? parseFloat(form.km_actual) : null,
        rendimiento_km_l: form.rendimiento_km_l ? parseFloat(form.rendimiento_km_l) : null,
        estatus:          form.estatus          || null,
      };
      if (isEdit) {
        const { error } = await sb.from("unidades").update(payload).eq("id", editRow.id);
        if (error) throw error;
      } else {
        const { error } = await sb.from("unidades").insert(payload);
        if (error) throw error;
      }
      await reload();
      cancel();
    } catch (e) {
      setErr(e.message || "Error al guardar");
    } finally {
      setLoading(false);
    }
  };

  const remove = async (r) => {
    if (!window.confirm(`¿Eliminar unidad ${r.economico}?`)) return;
    try {
      const { error } = await sb.from("unidades").delete().eq("id", r.id);
      if (error) throw error;
      await reload();
    } catch (e) { alert(e.message); }
  };

  return (
    <div>
      <FilterBar filters={filters} setFilters={setFilters} options={[
        { key: "tipo_unidad", label: "Tipo",      type: "select", choices: ["Moto","Sedán","Small Van","Van","Large Van","Otro"] },
        { key: "prop",        label: "Propiedad", type: "select", choices: ["Propia","Tercera"] },
        { key: "estatus",     label: "Estatus",   type: "select", choices: ["Activo","En taller","Baja"] },
      ]} />
            <FormPanel visible={open} title={isEdit ? "Editar unidad" : "Nueva unidad"} isEdit={isEdit}>
        <ErrBanner msg={err} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="Económico">
            <Input placeholder="VDL-01" value={form.economico} onChange={e => set("economico", e.target.value)} />
          </Field>
          <Field label="Placas">
            <Input placeholder="ABC-123-X" value={form.placas} onChange={e => set("placas", e.target.value)} />
          </Field>
          <Field label="Tipo de unidad">
            <Select value={form.tipo_unidad} onChange={v => set("tipo_unidad", v)}
              options={["Moto", "Sedán", "Small Van", "Van", "Large Van", "Otro"]}
              placeholder="Seleccionar tipo..." />
          </Field>
          <Field label="Estatus">
            <Select value={form.estatus} onChange={v => set("estatus", v)}
              options={["Activo", "En taller", "Baja"]}
              placeholder="Seleccionar estatus..." />
          </Field>
          <Field label="Marca">
            <Input placeholder="Toyota" value={form.marca} onChange={e => set("marca", e.target.value)} />
          </Field>
          <Field label="Modelo">
            <Input placeholder="Hiace" value={form.modelo} onChange={e => set("modelo", e.target.value)} />
          </Field>
          <Field label="Año">
            <Input type="number" placeholder="2023" value={form.anio} onChange={e => set("anio", e.target.value)} />
          </Field>
          <Field label="KM actual">
            <Input type="number" placeholder="45000" value={form.km_actual} onChange={e => set("km_actual", e.target.value)} />
          </Field>
          <Field label="Rendimiento (km/l)" span2>
            <Input type="number" placeholder="12.5" value={form.rendimiento_km_l} onChange={e => set("rendimiento_km_l", e.target.value)} />
          </Field>
        </div>
        <BtnRow onCancel={cancel} onSave={save} isEdit={isEdit} loading={loading} />
      </FormPanel>

      {!open && <AddBtn onClick={openNew} label="+ Nueva unidad" />}

      <div style={tablaWrap}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <Th>Económico</Th><Th>Placas</Th><Th>Tipo</Th><Th>Marca / Modelo</Th>
              <Th>Año</Th><Th>KM actual</Th><Th>Rend. km/l</Th><Th>Estatus</Th><Th>Acciones</Th>
            </tr>
          </thead>
          <tbody>
            {data === null ? <Loading /> :
             rows.length === 0 ? <EmptyRow cols={9} msg="Sin unidades con estos filtros" /> :
             rows.map(r => (
               <tr key={r.id} style={{ background: "#FFFFFF" }}
                 onMouseEnter={e => e.currentTarget.style.background = "#FAFCFA"}
                 onMouseLeave={e => e.currentTarget.style.background = "#FFFFFF"}>
                 <Td><IdBadge id={r.economico} /></Td>
                 <Td>{r.placas || "—"}</Td>
                 <Td><Chip label={r.tipo_unidad} /></Td>
                 <Td>{[r.marca, r.modelo].filter(Boolean).join(" ") || "—"}</Td>
                 <Td>{r.anio || "—"}</Td>
                 <Td>{r.km_actual ? r.km_actual.toLocaleString("es-MX") : "—"}</Td>
                 <Td>{r.rendimiento_km_l ? `${r.rendimiento_km_l} km/l` : "—"}</Td>
                 <Td><Chip label={r.estatus} /></Td>
                 <RowActions onEdit={() => openEdit(r)} onDelete={() => remove(r)} />
               </tr>
             ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── MÓDULO OPERADORES ────────────────────────────────────────────────────
function ModOperadores({ data, reload, unidades }) {
  const EMPTY = { nombre: "", telefono: "", estatus: "", unidad_id: "", cuenta_banco: "", tipo_op: "" };
  const [open, setOpen]       = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [form, setForm]       = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [err, setErr]         = useState("");
  const isEdit = !!editRow;

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const unidadOpts = (unidades || []).map(u => u.economico).filter(Boolean);
  const unidadSel  = form.unidad_id ? (unidades || []).find(u => u.economico === form.unidad_id) : null;

  const openNew  = () => { setForm(EMPTY); setEditRow(null); setErr(""); setOpen(true); };
  const openEdit = (r) => {
    setForm({
      nombre:       r.nombre       || "",
      telefono:     r.telefono     || "",
      estatus:      r.estatus      || "",
      unidad_id:    r.unidad_id    || "",
      cuenta_banco: r.cuenta_banco || "",
      tipo_op:      r.tipo_op      || "",
    });
    setEditRow(r); setErr(""); setOpen(true);
  };
  const cancel = () => { setForm(EMPTY); setEditRow(null); setErr(""); setOpen(false); };

  const save = async () => {
    if (!form.nombre) { setErr("El nombre es obligatorio"); return; }
    setLoading(true); setErr("");
    try {
      const payload = {
        nombre:       form.nombre,
        telefono:     form.telefono     || null,
        estatus:      form.estatus      || null,
        unidad_id:    form.unidad_id    || null,
        cuenta_banco: form.cuenta_banco || null,
        tipo_op:      form.tipo_op      || null,
      };
      if (isEdit) {
        const { error } = await sb.from("operadores").update(payload).eq("id", editRow.id);
        if (error) throw error;
      } else {
        const { error } = await sb.from("operadores").insert(payload);
        if (error) throw error;
      }
      await reload();
      cancel();
    } catch (e) {
      setErr(e.message || "Error al guardar");
    } finally {
      setLoading(false);
    }
  };

  const remove = async (r) => {
    if (!window.confirm(`¿Eliminar operador ${r.nombre}?`)) return;
    try {
      const { error } = await sb.from("operadores").delete().eq("id", r.id);
      if (error) throw error;
      await reload();
    } catch (e) { alert(e.message); }
  };

  const [filters, setFilters] = useState({});
  const rows = useMemo(() => (data || []).filter(r => {
    if (filters.estatus && r.estatus !== filters.estatus) return false;
    if (filters.tipo_op && r.tipo_op !== filters.tipo_op) return false;
    if (filters.nombre  && !(r.nombre || "").toLowerCase().includes(filters.nombre.toLowerCase())) return false;
    return true;
  }), [data, filters]);

  const propios  = (data || []).filter(r => r.tipo_op === "Propia").length;
  const terceros = (data || []).filter(r => r.tipo_op === "Tercera").length;
  const activos  = (data || []).filter(r => r.estatus === "Activo").length;

  return (
    <div>
      <FilterBar filters={filters} setFilters={setFilters} options={[
        { key: "nombre",  label: "Nombre",  type: "text" },
        { key: "estatus", label: "Estatus", type: "select", choices: ["Activo","Inactivo","Vacaciones","Baja"] },
        { key: "tipo_op", label: "Tipo",    type: "select", choices: ["Propia","Tercera"] },
      ]} />
      {(data || []).length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: 10, marginBottom: 16 }}>
          <MiniKpi label="Operadores activos" value={activos}  sub={`de ${(data||[]).length} totales`} color={C.green} />
          <MiniKpi label="Propios"            value={propios}  sub="operadores" color={C.green} />
          <MiniKpi label="Terceros"           value={terceros} sub="operadores" color="#3C3489" />
        </div>
      )}

      <FormPanel visible={open} title={isEdit ? "Editar operador" : "Nuevo operador"} isEdit={isEdit}>
        <ErrBanner msg={err} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="Nombre completo" span2>
            <Input placeholder="Nombre del operador" value={form.nombre} onChange={e => set("nombre", e.target.value)} />
          </Field>
          <Field label="Teléfono">
            <Input placeholder="55 1234 5678" value={form.telefono} onChange={e => set("telefono", e.target.value)} />
          </Field>
          <Field label="Estatus">
            <Select value={form.estatus} onChange={v => set("estatus", v)}
              options={["Activo", "Inactivo", "Vacaciones", "Baja"]}
              placeholder="Seleccionar estatus..." />
          </Field>
          <Field label="Tipo de operador">
            <Select value={form.tipo_op} onChange={v => set("tipo_op", v)}
              options={["Propia", "Tercera"]}
              placeholder="Seleccionar tipo..." />
          </Field>
          <Field label="Número de cuenta bancaria" span2>
            <Input placeholder="CLABE o número de cuenta" value={form.cuenta_banco} onChange={e => set("cuenta_banco", e.target.value)} />
          </Field>
          <Field label="Unidad asignada" span2>
            {unidadOpts.length === 0
              ? <EmptyHint msg="No hay unidades registradas. Agrega unidades primero." />
              : <Select value={form.unidad_id} onChange={v => set("unidad_id", v)} options={unidadOpts} placeholder="Seleccionar unidad..." />}
          </Field>
          {unidadSel && (
            <GreenBanner>
              <span style={{ fontWeight: 600 }}>Unidad:</span>
              <IdBadge id={unidadSel.economico} />
              {unidadSel.placas      && <span style={{ fontSize: 11 }}>{unidadSel.placas}</span>}
              {unidadSel.tipo_unidad && <Chip label={unidadSel.tipo_unidad} />}
              <Chip label={unidadSel.prop || "—"} />
              {unidadSel.marca       && <span style={{ fontSize: 11, color: C.greenStrong }}>{unidadSel.marca} {unidadSel.modelo}</span>}
            </GreenBanner>
          )}
        </div>
        <BtnRow onCancel={cancel} onSave={save} isEdit={isEdit} loading={loading} />
      </FormPanel>

      {!open && <AddBtn onClick={openNew} label="+ Nuevo operador" />}

      <div style={tablaWrap}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr><Th>Nombre</Th><Th>Teléfono</Th><Th>Tipo</Th><Th>Unidad</Th><Th>Cuenta bancaria</Th><Th>Estatus</Th><Th>Acciones</Th></tr>
          </thead>
          <tbody>
            {data === null ? <Loading /> :
             rows.length === 0 ? <EmptyRow cols={7} msg="Sin operadores registrados" /> :
             rows.map(r => (
               <tr key={r.id} style={{ background: "#FFFFFF" }}
                 onMouseEnter={e => e.currentTarget.style.background = "#FAFCFA"}
                 onMouseLeave={e => e.currentTarget.style.background = "#FFFFFF"}>
                 <Td bold>{r.nombre}</Td>
                 <Td>{r.telefono || "—"}</Td>
                 <Td><Chip label={r.tipo_op} /></Td>
                 <Td><IdBadge id={r.unidad_id} /></Td>
                 <Td><CopyField value={r.cuenta_banco} label="cuenta" /></Td>
                 <Td><Chip label={r.estatus} /></Td>
                 <RowActions onEdit={() => openEdit(r)} onDelete={() => remove(r)} />
               </tr>
             ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── MÓDULO RUTAS ─────────────────────────────────────────────────────────
function ModRutas({ data, reload, desde, hasta, operadores, unidades, clientes, foco, onQuitarFoco }) {
  const EMPTY = { fecha: "", cliente_id: "", operador: "", unidad_id: "", flete: "", flete_siniva: "", flete_coniva: "", iva_pct: "16", ret_pct: "4", isr_pct: "1.25" };

  const calcConIva = (siniva, iva, ret, isr) => {
    const base = parseFloat(siniva) || 0;
    if (!base) return "";
    const result = base * (1 + (parseFloat(iva)||0)/100 - (parseFloat(ret)||0)/100 - (parseFloat(isr)||0)/100);
    return result.toFixed(2);
  };
  const [open, setOpen]       = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [form, setForm]       = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [err, setErr]         = useState("");
  const isEdit = !!editRow;
  const topRef = useRef(null);
  const [bulkOpen, setBulkOpen]     = useState(false);
  const [bulkFechas, setBulkFechas] = useState([]);

  useEffect(() => {
    if (open && topRef.current) {
      topRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [open]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const operadorOpts = (operadores || []).map(o => o.nombre).filter(Boolean);
  const unidadOpts   = (unidades   || []).map(u => u.economico).filter(Boolean);
  const clienteOpts  = (clientes   || []).map(c => c.nombre).filter(Boolean);

  // Buscar tarifa: cliente → tipo_unidad de la unidad seleccionada
  const getTarifa = (cliente_id, unidad_id) => {
    const cliente = (clientes  || []).find(c => c.nombre    === cliente_id);
    const unidad  = (unidades  || []).find(u => u.economico === unidad_id);
    if (!unidad?.tipo_unidad) return null;
    return cliente?.tarifas?.[unidad.tipo_unidad] || TARIFAS_BASE[unidad.tipo_unidad] || null;
  };

  const selCliente  = (nombre) => setForm(f => {
    const tarifa = getTarifa(nombre, f.unidad_id);
    const siniva = tarifa ? tarifa.toString() : f.flete_siniva;
    return { ...f, cliente_id: nombre, flete: siniva, flete_siniva: siniva, flete_coniva: calcConIva(siniva, f.iva_pct, f.ret_pct, f.isr_pct) };
  });
  const selUnidad   = (eco)    => setForm(f => {
    const tarifa = getTarifa(f.cliente_id, eco);
    const siniva = tarifa ? tarifa.toString() : f.flete_siniva;
    return { ...f, unidad_id: eco, flete: siniva, flete_siniva: siniva, flete_coniva: calcConIva(siniva, f.iva_pct, f.ret_pct, f.isr_pct) };
  });
  const selOperador = (nombre) => setForm(f => {
    // Auto-asignar unidad si el operador tiene una registrada
    const op = (operadores || []).find(o => o.nombre === nombre);
    const unidad_id = op?.unidad_id || f.unidad_id;
    const tarifa = getTarifa(f.cliente_id, unidad_id);
    return { ...f, operador: nombre, unidad_id, flete: tarifa ? tarifa.toString() : f.flete, flete_siniva: tarifa ? tarifa.toString() : f.flete_siniva };
  });

  const openNew  = () => { setForm(EMPTY); setEditRow(null); setErr(""); setOpen(true); };
  const openEdit = (r) => {
    setForm({ fecha: r.fecha || "", cliente_id: r.cliente_id || "", operador: r.operador || "", unidad_id: r.unidad_id || "", flete: r.flete?.toString() || "", flete_siniva: r.flete_siniva?.toString() || "", flete_coniva: r.flete_coniva?.toString() || "", iva_pct: "16", ret_pct: "4", isr_pct: "1.25" });
    setEditRow(r); setErr(""); setOpen(true);
  };
  const cancel = () => { setForm(EMPTY); setEditRow(null); setErr(""); setOpen(false); };

  const openBulk   = () => { setForm(EMPTY); setBulkFechas([]); setEditRow(null); setErr(""); setBulkOpen(true); setOpen(false); };
  const cancelBulk = () => { setBulkOpen(false); setBulkFechas([]); setForm(EMPTY); setErr(""); };
  const removeBulkFecha  = (fecha)  => setBulkFechas(prev => prev.filter(d => d !== fecha));
  const onBulkCalendarAdd = (nuevas) => setBulkFechas(prev => [...new Set([...prev, ...nuevas])].sort());
  const saveBulk = async () => {
    if (!form.cliente_id) { setErr("Selecciona un cliente"); return; }
    if (!form.operador)   { setErr("Selecciona un operador"); return; }
    if (bulkFechas.length === 0) { setErr("Agrega al menos una fecha"); return; }
    setLoading(true); setErr("");
    try {
      const basePayload = {
        cliente_id:   form.cliente_id,
        operador:     form.operador,
        unidad_id:    form.unidad_id    || null,
        flete:        form.flete        ? parseFloat(form.flete)        : null,
        flete_siniva: form.flete_siniva ? parseFloat(form.flete_siniva) : null,
        flete_coniva: form.flete_coniva ? parseFloat(form.flete_coniva) : null,
      };
      const yaExisten = new Set((await findRutasExistentes(bulkFechas, form.operador, form.cliente_id)).map(r => r.fecha));
      const fechasNuevas = bulkFechas.filter(f => !yaExisten.has(f));
      if (fechasNuevas.length === 0) {
        setErr(`Todas las fechas ya tienen ruta de ${form.operador} con ${form.cliente_id}. No se guardó nada.`);
        return;
      }
      if (yaExisten.size > 0 && !window.confirm(
        `Ya hay ruta de ${form.operador} con ${form.cliente_id} en: ${[...yaExisten].sort().join(", ")}.\n\n` +
        `Esas fechas se omitirán para no duplicar. ¿Guardar las ${fechasNuevas.length} restantes?`
      )) return;
      await insertRutas(fechasNuevas.map(fecha => ({ ...basePayload, fecha })));
      await reload();
      cancelBulk();
    } catch (e) {
      setErr(e.message || "Error al guardar");
    } finally {
      setLoading(false);
    }
  };

  const save = async () => {
    if (!form.cliente_id) { setErr("Selecciona un cliente"); return; }
    if (!form.operador)   { setErr("Selecciona un operador"); return; }
    setLoading(true); setErr("");
    try {
      const payload = {
        fecha:      form.fecha      || null,
        cliente_id: form.cliente_id,
        operador:   form.operador,
        unidad_id:  form.unidad_id  || null,
        flete:        form.flete        ? parseFloat(form.flete)        : null,
        flete_siniva: form.flete_siniva ? parseFloat(form.flete_siniva) : null,
        flete_coniva: form.flete_coniva ? parseFloat(form.flete_coniva) : null,
      };
      if (isEdit) {
        const { error } = await sb.from("rutas").update(payload).eq("id", editRow.id);
        if (error) throw error;
      } else {
        if (payload.fecha) {
          const iguales = await findRutasExistentes([payload.fecha], payload.operador, payload.cliente_id);
          if (iguales.length > 0 && !window.confirm(
            `Ya existe ${iguales.map(r => r.id).join(", ")} de ${payload.operador} con ${payload.cliente_id} el ${payload.fecha}.\n\n` +
            `¿Registrar otra ruta adicional ese mismo día?`
          )) return;
        }
        await insertRutas([payload]);
      }
      await reload();
      cancel();
    } catch (e) {
      setErr(e.message || "Error al guardar");
    } finally {
      setLoading(false);
    }
  };

  const remove = async (r) => {
    // Si tiene gastos ligados, al borrarla quedarían sin viaje: se avisa antes
    const { count } = await sb.from("gastos").select("id", { count: "exact", head: true }).eq("viaje_id", r.id);
    if (!window.confirm(`¿Eliminar ruta ${r.id}?` + (count ? `\n\nTiene ${count} gasto(s) ligado(s), que quedarán sin viaje.` : ""))) return;
    try {
      const { error } = await sb.from("rutas").delete().eq("id", r.id);
      if (error) throw error;
      await reload();
    } catch (e) { alert(e.message); }
  };

  const [filters, setFilters] = useState({});
  const [fechaSort, setFechaSort] = useState("desc"); // "asc" | "desc"
  const rows       = useMemo(() => {
    let d = (data || []).filter(r => {
      if (foco) return foco.ids.includes(r.id);
      if (!inRange(r.fecha, desde, hasta)) return false;
      if (filters.cliente_id && !(r.cliente_id || "").toLowerCase().includes(filters.cliente_id.toLowerCase())) return false;
      if (filters.operador   && !(r.operador   || "").toLowerCase().includes(filters.operador.toLowerCase()))   return false;
      if (filters.unidad_id  && !(r.unidad_id  || "").toLowerCase().includes(filters.unidad_id.toLowerCase()))  return false;
      return true;
    });
    d = [...d].sort((a, b) => {
      if (!a.fecha && !b.fecha) return (b.created_at || "").localeCompare(a.created_at || "");
      if (!a.fecha) return fechaSort === "desc" ? -1 : 1;
      if (!b.fecha) return fechaSort === "desc" ? 1 : -1;
      const cmp = fechaSort === "asc" ? a.fecha.localeCompare(b.fecha) : b.fecha.localeCompare(a.fecha);
      if (cmp !== 0) return cmp;
      return (b.created_at || "").localeCompare(a.created_at || "");
    });
    return d;
  }, [data, desde, hasta, filters, fechaSort, foco]);
  const unidadSel  = form.unidad_id  ? (unidades || []).find(u => u.economico === form.unidad_id)  : null;
  const clienteSel = form.cliente_id ? (clientes  || []).find(c => c.nombre   === form.cliente_id) : null;
  const tarifaAct  = getTarifa(form.cliente_id, form.unidad_id);

  const [filling, setFilling] = useState(false);
  const sinConIva = (data || []).filter(r => (r.flete_siniva || r.flete) && !r.flete_coniva);

  const fillConIva = async () => {
    if (sinConIva.length === 0) return;
    if (!window.confirm(`¿Calcular Flete c/IVA para ${sinConIva.length} rutas usando +16% IVA −4% Ret −1.25% ISR?`)) return;
    setFilling(true);
    try {
      const FACTOR = 1 + 0.16 - 0.04 - 0.0125; // 1.1075
      for (const r of sinConIva) {
        const base = parseFloat(r.flete_siniva || r.flete || 0);
        const coniva = parseFloat((base * FACTOR).toFixed(2));
        await sb.from("rutas").update({ flete_coniva: coniva }).eq("id", r.id);
      }
      await reload();
    } catch (e) { alert(e.message); }
    finally { setFilling(false); }
  };

  return (
    <div>
      <div ref={topRef} />
      <FocoBanner foco={foco} n={rows.length} onQuitar={onQuitarFoco} />
      <FormPanel visible={open} title={isEdit ? "Editar ruta" : "Nueva ruta — ID generado automáticamente"} isEdit={isEdit}>
        <ErrBanner msg={err} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="Fecha">
            <Input type="date" value={form.fecha} onChange={e => set("fecha", e.target.value)} />
          </Field>
          <Field label="Cliente">
            {clienteOpts.length === 0
              ? <EmptyHint msg="No hay clientes. Agrega clientes primero." />
              : <Select value={form.cliente_id} onChange={selCliente} options={clienteOpts} placeholder="Seleccionar cliente..." />}
          </Field>
          <Field label="Operador">
            {operadorOpts.length === 0
              ? <EmptyHint msg="No hay operadores registrados." />
              : <Select value={form.operador} onChange={selOperador} options={operadorOpts} placeholder="Seleccionar operador..." />}
          </Field>

          {/* Unidad: auto si el operador tiene una asignada, dropdown si no */}
          <Field label="Unidad">
            {(() => {
              const op = (operadores || []).find(o => o.nombre === form.operador);
              const opTieneUnidad = !!op?.unidad_id;
              if (!form.operador) {
                // Sin operador: mostrar dropdown normal
                return unidadOpts.length === 0
                  ? <EmptyHint msg="No hay unidades registradas." />
                  : <Select value={form.unidad_id} onChange={selUnidad} options={unidadOpts} placeholder="Seleccionar unidad..." />;
              }
              if (opTieneUnidad) {
                // Operador tiene unidad asignada: mostrar badge + botón para cambiar
                return (
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{
                      flex: 1, padding: "8px 12px", borderRadius: 10,
                      background: C.greenSoft, border: `1px solid #B7D9B7`,
                      fontSize: 13, fontWeight: 600, color: C.greenStrong,
                    }}>
                      {form.unidad_id} — asignada al operador
                    </div>
                    <button
                      onClick={() => setForm(f => ({ ...f, unidad_id: "" }))}
                      style={{ fontSize: 11, color: C.muted, background: "transparent", border: "1px solid #E3E8E5", borderRadius: 8, padding: "6px 10px", cursor: "pointer" }}
                    >
                      Cambiar
                    </button>
                  </div>
                );
              }
              // Operador sin unidad: mostrar dropdown
              return unidadOpts.length === 0
                ? <EmptyHint msg="No hay unidades registradas." />
                : <Select value={form.unidad_id} onChange={selUnidad} options={unidadOpts} placeholder="Seleccionar unidad..." />;
            })()}
          </Field>

          {unidadSel && (
            <GreenBanner>
              <span style={{ fontWeight: 600 }}>Unidad:</span>
              <IdBadge id={unidadSel.economico} />
              {unidadSel.placas      && <span style={{ fontSize: 11 }}>{unidadSel.placas}</span>}
              {unidadSel.tipo_unidad && <Chip label={unidadSel.tipo_unidad} />}
              {unidadSel.marca       && <span style={{ fontSize: 11, color: C.greenStrong }}>{unidadSel.marca} {unidadSel.modelo}</span>}
            </GreenBanner>
          )}

          <Field label="Flete sin IVA">
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 13, color: C.muted, flexShrink: 0 }}>$</span>
              <Input type="number" placeholder="0.00" value={form.flete_siniva}
                onChange={e => {
                  const v = e.target.value;
                  setForm(f => ({ ...f, flete_siniva: v, flete: v, flete_coniva: calcConIva(v, f.iva_pct, f.ret_pct, f.isr_pct) }));
                }} />
            </div>
            {tarifaAct && <div style={{ fontSize: 10, color: C.greenStrong, marginTop: 3 }}>Tarifa {unidadSel?.tipo_unidad}: {fmt(tarifaAct)}</div>}
          </Field>
          <Field label="Flete con IVA (editable)">
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 13, color: C.muted, flexShrink: 0 }}>$</span>
              <Input type="number" placeholder="0.00" value={form.flete_coniva}
                onChange={e => set("flete_coniva", e.target.value)} />
            </div>
            {form.flete_siniva && (
              <div style={{ marginTop: 6, padding: "8px 10px", background: "#F0FAF0", borderRadius: 8, border: "1px solid #C8E6C9", fontSize: 11 }}>
                {/* Tasas editables */}
                <div style={{ display: "flex", gap: 8, marginBottom: 6, flexWrap: "wrap" }}>
                  {[
                    { key: "iva_pct", label: "IVA %", sign: "+" },
                    { key: "ret_pct", label: "Ret. IVA %", sign: "−" },
                    { key: "isr_pct", label: "ISR %", sign: "−" },
                  ].map(({ key, label, sign }) => (
                    <div key={key} style={{ display: "flex", alignItems: "center", gap: 4 }}>
                      <span style={{ color: sign === "+" ? "#1D6F42" : "#B45309", fontWeight: 600, fontSize: 10 }}>{sign}</span>
                      <span style={{ color: C.muted, fontSize: 10 }}>{label}</span>
                      <input type="number" value={form[key]} step="0.01" min="0" max="100"
                        onChange={e => {
                          const v = e.target.value;
                          setForm(f => ({ ...f, [key]: v, flete_coniva: calcConIva(f.flete_siniva, key==="iva_pct"?v:f.iva_pct, key==="ret_pct"?v:f.ret_pct, key==="isr_pct"?v:f.isr_pct) }));
                        }}
                        style={{ width: 48, padding: "2px 6px", borderRadius: 6, border: "1px solid #C8E6C9", fontSize: 11, textAlign: "center", outline: "none", fontFamily: "inherit" }} />
                    </div>
                  ))}
                </div>
                {/* Desglose */}
                {(() => {
                  const base = parseFloat(form.flete_siniva) || 0;
                  const iva  = base * (parseFloat(form.iva_pct)  || 0) / 100;
                  const ret  = base * (parseFloat(form.ret_pct)  || 0) / 100;
                  const isr  = base * (parseFloat(form.isr_pct)  || 0) / 100;
                  return (
                    <div style={{ display: "flex", gap: 10, flexWrap: "wrap", color: C.muted }}>
                      <span>{fmt(base)}</span>
                      <span style={{ color: "#1D6F42" }}>+IVA {fmt(iva)}</span>
                      <span style={{ color: "#B45309" }}>−Ret {fmt(ret)}</span>
                      <span style={{ color: "#B45309" }}>−ISR {fmt(isr)}</span>
                      <span style={{ fontWeight: 600, color: C.text }}>= {fmt(base + iva - ret - isr)}</span>
                    </div>
                  );
                })()}
              </div>
            )}
          </Field>
        </div>
        <BtnRow onCancel={cancel} onSave={save} isEdit={isEdit} loading={loading} />
      </FormPanel>

      {/* ── Formulario masivo ── */}
      <FormPanel visible={bulkOpen} title="Rutas en varios días — mismo operador y unidad" isEdit={false}>
        <ErrBanner msg={err} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="Cliente">
            {clienteOpts.length === 0
              ? <EmptyHint msg="No hay clientes. Agrega clientes primero." />
              : <Select value={form.cliente_id} onChange={selCliente} options={clienteOpts} placeholder="Seleccionar cliente..." />}
          </Field>
          <Field label="Operador">
            {operadorOpts.length === 0
              ? <EmptyHint msg="No hay operadores registrados." />
              : <Select value={form.operador} onChange={selOperador} options={operadorOpts} placeholder="Seleccionar operador..." />}
          </Field>
          <Field label="Unidad">
            {(() => {
              const op = (operadores || []).find(o => o.nombre === form.operador);
              const opTieneUnidad = !!op?.unidad_id;
              if (!form.operador) {
                return unidadOpts.length === 0
                  ? <EmptyHint msg="No hay unidades registradas." />
                  : <Select value={form.unidad_id} onChange={selUnidad} options={unidadOpts} placeholder="Seleccionar unidad..." />;
              }
              if (opTieneUnidad) {
                return (
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ flex: 1, padding: "8px 12px", borderRadius: 10, background: C.greenSoft, border: "1px solid #B7D9B7", fontSize: 13, fontWeight: 600, color: C.greenStrong }}>
                      {form.unidad_id} — asignada al operador
                    </div>
                    <button onClick={() => setForm(f => ({ ...f, unidad_id: "" }))} style={{ fontSize: 11, color: C.muted, background: "transparent", border: "1px solid #E3E8E5", borderRadius: 8, padding: "6px 10px", cursor: "pointer" }}>
                      Cambiar
                    </button>
                  </div>
                );
              }
              return unidadOpts.length === 0
                ? <EmptyHint msg="No hay unidades registradas." />
                : <Select value={form.unidad_id} onChange={selUnidad} options={unidadOpts} placeholder="Seleccionar unidad..." />;
            })()}
          </Field>
          <Field label="Flete sin IVA">
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 13, color: C.muted, flexShrink: 0 }}>$</span>
              <Input type="number" placeholder="0.00" value={form.flete_siniva}
                onChange={e => {
                  const v = e.target.value;
                  setForm(f => ({ ...f, flete_siniva: v, flete: v, flete_coniva: calcConIva(v, f.iva_pct, f.ret_pct, f.isr_pct) }));
                }} />
            </div>
          </Field>
          <Field label="Flete con IVA">
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 13, color: C.muted, flexShrink: 0 }}>$</span>
              <Input type="number" placeholder="0.00" value={form.flete_coniva} onChange={e => set("flete_coniva", e.target.value)} />
            </div>
          </Field>
        </div>

        {/* Selector de fechas — calendario inline */}
        <div style={{ marginTop: 14 }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: C.greenStrong, marginBottom: 8 }}>
            Fechas a replicar{bulkFechas.length > 0 ? ` · ${bulkFechas.length} seleccionada${bulkFechas.length !== 1 ? "s" : ""}` : ""}
          </div>
          <BulkCalendar onAddFechas={onBulkCalendarAdd} />
          {/* Chips */}
          {bulkFechas.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
              {bulkFechas.map(f => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 4, padding: "4px 10px", borderRadius: 20, background: "#F0FAF0", border: "1.5px solid #A5D6A7", fontSize: 12, fontWeight: 600, color: C.greenStrong }}>
                  {f}
                  <button onClick={() => removeBulkFecha(f)}
                    style={{ marginLeft: 2, width: 16, height: 16, borderRadius: "50%", border: "none", background: "#FFCDD2", color: "#C62828", cursor: "pointer", fontSize: 12, lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 0 }}>
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 14, justifyContent: "flex-end" }}>
          <button onClick={cancelBulk} style={{ padding: "9px 20px", borderRadius: 12, fontSize: 13, fontWeight: 600, cursor: "pointer", border: "1.5px solid #E3E8E5", background: "#fff", color: C.muted }}>
            Cancelar
          </button>
          <button onClick={saveBulk} disabled={loading} style={{ padding: "9px 20px", borderRadius: 12, fontSize: 13, fontWeight: 600, cursor: loading ? "not-allowed" : "pointer", border: "none", background: bulkFechas.length > 0 ? C.green : "#B0BEC5", color: "#fff", opacity: loading ? 0.7 : 1 }}>
            {loading ? "Guardando..." : `Guardar ${bulkFechas.length > 0 ? `${bulkFechas.length} ruta${bulkFechas.length !== 1 ? "s" : ""}` : "rutas"}`}
          </button>
        </div>
      </FormPanel>

      <FilterBar filters={filters} setFilters={setFilters} options={[
        { key: "cliente_id", label: "Cliente",  type: "text" },
        { key: "operador",   label: "Operador", type: "select", choices: operadorOpts },
        { key: "unidad_id",  label: "Unidad",   type: "text" },
      ]} />
      {!open && !bulkOpen && (
        <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 14 }}>
          <AddBtn onClick={openNew} label="+ Nueva ruta" />
          <button onClick={openBulk} style={{ padding: "8px 16px", borderRadius: 12, fontSize: 13, fontWeight: 600, cursor: "pointer", border: "1.5px solid #4CAF50", background: C.greenSoft, color: C.greenStrong }}>
            Agregar en varios días
          </button>
          {sinConIva.length > 0 && (
            <button onClick={fillConIva} disabled={filling} style={{
              padding: "8px 16px", borderRadius: 12, fontSize: 13, fontWeight: 600,
              cursor: filling ? "not-allowed" : "pointer", border: "1.5px solid #F59E0B",
              background: filling ? "#FEF3C7" : "#FFFBEB", color: "#92400E", opacity: filling ? 0.7 : 1,
            }}>
              {filling ? "Calculando..." : `⚡ Calcular Flete c/IVA (${sinConIva.length} rutas)`}
            </button>
          )}
        </div>
      )}

      <div style={tablaWrap}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr><Th>ID Ruta</Th><th onClick={() => setFechaSort(s => s === "asc" ? "desc" : "asc")} style={thOrden}>Fecha {fechaSort === "asc" ? "↑" : "↓"}</th><Th>Cliente</Th><Th>Operador</Th><Th>Unidad</Th><Th>Flete s/IVA</Th><Th>Flete c/IVA</Th><Th>Acciones</Th></tr>
          </thead>
          <tbody>
            {data === null ? <Loading /> :
             rows.length === 0 ? <EmptyRow cols={8} msg="Sin rutas en este período" /> :
             rows.map(r => (
               <tr key={r.id} style={{ background: "#FFFFFF" }}
                 onMouseEnter={e => e.currentTarget.style.background = "#FAFCFA"}
                 onMouseLeave={e => e.currentTarget.style.background = "#FFFFFF"}>
                 <Td><IdBadge id={r.id} /></Td>
                 <Td>{r.fecha || "—"}</Td>
                 <Td bold>{r.cliente_id || "—"}</Td>
                 <Td>{r.operador || "—"}</Td>
                 <Td><IdBadge id={r.unidad_id} /></Td>
                 <Td>{(r.flete_siniva || r.flete) ? <span style={{ fontWeight: 600, color: C.green }}>{fmt(r.flete_siniva ?? r.flete)}</span> : <span style={{ color: C.muted }}>—</span>}</Td>
                 <Td>{r.flete_coniva ? <span style={{ fontWeight: 600, color: C.green }}>{fmt(r.flete_coniva)}</span> : <span style={{ color: C.muted }}>—</span>}</Td>
                 <RowActions onEdit={() => openEdit(r)} onDelete={() => remove(r)} />
               </tr>
             ))
            }
          </tbody>
        </table>
      </div>

      {/* ── Resumen por tipo de unidad / período ── */}
      {rows.length > 0 && (() => {
        const totalFlete = rows.reduce((s, r) => s + parseFloat(r.flete || 0), 0);
        const byTipo = rows.reduce((acc, r) => {
          const u = (unidades || []).find(u => u.economico === r.unidad_id);
          const t = u?.tipo_unidad || "Sin tipo";
          if (!acc[t]) acc[t] = { count: 0, flete: 0 };
          acc[t].count++;
          acc[t].flete += parseFloat(r.flete || 0);
          return acc;
        }, {});
        return (
          <div style={{ marginTop: 20 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: C.muted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10, paddingBottom: 6, borderBottom: `1px solid ${C.border}` }}>
              Resumen por tipo de unidad · {desde || "inicio"} → {hasta || "hoy"}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0,1fr))", gap: 10, marginBottom: 12 }}>
              <MiniKpi label="Total fletes" value={fmt(totalFlete)} sub={`${rows.length} rutas`} color={C.green} />
              {Object.entries(byTipo).sort((a, b) => b[1].flete - a[1].flete).map(([tipo, d]) => (
                <MiniKpi key={tipo} label={tipo} value={fmt(d.flete)} sub={`${d.count} ruta${d.count !== 1 ? "s" : ""}`} />
              ))}
            </div>
          </div>
        );
      })()}
    </div>
  );
}

// ─── MÓDULO GASTOS ────────────────────────────────────────────────────────
function ModGastos({ data, reload, desde, hasta, rutas, operadores, foco, onQuitarFoco }) {
  const EMPTY = {
    monto: "", siniva: "", coniva: "", tipo_gasto: "", estatus_pago: "",
    fecha: "", viaje_id: "", operador: "", concepto: "", notas: "",
  };
  const [open, setOpen]       = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [form, setForm]       = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [err, setErr]         = useState("");
  const isEdit = !!editRow;

  // Auto-fill ruta when operador + fecha match a registered route
  const autoFillRuta = (operadorNombre, fecha) => {
    if (!operadorNombre || !fecha) return "";
    const match = (rutas || []).find(r => r.fecha === fecha && r.operador === operadorNombre);
    return match?.id || "";
  };

  const set = (k, v) => setForm(f => {
    const next = { ...f, [k]: v };
    if (k === "fecha") {
      next.viaje_id = "";
      if (f.operador) next.viaje_id = autoFillRuta(f.operador, v) || "";
    }
    if (k === "operador") {
      next.viaje_id = autoFillRuta(v, f.fecha) || "";
    }
    return next;
  });

  const rutasDelDia = useMemo(
    () => (rutas || []).filter(r => r.fecha === form.fecha),
    [rutas, form.fecha]
  );

  const operadorOpts = (operadores || []).map(o => o.nombre).filter(Boolean);

  const selRuta = (rutaId) => {
    const r = (rutas || []).find(r => r.id === rutaId);
    setForm(f => ({
      ...f,
      viaje_id: rutaId,
      operador: r?.operador || "",
    }));
  };

  const openNew  = () => { setForm(EMPTY); setEditRow(null); setErr(""); setOpen(true); };
  const openEdit = (r) => {
    setForm({
      monto:        r.monto?.toString()  || "",
      siniva:       r.siniva?.toString() || "",
      coniva:       r.coniva?.toString() || "",
      tipo_gasto:   r.tipo_gasto         || "",
      estatus_pago: r.estatus_pago       || "",
      fecha:        r.fecha              || "",
      viaje_id:     r.viaje_id           || "",
      operador:     r.operador           || "",
      concepto:     r.concepto           || "",
      notas:        r.notas              || "",
    });
    setEditRow(r); setErr(""); setOpen(true);
  };
  const cancel = () => { setForm(EMPTY); setEditRow(null); setErr(""); setOpen(false); };

  const save = async () => {
    if (!form.monto) { setErr("El monto es obligatorio"); return; }
    setLoading(true); setErr("");
    try {
      const payload = {
        monto:        parseFloat(form.monto),
        siniva:       form.siniva       ? parseFloat(form.siniva)  : null,
        coniva:       form.coniva       ? parseFloat(form.coniva)  : null,
        tipo_gasto:   form.tipo_gasto   || null,
        estatus_pago: form.estatus_pago || null,
        fecha:        form.fecha        || null,
        viaje_id:     form.viaje_id     || null,
        operador:     form.operador     || null,
        concepto:     form.concepto     || null,
        notas:        form.notas        || null,
      };
      if (isEdit) {
        const { error } = await sb.from("gastos").update(payload).eq("id", editRow.id);
        if (error) throw error;
      } else {
        const { error } = await sb.from("gastos").insert(payload);
        if (error) throw error;
      }
      await reload();
      cancel();
    } catch (e) {
      setErr(e.message || "Error al guardar");
    } finally {
      setLoading(false);
    }
  };

  const remove = async (r) => {
    if (!window.confirm("¿Eliminar este gasto?")) return;
    try {
      const { error } = await sb.from("gastos").delete().eq("id", r.id);
      if (error) throw error;
      await reload();
    } catch (e) { alert(e.message); }
  };

  const [filters, setFilters] = useState({});
  const [fechaSort, setFechaSort] = useState("desc");
  const rows    = useMemo(() => {
    let d = (data || []).filter(r => {
      if (foco) return foco.ids.includes(r.id);
      if (!inRange(r.fecha, desde, hasta)) return false;
      if (filters.tipo_gasto   && r.tipo_gasto   !== filters.tipo_gasto)   return false;
      if (filters.estatus_pago && r.estatus_pago !== filters.estatus_pago) return false;
      if (filters.operador     && !(r.operador || "").toLowerCase().includes(filters.operador.toLowerCase())) return false;
      return true;
    });
    d = [...d].sort((a, b) => {
      if (!a.fecha && !b.fecha) return (b.created_at || "").localeCompare(a.created_at || "");
      if (!a.fecha) return fechaSort === "desc" ? -1 : 1;
      if (!b.fecha) return fechaSort === "desc" ? 1 : -1;
      const cmp = fechaSort === "asc" ? a.fecha.localeCompare(b.fecha) : b.fecha.localeCompare(a.fecha);
      if (cmp !== 0) return cmp;
      return (b.created_at || "").localeCompare(a.created_at || "");
    });
    return d;
  }, [data, desde, hasta, filters, fechaSort, foco]);
  const rutaSel = form.viaje_id ? (rutas || []).find(r => r.id === form.viaje_id) : null;

  // Contadores
  const pagados   = rows.filter(r => r.estatus_pago === "Pagado").length;
  const porPagar  = rows.filter(r => r.estatus_pago === "Por pagar" || !r.estatus_pago).length;
  const totalMonto = rows.reduce((s, r) => s + parseFloat(r.monto || 0), 0);

  return (
    <div>
      <FocoBanner foco={foco} n={rows.length} onQuitar={onQuitarFoco} />
      <FilterBar filters={filters} setFilters={setFilters} options={[
        { key: "tipo_gasto",   label: "Tipo",     type: "select", choices: ["Nómina","Combustible","Impuesto","Gasolina","Estacionamiento","Caseta","Mantenimiento","Llantas","Otro"] },
        { key: "estatus_pago", label: "Estatus",  type: "select", choices: ["Pagado","Por pagar","En revisión"] },
        { key: "operador",     label: "Operador", type: "text" },
      ]} />
      {rows.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0,1fr))", gap: 10, marginBottom: 16 }}>
          <MiniKpi label="Total gastos"  value={fmt(totalMonto)} sub={`${rows.length} registros`} />
          <MiniKpi label="Pagados"       value={pagados}         sub="gastos"    color={C.green} />
          <MiniKpi label="Por pagar"     value={porPagar}        sub="gastos"    color="#B45309" />
        </div>
      )}
      <FormPanel visible={open} title={isEdit ? "Editar gasto" : "Nuevo gasto"} isEdit={isEdit}>
        <ErrBanner msg={err} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="Monto total">
            <Input type="number" placeholder="0.00" value={form.monto} onChange={e => set("monto", e.target.value)} />
          </Field>
          <Field label="Fecha">
            <Input type="date" value={form.fecha} onChange={e => set("fecha", e.target.value)} />
          </Field>
          <Field label="Concepto">
            <Input placeholder="Ej. Carga de diésel" value={form.concepto} onChange={e => set("concepto", e.target.value)} />
          </Field>
          <Field label="Tipo de gasto">
            <Select value={form.tipo_gasto} onChange={v => set("tipo_gasto", v)}
              options={["Nómina", "Combustible", "Impuesto", "Gasolina", "Estacionamiento", "Caseta", "Mantenimiento", "Llantas", "Otro", GASTO_PRESTAMO_OTORGADO, GASTO_PAGO_PRESTAMO]}
              placeholder="Seleccionar tipo..." />
            {form.tipo_gasto === GASTO_PRESTAMO_OTORGADO && (
              <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>No es gasto: queda como dinero por recuperar. Cuando te lo regresen, captura el abono con este mismo tipo y monto negativo.</div>
            )}
            {form.tipo_gasto === GASTO_PAGO_PRESTAMO && (
              <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>No es gasto de operación: el interés se toma del módulo Préstamos.</div>
            )}
          </Field>
          <Field label="Estatus de pago" span2>
            <Select value={form.estatus_pago} onChange={v => set("estatus_pago", v)}
              options={["Pagado", "Por pagar", "En revisión"]}
              placeholder="Seleccionar estatus..." />
          </Field>

          <Field label="Operador" span2>
            {operadorOpts.length === 0
              ? <EmptyHint msg="No hay operadores registrados." />
              : <Select value={form.operador} onChange={v => set("operador", v)}
                  options={operadorOpts} placeholder="Seleccionar operador..." />}
          </Field>

          <Field label="Viaje / Ruta — filtrado por fecha" span2>
            {!form.fecha
              ? <EmptyHint msg="Selecciona una fecha primero para ver los viajes disponibles." />
              : rutasDelDia.length === 0
                ? <EmptyHint msg={`No hay rutas registradas para el ${form.fecha}.`} />
                : <Select value={form.viaje_id} onChange={selRuta}
                    options={rutasDelDia.map(r => r.id)}
                    placeholder="Seleccionar viaje (opcional)..." />}
          </Field>

          {rutaSel && (
            <GreenBanner>
              <span style={{ fontWeight: 600 }}>Viaje:</span>
              <IdBadge id={rutaSel.id} />
              <span>Cliente: <strong>{rutaSel.cliente_id || "—"}</strong></span>
              <span>·</span>
              <span>Unidad: <strong>{rutaSel.unidad_id || "—"}</strong></span>
            </GreenBanner>
          )}

          <Field label="Notas" span2>
            <Input placeholder="Observaciones opcionales" value={form.notas} onChange={e => set("notas", e.target.value)} />
          </Field>
        </div>
        <BtnRow onCancel={cancel} onSave={save} isEdit={isEdit} loading={loading} />
      </FormPanel>

      {!open && <AddBtn onClick={openNew} label="+ Nuevo gasto" />}

      <div style={tablaWrap}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th onClick={() => setFechaSort(s => s === "asc" ? "desc" : "asc")} style={thOrden}>Fecha {fechaSort === "asc" ? "↑" : "↓"}</th>
              <Th>Concepto</Th><Th>Monto</Th>
              <Th>Tipo</Th><Th>Estatus</Th><Th>Operador</Th><Th>Viaje</Th><Th>Acciones</Th>
            </tr>
          </thead>
          <tbody>
            {data === null ? <Loading /> :
             rows.length === 0 ? <EmptyRow cols={8} msg="Sin gastos en este período" /> :
             rows.map(r => (
               <tr key={r.id} style={{ background: "#FFFFFF" }}
                 onMouseEnter={e => e.currentTarget.style.background = "#FAFCFA"}
                 onMouseLeave={e => e.currentTarget.style.background = "#FFFFFF"}>
                 <Td>{r.fecha || "—"}</Td>
                 <Td>{r.concepto || "—"}</Td>
                 <Td bold>{fmt(r.monto)}</Td>
                 <Td><Chip label={r.tipo_gasto} /></Td>
                 <Td><Chip label={r.estatus_pago || "Por pagar"} /></Td>
                 <Td>{r.operador || "—"}</Td>
                 <Td><IdBadge id={r.viaje_id} /></Td>
                 <RowActions onEdit={() => openEdit(r)} onDelete={() => remove(r)} />
               </tr>
             ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── MÓDULO PRÉSTAMOS ─────────────────────────────────────────────────────
function ModPrestamos({ data, reload }) {
  const EMPTY = { concepto: "", monto_recibido: "", fecha_recepcion: "", monto_pago: "", fecha_pago: "", estatus: "Activo", notas: "" };
  const [open, setOpen]       = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [form, setForm]       = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [err, setErr]         = useState("");

  function openNew() { setForm(EMPTY); setEditRow(null); setOpen(true); setErr(""); }
  function openEdit(r) {
    setForm({ concepto: r.concepto || "", monto_recibido: r.monto_recibido ?? "", fecha_recepcion: r.fecha_recepcion || "", monto_pago: r.monto_pago ?? "", fecha_pago: r.fecha_pago || "", estatus: r.estatus || "Activo", notas: r.notas || "" });
    setEditRow(r); setOpen(true); setErr("");
  }

  async function save() {
    if (!form.monto_recibido || !form.fecha_recepcion) return setErr("Monto recibido y fecha de recepción son requeridos.");
    setLoading(true);
    const payload = {
      concepto: form.concepto || null,
      monto_recibido: parseFloat(form.monto_recibido),
      fecha_recepcion: form.fecha_recepcion,
      monto_pago: form.monto_pago ? parseFloat(form.monto_pago) : null,
      fecha_pago: form.fecha_pago || null,
      estatus: form.estatus || "Activo",
      notas: form.notas || null,
    };
    const { error } = editRow
      ? await sb.from("prestamos").update(payload).eq("id", editRow.id)
      : await sb.from("prestamos").insert(payload);
    setLoading(false);
    if (error) return setErr(error.message);
    reload(); setOpen(false);
  }

  async function del(r) {
    if (!confirm(`¿Eliminar préstamo "${r.concepto || r.id}"?`)) return;
    await sb.from("prestamos").delete().eq("id", r.id);
    reload();
  }

  const rows = data || [];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <span style={{ fontSize: 13, color: C.muted }}>{rows.length} registro{rows.length !== 1 ? "s" : ""}</span>
        <button onClick={openNew} style={{ background: C.greenStrong, color: "#fff", border: "none", borderRadius: 10, padding: "8px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
          + Nuevo préstamo
        </button>
      </div>

      {open && (
        <div style={{ background: "#F0FAF0", border: "1px solid #E6F2EA", borderRadius: 14, padding: 20, marginBottom: 20 }}>
          <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 14, color: C.text }}>
            {editRow ? "Editar préstamo" : "Nuevo préstamo"}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10, marginBottom: 12 }}>
            <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, color: C.muted }}>
              Concepto
              <input style={inputStyle} value={form.concepto} onChange={e => setForm(f => ({ ...f, concepto: e.target.value }))} placeholder="Ej. Préstamo BBVA" />
            </label>
            <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, color: C.muted }}>
              Monto recibido *
              <input type="number" style={inputStyle} value={form.monto_recibido} onChange={e => setForm(f => ({ ...f, monto_recibido: e.target.value }))} placeholder="200000" />
            </label>
            <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, color: C.muted }}>
              Fecha recepción *
              <input type="date" style={inputStyle} value={form.fecha_recepcion} onChange={e => setForm(f => ({ ...f, fecha_recepcion: e.target.value }))} />
            </label>
            <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, color: C.muted }}>
              Monto a pagar
              <input type="number" style={inputStyle} value={form.monto_pago} onChange={e => setForm(f => ({ ...f, monto_pago: e.target.value }))} placeholder="230000" />
            </label>
            <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, color: C.muted }}>
              Fecha de pago
              <input type="date" style={inputStyle} value={form.fecha_pago} onChange={e => setForm(f => ({ ...f, fecha_pago: e.target.value }))} />
            </label>
            <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, color: C.muted }}>
              Estatus
              <select style={selectStyle} value={form.estatus} onChange={e => setForm(f => ({ ...f, estatus: e.target.value }))}>
                <option value="Activo">Activo</option>
                <option value="Pagado">Pagado</option>
                <option value="Cancelado">Cancelado</option>
              </select>
            </label>
          </div>
          <label style={{ display: "flex", flexDirection: "column", gap: 4, fontSize: 12, color: C.muted, marginBottom: 12 }}>
            Notas
            <input style={inputStyle} value={form.notas} onChange={e => setForm(f => ({ ...f, notas: e.target.value }))} placeholder="Detalles adicionales..." />
          </label>
          {err && <div style={{ color: "#C62828", fontSize: 12, marginBottom: 10 }}>{err}</div>}
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={save} disabled={loading} style={{ background: C.greenStrong, color: "#fff", border: "none", borderRadius: 8, padding: "8px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              {loading ? "Guardando…" : "Guardar"}
            </button>
            <button onClick={() => setOpen(false)} style={{ background: "#fff", border: "1px solid #E3E8E5", borderRadius: 8, padding: "8px 16px", fontSize: 13, cursor: "pointer", color: C.muted }}>
              Cancelar
            </button>
          </div>
        </div>
      )}

      <div style={tablaWrap}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr style={{ background: "#F7F9F8" }}>
              {["Concepto", "Recibido", "Fecha recepción", "A pagar", "Fecha pago", "Estatus", "Notas", ""].map(h => (
                <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontSize: 12, fontWeight: 500, color: C.muted, background: C.head, borderBottom: `1px solid ${C.border}`, whiteSpace: "nowrap" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr><td colSpan={8} style={{ padding: 24, textAlign: "center", color: C.muted, fontSize: 13 }}>Sin registros</td></tr>
            ) : rows.map(r => (
              <tr key={r.id} style={{ borderBottom: "1px solid #EEF1EF" }}>
                <td style={{ padding: "9px 12px", fontWeight: 600 }}>{r.concepto || "—"}</td>
                <td style={{ padding: "9px 12px", color: "#1D6F42", fontWeight: 600 }}>{r.monto_recibido != null ? fmt(r.monto_recibido) : "—"}</td>
                <td style={{ padding: "9px 12px", color: C.muted, fontSize: 12 }}>{r.fecha_recepcion || "—"}</td>
                <td style={{ padding: "9px 12px", color: "#C62828", fontWeight: 600 }}>{r.monto_pago != null ? fmt(r.monto_pago) : "—"}</td>
                <td style={{ padding: "9px 12px", color: C.muted, fontSize: 12 }}>{r.fecha_pago || "—"}</td>
                <td style={{ padding: "9px 12px" }}><Chip label={r.estatus} /></td>
                <td style={{ padding: "9px 12px", color: C.muted, fontSize: 12, maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.notas || "—"}</td>
                <td style={{ padding: "9px 12px" }}>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button onClick={() => openEdit(r)} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 6, border: "1px solid #E3E8E5", background: "#fff", cursor: "pointer", color: C.text }}>Editar</button>
                    <button onClick={() => del(r)} style={{ fontSize: 11, padding: "3px 10px", borderRadius: 6, border: "1px solid #FECACA", background: "#FEF2F2", cursor: "pointer", color: "#C62828" }}>Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── MÓDULO INGRESOS ──────────────────────────────────────────────────────
function ModIngresos({ data, reload, desde, hasta, foco, onQuitarFoco }) {
  const EMPTY = { factura: "", periodo: "", siniva: "", coniva: "", monto_cobrado: "", fcarga: "", fvence: "", estatus: "", notas: "", nar: "", fecha_pago: "", pdf_url: "", xml_url: "", tipo: "Factura", factura_ref: "", mes_corte: "" };
  // El campo mes_corte existe solo después de correr supabase/ingresos_mes_corte.sql
  const tieneMesCorte = (data || []).some(r => "mes_corte" in r);
  const [open, setOpen]       = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [form, setForm]       = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [err, setErr]         = useState("");
  const [pdfFile, setPdfFile] = useState(null);
  const [xmlFile, setXmlFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [pagoModal, setPagoModal] = useState({ open: false, onConfirm: null });
  const isEdit = !!editRow;

  const openPagoModal = (onConfirm) => setPagoModal({ open: true, onConfirm });
  const closePagoModal = () => setPagoModal({ open: false, onConfirm: null });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const openNew  = () => { setForm(EMPTY); setEditRow(null); setErr(""); setPdfFile(null); setXmlFile(null); setOpen(true); };
  const openEdit = (r) => { setForm({ factura: r.factura, periodo: r.periodo || "", siniva: r.siniva?.toString() || "", coniva: r.coniva?.toString() || "", monto_cobrado: r.monto_cobrado != null ? r.monto_cobrado.toString() : "", fcarga: r.fcarga || "", fvence: r.fvence || "", estatus: r.estatus || "", notas: r.notas || "", nar: r.nar?.toString() || "", fecha_pago: r.fecha_pago || "", pdf_url: r.pdf_url || "", xml_url: r.xml_url || "", tipo: r.tipo || "Factura", factura_ref: r.factura_ref || "", mes_corte: r.mes_corte || "" }); setEditRow(r); setErr(""); setPdfFile(null); setXmlFile(null); setOpen(true); };
  const cancel   = () => { setForm(EMPTY); setEditRow(null); setErr(""); setPdfFile(null); setXmlFile(null); setOpen(false); };

  const save = async () => {
    if (!form.factura || !form.siniva) { setErr("Factura y monto son obligatorios"); return; }
    setLoading(true); setErr("");
    try {
      setUploading(true);
      const slug = form.factura.replace(/[^a-zA-Z0-9]/g, "_");
      let pdf_url = form.pdf_url || null;
      if (pdfFile) {
        const ppath = `${Date.now()}_${slug}.pdf`;
        const { error: upErr } = await sb.storage.from("facturas-pdf").upload(ppath, pdfFile, { upsert: true });
        if (upErr) throw upErr;
        pdf_url = sb.storage.from("facturas-pdf").getPublicUrl(ppath).data.publicUrl;
      }
      let xml_url = form.xml_url || null;
      if (xmlFile) {
        const xpath = `${Date.now()}_${slug}.xml`;
        const { error: xErr } = await sb.storage.from("facturas-pdf").upload(xpath, xmlFile, { upsert: true });
        if (xErr) throw xErr;
        xml_url = sb.storage.from("facturas-pdf").getPublicUrl(xpath).data.publicUrl;
      }
      setUploading(false);
      const coniva = form.coniva !== "" && form.coniva != null ? parseFloat(form.coniva) : null;
      const monto_cobrado = form.monto_cobrado !== "" && form.monto_cobrado != null ? parseFloat(form.monto_cobrado) : null;
      const nar = form.nar !== "" && form.nar != null ? parseFloat(form.nar) : null;
      const payload = {
        factura: form.factura,
        periodo: form.periodo || null,
        siniva: parseFloat(form.siniva),
        coniva,
        monto_cobrado,
        fcarga: form.fcarga || null,
        fvence: form.fvence || null,
        estatus: form.estatus || "Pendiente",
        notas: form.notas || null,
        nar,
        fecha_pago: form.fecha_pago || null,
        pdf_url,
        xml_url,
        tipo: form.tipo || "Factura",
        factura_ref: form.tipo === "NC" ? (form.factura_ref || null) : null,
      };
      if (tieneMesCorte) payload.mes_corte = form.mes_corte || sugerirCorte(payload);
      Object.keys(payload).forEach(key => {
        if (payload[key] === null || payload[key] === undefined) delete payload[key];
      });
      if (isEdit) {
        const { error } = await sb.from("ingresos").update(payload).eq("id", editRow.id);
        if (error) throw error;
      } else {
        const { error } = await sb.from("ingresos").insert(payload);
        if (error) throw error;
      }
      await reload();
      cancel();
    } catch (e) {
      setUploading(false);
      setErr(e.message || "Error al guardar");
    } finally {
      setLoading(false);
    }
  };

  const remove = async (r) => {
    if (!window.confirm(`¿Eliminar factura ${r.factura}?`)) return;
    try {
      const { error } = await sb.from("ingresos").delete().eq("id", r.id);
      if (error) throw error;
      await reload();
    } catch (e) { alert(e.message); }
  };

  const [filters, setFilters] = useState({});
  const [fechaSort, setFechaSort] = useState("desc");

  const rows = useMemo(() => {
    let d = (data || []).filter(r => foco ? foco.ids.includes(r.id) : inRange(r.fcarga, desde, hasta));
    if (filters.estatus) d = d.filter(r => r.estatus === filters.estatus);
    if (filters.tipo)    d = d.filter(r => (r.tipo || "Factura") === filters.tipo);
    if (filters.factura) d = d.filter(r => (r.factura || "").toLowerCase().includes((filters.factura || "").toLowerCase()));
    d = [...d].sort((a, b) => fechaSort === "asc"
      ? (a.fcarga || "").localeCompare(b.fcarga || "")
      : (b.fcarga || "").localeCompare(a.fcarga || ""));
    return d;
  }, [data, desde, hasta, filters, fechaSort, foco]);

  return (
    <div>
      <FocoBanner foco={foco} n={rows.length} onQuitar={onQuitarFoco} />
      <FilterBar
        filters={filters}
        setFilters={setFilters}
        options={[
          { key: "estatus", label: "Estatus", type: "select", choices: ["Pagado", "Activo", "Pendiente", "Vencido", "Cancelado"] },
          { key: "tipo",    label: "Tipo",    type: "select", choices: ["Factura", "NC"] },
          { key: "factura", label: "Factura", type: "text" },
        ]}
      />
      <FormPanel visible={open} title={isEdit ? "Editar ingreso" : "Nuevo ingreso"} isEdit={isEdit}>
        <ErrBanner msg={err} />
        {/* Tipo toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 14 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: C.muted, textTransform: "uppercase", letterSpacing: "0.06em" }}>Tipo:</span>
          {["Factura", "NC"].map(t => (
            <button key={t} onClick={() => set("tipo", t)} style={{
              padding: "5px 16px", borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: "pointer",
              border: form.tipo === t ? "none" : "1.5px solid #E3E8E5",
              background: form.tipo === t ? (t === "Factura" ? "#1D6F42" : "#B45309") : "#F3F5F4",
              color: form.tipo === t ? "#fff" : C.muted,
              transition: "all 0.15s",
            }}>{t === "NC" ? "NC — Nota de Crédito" : "Factura"}</button>
          ))}
          {form.tipo === "NC" && (
            <span style={{ fontSize: 11, color: "#B45309", background: "#FEF3C7", border: "1px solid #FCD34D", borderRadius: 8, padding: "3px 10px", fontWeight: 600 }}>
              Esta NC restará del total de ingresos
            </span>
          )}
        </div>
        {/* Ligado a factura — solo para NC */}
        {form.tipo === "NC" && (
          <div style={{ marginBottom: 14, padding: "12px 14px", background: "#FFF7ED", border: "1.5px solid #FCD34D", borderRadius: 12 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#92400E", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
              Factura relacionada
            </div>
            <select
              value={form.factura_ref}
              onChange={e => set("factura_ref", e.target.value)}
              style={{
                width: "100%", padding: "8px 12px", borderRadius: 10, fontSize: 13,
                border: `1.5px solid ${form.factura_ref ? "#F59E0B" : "#E3E8E5"}`,
                background: "#fff", color: form.factura_ref ? C.text : C.muted,
                fontFamily: "inherit", outline: "none", cursor: "pointer",
              }}
            >
              <option value="">— Sin ligar (opcional) —</option>
              {(data || [])
                .filter(r => r.tipo !== "NC" && r.id !== editRow?.id)
                .sort((a, b) => (b.fcarga || "").localeCompare(a.fcarga || ""))
                .map(r => (
                  <option key={r.id} value={r.factura}>
                    {r.factura}{r.periodo ? ` · ${r.periodo}` : ""}{r.coniva ? ` · ${fmt(r.coniva)}` : ""}
                  </option>
                ))
              }
            </select>
            {form.factura_ref && (
              <div style={{ marginTop: 6, fontSize: 11, color: "#92400E" }}>
                Esta NC se aplicará sobre: <strong>{form.factura_ref}</strong>
              </div>
            )}
          </div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label={form.tipo === "NC" ? "Folio NC" : "Factura"}><Input placeholder={form.tipo === "NC" ? "NC-2025-001" : "FAC-2025-001"} value={form.factura} onChange={e => set("factura", e.target.value)} /></Field>
          <Field label="Período"><Input placeholder="Feb 2025" value={form.periodo} onChange={e => set("periodo", e.target.value)} /></Field>
          {tieneMesCorte && (() => {
            const sugerido = sugerirCorte(form);
            const hoyC = corteDeFecha(new Date().toISOString().slice(0, 10));
            const cortes = [...new Set([form.mes_corte, ...Array.from({ length: 24 }, (_, i) => corteMover(hoyC, 1 - i))])]
              .filter(c => c && c !== CORTE_NOTA).sort().reverse();
            return (
              <Field label="Mes de corte (26 al 25)" span2>
                <select value={form.mes_corte} onChange={e => set("mes_corte", e.target.value)} style={{ ...selectStyle, color: C.text }}>
                  <option value="">
                    {!sugerido ? "Automático (captura la fecha de carga)"
                      : sugerido === CORTE_NOTA ? "Automático: solo nota (no lleva IVA)"
                      : `Automático: ${nombreCorte(sugerido)} (${rangoCorte(sugerido)})`}
                  </option>
                  {cortes.map(c => <option key={c} value={c}>{nombreCorte(c)} ({rangoCorte(c)})</option>)}
                  <option value={CORTE_NOTA}>No es ingreso de operación (solo nota)</option>
                </select>
              </Field>
            );
          })()}
          <Field label="Monto sin IVA"><Input type="number" placeholder="0.00" value={form.siniva} onChange={e => set("siniva", e.target.value)} /></Field>
          <Field label="Monto con IVA"><Input type="number" placeholder="0.00" value={form.coniva} onChange={e => set("coniva", e.target.value)} /></Field>
          <Field label="Fecha de carga"><Input type="date" value={form.fcarga} onChange={e => set("fcarga", e.target.value)} /></Field>
          <Field label="Fecha de vencimiento"><Input type="date" value={form.fvence} onChange={e => set("fvence", e.target.value)} /></Field>
          <Field label="Estatus" span2>
            <Select value={form.estatus} onChange={v => set("estatus", v)} options={["Pagado", "Activo", "Pendiente", "Vencido", "Cancelado"]} placeholder="Seleccionar estatus..." />
          </Field>
          <Field label="NAR">
            <Input type="number" placeholder="0" value={form.nar} onChange={e => set("nar", e.target.value)} />
          </Field>
          <Field label="Notas" span2>
            <Textarea placeholder="Observaciones adicionales..." value={form.notas} onChange={e => set("notas", e.target.value)} />
          </Field>
          <Field label="Archivos" span2>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {/* PDF */}
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: C.muted, width: 32 }}>PDF</span>
                <label style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 10, cursor: "pointer", background: pdfFile ? "#DCFCE7" : "#F3F5F4", border: `1.5px solid ${pdfFile ? "#86EFAC" : "#E3E8E5"}`, fontSize: 13, fontWeight: 600, color: pdfFile ? "#15803D" : C.text }}>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 1v9M5 4l3-3 3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 11v1a2 2 0 002 2h8a2 2 0 002-2v-1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
                  Cargar archivos
                  <input type="file" accept="application/pdf" onChange={e => setPdfFile(e.target.files[0] || null)} style={{ display: "none" }} />
                </label>
                {pdfFile ? (
                  <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", background: "#F0FDF4", border: "1px solid #86EFAC", borderRadius: 8 }}>
                    <span style={{ fontSize: 12, color: "#15803D", fontWeight: 500, maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{pdfFile.name}</span>
                    <button onClick={() => setPdfFile(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "#B91C1C", fontSize: 14, lineHeight: 1, padding: 0 }}>✕</button>
                  </div>
                ) : form.pdf_url ? (
                  <a href={form.pdf_url} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: "#2563EB", fontWeight: 600, textDecoration: "none", padding: "5px 10px", background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 8 }}>Ver PDF</a>
                ) : null}
              </div>
              {/* XML */}
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 11, fontWeight: 600, color: C.muted, width: 32 }}>XML</span>
                <label style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "7px 14px", borderRadius: 10, cursor: "pointer", background: xmlFile ? "#DCFCE7" : "#F3F5F4", border: `1.5px solid ${xmlFile ? "#86EFAC" : "#E3E8E5"}`, fontSize: 13, fontWeight: 600, color: xmlFile ? "#15803D" : C.text }}>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 1v9M5 4l3-3 3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 11v1a2 2 0 002 2h8a2 2 0 002-2v-1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
                  Cargar archivos
                  <input type="file" accept=".xml,text/xml,application/xml" onChange={e => setXmlFile(e.target.files[0] || null)} style={{ display: "none" }} />
                </label>
                {xmlFile ? (
                  <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 10px", background: "#F0FDF4", border: "1px solid #86EFAC", borderRadius: 8 }}>
                    <span style={{ fontSize: 12, color: "#15803D", fontWeight: 500, maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{xmlFile.name}</span>
                    <button onClick={() => setXmlFile(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "#B91C1C", fontSize: 14, lineHeight: 1, padding: 0 }}>✕</button>
                  </div>
                ) : form.xml_url ? (
                  <a href={form.xml_url} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: "#2563EB", fontWeight: 600, textDecoration: "none", padding: "5px 10px", background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 8 }}>Ver XML</a>
                ) : null}
              </div>
              {uploading && <span style={{ fontSize: 12, color: C.muted }}>Subiendo archivos…</span>}
            </div>
          </Field>
          {/* Pagado checkbox */}
          <div style={{ gridColumn: "span 2", display: "flex", alignItems: "center", gap: 12, padding: "10px 14px", background: form.estatus === "Pagado" ? "#DCFCE7" : "#F9FAFB", borderRadius: 10, border: `1px solid ${form.estatus === "Pagado" ? "#86EFAC" : "#E3E8E5"}` }}>
            <input
              type="checkbox"
              id="chk-pagado"
              checked={form.estatus === "Pagado"}
              onChange={e => {
                if (e.target.checked) {
                  openPagoModal(fecha => {
                    setForm(f => ({ ...f, estatus: "Pagado", fecha_pago: fecha }));
                    closePagoModal();
                  });
                } else {
                  setForm(f => ({ ...f, estatus: "Pendiente", fecha_pago: "" }));
                }
              }}
              style={{ width: 18, height: 18, cursor: "pointer", accentColor: "#16A34A" }}
            />
            <label htmlFor="chk-pagado" style={{ fontSize: 13, fontWeight: 600, cursor: "pointer", color: form.estatus === "Pagado" ? "#15803D" : C.muted, userSelect: "none" }}>
              {form.estatus === "Pagado" ? `✓ Pagado${form.fecha_pago ? " — " + form.fecha_pago : ""}` : "Marcar como pagado"}
            </label>
          </div>
          {/* Monto cobrado real (para pagos parciales o incompletos) */}
          {(form.estatus === "Pagado" || form.estatus === "Pendiente" || form.estatus === "Vencido") && (() => {
            const total = parseFloat(form.coniva || 0);
            const cobrado = form.monto_cobrado !== "" && form.monto_cobrado != null ? parseFloat(form.monto_cobrado) : null;
            const efectivo = cobrado ?? total;
            const diff = total - efectivo;
            const esParcial = cobrado != null && diff > 0.01;
            const esCompleto = cobrado == null || Math.abs(diff) < 0.01;
            return (
              <div style={{ gridColumn: "span 2", padding: "12px 14px", background: esParcial ? "#FFF7ED" : "#F9FAFB", borderRadius: 10, border: `1.5px solid ${esParcial ? "#FCD34D" : "#E3E8E5"}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: esParcial ? "#92400E" : C.text, textTransform: "uppercase", letterSpacing: "0.04em" }}>
                    Monto cobrado real
                  </span>
                  {esParcial && (
                    <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 10, background: "#F59E0B", color: "#FFFFFF" }}>PAGO PARCIAL</span>
                  )}
                  {esCompleto && form.estatus === "Pagado" && (
                    <span style={{ fontSize: 10, fontWeight: 600, padding: "2px 8px", borderRadius: 10, background: "#16A34A", color: "#FFFFFF" }}>COMPLETO</span>
                  )}
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: 10, alignItems: "end" }}>
                  <div>
                    <div style={{ fontSize: 10, color: C.muted, marginBottom: 4 }}>Lo que entró al banco</div>
                    <Input type="number" step="0.01" placeholder={total ? total.toFixed(2) : "0.00"} value={form.monto_cobrado} onChange={e => set("monto_cobrado", e.target.value)} />
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: C.muted, marginBottom: 4 }}>Total facturado (con IVA)</div>
                    <div style={{ padding: "8px 12px", background: "#F3F5F4", borderRadius: 8, fontSize: 13, fontWeight: 600, color: C.text }}>{fmt(total)}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 10, color: C.muted, marginBottom: 4 }}>{esParcial ? "Falta por cobrar" : "Diferencia"}</div>
                    <div style={{ padding: "8px 12px", background: esParcial ? "#FEF3C7" : "#F3F5F4", borderRadius: 8, fontSize: 13, fontWeight: 600, color: esParcial ? "#B45309" : C.muted }}>
                      {esParcial ? fmt(diff) : "—"}
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: 11, color: C.muted, marginTop: 8, lineHeight: 1.5 }}>
                  Déjalo vacío si la factura se pagó completa. Llénalo sólo si el cliente pagó parcial o un monto distinto al facturado.
                </div>
              </div>
            );
          })()}
        </div>
        <BtnRow onCancel={cancel} onSave={save} isEdit={isEdit} loading={loading} />
      </FormPanel>

      {!open && <AddBtn onClick={openNew} label="+ Nuevo ingreso" />}

      <PagoModal open={pagoModal.open} onConfirm={pagoModal.onConfirm} onCancel={closePagoModal} />

      <div style={tablaWrap}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr><Th>Pagado</Th><Th>Tipo</Th><Th>Factura / NC</Th><Th>Período</Th><Th>NAR</Th><Th>Sin IVA</Th><Th>Con IVA</Th><th onClick={() => setFechaSort(s => s === "asc" ? "desc" : "asc")} style={thOrden}>F. Carga {fechaSort === "asc" ? "↑" : "↓"}</th><Th>F. Pago</Th><Th>Estatus</Th><Th>PDF</Th><Th>Acciones</Th></tr></thead>
          <tbody>
            {data === null ? <Loading /> :
             rows.length === 0 ? <EmptyRow cols={12} msg="Sin facturas en este período" /> :
             rows.map(r => (
               <tr key={r.id} style={{ background: r.estatus === "Pagado" ? "#F0FDF4" : "#FFFFFF" }}
                 onMouseEnter={e => e.currentTarget.style.background = r.estatus === "Pagado" ? "#DCFCE7" : "#FAFCFA"}
                 onMouseLeave={e => e.currentTarget.style.background = r.estatus === "Pagado" ? "#F0FDF4" : "#FFFFFF"}>
                 <td style={{ padding: "8px 12px", borderBottom: `1px solid ${C.borderSoft}`, textAlign: "center" }}>
                   <input type="checkbox" checked={r.estatus === "Pagado"} onChange={async e => {
                     if (e.target.checked) {
                       openPagoModal(async fecha => {
                         await sb.from("ingresos").update({ estatus: "Pagado", fecha_pago: fecha }).eq("id", r.id);
                         closePagoModal();
                         reload();
                       });
                     } else {
                       await sb.from("ingresos").update({ estatus: "Pendiente", fecha_pago: null }).eq("id", r.id);
                       reload();
                     }
                   }} style={{ width: 16, height: 16, cursor: "pointer", accentColor: "#16A34A" }} />
                 </td>
                 <td style={{ padding: "10px 12px", borderBottom: `1px solid ${C.borderSoft}` }}>
                   {r.tipo === "NC"
                     ? <span style={{ display: "inline-block", padding: "1px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600, letterSpacing: "0.03em", background: TONOS.aviso.bg, color: TONOS.aviso.color }}>NC</span>
                     : <span style={{ display: "inline-block", padding: "1px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600, letterSpacing: "0.03em", background: TONOS.neutro.bg, color: C.text2 }}>FAC</span>}
                 </td>
                 <td style={{ padding: "10px 12px", borderBottom: `1px solid ${C.borderSoft}`, fontWeight: 500, fontSize: 12, fontFamily: MONO, color: C.text2, maxWidth: 220, wordBreak: "break-all" }}>
                   {r.factura}
                   {r.tipo === "NC" && r.factura_ref && (
                     <div style={{ fontSize: 10, fontWeight: 500, color: "#92400E", marginTop: 2 }}>
                       ↳ ref: {r.factura_ref}
                     </div>
                   )}
                 </td>
                 <Td>{r.periodo || "—"}</Td>
                 <Td>{r.nar || "—"}</Td>
                 <Td>{fmt(r.siniva)}</Td>
                 <Td>{fmt(r.coniva)}</Td>
                 <Td>{r.fcarga || "—"}</Td>
                 <Td>{r.fecha_pago ? <span style={{ color: C.green, fontWeight: 500, whiteSpace: "nowrap" }}>{r.fecha_pago}</span> : <span style={{ color: C.faint }}>—</span>}</Td>
                 <Td><Chip label={r.estatus || "Pendiente"} /></Td>
                 <td style={{ padding: "8px 12px", borderBottom: `1px solid ${C.borderSoft}`, textAlign: "center" }}>
                   <div style={{ display: "flex", gap: 6, justifyContent: "center" }}>
                     {r.pdf_url
                       ? <a href={r.pdf_url} target="_blank" rel="noreferrer" title="Ver PDF" style={{ fontSize: 11, fontWeight: 600, color: "#DC2626", textDecoration: "none", padding: "2px 7px", background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 6 }}>PDF</a>
                       : <span style={{ fontSize: 11, color: "#D1D5DB" }}>PDF</span>}
                     {r.xml_url
                       ? <a href={r.xml_url} target="_blank" rel="noreferrer" title="Ver XML" style={{ fontSize: 11, fontWeight: 600, color: "#2563EB", textDecoration: "none", padding: "2px 7px", background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 6 }}>XML</a>
                       : <span style={{ fontSize: 11, color: "#D1D5DB" }}>XML</span>}
                   </div>
                 </td>
                 <RowActions onEdit={() => openEdit(r)} onDelete={() => remove(r)} />
               </tr>
             ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── MÓDULO CLIENTES ──────────────────────────────────────────────────────
// Cada cliente tiene datos básicos + tarifas por tipo de unidad
const TIPOS_UNIDAD = ["Moto", "Sedán", "Small Van", "Van", "Large Van", "Otro"];

function ModClientes({ data, reload }) {
  const EMPTY = {
    nombre: "", rfc: "", telefono: "", direccion: "",
    // tarifas por tipo de unidad — clave = tipo, valor = monto string
    tarifas: {},
  };
  const [open, setOpen]       = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [form, setForm]       = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [err, setErr]         = useState("");
  const isEdit = !!editRow;

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const setTarifa = (tipo, val) => setForm(f => ({ ...f, tarifas: { ...f.tarifas, [tipo]: val } }));

  const openNew  = () => { setForm(EMPTY); setEditRow(null); setErr(""); setOpen(true); };
  const openEdit = (r) => {
    setForm({
      nombre:    r.nombre    || "",
      rfc:       r.rfc       || "",
      telefono:  r.telefono  || "",
      direccion: r.direccion || "",
      tarifas:   r.tarifas   || {},
    });
    setEditRow(r); setErr(""); setOpen(true);
  };
  const cancel = () => { setForm(EMPTY); setEditRow(null); setErr(""); setOpen(false); };

  const save = async () => {
    if (!form.nombre) { setErr("El nombre del cliente es obligatorio"); return; }
    setLoading(true); setErr("");
    try {
      const payload = {
        nombre:    form.nombre,
        rfc:       form.rfc       || null,
        telefono:  form.telefono  || null,
        direccion: form.direccion || null,
        tarifas:   form.tarifas,  // jsonb column
      };
      if (isEdit) {
        const { error } = await sb.from("clientes").update(payload).eq("id", editRow.id);
        if (error) throw error;
      } else {
        const { error } = await sb.from("clientes").insert(payload);
        if (error) throw error;
      }
      await reload();
      cancel();
    } catch (e) {
      setErr(e.message || "Error al guardar");
    } finally {
      setLoading(false);
    }
  };

  const remove = async (r) => {
    if (!window.confirm(`¿Eliminar cliente ${r.nombre}?`)) return;
    try {
      const { error } = await sb.from("clientes").delete().eq("id", r.id);
      if (error) throw error;
      await reload();
    } catch (e) { alert(e.message); }
  };

  const [cliFilters, setCliFilters] = useState({});
  const cliRows = useMemo(() => (data || []).filter(r => {
    if (cliFilters.nombre   && !(r.nombre   || "").toLowerCase().includes(cliFilters.nombre.toLowerCase()))   return false;
    if (cliFilters.rfc      && !(r.rfc      || "").toLowerCase().includes(cliFilters.rfc.toLowerCase()))      return false;
    if (cliFilters.telefono && !(r.telefono || "").toLowerCase().includes(cliFilters.telefono.toLowerCase())) return false;
    return true;
  }), [data, cliFilters]);

  return (
    <div>
      <FormPanel visible={open} title={isEdit ? "Editar cliente" : "Nuevo cliente"} isEdit={isEdit}>
        <ErrBanner msg={err} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="Nombre / Razón social" span2>
            <Input placeholder="Ej. Patitos S.A. de C.V." value={form.nombre} onChange={e => set("nombre", e.target.value)} />
          </Field>
          <Field label="RFC">
            <Input placeholder="PAT123456ABC" value={form.rfc} onChange={e => set("rfc", e.target.value)} />
          </Field>
          <Field label="Teléfono">
            <Input placeholder="55 1234 5678" value={form.telefono} onChange={e => set("telefono", e.target.value)} />
          </Field>
          <Field label="Dirección" span2>
            <Input placeholder="Calle, Colonia, Ciudad" value={form.direccion} onChange={e => set("direccion", e.target.value)} />
          </Field>

          {/* Tarifas por tipo de unidad */}
          <div style={{ gridColumn: "span 2", marginTop: 4 }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: C.muted, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>
              Tarifas por tipo de unidad (flete por viaje, sin IVA) · vacío = tarifa base
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
              {TIPOS_UNIDAD.map(tipo => (
                <Field key={tipo} label={tipo}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span style={{ fontSize: 13, color: C.muted, flexShrink: 0 }}>$</span>
                    <Input
                      type="number"
                      placeholder={TARIFAS_BASE[tipo] ? `${TARIFAS_BASE[tipo]} (base)` : "0.00"}
                      value={form.tarifas[tipo] || ""}
                      onChange={e => setTarifa(tipo, e.target.value)}
                    />
                  </div>
                </Field>
              ))}
            </div>
          </div>
        </div>
        <BtnRow onCancel={cancel} onSave={save} isEdit={isEdit} loading={loading} />
      </FormPanel>

      {!open && <AddBtn onClick={openNew} label="+ Nuevo cliente" />}

      <FilterBar filters={cliFilters} setFilters={setCliFilters} options={[
        { key: "nombre",   label: "Nombre",   type: "text" },
        { key: "rfc",      label: "RFC",      type: "text" },
        { key: "telefono", label: "Teléfono", type: "text" },
      ]} />

      <div style={tablaWrap}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <Th>Nombre</Th><Th>RFC</Th><Th>Teléfono</Th>
              <Th>Moto</Th><Th>Sedán</Th><Th>Small Van</Th><Th>Van</Th><Th>Large Van</Th><Th>Otro</Th>
              <Th>Acciones</Th>
            </tr>
          </thead>
          <tbody>
            {data === null ? <Loading /> :
             cliRows.length === 0 ? <EmptyRow cols={10} msg="Sin clientes registrados" /> :
             cliRows.map(r => (
               <tr key={r.id} style={{ background: "#FFFFFF" }}
                 onMouseEnter={e => e.currentTarget.style.background = "#FAFCFA"}
                 onMouseLeave={e => e.currentTarget.style.background = "#FFFFFF"}>
                 <Td bold>{r.nombre}</Td>
                 <Td>{r.rfc || "—"}</Td>
                 <Td>{r.telefono || "—"}</Td>
                 {TIPOS_UNIDAD.map(tipo => (
                   <Td key={tipo}>
                     {r.tarifas?.[tipo] ? (
                       <span style={{ fontWeight: 600, color: C.green }}>{fmt(r.tarifas[tipo])}</span>
                     ) : (
                       <span style={{ color: C.border }}>—</span>
                     )}
                   </Td>
                 ))}
                 <RowActions onEdit={() => openEdit(r)} onDelete={() => remove(r)} />
               </tr>
             ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── MÓDULO MANIOBRAS ─────────────────────────────────────────────────────
// Servicio independiente que el cliente paga aparte de las rutas.
// Tabla "maniobras": id, fecha, cliente_id, operador, cantidad, tarifa (sin IVA), notas, created_at
function ModManiobras({ data, reload, desde, hasta, clientes, operadores, tablaFaltante }) {
  const EMPTY = { fecha: "", cliente_id: "", operador: "", cantidad: "1", tarifa: String(TARIFA_MANIOBRA), notas: "" };
  const [open, setOpen]       = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [form, setForm]       = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [err, setErr]         = useState("");
  const isEdit = !!editRow;

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const clienteOpts  = (clientes   || []).map(c => c.nombre).filter(Boolean);
  const operadorOpts = (operadores || []).map(o => o.nombre).filter(Boolean);

  const openNew  = () => { setForm(EMPTY); setEditRow(null); setErr(""); setOpen(true); };
  const openEdit = (r) => {
    setForm({
      fecha:      r.fecha      || "",
      cliente_id: r.cliente_id || "",
      operador:   r.operador   || "",
      cantidad:   r.cantidad?.toString() || "1",
      tarifa:     r.tarifa?.toString()   || String(TARIFA_MANIOBRA),
      notas:      r.notas      || "",
    });
    setEditRow(r); setErr(""); setOpen(true);
  };
  const cancel = () => { setForm(EMPTY); setEditRow(null); setErr(""); setOpen(false); };

  const save = async () => {
    if (!form.fecha)      { setErr("La fecha es obligatoria"); return; }
    if (!form.cliente_id) { setErr("Selecciona un cliente"); return; }
    const cantidad = parseInt(form.cantidad) || 0;
    if (cantidad <= 0)    { setErr("La cantidad debe ser mayor a 0"); return; }
    setLoading(true); setErr("");
    try {
      const payload = {
        fecha:      form.fecha,
        cliente_id: form.cliente_id,
        operador:   form.operador || null,
        cantidad,
        tarifa:     parseFloat(form.tarifa) || TARIFA_MANIOBRA,
        notas:      form.notas || null,
      };
      if (isEdit) {
        const { error } = await sb.from("maniobras").update(payload).eq("id", editRow.id);
        if (error) throw error;
      } else {
        const { error } = await sb.from("maniobras").insert(payload);
        if (error) throw error;
      }
      await reload();
      cancel();
    } catch (e) {
      setErr(e.message || "Error al guardar");
    } finally {
      setLoading(false);
    }
  };

  const remove = async (r) => {
    if (!window.confirm(`¿Eliminar maniobra del ${r.fecha} (${r.cliente_id})?`)) return;
    try {
      const { error } = await sb.from("maniobras").delete().eq("id", r.id);
      if (error) throw error;
      await reload();
    } catch (e) { alert(e.message); }
  };

  const rows = useMemo(() => (data || [])
    .filter(r => inRange(r.fecha, desde, hasta))
    .sort((a, b) => (b.fecha || "").localeCompare(a.fecha || "")),
  [data, desde, hasta]);

  const importe = (r) => (parseFloat(r.cantidad) || 0) * (parseFloat(r.tarifa) || 0);
  const totalCant = rows.reduce((s, r) => s + (parseFloat(r.cantidad) || 0), 0);
  const totalImp  = rows.reduce((s, r) => s + importe(r), 0);
  const formImp   = (parseInt(form.cantidad) || 0) * (parseFloat(form.tarifa) || 0);

  if (tablaFaltante) {
    return (
      <ErrBanner msg='Falta crear la tabla "maniobras" en Supabase. Ejecuta el archivo supabase/maniobras.sql en el SQL Editor y recarga la página.' />
    );
  }

  return (
    <div>
      <FormPanel visible={open} title={isEdit ? "Editar maniobra" : "Nueva maniobra"} isEdit={isEdit}>
        <ErrBanner msg={err} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="Fecha">
            <Input type="date" value={form.fecha} onChange={e => set("fecha", e.target.value)} />
          </Field>
          <Field label="Cliente">
            {clienteOpts.length === 0
              ? <EmptyHint msg="No hay clientes. Agrega clientes primero." />
              : <Select value={form.cliente_id} onChange={v => set("cliente_id", v)} options={clienteOpts} placeholder="Seleccionar cliente..." />}
          </Field>
          <Field label="Operador (opcional)">
            <Select value={form.operador} onChange={v => set("operador", v)} options={operadorOpts} placeholder="Sin operador" />
          </Field>
          <Field label="Cantidad">
            <Input type="number" min="1" step="1" value={form.cantidad} onChange={e => set("cantidad", e.target.value)} />
          </Field>
          <Field label="Tarifa por maniobra (sin IVA)">
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 13, color: C.muted, flexShrink: 0 }}>$</span>
              <Input type="number" value={form.tarifa} onChange={e => set("tarifa", e.target.value)} />
            </div>
          </Field>
          <Field label="Notas">
            <Input placeholder="Opcional" value={form.notas} onChange={e => set("notas", e.target.value)} />
          </Field>
          {formImp > 0 && (
            <GreenBanner>
              <span>Importe: <strong>{fmt(formImp)}</strong> + IVA {fmt(formImp * IVA_PCT / 100)} = <strong>{fmt(formImp * (1 + IVA_PCT / 100))}</strong></span>
            </GreenBanner>
          )}
        </div>
        <BtnRow onCancel={cancel} onSave={save} isEdit={isEdit} loading={loading} />
      </FormPanel>

      {!open && <AddBtn onClick={openNew} label="+ Nueva maniobra" />}

      <div style={tablaWrap}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr><Th>Fecha</Th><Th>Cliente</Th><Th>Operador</Th><Th>Cantidad</Th><Th>Tarifa s/IVA</Th><Th>Importe s/IVA</Th><Th>Importe c/IVA</Th><Th>Notas</Th><Th>Acciones</Th></tr>
          </thead>
          <tbody>
            {data === null ? <Loading /> :
             rows.length === 0 ? <EmptyRow cols={9} msg="Sin maniobras en este período" /> :
             rows.map(r => (
               <tr key={r.id}>
                 <Td>{r.fecha || "—"}</Td>
                 <Td bold>{r.cliente_id || "—"}</Td>
                 <Td>{r.operador || "—"}</Td>
                 <Td>{r.cantidad}</Td>
                 <Td>{fmt(r.tarifa)}</Td>
                 <Td><span style={{ fontWeight: 600, color: C.green }}>{fmt(importe(r))}</span></Td>
                 <Td>{fmt(importe(r) * (1 + IVA_PCT / 100))}</Td>
                 <Td>{r.notas || "—"}</Td>
                 <RowActions onEdit={() => openEdit(r)} onDelete={() => remove(r)} />
               </tr>
             ))
            }
          </tbody>
        </table>
      </div>

      {rows.length > 0 && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10, marginTop: 16 }}>
          <MiniKpi label="Maniobras" value={totalCant} sub={`${rows.length} registro${rows.length !== 1 ? "s" : ""}`} />
          <MiniKpi label="Importe sin IVA" value={fmt(totalImp)} color={C.green} />
          <MiniKpi label="Importe con IVA" value={fmt(totalImp * (1 + IVA_PCT / 100))} />
        </div>
      )}
    </div>
  );
}

// ─── MÓDULO TABULADOR ─────────────────────────────────────────────────────
// Cuánto se le paga a cada operador por ruta, según el cliente y el tipo de unidad.
// Lo que paga el cliente sale de su tarifa en Clientes (la misma que usan las rutas).
function ModTabulador({ data, reload, tablaFaltante, clientes, operadores, unidades, rutas, gastos }) {
  const EMPTY = { cliente_id: "", operador: "", tipo_unidad: "", pago_operador: "", notas: "" };
  const [open, setOpen]       = useState(false);
  const [editRow, setEditRow] = useState(null);
  const [form, setForm]       = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [err, setErr]         = useState("");
  const [filters, setFilters] = useState({});
  const [verFaltan, setVerFaltan] = useState(false);
  const isEdit = !!editRow;
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const hoy = new Date().toISOString().slice(0, 10);
  const hace30 = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
  const hace60 = new Date(Date.now() - 60 * 864e5).toISOString().slice(0, 10);
  const porEco = useMemo(() => mapaUnidades(unidades), [unidades]);

  // Lo que paga el cliente por ruta: su tarifa en Clientes o, si no la tiene, la tarifa base
  const cobroCliente = (cliente, tipo) => {
    const c = (clientes || []).find(x => normTab(x.nombre) === normTab(cliente));
    const propia = parseFloat(c?.tarifas?.[tipo]);
    if (propia > 0) return { monto: propia, base: false };
    return TARIFAS_BASE[tipo] ? { monto: TARIFAS_BASE[tipo], base: true } : null;
  };

  // Rutas de los últimos 30 días por combinación, y combinaciones de los últimos 60 días sin pago capturado
  const { usoPorClave, faltan } = useMemo(() => {
    const tab = new Set((data || []).map(t => claveTab(t.cliente_id, t.operador, t.tipo_unidad)));
    const uso = new Map(), falt = new Map();
    (rutas || []).forEach(r => {
      if (!r.fecha || r.fecha > hoy || !r.cliente_id || !r.operador) return;
      const tipo = tipoDeRuta(r, porEco);
      const k = claveTab(r.cliente_id, r.operador, tipo);
      if (r.fecha >= hace30) uso.set(k, (uso.get(k) || 0) + 1);
      if (r.fecha >= hace60 && !tab.has(k) && tipo) {
        const f = falt.get(k) || { cliente_id: r.cliente_id, operador: r.operador, tipo_unidad: tipo, rutas: 0, ultima: "" };
        f.rutas++; if (r.fecha > f.ultima) f.ultima = r.fecha;
        falt.set(k, f);
      }
    });
    return { usoPorClave: uso, faltan: [...falt.values()].sort((a, b) => b.rutas - a.rutas) };
  }, [data, rutas, porEco, hoy, hace30, hace60]);

  const nomina = useMemo(() => calcNominaPendiente({ rutas, unidades, tabulador: data || [], gastos, hoy }), [rutas, unidades, data, gastos, hoy]);

  const rows = useMemo(() => {
    let d = [...(data || [])];
    if (filters.cliente)     d = d.filter(r => r.cliente_id === filters.cliente);
    if (filters.tipo_unidad) d = d.filter(r => r.tipo_unidad === filters.tipo_unidad);
    if (filters.operador)    d = d.filter(r => normTab(r.operador).includes(normTab(filters.operador)));
    return d.sort((a, b) => (a.cliente_id || "").localeCompare(b.cliente_id || "") || (a.operador || "").localeCompare(b.operador || "") || (a.tipo_unidad || "").localeCompare(b.tipo_unidad || ""));
  }, [data, filters]);

  // Margen por ruta en los últimos 30 días, ponderado por las rutas de cada combinación
  const margen30 = useMemo(() => {
    let cobro = 0, pago = 0;
    (data || []).forEach(t => {
      const n = usoPorClave.get(claveTab(t.cliente_id, t.operador, t.tipo_unidad)) || 0;
      const c = cobroCliente(t.cliente_id, t.tipo_unidad);
      if (!n || !c) return;
      cobro += n * c.monto; pago += n * (parseFloat(t.pago_operador) || 0);
    });
    return cobro > 0 ? { pct: (cobro - pago) / cobro, monto: cobro - pago } : null;
  }, [data, usoPorClave, clientes]); // eslint-disable-line react-hooks/exhaustive-deps

  // Al abrir el formulario, llevar la vista hasta él (puede abrirse desde la lista de abajo)
  const formRef = useRef(null);
  const verForm = () => setTimeout(() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
  const openNew  = (pre = {}) => { setForm({ ...EMPTY, ...pre }); setEditRow(null); setErr(""); setOpen(true); verForm(); };
  const openEdit = (r) => {
    setForm({ cliente_id: r.cliente_id || "", operador: r.operador || "", tipo_unidad: r.tipo_unidad || "", pago_operador: r.pago_operador?.toString() || "", notas: r.notas || "" });
    setEditRow(r); setErr(""); setOpen(true); verForm();
  };
  const cancel = () => { setForm(EMPTY); setEditRow(null); setErr(""); setOpen(false); };

  const save = async () => {
    if (!form.cliente_id || !form.operador || !form.tipo_unidad) { setErr("Cliente, operador y tipo de unidad son obligatorios"); return; }
    const pago = parseFloat(form.pago_operador);
    if (!(pago >= 0) || form.pago_operador === "") { setErr("Captura cuánto se le paga al operador por ruta"); return; }
    setLoading(true); setErr("");
    try {
      const payload = { cliente_id: form.cliente_id, operador: form.operador, tipo_unidad: form.tipo_unidad, pago_operador: pago, notas: form.notas || null };
      const { error } = isEdit
        ? await sb.from("tabulador").update(payload).eq("id", editRow.id)
        : await sb.from("tabulador").insert(payload);
      if (error) throw error;
      await reload();
      cancel();
    } catch (e) {
      setErr(e.code === "23505" ? "Ya existe un pago para ese cliente, operador y tipo de unidad: edítalo en la tabla." : (e.message || "Error al guardar"));
    } finally {
      setLoading(false);
    }
  };

  const remove = async (r) => {
    if (!window.confirm(`¿Eliminar el pago de ${r.operador} (${r.cliente_id} · ${r.tipo_unidad})?`)) return;
    try {
      const { error } = await sb.from("tabulador").delete().eq("id", r.id);
      if (error) throw error;
      await reload();
    } catch (e) { alert(e.message); }
  };

  if (tablaFaltante) {
    return (
      <div style={{ ...cardStyle, padding: "18px 20px", maxWidth: 720 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
          <IconoEstado nivel="aviso" />
          <div style={{ fontSize: 13.5, color: C.text, lineHeight: 1.6 }}>
            <div style={{ fontWeight: 600, marginBottom: 4 }}>Falta crear la tabla del Tabulador en Supabase</div>
            Abre Supabase → SQL Editor, pega el contenido del archivo <code style={{ fontFamily: MONO, fontSize: 12.5, background: "#F3F5F4", padding: "1px 5px", borderRadius: 4 }}>supabase/tabulador.sql</code>,
            dale <strong style={{ fontWeight: 600 }}>Run</strong> y recarga esta página.
          </div>
        </div>
      </div>
    );
  }

  // Si el nombre viene de una ruta y no está igual en el catálogo, se agrega para que se vea seleccionado
  const conValor = (opts, v) => v && !opts.includes(v) ? [v, ...opts] : opts;
  const clienteOpts  = conValor((clientes || []).map(c => c.nombre).filter(Boolean), form.cliente_id);
  const operadorOpts = conValor([...(operadores || [])].sort((a, b) => (a.estatus === "Activo" ? 0 : 1) - (b.estatus === "Activo" ? 0 : 1) || (a.nombre || "").localeCompare(b.nombre || "")).map(o => o.nombre).filter(Boolean), form.operador);
  const cobroForm = form.cliente_id && form.tipo_unidad ? cobroCliente(form.cliente_id, form.tipo_unidad) : null;
  const pagoForm  = parseFloat(form.pago_operador);
  const margenTxt = (cobro, pago) => cobro > 0 ? `${fmt(cobro - pago)} (${Math.round((cobro - pago) / cobro * 100)}%)` : "—";
  const visiblesFaltan = verFaltan ? faltan : faltan.slice(0, 8);

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 12, marginBottom: 16 }}>
        <MiniKpi label="Nómina de esta semana sin pagar" value={fmtEntero(nomina.monto)}
          sub={nomina.pagadaHoy ? "ya se capturó la nómina de hoy" : `${nomina.rutas} ruta${nomina.rutas !== 1 ? "s" : ""} desde el domingo ${fechaLarga(nomina.desde)}`} color={COLOR_CAJA} />
        <MiniKpi label="Rutas de la semana sin pago" value={nomina.sinTarifa}
          sub={nomina.sinTarifa ? "captúralas abajo para que se resten" : nomina.rutas ? "todas tienen pago en el tabulador" : "aún no hay rutas capturadas esta semana"}
          color={nomina.sinTarifa ? TONOS.aviso.dot : nomina.rutas ? TONOS.bien.dot : TONOS.neutro.dot} />
        <MiniKpi label="Margen por ruta · 30 días" value={margen30 ? `${Math.round(margen30.pct * 100)}%` : "—"} sub={margen30 ? `${fmtEntero(margen30.monto)} entre lo que paga el cliente y lo que se paga al operador` : "aparece al capturar pagos"} />
        <MiniKpi label="Pagos capturados" value={(data || []).length} sub="cliente × operador × unidad" />
      </div>

      <div ref={formRef} style={{ scrollMarginTop: 72 }} />
      <FormPanel visible={open} title={isEdit ? "Editar pago al operador" : "Nuevo pago al operador"} isEdit={isEdit}>
        <ErrBanner msg={err} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Field label="Cliente">
            {clienteOpts.length === 0
              ? <EmptyHint msg="No hay clientes. Agrega clientes primero." />
              : <Select value={form.cliente_id} onChange={v => set("cliente_id", v)} options={clienteOpts} placeholder="Seleccionar cliente..." />}
          </Field>
          <Field label="Operador">
            <Select value={form.operador} onChange={v => set("operador", v)} options={operadorOpts} placeholder="Seleccionar operador..." />
          </Field>
          <Field label="Tipo de unidad">
            <Select value={form.tipo_unidad} onChange={v => set("tipo_unidad", v)} options={TIPOS_UNIDAD} placeholder="Seleccionar tipo..." />
          </Field>
          <Field label="Pago al operador por ruta">
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 13, color: C.muted, flexShrink: 0 }}>$</span>
              <Input type="number" min="0" step="0.01" placeholder="0.00" value={form.pago_operador} onChange={e => set("pago_operador", e.target.value)} />
            </div>
          </Field>
          <Field label="Notas" span2>
            <Input placeholder="Opcional" value={form.notas} onChange={e => set("notas", e.target.value)} />
          </Field>
          {cobroForm && (
            <GreenBanner>
              <span>El cliente paga <strong>{fmt(cobroForm.monto)}</strong> por ruta sin IVA{cobroForm.base ? " (tarifa base: el cliente no tiene tarifa propia)" : ""}</span>
              {pagoForm >= 0 && form.pago_operador !== "" && <span>· te queda <strong>{margenTxt(cobroForm.monto, pagoForm)}</strong> antes de gasolina y otros gastos</span>}
            </GreenBanner>
          )}
        </div>
        <BtnRow onCancel={cancel} onSave={save} isEdit={isEdit} loading={loading} />
      </FormPanel>

      {!open && <AddBtn onClick={() => openNew()} label="+ Nuevo pago" />}

      {faltan.length > 0 && (
        <Tarjeta titulo="Faltan en el tabulador" sub={`${faltan.length} combinaci${faltan.length !== 1 ? "ones" : "ón"} de cliente, operador y unidad con rutas en los últimos 60 días y sin pago capturado`}>
          <div style={{ display: "grid", gap: 0 }}>
            {visiblesFaltan.map(f => (
              <div key={claveTab(f.cliente_id, f.operador, f.tipo_unidad)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "8px 0", borderBottom: `1px solid ${C.borderSoft}`, flexWrap: "wrap" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0, flexWrap: "wrap", fontSize: 13 }}>
                  <span style={{ fontWeight: 500, color: C.text }}>{f.operador}</span>
                  <Chip label={f.tipo_unidad} />
                  <span style={{ color: C.muted }}>{f.cliente_id} · {f.rutas} ruta{f.rutas !== 1 ? "s" : ""} · última {f.ultima}</span>
                </span>
                <button onClick={() => openNew({ cliente_id: f.cliente_id, operador: f.operador, tipo_unidad: f.tipo_unidad })} style={{ ...btnSecundario, padding: "4px 12px", fontSize: 12.5 }}>Capturar pago</button>
              </div>
            ))}
          </div>
          {faltan.length > 8 && (
            <button onClick={() => setVerFaltan(v => !v)} style={{ marginTop: 10, background: "none", border: "none", padding: 0, color: C.green, fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>
              {verFaltan ? "Ver menos" : `Ver las ${faltan.length}`}
            </button>
          )}
        </Tarjeta>
      )}

      <FilterBar filters={filters} setFilters={setFilters} options={[
        { key: "cliente",     label: "Cliente",  type: "select", choices: clienteOpts },
        { key: "operador",    label: "Operador", type: "text" },
        { key: "tipo_unidad", label: "Tipo",     type: "select", choices: TIPOS_UNIDAD },
      ]} />

      <div style={tablaWrap}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr><Th>Cliente</Th><Th>Operador</Th><Th>Tipo de unidad</Th><Th>Paga el cliente</Th><Th>Pago al operador</Th><Th>Te queda por ruta</Th><Th>Rutas · 30 días</Th><Th>Notas</Th><Th>Acciones</Th></tr>
          </thead>
          <tbody>
            {data === null ? <Loading /> :
             rows.length === 0 ? <EmptyRow cols={9} msg={(data || []).length ? "Sin pagos con esos filtros" : "Todavía no hay pagos capturados. Empieza por los que faltan arriba."} /> :
             rows.map(r => {
               const cobro = cobroCliente(r.cliente_id, r.tipo_unidad);
               const pago = parseFloat(r.pago_operador) || 0;
               const usos = usoPorClave.get(claveTab(r.cliente_id, r.operador, r.tipo_unidad)) || 0;
               return (
                 <tr key={r.id}>
                   <Td>{r.cliente_id}</Td>
                   <Td bold>{r.operador}</Td>
                   <Td><Chip label={r.tipo_unidad} /></Td>
                   <Td>{cobro ? <span title={cobro.base ? "Tarifa base: el cliente no tiene tarifa propia" : "Tarifa del cliente en Clientes"}>{fmt(cobro.monto)}{cobro.base ? " *" : ""}</span> : <span style={{ color: C.faint }}>—</span>}</Td>
                   <Td><span style={{ fontWeight: 600 }}>{fmt(pago)}</span></Td>
                   <Td>{cobro ? <span style={{ color: cobro.monto - pago < 0 ? "#B42318" : C.text }}>{margenTxt(cobro.monto, pago)}</span> : "—"}</Td>
                   <Td>{usos || <span style={{ color: C.faint }}>0</span>}</Td>
                   <Td>{r.notas || "—"}</Td>
                   <RowActions onEdit={() => openEdit(r)} onDelete={() => remove(r)} />
                 </tr>
               );
             })}
          </tbody>
        </table>
      </div>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 10, lineHeight: 1.6 }}>
        Cada ruta se paga por separado (dos rutas el mismo día se pagan dos veces). La semana de nómina va de domingo a sábado y se paga el sábado:
        lo que se trabajó desde el domingo y aún no se paga se resta en “Si dejo de operar hoy” (Flujo de caja). Lo que paga el cliente sale de su tarifa en Clientes; * = tarifa base.
      </div>
    </div>
  );
}

// ─── MÓDULO ESTADO DE RESULTADOS ──────────────────────────────────────────
// Rendimiento por corte del cliente (26 al 25), todo sin IVA:
//   Ingresos  = facturas − notas de crédito del corte (lo devengado, se haya cobrado o no)
//   Gastos    = gastos de operación con fecha en el corte (sin préstamos otorgados ni pagos de préstamo)
//   Intereses = de Préstamos, repartidos por día entre la fecha en que se recibió y la de pago
//   Impuesto  = TASA_SAT sobre los ingresos, la misma tasa del dashboard
const TOPE_RESICO = 3500000;
// Validados para daltonismo (ΔE 24.7); la utilidad va en tinta y se distingue por ser línea
const COLOR_INGRESOS = "#2a78d6";
const COLOR_GASTOS   = "#eb6834";
const COLOR_UTILIDAD = "#111A15";
const ROJO = "#C62828";

const fmtEntero = (v) => (v < -0.5 ? "−" : "") + "$" + Math.round(Math.abs(v || 0)).toLocaleString("es-MX");
const fmtCorto = (v) => {
  const a = Math.abs(v), s = v < 0 ? "−" : "";
  if (a >= 1e6) return `${s}$${(a / 1e6).toFixed(1)}M`;
  if (a >= 1e3) return `${s}$${Math.round(a / 1e3)}k`;
  return `${s}$${Math.round(a)}`;
};
const pctTxt = (v) => v == null || !isFinite(v) ? "—" : `${Math.round(v * 100)}%`;

function calcEstadoMensual({ ingresos, gastos, prestamos, rutas, maniobras, hoy }) {
  const n = v => parseFloat(v) || 0;
  const meses = {};
  const mes = c => (meses[c] ||= { corte: c, facturas: 0, nc: 0, gastos: 0, porTipo: {}, intereses: 0, operado: 0, porCobrar: 0, docs: [] });
  const notas = [], sinCorte = [], gastosFuera = [], otorgados = [], pagosPrestamo = [], pagosImpuesto = [];

  (ingresos || []).filter(x => x.estatus !== "Cancelado").forEach(x => {
    const c = corteFactura(x);
    if (!c) { sinCorte.push(x); return; }
    if (c === CORTE_NOTA) { notas.push(x); return; }
    const m = mes(c), monto = n(x.siniva), signo = x.tipo === "NC" ? -1 : 1;
    if (signo < 0) m.nc += monto; else m.facturas += monto;
    if (x.estatus !== "Pagado") m.porCobrar += signo * monto;
    m.docs.push(x);
  });

  // Un gasto antes del primer corte facturado o con fecha futura es un error de captura
  const actual  = corteDeFecha(hoy);
  const primero = Object.keys(meses).sort()[0];
  (gastos || []).forEach(x => {
    if (x.tipo_gasto === GASTO_PRESTAMO_OTORGADO) { otorgados.push(x); return; }
    if (x.tipo_gasto === GASTO_PAGO_PRESTAMO) { pagosPrestamo.push(x); return; }
    if (x.tipo_gasto === GASTO_IMPUESTO) { pagosImpuesto.push(x); return; }
    if (!x.fecha || (primero && x.fecha < inicioCorte(primero)) || x.fecha > hoy) { gastosFuera.push(x); return; }
    const m = mes(corteDeFecha(x.fecha)), t = x.tipo_gasto || "Otro", monto = n(x.siniva) || n(x.monto);
    m.gastos += monto;
    m.porTipo[t] = (m.porTipo[t] || 0) + monto;
  });

  const recibidos = (prestamos || []).filter(p => p.estatus !== "Cancelado").map(p => {
    const recibido = n(p.monto_recibido), interes = Math.max(n(p.monto_pago) - recibido, 0);
    const ini = p.fecha_recepcion ? new Date(p.fecha_recepcion + "T12:00:00Z") : null;
    const fin = p.fecha_pago ? new Date(p.fecha_pago + "T12:00:00Z") : null;
    const dias = ini && fin ? Math.round((fin - ini) / 864e5) : 0;
    // El interés se devenga día por día, solo hasta hoy
    if (interes > 0 && dias > 0) {
      const tope = new Date(hoy + "T12:00:00Z");
      for (const d = new Date(ini); d < fin && d <= tope; d.setUTCDate(d.getUTCDate() + 1))
        mes(corteDeFecha(d.toISOString().slice(0, 10))).intereses += interes / dias;
    }
    return { ...p, recibido, interes, dias };
  });

  // Todos los cortes desde el primero hasta el actual, aunque alguno venga vacío
  const lista = [];
  const claves = Object.keys(meses).sort();
  if (claves.length) {
    const ultimo = claves[claves.length - 1] > actual ? claves[claves.length - 1] : actual;
    for (let c = claves[0]; c <= ultimo; c = corteMover(c, 1)) lista.push(mes(c));
  }
  // Control: lo operado según rutas y maniobras de cada corte
  (rutas || []).forEach(x => { if (x.fecha && meses[corteDeFecha(x.fecha)]) meses[corteDeFecha(x.fecha)].operado += n(x.flete_siniva || x.flete); });
  (maniobras || []).forEach(x => { if (x.fecha && meses[corteDeFecha(x.fecha)]) meses[corteDeFecha(x.fecha)].operado += n(x.cantidad) * n(x.tarifa); });

  lista.forEach(m => {
    m.ingresos = m.facturas - m.nc;
    m.utilOper = m.ingresos - m.gastos;
    m.impuesto = m.ingresos * TASA_SAT;
    m.utilNeta = m.utilOper - m.intereses - m.impuesto;
    m.margen   = m.ingresos > 0 ? m.utilNeta / m.ingresos : null;
    m.cerrado  = m.corte < actual;
    m.enCurso  = m.corte === actual;
    m.difOperado = m.operado > 0 && Math.abs(m.facturas - m.operado) > m.operado * 0.01;
  });

  const year = hoy.slice(0, 4);
  const cobradoAnio = (ingresos || [])
    .filter(x => x.estatus === "Pagado" && (x.fecha_pago || "").startsWith(year) && corteFactura(x) !== CORTE_NOTA)
    .reduce((s, x) => s + (x.tipo === "NC" ? -1 : 1) * n(x.siniva), 0);
  // Pagos que entraron incompletos: el cliente depositó menos de lo facturado
  const cortos = (ingresos || []).filter(x => x.estatus === "Pagado" && x.monto_cobrado != null && x.monto_cobrado !== "" && n(x.coniva) - n(x.monto_cobrado) > 0.01);
  const limite = new Date(new Date(hoy + "T12:00:00Z") - 60 * 864e5).toISOString().slice(0, 10);
  const vencidas = (ingresos || []).filter(x => x.tipo !== "NC" && !["Pagado", "Cancelado"].includes(x.estatus) && x.fcarga && x.fcarga < limite && corteFactura(x) !== CORTE_NOTA);

  return { lista, primero, notas, sinCorte, gastosFuera, otorgados, pagosPrestamo, pagosImpuesto, recibidos, cobradoAnio, year, cortos, vencidas };
}

// ─── FLUJO DE CAJA ────────────────────────────────────────────────────────
// La caja es el dinero que realmente hay, en tiempo real (día por día, hasta hoy):
//   caja de hoy = caja anterior + lo que entra − lo que se pagó
//   Entra: depósitos del cliente (el monto cobrado real o, si no se capturó, el neto de la factura),
//          préstamos recibidos y aportaciones del dueño
//   Sale:  gastos pagados (su monto real), préstamos otorgados, pagos de préstamo, impuestos
//          capturados como gasto "Impuesto" y retiros. Un gasto "Por pagar" o "En revisión" no sale.
// Si la caja quedara negativa, el dueño puso la diferencia: la caja vuelve a $0 y lo puesto se anota
// aparte como inversión del dueño (no se resta de la caja).
// Dos estimaciones:
//   sin impuestos = solo lo registrado
//   con impuestos = además aparta el ISR + IVA estimado de lo cobrado en los meses sin pago capturado
//                   (ISR: TASA_SAT menos lo que ya retiene el cliente; IVA: 16% − 4% retenido, menos
//                   el IVA de gastos con factura), que se paga el 17 del mes siguiente
const RET_ISR_CLIENTE  = 0.0125;
const IVA_NETO_COBRADO = 0.12;
const TASA_IMPUESTOS_CAJA = TASA_SAT - RET_ISR_CLIENTE + IVA_NETO_COBRADO;
const CAT_ENTRADA = ["cobros", "prestamos", "aportaciones"];
const GASTO_NO_PAGADO = ["Por pagar", "En revisión"];
// Lo que deposita el cliente por cada peso sin IVA: + 16% IVA − 4% IVA retenido − 1.25% ISR retenido
const FACTOR_DEPOSITO = 1 + IVA_PCT / 100 - 0.04 - RET_ISR_CLIENTE;

// ─── TABULADOR: pago al operador por ruta ────────────────────────────────
// Cada ruta se busca por cliente + operador + tipo de unidad (el de su unidad en Unidades).
const normTab  = (s) => (s || "").toString().trim().toLowerCase();
const claveTab = (cliente, operador, tipo) => `${normTab(cliente)}|${normTab(operador)}|${normTab(tipo)}`;
const mapaUnidades = (unidades) => new Map((unidades || []).map(u => [normTab(u.economico), u]));
const tipoDeRuta = (ruta, porEco) => porEco.get(normTab(ruta.unidad_id))?.tipo_unidad || "";

// Nómina trabajada que aún no se paga: la semana va de domingo a sábado y se paga el sábado,
// así que son las rutas desde el domingo hasta hoy, cada una a lo que dice el tabulador.
// Si hoy es sábado y ya se capturó nómina con fecha de hoy, la semana ya está pagada.
function calcNominaPendiente({ rutas, unidades, tabulador, gastos, hoy }) {
  const d = new Date(hoy + "T12:00:00Z");
  const desde = new Date(d - d.getUTCDay() * 864e5).toISOString().slice(0, 10);
  const pagadaHoy = d.getUTCDay() === 6 && (gastos || []).some(g => g.tipo_gasto === "Nómina" && g.fecha === hoy);
  const porEco = mapaUnidades(unidades);
  const tab = new Map((tabulador || []).map(t => [claveTab(t.cliente_id, t.operador, t.tipo_unidad), parseFloat(t.pago_operador) || 0]));
  let monto = 0, rutasN = 0, sinTarifa = 0;
  if (!pagadaHoy) (rutas || []).filter(r => r.fecha && r.fecha >= desde && r.fecha <= hoy).forEach(r => {
    rutasN++;
    const k = claveTab(r.cliente_id, r.operador, tipoDeRuta(r, porEco));
    if (tab.has(k)) monto += tab.get(k); else sinTarifa++;
  });
  return { monto, rutas: rutasN, sinTarifa, desde, pagadaHoy, conTabulador: (tabulador || []).length > 0 };
}

function calcFlujoCaja({ estado, ingresos, gastos, prestamos, movimientos, hoy, rutas = [], unidades = [], tabulador = [] }) {
  const n = v => parseFloat(v) || 0;
  const ev = [];
  const add = (fecha, monto, cat) => { if (fecha && fecha <= hoy && monto) ev.push({ fecha, monto, cat }); };
  // Para el puente entre utilidad y caja
  let F = 0, D = 0, Bc = 0, notaCash = 0, Pin = 0, G = 0, Otorg = 0, PagoPrest = 0, ImpReal = 0, Aexpl = 0, Retiros = 0;
  let porPagarN = 0, porPagarMonto = 0, porPagarOper = 0;
  const baseMes = {}, ivaAcredMes = {};
  const depositos = []; // { fecha, ym, base } para repartir el impuesto estimado de cada mes

  (ingresos || []).filter(x => x.estatus !== "Cancelado").forEach(x => {
    const c = corteFactura(x), s = x.tipo === "NC" ? -1 : 1;
    if (c && c !== CORTE_NOTA) F += s * n(x.siniva);
    const fecha = x.fecha_pago || x.fcarga;
    if (x.estatus !== "Pagado" || !fecha || fecha > hoy) return;
    const dep = s * (x.monto_cobrado != null && x.monto_cobrado !== "" ? n(x.monto_cobrado) : n(x.coniva));
    add(fecha, dep, "cobros");
    if (c === CORTE_NOTA) { notaCash += dep; return; }
    const base = s * n(x.siniva) * (n(x.coniva) > 0 ? Math.abs(dep) / n(x.coniva) : 1);
    D += dep; Bc += base;
    const ym = fecha.slice(0, 7);
    baseMes[ym] = (baseMes[ym] || 0) + base;
    depositos.push({ fecha, ym, base });
  });

  // Mismo rango de fechas que el estado de resultados: los gastos fuera de rango se marcan allá
  const primero = estado.primero;
  (gastos || []).forEach(x => {
    if (!x.fecha || x.fecha > hoy || (primero && x.fecha < inicioCorte(primero))) return;
    // Lo que realmente salió del banco: el monto pagado (con IVA si la factura lo trae)
    const monto = n(x.monto) || n(x.coniva) || n(x.siniva);
    if (GASTO_NO_PAGADO.includes(x.estatus_pago)) {
      porPagarN++; porPagarMonto += monto;
      if (![GASTO_PRESTAMO_OTORGADO, GASTO_PAGO_PRESTAMO, GASTO_IMPUESTO].includes(x.tipo_gasto)) porPagarOper += monto;
      return;
    }
    if (x.tipo_gasto === GASTO_PRESTAMO_OTORGADO) { Otorg += monto; add(x.fecha, -monto, "otorgados"); }
    else if (x.tipo_gasto === GASTO_PAGO_PRESTAMO) { PagoPrest += monto; add(x.fecha, -monto, "pagosPrestamo"); }
    else if (x.tipo_gasto === GASTO_IMPUESTO) { ImpReal += monto; add(x.fecha, -monto, "impuestos"); }
    else {
      G += monto; add(x.fecha, -monto, "gastos");
      const iva = n(x.coniva) - n(x.siniva);
      if (n(x.siniva) > 0 && iva > 0) ivaAcredMes[x.fecha.slice(0, 7)] = (ivaAcredMes[x.fecha.slice(0, 7)] || 0) + iva;
    }
  });

  (prestamos || []).filter(p => p.estatus !== "Cancelado" && p.fecha_recepcion && p.fecha_recepcion <= hoy)
    .forEach(p => { Pin += n(p.monto_recibido); add(p.fecha_recepcion, n(p.monto_recibido), "prestamos"); });
  const checkpoints = [];
  (movimientos || []).forEach(x => {
    if (x.tipo === "Aportación") { Aexpl += n(x.monto); add(x.fecha, n(x.monto), "aportaciones"); }
    else if (x.tipo === "Retiro") { Retiros += n(x.monto); add(x.fecha, -n(x.monto), "retiros"); }
    else if (x.tipo === "Saldo en banco") checkpoints.push(x);
  });

  // Impuesto estimado de cada mes cobrado sin pago capturado (se paga el 17 del mes siguiente).
  // Se va apartando conforme entra cada depósito, en proporción a lo cobrado.
  const mesesConPago = new Set((gastos || []).filter(x => x.tipo_gasto === GASTO_IMPUESTO && x.fecha && !GASTO_NO_PAGADO.includes(x.estatus_pago)).map(x => x.fecha.slice(0, 7)));
  const impMes = {};
  let impVencido = 0, impPorPagar = 0;
  Object.entries(baseMes).forEach(([ym, base]) => {
    const pago = `${corteMover(ym, 1)}-17`;
    if (mesesConPago.has(pago.slice(0, 7))) return;
    const isr = base * (TASA_SAT - RET_ISR_CLIENTE);
    const iva = Math.max(0, base * IVA_NETO_COBRADO - (ivaAcredMes[ym] || 0));
    impMes[ym] = { total: isr + iva, base, pago };
    if (pago <= hoy) impVencido += isr + iva; else impPorPagar += isr + iva;
  });
  const apartados = depositos.filter(d => impMes[d.ym] && impMes[d.ym].base)
    .map(d => ({ fecha: d.fecha, monto: impMes[d.ym].total * d.base / impMes[d.ym].base }));

  // Día por día; el mismo día primero entra el dinero y luego sale
  ev.sort((a, b) => a.fecha.localeCompare(b.fecha) || b.monto - a.monto);
  apartados.sort((a, b) => a.fecha.localeCompare(b.fecha));
  const porCorte = {};
  const fila = c => (porCorte[c] ||= { corte: c, cobros: 0, prestamos: 0, aportaciones: 0, aportNecesaria: 0, gastos: 0, otorgados: 0, pagosPrestamo: 0, retiros: 0, impuestos: 0 });
  const historia = [];
  const serie = []; // un punto por día con movimiento: entra, sale, aporte del dueño, caja y caja con impuestos
  let saldo = 0, aportNecesaria = 0, apartado = 0, ia = 0;
  ev.forEach(e => {
    const f = fila(corteDeFecha(e.fecha));
    f[e.cat] += e.monto;
    saldo += e.monto;
    let aporte = 0;
    if (saldo < -0.005) { aporte = -saldo; f.aportNecesaria += aporte; aportNecesaria += aporte; saldo = 0; }
    f.cierre = saldo;
    historia.push([e.fecha, saldo]);
    while (ia < apartados.length && apartados[ia].fecha <= e.fecha) apartado += apartados[ia++].monto;
    const ult = serie[serie.length - 1];
    const p = ult && ult.fecha === e.fecha ? ult : (serie.push({ fecha: e.fecha, entra: 0, sale: 0, aporte: 0 }), serie[serie.length - 1]);
    if (e.monto > 0) p.entra += e.monto; else p.sale -= e.monto;
    p.aporte += aporte;
    p.caja = saldo;
    p.conImp = saldo - apartado;
  });
  // Inversión del dueño acumulada en cada punto (aportaciones capturadas + lo que puso cuando faltó, − retiros)
  {
    let inv = 0;
    const movDueno = ev.filter(e => e.cat === "aportaciones" || e.cat === "retiros");
    let im = 0;
    serie.forEach(p => {
      while (im < movDueno.length && movDueno[im].fecha <= p.fecha) inv += movDueno[im++].monto;
      inv += p.aporte;
      p.inversion = inv;
    });
  }
  const saldoAl = (fecha) => { let s = 0; for (const [f, v] of historia) { if (f > fecha) break; s = v; } return s; };
  const apartadoAl = (fecha) => apartados.reduce((s, a) => a.fecha <= fecha ? s + a.monto : s, 0);
  const impPendiente = impVencido + impPorPagar;

  // Una fila por corte del estado de resultados, con la caja al cierre (sin y con impuestos)
  let cierre = 0, utilAcum = 0;
  const lista = estado.lista.filter(m => inicioCorte(m.corte) <= hoy).map(m => {
    const f = porCorte[m.corte] || fila(m.corte);
    if (f.cierre != null) cierre = f.cierre;
    utilAcum += m.utilNeta;
    const finC = finCorte(m.corte) < hoy ? finCorte(m.corte) : hoy;
    const entradas = f.cobros + f.prestamos + f.aportaciones + f.aportNecesaria;
    const salidas  = f.gastos + f.otorgados + f.pagosPrestamo + f.retiros + f.impuestos; // negativos
    return { ...f, corte: m.corte, enCurso: m.enCurso, entradas, salidas, neto: entradas + salidas, caja: cierre, cajaConImp: cierre - apartadoAl(finC), utilAcum };
  });

  // Puente: de la utilidad acumulada a la caja real (cuadra al peso por construcción)
  const U   = estado.lista.reduce((s, m) => s + m.utilNeta, 0);
  const Int = estado.lista.reduce((s, m) => s + m.intereses, 0);
  const puente = [
    { label: "Utilidad neta acumulada", monto: U, total: true },
    { label: "Facturado que el cliente aún no paga (reinvertido en el cliente)", monto: -(F - Bc) },
    { label: "Impuestos e IVA cobrados que aún no se registran como pagados al SAT", monto: (D - Bc) + TASA_SAT * F - ImpReal },
    { label: "Gastos registrados que aún no se pagan", monto: porPagarOper },
    { label: "Préstamos recibidos aún por pagar (con su interés)", monto: Pin + Int - PagoPrest },
    { label: "Dinero prestado por la empresa (por recuperar)", monto: -Otorg },
    { label: "Inversión inicial calculada (lo que puso el dueño, menos retiros)", monto: Aexpl + aportNecesaria - Retiros },
    { label: "Entradas que no son ingreso (pagos de más)", monto: notaCash },
  ].filter(p => p.total || Math.abs(p.monto) >= 0.5);
  const otros = saldo - puente.reduce((s, p) => s + p.monto, 0);
  if (Math.abs(otros) >= 1) puente.push({ label: "Otros ajustes (facturas pagadas sin corte, diferencias de IVA)", monto: otros });
  puente.push({ label: "Caja real hoy", monto: saldo, total: true });

  // Si dejo de operar hoy: caja + lo que me deben − lo que debo
  //   Me deben: facturas emitidas sin cobrar (lo que depositaría el cliente), trabajo hecho sin facturar
  //             (rutas que superan lo facturado en los últimos 3 cortes cerrados y en el corte en curso,
  //             la misma regla de la alerta "Falta facturar") y préstamos que hizo la empresa
  //   Debo:     gastos por pagar y préstamos recibidos sin liquidar (con su interés)
  //   Con impuestos: además el ISR + IVA estimado de lo cobrado sin pago capturado y de lo que falta cobrar
  let cobrarFact = 0, cobrarFactBase = 0, cobrarFactN = 0;
  (ingresos || []).filter(x => x.estatus !== "Pagado" && x.estatus !== "Cancelado").forEach(x => {
    const s = x.tipo === "NC" ? -1 : 1;
    cobrarFact += s * (n(x.coniva) || n(x.siniva) * FACTOR_DEPOSITO);
    if (corteFactura(x) !== CORTE_NOTA) cobrarFactBase += s * n(x.siniva);
    if (s > 0) cobrarFactN++;
  });
  const sinFactDet = [
    ...estado.lista.filter(m => m.cerrado).slice(-3).filter(m => m.operado > 0 && m.operado - m.facturas > m.operado * 0.01),
    ...estado.lista.filter(m => m.enCurso && m.operado - m.facturas > 0.5),
  ].map(m => ({ corte: m.corte, base: m.operado - m.facturas, monto: (m.operado - m.facturas) * FACTOR_DEPOSITO }));
  const sinFactBase = sinFactDet.reduce((s, x) => s + x.base, 0);
  const prestPorPagar = (prestamos || []).filter(p => p.estatus !== "Pagado" && p.estatus !== "Cancelado" && p.fecha_recepcion && p.fecha_recepcion <= hoy)
    .reduce((s, p) => s + (n(p.monto_pago) || n(p.monto_recibido)), 0);
  const recuperar = Math.max(0, Otorg);
  const nomina = calcNominaPendiente({ rutas, unidades, tabulador, gastos, hoy });
  const cierreSinImp = saldo + cobrarFact + sinFactBase * FACTOR_DEPOSITO + recuperar - porPagarMonto - prestPorPagar - nomina.monto;
  const impCierre = impPendiente + (cobrarFactBase + sinFactBase) * TASA_IMPUESTOS_CAJA;
  const siCierro = {
    caja: saldo, cobrarFact, cobrarFactN, sinFact: sinFactBase * FACTOR_DEPOSITO, sinFactDet, recuperar,
    porPagar: porPagarMonto, prestamos: prestPorPagar, nomina, sinImp: cierreSinImp, impuestos: impCierre, conImp: cierreSinImp - impCierre,
  };

  return {
    cierre: siCierro,
    lista, puente, serie, caja: saldo, cajaConImp: saldo - impPendiente,
    aportNecesaria, aportaciones: Aexpl, retiros: Retiros, inversion: Aexpl + aportNecesaria - Retiros,
    porCobrar: F - Bc, impPorPagar, impVencido, impPendiente, impReal: ImpReal,
    porPagar: { n: porPagarN, monto: porPagarMonto },
    checkpoints: checkpoints.map(x => ({ ...x, calculado: saldoAl(x.fecha), diferencia: n(x.monto) - saldoAl(x.fecha) }))
      .sort((a, b) => b.fecha.localeCompare(a.fecha)),
  };
}

// ─── ANÁLISIS AUTOMÁTICO ──────────────────────────────────────────────────
// Lectura financiera de los cortes cerrados: tendencia, crecimiento, costos, cobranza y caja
function calcAnalisis({ estado, flujo, ingresos, hoy }) {
  const n = v => parseFloat(v) || 0;
  const cerr = estado.lista.filter(m => m.cerrado && m.ingresos > 0);
  if (cerr.length === 0) return [];
  const suma = (arr, k) => arr.reduce((s, m) => s + m[k], 0);
  const margenDe = (arr) => suma(arr, "ingresos") > 0 ? suma(arr, "utilNeta") / suma(arr, "ingresos") : 0;
  const out = [];

  out.push({ tono: "info", titulo: `${cerr.length} cortes cerrados: ${fmtEntero(suma(cerr, "ingresos"))} de ingresos y ${fmtEntero(suma(cerr, "utilNeta"))} de utilidad neta`,
    detalle: `Margen neto promedio de ${pctTxt(margenDe(cerr))}: de cada peso facturado te quedan ${Math.round(margenDe(cerr) * 100)} centavos después de gastos, intereses e impuesto.` });

  if (cerr.length >= 6) {
    const ult = cerr.slice(-3), ant = cerr.slice(-6, -3);
    const mU = margenDe(ult), mA = margenDe(ant), dif = (mU - mA) * 100;
    const crec = suma(ant, "ingresos") > 0 ? suma(ult, "ingresos") / suma(ant, "ingresos") - 1 : 0;
    out.push({ tono: dif < -3 ? "alerta" : dif > 3 ? "bien" : "info",
      titulo: `Margen de los últimos 3 cortes: ${pctTxt(mU)} (antes ${pctTxt(mA)})`,
      detalle: `${nombreCorte(ult[0].corte)}–${nombreCorte(ult[2].corte)} contra ${nombreCorte(ant[0].corte)}–${nombreCorte(ant[2].corte)}. ` +
        (dif < -3 ? "El margen se está comprimiendo: los gastos crecen más rápido que la facturación." : dif > 3 ? "El margen mejora." : "El margen se mantiene estable.") +
        ` La facturación ${crec >= 0 ? "creció" : "bajó"} ${Math.abs(Math.round(crec * 100))}% entre esos periodos.` });
    // El tipo de gasto que más ganó peso sobre los ingresos
    const peso = (arr) => { const t = {}; arr.forEach(m => Object.entries(m.porTipo).forEach(([k, v]) => { t[k] = (t[k] || 0) + v; })); const ing = suma(arr, "ingresos"); Object.keys(t).forEach(k => { t[k] = ing > 0 ? t[k] / ing : 0; }); return t; };
    const pU = peso(ult), pA = peso(ant);
    const [tipo, sube] = Object.keys(pU).map(k => [k, pU[k] - (pA[k] || 0)]).sort((a, b) => b[1] - a[1])[0] || [];
    if (tipo && sube > 0.02) out.push({ tono: "alerta", titulo: `${tipo} pesa más: ${pctTxt(pU[tipo])} de los ingresos (antes ${pctTxt(pA[tipo] || 0)})`,
      detalle: `Es el gasto que más creció en proporción a lo facturado en los últimos 3 cortes.` });
  }

  const ordenados = [...cerr].sort((a, b) => b.margen - a.margen);
  out.push({ tono: "info", titulo: `Mejor corte: ${nombreCorte(ordenados[0].corte)} (${pctTxt(ordenados[0].margen)}) · más débil: ${nombreCorte(ordenados[ordenados.length - 1].corte)} (${pctTxt(ordenados[ordenados.length - 1].margen)})`,
    detalle: `Haz clic en el mes en la tabla para ver qué gastos lo explican.` });

  const perdidas = cerr.filter(m => m.utilNeta < 0);
  if (perdidas.length) out.push({ tono: "alerta", titulo: `${perdidas.length} corte${perdidas.length !== 1 ? "s" : ""} con pérdida: ${perdidas.map(m => nombreCorte(m.corte)).join(", ")}`,
    detalle: `En ${perdidas.length !== 1 ? "esos cortes" : "ese corte"} los gastos, intereses e impuesto superaron lo facturado.` });

  // Cobranza: días entre factura y pago de lo cobrado en los últimos 90 días
  const desde90 = new Date(new Date(hoy + "T12:00:00Z") - 90 * 864e5).toISOString().slice(0, 10);
  const pagadas = (ingresos || []).filter(x => x.tipo !== "NC" && x.estatus === "Pagado" && x.fcarga && x.fecha_pago && x.fecha_pago >= desde90 && corteFactura(x) !== CORTE_NOTA);
  if (pagadas.length) {
    const peso = pagadas.reduce((s, x) => s + n(x.siniva), 0);
    const dias = pagadas.reduce((s, x) => s + n(x.siniva) * (new Date(x.fecha_pago) - new Date(x.fcarga)) / 864e5, 0) / (peso || 1);
    out.push({ tono: dias > 45 ? "alerta" : "info", titulo: `El cliente tarda en promedio ${Math.round(dias)} días en pagar desde que facturas`,
      detalle: `Por eso, mientras más facturas, más dinero queda detenido en cuentas por cobrar: hoy son ${fmtEntero(flujo ? flujo.porCobrar : 0)} sin IVA.` });
  }

  if (flujo) {
    const U = estado.lista.reduce((s, m) => s + m.utilNeta, 0);
    out.push({ tono: "info", titulo: `De ${fmtEntero(U)} de utilidad acumulada, ${fmtEntero(flujo.porCobrar)} siguen en facturas por cobrar y la caja real es ${fmtEntero(flujo.caja)} (con impuestos ${fmtEntero(flujo.cajaConImp)})`,
      detalle: `La utilidad no es dinero disponible hasta que el cliente paga. La pestaña Flujo de caja muestra el cuadre completo, peso por peso.` });
  }

  const caros = estado.recibidos.filter(p => p.interes > 0 && p.dias > 0 && p.recibido > 0);
  caros.forEach(p => {
    const anual = p.interes / p.recibido * 365 / p.dias;
    out.push({ tono: anual > 0.3 ? "alerta" : "info", titulo: `Préstamo "${p.concepto || "sin concepto"}": ${fmtEntero(p.interes)} de interés, ≈ ${pctTxt(anual)} anual`,
      detalle: anual > 0.3 ? "Es dinero muy caro: un crédito bancario o de proveedor cuesta mucho menos." : "" });
  });
  return out;
}

// ─── ALERTAS ──────────────────────────────────────────────────────────────
// Señales que ameritan atención, de la más grave a la menos grave. Las que traen registros
// (duplicados, fechas, facturas) se corrigen a mano en el módulo Alertas. Un grupo marcado como
// revisado ("no es error") deja de aparecer mientras no cambie: su clave incluye los registros.
function calcAlertas({ estado, flujo, rutas, gastos, hoy, revisadas }) {
  const n = v => parseFloat(v) || 0;
  const ok = revisadas || new Set();
  const out = [];
  const cerr = estado.lista.filter(m => m.cerrado);
  const actual = estado.lista.find(m => m.enCurso);

  if (actual && actual.gastos > 0) {
    // Las rutas se capturan por tandas: se comparan solo los gastos hasta la última ruta capturada
    const enCorte = f => f && f <= hoy && corteDeFecha(f) === actual.corte;
    const ultimaRuta = (rutas || []).filter(r => enCorte(r.fecha)).map(r => r.fecha).sort().pop();
    const esOperativo = x => ![GASTO_PRESTAMO_OTORGADO, GASTO_PAGO_PRESTAMO, GASTO_IMPUESTO].includes(x.tipo_gasto);
    const gastosHasta = (gastos || []).filter(x => esOperativo(x) && enCorte(x.fecha) && (!ultimaRuta || x.fecha <= ultimaRuta))
      .reduce((s, x) => s + (n(x.siniva) || n(x.monto)), 0);
    const atraso = ultimaRuta ? Math.round((new Date(hoy) - new Date(ultimaRuta)) / 864e5) : null;
    if (ultimaRuta && actual.operado < gastosHasta)
      out.push({ id: "corte-perdida", nivel: "critica", titulo: `Corte ${nombreCorte(actual.corte)}: lo operado no cubre los gastos`,
        detalle: `Hasta el ${ultimaRuta}: ${fmtEntero(actual.operado)} operado según rutas contra ${fmtEntero(gastosHasta)} de gastos.`,
        accion: { modulo: "gastos", label: "Revisar gastos" } });
    if (!ultimaRuta || atraso > 7)
      out.push({ id: "rutas-atrasadas", nivel: "aviso", titulo: ultimaRuta ? `Rutas del corte ${nombreCorte(actual.corte)} capturadas solo hasta el ${ultimaRuta}` : `Sin rutas capturadas en el corte ${nombreCorte(actual.corte)}`,
        detalle: `Llevas ${fmtEntero(actual.gastos)} de gastos en el corte; sin las rutas al día no se sabe si se cubren.`,
        accion: { modulo: "rutas", label: "Capturar rutas" } });
    else if (actual.facturas < actual.gastos)
      out.push({ id: "corte-facturas", nivel: "aviso", titulo: `Corte ${nombreCorte(actual.corte)}: llevas más gastos que facturas`,
        detalle: `Gastos ${fmtEntero(actual.gastos)} y facturado ${fmtEntero(actual.facturas)}; según rutas faltan por facturar ${fmtEntero(actual.operado - actual.facturas)}.`,
        accion: { modulo: "ingresos", label: "Ir a Ingresos" } });
  }
  cerr.slice(-3).filter(m => m.ingresos < m.gastos).forEach(m => out.push({ id: `perdida-${m.corte}`, nivel: "critica",
    titulo: `El corte ${nombreCorte(m.corte)} se facturó menos de lo que se gastó`,
    detalle: `Facturado ${fmtEntero(m.ingresos)} contra ${fmtEntero(m.gastos)} de gastos: pérdida de ${fmtEntero(m.ingresos - m.gastos)} antes de impuesto.`,
    accion: { modulo: "resultados", label: "Ver estado de resultados" } }));
  if (flujo && flujo.caja < flujo.impPorPagar)
    out.push({ id: "caja-impuestos", nivel: "critica", titulo: "La caja no alcanza para los impuestos del 17",
      detalle: `Caja real ${fmtEntero(flujo.caja)} contra ${fmtEntero(flujo.impPorPagar)} estimados de ISR e IVA.`,
      accion: { modulo: "resultados", label: "Ver flujo de caja" } });

  const ult = cerr.slice(-3);
  if (ult.length === 3 && ult[0].margen > ult[1].margen && ult[1].margen > ult[2].margen)
    out.push({ id: "margen-bajando", nivel: "aviso", titulo: "El margen neto bajó 3 cortes seguidos",
      detalle: ult.map(m => `${nombreCorte(m.corte)} ${pctTxt(m.margen)}`).join(" → "), accion: { modulo: "resultados", label: "Ver estado de resultados" } });
  const ultimo = cerr[cerr.length - 1];
  if (ultimo && ultimo.margen != null && ultimo.margen >= 0 && ultimo.margen < 0.15)
    out.push({ id: "margen-bajo", nivel: "aviso", titulo: `Margen bajo en ${nombreCorte(ultimo.corte)}: ${pctTxt(ultimo.margen)}`,
      detalle: "Te quedan menos de 15 centavos de cada peso facturado.", accion: { modulo: "resultados", label: "Ver estado de resultados" } });

  const faltan = cerr.slice(-3).filter(m => m.operado > 0 && m.operado - m.facturas > m.operado * 0.01)
    .map(m => ({ clave: `falta-facturar:${m.corte}:${Math.round(m.operado - m.facturas)}`, corte: m.corte, operado: m.operado, facturas: m.facturas, ids: m.docs.map(d => d.id) }))
    .filter(g => !ok.has(g.clave));
  if (faltan.length)
    out.push({ id: "falta-facturar", nivel: "aviso", tipo: "falta-facturar", grupos: faltan,
      titulo: `Falta facturar ${fmtEntero(faltan.reduce((s, g) => s + g.operado - g.facturas, 0))} según rutas`,
      detalle: faltan.map(g => `${nombreCorte(g.corte)}: operado ${fmtEntero(g.operado)}, facturado ${fmtEntero(g.facturas)}`).join(" · ") });
  if (estado.vencidas.length)
    out.push({ id: "facturas-vencidas", nivel: "aviso", tipo: "facturas-vencidas", items: estado.vencidas,
      titulo: `${estado.vencidas.length} factura${estado.vencidas.length !== 1 ? "s" : ""} con más de 60 días sin cobrar`,
      detalle: `${fmtEntero(estado.vencidas.reduce((s, x) => s + n(x.coniva), 0))} con IVA. La más antigua es del ${estado.vencidas.map(x => x.fcarga).sort()[0]}.` });

  // Posibles capturas dobles: misma ruta (día, operador, cliente, unidad, flete) o mismo gasto
  const agrupar = (lista, llave, prefijo) => {
    const g = {};
    (lista || []).forEach(x => (g[llave(x)] ||= []).push(x));
    return Object.values(g).filter(v => v.length > 1)
      .map(v => ({ clave: `${prefijo}:${v.map(x => x.id).sort().join(",")}`, registros: [...v].sort((a, b) => (a.created_at || "").localeCompare(b.created_at || "")) }))
      .filter(gr => !ok.has(gr.clave));
  };
  const rutasDup = agrupar(rutas, r => [r.fecha, r.operador, r.cliente_id, r.unidad_id || "", r.flete_siniva ?? r.flete ?? ""].join("|"), "ruta-dup")
    .sort((a, b) => (a.registros[0].fecha || "").localeCompare(b.registros[0].fecha || ""));
  if (rutasDup.length) {
    const extra = rutasDup.reduce((s, g) => s + g.registros.length - 1, 0);
    out.push({ id: "rutas-duplicadas", nivel: "aviso", tipo: "rutas-duplicadas", grupos: rutasDup,
      titulo: `${extra} ruta${extra !== 1 ? "s" : ""} posiblemente duplicada${extra !== 1 ? "s" : ""}`,
      detalle: "Mismo día, operador, cliente, unidad y flete que otra ruta." });
  }
  const gastosDup = agrupar(gastos, x => [x.fecha, (x.concepto || "").trim().toLowerCase(), n(x.monto), x.operador || "", x.tipo_gasto || ""].join("|"), "gasto-dup")
    .sort((a, b) => n(b.registros[0].monto) - n(a.registros[0].monto));
  if (gastosDup.length) {
    const extra = gastosDup.reduce((s, g) => s + g.registros.length - 1, 0);
    out.push({ id: "gastos-duplicados", nivel: "aviso", tipo: "gastos-duplicados", grupos: gastosDup,
      titulo: `${extra} gasto${extra !== 1 ? "s" : ""} posiblemente duplicado${extra !== 1 ? "s" : ""} por ${fmtEntero(gastosDup.reduce((s, g) => s + (g.registros.length - 1) * n(g.registros[0].monto), 0))}`,
      detalle: "Mismo día, concepto, monto, operador y tipo que otro gasto." });
  }
  if (estado.gastosFuera.length)
    out.push({ id: "gastos-fecha", nivel: "aviso", tipo: "gastos-fecha", items: estado.gastosFuera,
      titulo: `${estado.gastosFuera.length} gasto${estado.gastosFuera.length !== 1 ? "s" : ""} con fecha fuera de rango`,
      detalle: `Suman ${fmtEntero(estado.gastosFuera.reduce((s, x) => s + n(x.monto), 0))} y no entran en resultados ni en caja hasta corregir la fecha.` });
  if (estado.cobradoAnio > TOPE_RESICO)
    out.push({ id: "resico", nivel: "aviso", titulo: `Cobrado en ${estado.year}: ${fmtEntero(estado.cobradoAnio)}, arriba del tope de RESICO`,
      detalle: `El tope anual de RESICO persona física es ${fmtEntero(TOPE_RESICO)}. Revísalo con tu contador.` });
  (estado.recibidos || []).filter(p => p.estatus === "Activo" && p.fecha_pago).forEach(p => {
    const dias = Math.round((new Date(p.fecha_pago) - new Date(hoy)) / 864e5);
    if (dias <= 15) out.push({ id: `prestamo-${p.id}`, nivel: dias < 0 ? "critica" : "aviso", titulo: `Préstamo "${p.concepto || "sin concepto"}" ${dias < 0 ? `vencido hace ${-dias} días` : `vence en ${dias} días`}`,
      detalle: `A pagar ${fmtEntero(n(p.monto_pago))} el ${p.fecha_pago}.`, accion: { modulo: "prestamos", label: "Ir a Préstamos" } });
  });
  const otorgado = estado.otorgados.reduce((s, x) => s + n(x.monto), 0);
  if (otorgado > 0.5) out.push({ id: "otorgados", nivel: "info", titulo: `${fmtEntero(otorgado)} prestados por la empresa, por recuperar`,
    detalle: estado.otorgados.map(x => `${(x.concepto || "").trim()} ${fmtEntero(n(x.monto))}`).join(" · "), accion: { modulo: "gastos", label: "Ir a Gastos" } });
  const orden = { critica: 0, aviso: 1, info: 2 };
  return out.sort((a, b) => orden[a.nivel] - orden[b.nivel]);
}

// ─── LIBRO MENSUAL ────────────────────────────────────────────────────────
// Lo que se entrega cada corte para revisión: estado de resultados, flujo, ingresos, egresos y préstamos
function datosLibro(corte, { estado, flujo, gastos }) {
  const n = v => parseFloat(v) || 0;
  const m = estado.lista.find(x => x.corte === corte);
  const ini = inicioCorte(corte), fin = finCorte(corte);
  const egresos = (gastos || []).filter(x => x.fecha && corteDeFecha(x.fecha) === corte).sort((a, b) => a.fecha.localeCompare(b.fecha));
  const enResultados = x => ![GASTO_PRESTAMO_OTORGADO, GASTO_PAGO_PRESTAMO, GASTO_IMPUESTO].includes(x.tipo_gasto);
  return {
    m, ini, fin,
    titulo: `Libro del corte ${nombreCorte(corte)} (${rangoCorte(corte)})`,
    resultados: [
      ["Facturas", m.facturas],
      ["Notas de crédito", -m.nc],
      ["Ingresos netos", m.ingresos, true],
      ...Object.entries(m.porTipo).sort((a, b) => b[1] - a[1]).map(([t, v]) => [`Gasto: ${t}`, -v]),
      ["Utilidad operativa", m.utilOper, true],
      ["Intereses de préstamos", -m.intereses],
      [`Impuesto ${TASA_SAT * 100}% sobre ingresos`, -m.impuesto],
      ["Utilidad neta", m.utilNeta, true],
    ],
    margen: m.margen,
    operado: m.operado,
    facturas: [...m.docs].sort((a, b) => (a.fcarga || "").localeCompare(b.fcarga || "")).map(x => ({
      folio: x.factura, tipo: x.tipo === "NC" ? "NC" : "Factura", descripcion: (x.periodo || x.notas || "").trim(),
      fecha: x.fcarga || "", siniva: (x.tipo === "NC" ? -1 : 1) * n(x.siniva), neto: (x.tipo === "NC" ? -1 : 1) * n(x.coniva),
      estatus: x.estatus || "Pendiente", pago: x.fecha_pago || "", cobrado: x.monto_cobrado != null && x.monto_cobrado !== "" ? n(x.monto_cobrado) : "",
    })),
    egresos: egresos.map(x => ({ fecha: x.fecha, tipo: x.tipo_gasto || "Otro", concepto: (x.concepto || "").trim(), operador: x.operador || "",
      monto: n(x.siniva) || n(x.monto), estatus: x.estatus_pago || "", viaje: x.viaje_id || "", resultados: enResultados(x) ? "Sí" : "No" })),
    flujo: flujo ? flujo.lista.find(x => x.corte === corte) : null,
    prestamos: estado.recibidos.filter(p => p.fecha_recepcion && p.fecha_recepcion <= fin && (!p.fecha_pago || p.fecha_pago >= ini)),
  };
}

async function descargarLibroExcel(corte, ctx) {
  const mod = await import("xlsx");
  const XLSX = mod.utils ? mod : mod.default;
  const d = datosLibro(corte, ctx);
  const wb = XLSX.utils.book_new();
  const hoja = (nombre, filas, anchos) => {
    const ws = XLSX.utils.aoa_to_sheet(filas);
    ws["!cols"] = anchos.map(w => ({ wch: w }));
    XLSX.utils.book_append_sheet(wb, ws, nombre);
  };
  hoja("Estado de resultados", [
    [d.titulo], ["Montos sin IVA"], [],
    ["Concepto", "Importe", "% de ingresos"],
    ...d.resultados.map(([c, v]) => [c, Math.round(v * 100) / 100, d.m.ingresos ? Math.round(Math.abs(v) / d.m.ingresos * 1000) / 10 : ""]),
    [], ["Margen neto", d.margen == null ? "" : Math.round(d.margen * 1000) / 10 + "%"],
    ["Operado según rutas", Math.round(d.operado * 100) / 100],
  ], [44, 16, 14]);
  if (d.flujo) hoja("Flujo de caja", [
    [`Flujo de caja · ${nombreCorte(corte)}`], [],
    ["Concepto", "Importe"],
    ["Cobrado al cliente", d.flujo.cobros], ["Préstamos recibidos", d.flujo.prestamos],
    ["Aportaciones del dueño", d.flujo.aportaciones + d.flujo.aportNecesaria],
    ["Gastos pagados", d.flujo.gastos], ["Préstamos otorgados", d.flujo.otorgados],
    ["Pagos de préstamos", d.flujo.pagosPrestamo], ["Retiros del dueño", d.flujo.retiros],
    ["Impuestos pagados (registrados)", d.flujo.impuestos],
    ["Flujo neto del corte", d.flujo.neto], ["Caja real al cierre del corte", d.flujo.caja],
    ["Caja con impuestos estimados al cierre", d.flujo.cajaConImp],
  ].map(r => r.map(v => typeof v === "number" ? Math.round(v * 100) / 100 : v)), [38, 16]);
  hoja("Ingresos", [
    ["Folio", "Tipo", "Descripción", "Fecha factura", "Sin IVA", "Neto a depositar", "Estatus", "Fecha de pago", "Monto cobrado"],
    ...d.facturas.map(f => [f.folio, f.tipo, f.descripcion, f.fecha, f.siniva, f.neto, f.estatus, f.pago, f.cobrado]),
  ], [40, 9, 46, 13, 13, 15, 11, 13, 14]);
  hoja("Egresos", [
    ["Fecha", "Tipo", "Concepto", "Operador", "Monto", "Estatus", "Viaje", "¿En resultados?"],
    ...d.egresos.map(g => [g.fecha, g.tipo, g.concepto, g.operador, g.monto, g.estatus, g.viaje, g.resultados]),
  ], [12, 18, 50, 28, 13, 10, 11, 14]);
  hoja("Préstamos", [
    ["Concepto", "Recibido", "Fecha recepción", "A pagar", "Fecha de pago", "Interés", "Estatus"],
    ...d.prestamos.map(p => [p.concepto || "", p.recibido, p.fecha_recepcion || "", parseFloat(p.monto_pago) || "", p.fecha_pago || "", p.interes, p.estatus || ""]),
  ], [30, 13, 15, 13, 14, 12, 10]);
  XLSX.writeFile(wb, `VDL libro ${nombreCorte(corte)}.xlsx`);
}

const escHtml = (s) => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// Abre el libro en una ventana lista para imprimir o guardar como PDF
function imprimirLibro(corte, ctx) {
  const d = datosLibro(corte, ctx);
  const $ = (v) => escHtml(v === "" || v == null ? "" : fmtEntero(v));
  const tabla = (cab, filas, numericas = []) => `
    <table><thead><tr>${cab.map((h, i) => `<th class="${numericas.includes(i) ? "n" : ""}">${escHtml(h)}</th>`).join("")}</tr></thead>
    <tbody>${filas.map(f => `<tr>${f.map((v, i) => `<td class="${numericas.includes(i) ? "n" : ""}">${numericas.includes(i) ? $(v) : escHtml(v)}</td>`).join("")}</tr>`).join("") || `<tr><td colspan="${cab.length}">Sin registros</td></tr>`}</tbody></table>`;
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>${escHtml(d.titulo)}</title>
<style>
  @page { size: letter; margin: 14mm 12mm; }
  body { font-family: -apple-system, "Segoe UI", Roboto, Arial, sans-serif; color: #111A15; font-size: 10.5px; margin: 0; }
  h1 { font-size: 17px; margin: 0 0 2px; } h2 { font-size: 12.5px; margin: 18px 0 6px; border-bottom: 1.5px solid #111A15; padding-bottom: 3px; }
  .sub { color: #52514e; font-size: 10px; margin-bottom: 10px; }
  table { width: 100%; border-collapse: collapse; } thead { display: table-header-group; }
  th { text-align: left; font-size: 9px; text-transform: uppercase; letter-spacing: .04em; color: #52514e; border-bottom: 1px solid #b8bdb9; padding: 4px 5px; }
  td { padding: 3.5px 5px; border-bottom: 1px solid #e6e8e6; vertical-align: top; } tr { page-break-inside: avoid; }
  .n { text-align: right; white-space: nowrap; } .tot td { font-weight: 700; border-top: 1.5px solid #111A15; }
  .resumen { width: 60%; } .firmas { display: flex; gap: 40px; margin-top: 46px; }
  .firmas div { flex: 1; border-top: 1px solid #111A15; padding-top: 4px; text-align: center; font-size: 10px; }
</style></head><body>
<h1>VDL · ${escHtml(d.titulo)}</h1>
<div class="sub">Montos sin IVA · emitido el ${escHtml(new Date().toLocaleString("es-MX"))}${d.m.enCurso ? " · CORTE EN CURSO: cifras preliminares" : ""}</div>
<h2>Estado de resultados</h2>
<table class="resumen"><tbody>
${d.resultados.map(([c, v, tot]) => `<tr class="${tot ? "tot" : ""}"><td>${escHtml(c)}</td><td class="n">${$(v)}</td><td class="n">${d.m.ingresos ? escHtml(pctTxt(Math.abs(v) / d.m.ingresos)) : ""}</td></tr>`).join("")}
</tbody></table>
<div class="sub" style="margin-top:6px">Margen neto ${escHtml(pctTxt(d.margen))} · operado según rutas ${$(d.operado)}</div>
${d.flujo ? `<h2>Flujo de caja del corte</h2><table class="resumen"><tbody>
${[["Cobrado al cliente", d.flujo.cobros], ["Préstamos recibidos", d.flujo.prestamos], ["Aportaciones del dueño", d.flujo.aportaciones + d.flujo.aportNecesaria],
   ["Gastos pagados", d.flujo.gastos], ["Préstamos otorgados y pagos de préstamo", d.flujo.otorgados + d.flujo.pagosPrestamo], ["Retiros del dueño", d.flujo.retiros],
   ["Impuestos pagados (registrados)", d.flujo.impuestos]].filter(([, v]) => Math.abs(v) >= 0.5).map(([c, v]) => `<tr><td>${escHtml(c)}</td><td class="n">${$(v)}</td></tr>`).join("")}
<tr class="tot"><td>Flujo neto</td><td class="n">${$(d.flujo.neto)}</td></tr><tr class="tot"><td>Caja real al cierre</td><td class="n">${$(d.flujo.caja)}</td></tr><tr><td>Caja con impuestos estimados al cierre</td><td class="n">${$(d.flujo.cajaConImp)}</td></tr>
</tbody></table>` : ""}
<h2>Libro de ingresos (${d.facturas.length})</h2>
${tabla(["Fecha", "Tipo", "Descripción", "Sin IVA", "Neto", "Estatus", "Pago"], d.facturas.map(f => [f.fecha, f.tipo, f.descripcion || f.folio, f.siniva, f.neto, f.estatus, f.pago]), [3, 4])}
<h2>Libro de egresos (${d.egresos.length})</h2>
${tabla(["Fecha", "Tipo", "Concepto", "Operador", "Monto", "En resultados"], d.egresos.map(g => [g.fecha, g.tipo, g.concepto, g.operador, g.monto, g.resultados]), [4])}
${d.prestamos.length ? `<h2>Préstamos vigentes en el corte</h2>${tabla(["Concepto", "Recibido", "Fecha", "A pagar", "Fecha de pago", "Interés", "Estatus"],
  d.prestamos.map(p => [p.concepto || "", p.recibido, p.fecha_recepcion || "", parseFloat(p.monto_pago) || "", p.fecha_pago || "", p.interes, p.estatus || ""]), [1, 3, 5])}` : ""}
<div class="firmas"><div>Elaboró</div><div>Revisó</div></div>
</body></html>`;
  const w = window.open("", "_blank");
  if (!w) { alert("Permite las ventanas emergentes para imprimir el libro."); return; }
  w.document.write(html);
  w.document.close();
  w.focus();
  setTimeout(() => w.print(), 300);
}

function TooltipResultados({ active, payload }) {
  if (!active || !payload?.length) return null;
  const m = payload[0].payload;
  const rojo = v => v < -0.5 ? "#B42318" : undefined;
  return (
    <div style={{ ...cajaTooltip, display: "grid", gap: 5 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10, paddingBottom: 6, marginBottom: 2, borderBottom: `1px solid ${C.borderSoft}` }}>
        <span style={{ fontWeight: 600 }}>{nombreCorte(m.corte)}</span>
        <span style={{ color: C.muted, fontSize: 11.5 }}>{m.enCurso ? "en curso · " : ""}{rangoCorte(m.corte)}</span>
      </div>
      <FilaTooltip color={COLOR_INGRESOS} label="Ingresos" valor={fmtEntero(m.ingresos)} />
      <FilaTooltip color={COLOR_GASTOS} label="Gastos" valor={fmtEntero(m.gastos)} />
      <FilaTooltip color={COLOR_UTILIDAD} forma="linea" label="Utilidad neta" valor={fmtEntero(m.utilNeta)} colorValor={rojo(m.utilNeta)} fuerte />
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, paddingTop: 6, marginTop: 2, borderTop: `1px solid ${C.borderSoft}`, color: C.muted }}>
        <span>Margen neto</span>
        <span style={{ fontWeight: 600, color: m.margen < 0 ? "#B42318" : C.text }}>{pctTxt(m.margen)}</span>
      </div>
    </div>
  );
}

function ModResultados({ ingresos, gastos, prestamos, rutas, maniobras, movimientos, movimientosFaltante, reloadMovimientos, desde, hasta, unidades, tabulador }) {
  const hoy = new Date().toISOString().slice(0, 10);
  const r = useMemo(
    () => calcEstadoMensual({ ingresos, gastos, prestamos, rutas, maniobras, hoy }),
    [ingresos, gastos, prestamos, rutas, maniobras, hoy]
  );
  const flujo = useMemo(
    () => calcFlujoCaja({ estado: r, ingresos, gastos, prestamos, movimientos, hoy, rutas, unidades, tabulador }),
    [r, ingresos, gastos, prestamos, movimientos, hoy, rutas, unidades, tabulador]
  );
  const analisis = useMemo(() => calcAnalisis({ estado: r, flujo, ingresos, hoy }), [r, flujo, ingresos, hoy]);
  const [sel, setSel] = useState(null);
  const [vista, setVista] = useState("resultados");

  // Cortes que tocan el filtro de fechas; la acumulada arranca en el primero visible
  const filas = useMemo(() => {
    let acum = 0;
    return r.lista
      .filter(m => (!desde || finCorte(m.corte) >= desde) && (!hasta || inicioCorte(m.corte) <= hasta))
      .map(m => {
        acum += m.utilNeta;
        return { ...m, acumulada: acum, corto: `${MES_CORTO[+m.corte.slice(5, 7) - 1]} ${m.corte.slice(2, 4)}` };
      });
  }, [r, desde, hasta]);
  const cerrados = filas.filter(m => m.cerrado);
  const CAMPOS = ["facturas", "nc", "ingresos", "gastos", "utilOper", "intereses", "impuesto", "utilNeta"];
  const tot = cerrados.reduce((t, m) => { CAMPOS.forEach(k => { t[k] += m[k]; }); return t; }, Object.fromEntries(CAMPOS.map(k => [k, 0])));
  const margenTot = tot.ingresos > 0 ? tot.utilNeta / tot.ingresos : null;
  const detalle = filas.find(m => m.corte === sel);
  const saldoOtorgado = r.otorgados.reduce((s, x) => s + (parseFloat(x.siniva) || parseFloat(x.monto) || 0), 0);

  const card   = { ...cardStyle, padding: "18px 20px", marginBottom: 16 };
  const titulo = { fontSize: 15, fontWeight: 600, color: C.text, letterSpacing: "-0.01em" };
  const th  = { padding: "10px 12px", fontSize: 12, fontWeight: 500, color: C.muted, background: C.head, borderBottom: `1px solid ${C.border}`, whiteSpace: "nowrap", textAlign: "right" };
  const td  = { padding: "10px 12px", fontSize: 13, color: C.text, borderBottom: `1px solid ${C.borderSoft}`, textAlign: "right", whiteSpace: "nowrap", verticalAlign: "top" };
  const sub = { fontSize: 11.5, color: C.muted, fontWeight: 400 };
  const num = (v, bold) => <span style={{ color: v < -0.5 ? "#B42318" : C.text, fontWeight: bold ? 600 : 400 }}>{fmtEntero(v)}</span>;
  const nota = { fontSize: 13, color: C.text, padding: "10px 0", borderBottom: `1px solid ${C.borderSoft}`, lineHeight: 1.55 };

  if (filas.length === 0) return <div style={{ fontSize: 13, color: C.muted }}>Sin facturas ni gastos para mostrar.</div>;

  const pestanas = (
    <div style={{ marginBottom: 16 }}>
      <Segmentos opciones={[["resultados", "Estado de resultados"], ["flujo", "Flujo de caja"]]} valor={vista} onChange={setVista} />
    </div>
  );
  if (vista === "flujo") return (
    <div>
      {pestanas}
      <FlujoCaja flujo={flujo} movimientos={movimientos} movimientosFaltante={movimientosFaltante} reloadMovimientos={reloadMovimientos} />
    </div>
  );
  const TONO = { bien: { nivel: "bien" }, alerta: { nivel: "aviso" }, info: { nivel: "info" } };
  const ctxLibro = { estado: r, flujo, gastos };
  const botonLibro = { ...btnSecundario, padding: "6px 12px", fontSize: 12.5 };
  // Cifras de apoyo de la gráfica (solo meses cerrados)
  const nCerr = cerrados.length || 1;
  const mejor = cerrados.reduce((b, m) => !b || m.utilNeta > b.utilNeta ? m : b, null);
  const peor  = cerrados.reduce((b, m) => !b || m.utilNeta < b.utilNeta ? m : b, null);

  return (
    <div>
      {pestanas}
      <div style={{ fontSize: 13, color: C.muted, marginBottom: 16, lineHeight: 1.55 }}>
        Por corte del cliente (del 26 al 25) · <strong style={{ color: C.text, fontWeight: 600 }}>sin IVA</strong> · Ingresos = facturas − notas de crédito, se hayan cobrado o no.
        Haz clic en un mes para ver su detalle y descargar su libro.
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 12, marginBottom: 16 }}>
        <MiniKpi label="Ingresos" value={fmtEntero(tot.ingresos)} sub={`${cerrados.length} meses cerrados`} />
        <MiniKpi label="Gastos de operación" value={fmtEntero(tot.gastos)} sub={`${pctTxt(tot.ingresos ? tot.gastos / tot.ingresos : null)} de los ingresos`} />
        <MiniKpi label="Utilidad neta" value={fmtEntero(tot.utilNeta)} sub="después de intereses e impuesto" color={tot.utilNeta < 0 ? ROJO : C.greenStrong} />
        <MiniKpi label="Margen neto" value={pctTxt(margenTot)} sub="de cada peso facturado" color={margenTot < 0 ? ROJO : C.greenStrong} />
      </div>

      {analisis.length > 0 && (
        <div style={card}>
          <div style={{ ...titulo, marginBottom: 4 }}>Análisis</div>
          {analisis.map((a, i) => (
            <div key={a.titulo} style={{ display: "flex", gap: 12, padding: "11px 0", borderBottom: i < analisis.length - 1 ? `1px solid ${C.borderSoft}` : "none" }}>
              <span style={{ marginTop: 1 }}><IconoEstado nivel={TONO[a.tono].nivel} size={17} /></span>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 500, color: C.text }}>{a.titulo}</div>
                {a.detalle && <div style={{ fontSize: 12.5, color: C.muted, marginTop: 2, lineHeight: 1.5 }}>{a.detalle}</div>}
              </div>
            </div>
          ))}
        </div>
      )}

      <Tarjeta titulo="Ingresos vs gastos por mes de corte" sub="Barras: ingresos y gastos del corte · Línea: utilidad neta"
        derecha={<Leyenda items={[{ color: COLOR_INGRESOS, label: "Ingresos" }, { color: COLOR_GASTOS, label: "Gastos" }, { color: COLOR_UTILIDAD, label: "Utilidad neta", forma: "linea" }]} />}
        pie={filas.some(m => m.enCurso) ? "Las barras claras son el corte en curso: todavía faltan facturas y gastos." : null}>
        {cerrados.length > 0 && (
          <CifrasApoyo items={[
            { label: "Ingreso promedio por corte", valor: fmtEntero(tot.ingresos / nCerr), nota: `${cerrados.length} cortes cerrados` },
            { label: "Gasto promedio por corte", valor: fmtEntero(tot.gastos / nCerr), nota: `${pctTxt(tot.ingresos ? tot.gastos / tot.ingresos : null)} de los ingresos` },
            { label: "Mayor utilidad", valor: fmtEntero(mejor.utilNeta), nota: `${nombreCorte(mejor.corte)} · margen ${pctTxt(mejor.margen)}`, color: mejor.utilNeta < 0 ? "#B42318" : undefined },
            { label: "Menor utilidad", valor: fmtEntero(peor.utilNeta), nota: `${nombreCorte(peor.corte)} · margen ${pctTxt(peor.margen)}`, color: peor.utilNeta < 0 ? "#B42318" : undefined },
          ]} />
        )}
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={filas} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barGap={3} barCategoryGap="24%">
            <CartesianGrid {...CUADRICULA} />
            <XAxis dataKey="corto" {...EJE_X} interval="preserveStartEnd" />
            <YAxis tickFormatter={fmtCorto} {...EJE_Y} />
            <ReferenceLine y={0} stroke="#B8C1BC" />
            <Tooltip content={<TooltipResultados />} cursor={{ fill: "rgba(17,26,21,0.04)" }} />
            <Bar dataKey="ingresos" fill={COLOR_INGRESOS} radius={[4, 4, 0, 0]} maxBarSize={20} isAnimationActive={false}>
              {filas.map(m => <Cell key={m.corte} fillOpacity={m.enCurso ? 0.35 : 1} />)}
            </Bar>
            <Bar dataKey="gastos" fill={COLOR_GASTOS} radius={[4, 4, 0, 0]} maxBarSize={20} isAnimationActive={false}>
              {filas.map(m => <Cell key={m.corte} fillOpacity={m.enCurso ? 0.35 : 1} />)}
            </Bar>
            <Line dataKey="utilNeta" stroke={COLOR_UTILIDAD} strokeWidth={2} strokeLinejoin="round" dot={{ r: 4, fill: COLOR_UTILIDAD, stroke: "#FFFFFF", strokeWidth: 2 }} activeDot={{ r: 5, stroke: "#FFFFFF", strokeWidth: 2 }} isAnimationActive={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </Tarjeta>

      <div style={{ ...card, padding: 0, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...th, textAlign: "left" }}>Mes de corte</th>
                <th style={th}>Ingresos</th><th style={th}>Gastos</th><th style={th}>Utilidad operativa</th>
                <th style={th}>Intereses</th><th style={th}>Impuesto {TASA_SAT * 100}%</th>
                <th style={th}>Utilidad neta</th><th style={th}>Margen</th><th style={th}>Acumulada</th>
              </tr>
            </thead>
            <tbody>
              {filas.map(m => (
                <tr key={m.corte} onClick={() => setSel(sel === m.corte ? null : m.corte)}
                  style={{ cursor: "pointer", background: sel === m.corte ? "#F1F8F3" : m.enCurso ? "#FCFCFA" : "#FFFFFF", boxShadow: sel === m.corte ? `inset 3px 0 0 ${C.green}` : "none" }}>
                  <td style={{ ...td, textAlign: "left" }}>
                    <div style={{ fontWeight: 600 }}>
                      {nombreCorte(m.corte)}
                      {m.enCurso && <span style={{ marginLeft: 8, fontSize: 11, fontWeight: 500, padding: "1px 8px", borderRadius: 999, background: TONOS.aviso.bg, color: TONOS.aviso.color, verticalAlign: "1px" }}>en curso</span>}
                    </div>
                    <div style={sub}>{rangoCorte(m.corte)}</div>
                  </td>
                  <td style={td}>
                    {num(m.ingresos)}
                    {m.nc > 0 && <div style={sub}>NC −{fmtEntero(m.nc)}</div>}
                    {m.difOperado && m.cerrado && <div style={{ ...sub, color: "#B45309" }} title="Lo facturado no coincide con lo operado según rutas">● no cuadra con rutas</div>}
                  </td>
                  <td style={td}>{num(m.gastos)}</td>
                  <td style={td}>{num(m.utilOper)}</td>
                  <td style={td}>{m.intereses ? num(-m.intereses) : <span style={sub}>—</span>}</td>
                  <td style={td}>{num(-m.impuesto)}</td>
                  <td style={td}>{num(m.utilNeta, true)}</td>
                  <td style={td}>{m.enCurso ? <span style={sub}>—</span> : <span style={{ color: m.margen < 0 ? ROJO : C.text }}>{pctTxt(m.margen)}</span>}</td>
                  <td style={td}>{num(m.acumulada)}</td>
                </tr>
              ))}
              <tr style={{ background: C.head, boxShadow: `inset 0 1px 0 ${C.border}` }}>
                <td style={{ ...td, textAlign: "left", fontWeight: 600, borderBottom: "none" }}>
                  Total meses cerrados
                  <div style={sub}>{cerrados.length ? `${nombreCorte(cerrados[0].corte)} – ${nombreCorte(cerrados[cerrados.length - 1].corte)}` : "—"}</div>
                </td>
                <td style={{ ...td, fontWeight: 600, borderBottom: "none" }}>{num(tot.ingresos, true)}</td>
                <td style={{ ...td, borderBottom: "none" }}>{num(tot.gastos, true)}</td>
                <td style={{ ...td, borderBottom: "none" }}>{num(tot.utilOper, true)}</td>
                <td style={{ ...td, borderBottom: "none" }}>{num(-tot.intereses, true)}</td>
                <td style={{ ...td, borderBottom: "none" }}>{num(-tot.impuesto, true)}</td>
                <td style={{ ...td, borderBottom: "none" }}>{num(tot.utilNeta, true)}</td>
                <td style={{ ...td, borderBottom: "none", fontWeight: 600 }}>{pctTxt(margenTot)}</td>
                <td style={{ ...td, borderBottom: "none" }} />
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {detalle && (
        <div style={card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
            <div style={titulo}>{nombreCorte(detalle.corte)} · {rangoCorte(detalle.corte)}</div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <button onClick={() => descargarLibroExcel(detalle.corte, ctxLibro).catch(e => alert(e.message))} style={botonLibro}>Libro en Excel</button>
              <button onClick={() => imprimirLibro(detalle.corte, ctxLibro)} style={botonLibro}>Libro en PDF</button>
              <button onClick={() => setSel(null)} style={{ ...btnSecundario, padding: "6px 12px", fontSize: 12.5, color: C.muted }}>Cerrar</button>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 18 }}>
            <div>
              <div style={{ ...eyebrow, marginBottom: 6 }}>Facturas y notas de crédito</div>
              {detalle.docs.length === 0 ? <div style={sub}>Sin facturas en este corte.</div> :
                [...detalle.docs].sort((a, b) => (a.fcarga || "").localeCompare(b.fcarga || "")).map(x => (
                  <div key={x.id || x.factura} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "8px 0", borderBottom: `1px solid ${C.borderSoft}`, fontSize: 12.5 }}>
                    <span style={{ minWidth: 0 }}>
                      <div style={{ color: C.text, overflow: "hidden", textOverflow: "ellipsis" }}>{(x.periodo || x.notas || x.factura || "").trim() || "Sin descripción"}</div>
                      <div style={sub}>{x.tipo === "NC" ? "Nota de crédito" : "Factura"} · {x.fcarga || "sin fecha"} · {x.estatus || "Pendiente"}</div>
                    </span>
                    <span style={{ whiteSpace: "nowrap" }}>{num((x.tipo === "NC" ? -1 : 1) * (parseFloat(x.siniva) || 0))}</span>
                  </div>
                ))}
              {detalle.porCobrar > 0.5 && <div style={{ fontSize: 12, color: "#B45309", marginTop: 8 }}>Por cobrar de este corte: {fmtEntero(detalle.porCobrar)}</div>}
              {detalle.operado > 0 && (
                <div style={{ fontSize: 12, color: C.muted, marginTop: 8 }}>
                  Operado según rutas: <strong style={{ color: C.text }}>{fmtEntero(detalle.operado)}</strong> · facturado {fmtEntero(detalle.facturas)}
                  {Math.abs(detalle.facturas - detalle.operado) > 0.5 && <> · diferencia <strong style={{ color: detalle.difOperado ? "#B45309" : C.text }}>{fmtEntero(detalle.facturas - detalle.operado)}</strong></>}
                </div>
              )}
            </div>
            <div>
              <div style={{ ...eyebrow, marginBottom: 6 }}>De ingresos a utilidad</div>
              {[
                ["Ingresos", detalle.ingresos, true],
                ...Object.entries(detalle.porTipo).sort((a, b) => b[1] - a[1]).map(([t, v]) => [`− ${t}`, -v]),
                ["= Utilidad operativa", detalle.utilOper, true],
                ...(detalle.intereses ? [["− Intereses de préstamos", -detalle.intereses]] : []),
                [`− Impuesto ${TASA_SAT * 100}%`, -detalle.impuesto],
                ["= Utilidad neta", detalle.utilNeta, true],
              ].map(([label, v, bold]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "8px 0", borderBottom: `1px solid ${C.borderSoft}`, fontSize: 13, fontWeight: bold ? 600 : 400 }}>
                  <span>{label}</span>
                  <span style={{ display: "flex", gap: 10 }}>
                    {!bold && detalle.ingresos > 0 && <span style={sub}>{pctTxt(-v / detalle.ingresos)}</span>}
                    {num(v, bold)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div style={card}>
        <div style={{ ...titulo, marginBottom: 4 }}>Préstamos</div>
        <div style={{ fontSize: 12, color: C.muted, marginBottom: 10 }}>
          El dinero de un préstamo no es ingreso ni gasto: solo el interés es gasto, repartido entre los meses que duró.
        </div>
        <div style={{ ...eyebrow, margin: "6px 0" }}>Recibidos</div>
        {r.recibidos.length === 0 ? <div style={sub}>Sin préstamos registrados en el módulo Préstamos.</div> : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead><tr>
                <th style={{ ...th, textAlign: "left" }}>Concepto</th><th style={th}>Recibido</th><th style={th}>Liquidado</th>
                <th style={th}>Interés</th><th style={th}>Costo</th><th style={{ ...th, textAlign: "left" }}>Estatus</th>
              </tr></thead>
              <tbody>
                {r.recibidos.map(p => (
                  <tr key={p.id}>
                    <td style={{ ...td, textAlign: "left", whiteSpace: "normal" }}>{p.concepto || "—"}{p.notas && <div style={sub}>{p.notas}</div>}</td>
                    <td style={td}>{fmtEntero(p.recibido)}<div style={sub}>{p.fecha_recepcion || "—"}</div></td>
                    <td style={td}>{p.fecha_pago ? <>{fmtEntero(p.monto_pago)}<div style={sub}>{p.fecha_pago}</div></> : <span style={sub}>Pendiente</span>}</td>
                    <td style={td}>{p.interes ? fmtEntero(p.interes) : "—"}</td>
                    <td style={td}>
                      {p.interes > 0 && p.recibido > 0 && p.dias > 0 ? <>
                        {(p.interes / p.recibido * 100).toFixed(1)}% en {p.dias} días
                        <div style={sub}>≈ {pctTxt(p.interes / p.recibido * 365 / p.dias)} anual</div>
                      </> : "—"}
                    </td>
                    <td style={{ ...td, textAlign: "left" }}><Chip label={p.estatus} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {r.pagosPrestamo.length > 0 && (
          <div style={{ fontSize: 12, color: C.muted, marginTop: 8 }}>
            Pagos de préstamo capturados en Gastos (no se restan como gasto; el interés sale de la tabla de arriba):{" "}
            {r.pagosPrestamo.map(x => `${(x.concepto || "").trim()} ${fmtEntero(parseFloat(x.monto) || 0)} (${x.fecha})`).join(" · ")}
          </div>
        )}
        <div style={{ ...eyebrow, margin: "16px 0 6px" }}>
          Prestados por la empresa · por recuperar {fmtEntero(saldoOtorgado)}
        </div>
        {r.otorgados.length === 0 ? <div style={sub}>Sin préstamos otorgados (gastos tipo “{GASTO_PRESTAMO_OTORGADO}”).</div> :
          [...r.otorgados].sort((a, b) => (a.fecha || "").localeCompare(b.fecha || "")).map(x => (
            <div key={x.id} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "8px 0", borderBottom: `1px solid ${C.borderSoft}`, fontSize: 13 }}>
              <span>{(x.concepto || "").trim() || "Sin concepto"} <span style={sub}>· {x.fecha || "sin fecha"}</span></span>
              <span>{num(parseFloat(x.monto) || 0)}</span>
            </div>
          ))}
      </div>

      <div style={card}>
        <div style={{ ...titulo, marginBottom: 6 }}>Notas al estado de resultados</div>
        {r.notas.map(x => (
          <div key={x.id || x.factura} style={nota}>
            <strong>{(x.periodo || x.factura || "").trim()}</strong> · {x.fcarga || "sin fecha"} · {fmtEntero(parseFloat(x.siniva) || 0)}
            <div style={sub}>No es ingreso de operación (no lleva IVA o se marcó como nota): no se incluye en los ingresos ni en la utilidad.</div>
          </div>
        ))}
        {r.cortos.length > 0 && (
          <div style={nota}>
            <strong>Pagos que entraron incompletos:</strong> el cliente depositó {fmtEntero(r.cortos.reduce((s, x) => s + (parseFloat(x.coniva) || 0) - (parseFloat(x.monto_cobrado) || 0), 0))} menos
            de lo facturado en {r.cortos.length} factura{r.cortos.length !== 1 ? "s" : ""} ({[...new Set(r.cortos.map(x => nombreCorte(corteFactura(x) || corteDeFecha(x.fcarga))))].join(", ")}).
            <div style={sub}>La utilidad usa lo facturado; esta diferencia no se ha cobrado.</div>
          </div>
        )}
        <div style={nota}>
          <strong>Impuesto:</strong> {TASA_SAT * 100}% sobre los ingresos sin IVA de cada corte, la misma tasa del dashboard. Se paga conforme el cliente paga.
          <div style={sub}>El IVA no es ingreso: de cada depósito, el 12% neto (16% cobrado − 4% que retiene el cliente) le corresponde al SAT, menos el IVA de gastos con factura.</div>
        </div>
        {r.cobradoAnio > TOPE_RESICO && (
          <div style={{ ...nota, color: "#92400E" }}>
            <strong>⚠ Ingresos cobrados en {r.year}: {fmtEntero(r.cobradoAnio)} sin IVA.</strong> El tope anual de RESICO persona física es {fmtEntero(TOPE_RESICO)}. Revísalo con tu contador.
          </div>
        )}
        {r.vencidas.length > 0 && (
          <div style={{ ...nota, color: "#92400E" }}>
            <strong>⚠ Facturas con más de 60 días sin cobrar: {fmtEntero(r.vencidas.reduce((s, x) => s + (parseFloat(x.coniva) || 0), 0))} con IVA</strong>
            {r.vencidas.map(x => <div key={x.id || x.factura} style={sub}>{(x.periodo || x.factura || "").trim()} · {x.fcarga} · {fmtEntero(parseFloat(x.coniva) || 0)}</div>)}
          </div>
        )}
        {r.gastosFuera.length > 0 && (
          <div style={{ ...nota, color: "#92400E" }}>
            <strong>⚠ Gastos con fecha fuera de rango (no se incluyen, corrige la fecha en Gastos):</strong>
            {r.gastosFuera.map(x => <div key={x.id} style={sub}>{x.fecha || "sin fecha"} · {(x.concepto || "").trim() || "Sin concepto"} · {fmtEntero(parseFloat(x.siniva) || parseFloat(x.monto) || 0)}</div>)}
          </div>
        )}
        {r.sinCorte.length > 0 && (
          <div style={{ ...nota, color: "#92400E" }}>
            <strong>⚠ Facturas sin fecha de carga (no se pueden ubicar en un corte):</strong>
            {r.sinCorte.map(x => <div key={x.id || x.factura} style={sub}>{(x.periodo || x.factura || "").trim()} · {fmtEntero(parseFloat(x.siniva) || 0)}</div>)}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── FLUJO DE CAJA (pestaña del estado de resultados) ─────────────────────
// Caja real en azul y caja con impuestos en naranja: par validado para daltonismo
const COLOR_CAJA = SERIE.azul;
const TIPOS_MOVIMIENTO = ["Aportación", "Retiro", "Saldo en banco"];

const COLOR_CAJA_IMP = SERIE.naranja;
const fechaLarga = (s) => s ? new Date(s + "T12:00:00").toLocaleDateString("es-MX", { day: "numeric", month: "short", year: "numeric" }) : "";

// Un día de la caja: lo que entró y salió ese día, lo que puso el dueño y cómo quedó la caja
function TooltipCaja({ active, payload }) {
  if (!active || !payload?.length) return null;
  const x = payload[0].payload;
  const rojo = v => v < -0.5 ? "#B42318" : undefined;
  return (
    <div style={{ ...cajaTooltip, display: "grid", gap: 5, minWidth: 240 }}>
      <div style={{ fontWeight: 600, paddingBottom: 6, marginBottom: 2, borderBottom: `1px solid ${C.borderSoft}` }}>{fechaLarga(x.fecha)}</div>
      {(x.entra > 0 || x.sale > 0 || x.aporte > 0) && (
        <div style={{ display: "grid", gap: 3, paddingBottom: 6, marginBottom: 2, borderBottom: `1px solid ${C.borderSoft}` }}>
          {x.entra > 0 && <FilaTooltip label="Entró ese día" valor={`+${fmtEntero(x.entra)}`} />}
          {x.sale > 0 && <FilaTooltip label="Salió ese día" valor={`−${fmtEntero(x.sale)}`} />}
          {x.aporte > 0.5 && <FilaTooltip label="Puso el dueño (faltaba dinero)" valor={`+${fmtEntero(x.aporte)}`} colorValor={TONOS.aviso.color} />}
        </div>
      )}
      <FilaTooltip color={COLOR_CAJA} forma="area" label="Caja real" valor={fmtEntero(x.caja)} fuerte />
      <FilaTooltip color={COLOR_CAJA_IMP} forma="linea" label="Caja con impuestos" valor={fmtEntero(x.conImp)} colorValor={rojo(x.conImp)} />
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, paddingTop: 6, marginTop: 2, borderTop: `1px solid ${C.borderSoft}`, color: C.muted }}>
        <span>Inversión inicial calculada a esa fecha</span>
        <span style={{ fontWeight: 600, color: C.text }}>{fmtEntero(x.inversion)}</span>
      </div>
    </div>
  );
}

// Si dejo de operar hoy: caja + lo que me deben − lo que debo, partida por partida
function SiDejoDeOperar({ cierre: c }) {
  const filas = [
    { label: "Caja real hoy", monto: c.caja, fuerte: true },
    { label: `Facturas emitidas sin cobrar${c.cobrarFactN ? ` (${c.cobrarFactN})` : ""}`, monto: c.cobrarFact, nota: "lo que depositaría el cliente, ya con IVA y retenciones" },
    { label: "Trabajo hecho sin facturar", monto: c.sinFact, nota: c.sinFactDet.length ? c.sinFactDet.map(x => `${nombreCorte(x.corte)} ${fmtEntero(x.base)} sin IVA`).join(" · ") : "rutas de los últimos cortes que aún no se facturan" },
    ...(c.recuperar > 0.5 ? [{ label: "Préstamos que hizo la empresa, por recuperar", monto: c.recuperar }] : []),
    ...(c.porPagar > 0.5 ? [{ label: "Gastos por pagar", monto: -c.porPagar, resta: true }] : []),
    ...(c.prestamos > 0.5 ? [{ label: "Préstamos recibidos por liquidar (con interés)", monto: -c.prestamos, resta: true }] : []),
    ...(c.nomina.conTabulador ? [{ label: "Nómina de esta semana sin pagar", monto: -c.nomina.monto, resta: true,
      nota: c.nomina.pagadaHoy ? "la nómina de esta semana ya se capturó hoy"
        : `${c.nomina.rutas} ruta${c.nomina.rutas !== 1 ? "s" : ""} desde el domingo ${fechaLarga(c.nomina.desde)}, según el Tabulador${c.nomina.sinTarifa ? ` · ${c.nomina.sinTarifa} sin pago en el Tabulador (no se restan)` : ""}` }] : []),
    { label: "Si dejo de operar hoy · sin impuestos", monto: c.sinImp, total: true },
    { label: "Impuestos estimados", monto: -c.impuestos, resta: true, nota: "ISR + IVA de lo ya cobrado sin pago capturado y de lo que falta cobrar" },
    { label: "Si dejo de operar hoy · con impuestos", monto: c.conImp, total: true },
  ];
  const cifra = (label, v, color) => (
    <div style={{ flex: "1 1 200px", padding: "12px 14px", borderRadius: 10, background: "#F7F9F8", border: `1px solid ${C.borderSoft}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12.5, color: C.muted, marginBottom: 4 }}><Muestra color={color} />{label}</div>
      <div style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.025em", color: v < -0.5 ? "#B42318" : C.text }}>{fmtEntero(v)}</div>
    </div>
  );
  return (
    <Tarjeta titulo="Si dejo de operar hoy" sub="Lo que tendrías cuando el cliente te pague todo lo que te debe y tú pagues lo que debes"
      pie={!c.nomina.conTabulador ? "Todavía no se resta la nómina de los días ya trabajados que no se ha pagado: captura en el Tabulador cuánto se le paga a cada operador por ruta y se restará sola."
        : c.nomina.sinTarifa ? "Para que la nómina pendiente sea exacta, captura en el Tabulador el pago de las rutas que faltan." : null}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
        {cifra("Sin impuestos", c.sinImp, COLOR_CAJA)}
        {cifra("Con impuestos", c.conImp, COLOR_CAJA_IMP)}
      </div>
      {filas.map(f => (
        <div key={f.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, padding: "9px 0", borderBottom: `1px solid ${C.borderSoft}`, borderTop: f.total ? `1.5px solid ${C.text}` : undefined, fontSize: 13 }}>
          <span style={{ minWidth: 0 }}>
            <span style={{ fontWeight: f.total || f.fuerte ? 600 : 400, color: C.text }}>{!f.total && !f.fuerte ? (f.resta ? "− " : "+ ") : ""}{f.label}</span>
            {f.nota && <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>{f.nota}</div>}
          </span>
          <span style={{ whiteSpace: "nowrap", fontWeight: f.total || f.fuerte ? 600 : 400, color: f.monto < -0.5 ? "#B42318" : C.text, fontVariantNumeric: "tabular-nums" }}>{fmtEntero(f.monto)}</span>
        </div>
      ))}
    </Tarjeta>
  );
}

function FlujoCaja({ flujo, movimientos, movimientosFaltante, reloadMovimientos }) {
  const VACIO = { fecha: new Date().toISOString().slice(0, 10), tipo: "Saldo en banco", monto: "", notas: "" };
  const [form, setForm] = useState(VACIO);
  const [guardando, setGuardando] = useState(false);
  const [err, setErr] = useState("");
  const datos = flujo.lista.map(x => ({ ...x, corto: `${MES_CORTO[+x.corte.slice(5, 7) - 1]} ${x.corte.slice(2, 4)}` }));
  // Caja día por día hasta hoy (si hoy no hubo movimiento, la línea se extiende igual hasta hoy)
  const hoyF = new Date().toISOString().slice(0, 10);
  const dias = flujo.serie.length && flujo.serie[flujo.serie.length - 1].fecha < hoyF
    ? [...flujo.serie, { ...flujo.serie[flujo.serie.length - 1], fecha: hoyF, entra: 0, sale: 0, aporte: 0 }]
    : flujo.serie;
  const tickDia = (v) => { if (!v) return ""; const [y, m, d] = v.split("-"); return `${+d} ${MES_CORTO[+m - 1].toLowerCase()} ${y.slice(2)}`; };

  const guardar = async () => {
    if (!form.fecha || form.monto === "") { setErr("Fecha y monto son obligatorios"); return; }
    setGuardando(true); setErr("");
    const { error } = await sb.from("movimientos_caja").insert({ fecha: form.fecha, tipo: form.tipo, monto: parseFloat(form.monto), notas: form.notas || null });
    setGuardando(false);
    if (error) { setErr(error.message); return; }
    setForm(VACIO);
    reloadMovimientos();
  };
  const borrar = async (x) => {
    if (!window.confirm(`¿Eliminar ${x.tipo.toLowerCase()} de ${fmtEntero(x.monto)} del ${x.fecha}?`)) return;
    const { error } = await sb.from("movimientos_caja").delete().eq("id", x.id);
    if (error) alert(error.message); else reloadMovimientos();
  };

  const card   = { ...cardStyle, padding: "18px 20px", marginBottom: 16 };
  const titulo = { fontSize: 15, fontWeight: 600, color: C.text, letterSpacing: "-0.01em" };
  const th  = { padding: "10px 12px", fontSize: 12, fontWeight: 500, color: C.muted, background: C.head, borderBottom: `1px solid ${C.border}`, whiteSpace: "nowrap", textAlign: "right" };
  const td  = { padding: "10px 12px", fontSize: 13, color: C.text, borderBottom: `1px solid ${C.borderSoft}`, textAlign: "right", whiteSpace: "nowrap" };
  const sub = { fontSize: 12, color: C.muted };
  const num = (v, bold) => <span style={{ color: v < -0.5 ? "#B42318" : C.text, fontWeight: bold ? 600 : 400 }}>{fmtEntero(v)}</span>;

  return (
    <div>
      <div style={{ fontSize: 13, color: C.muted, marginBottom: 16, lineHeight: 1.55 }}>
        El dinero que realmente hay, en tiempo real: <strong style={{ color: C.text, fontWeight: 600 }}>caja de hoy = caja anterior + lo que entra − lo que se pagó</strong>.
        Si un día no alcanzó, lo que pusiste de tu bolsa regresa la caja a $0 y se anota aparte como inversión inicial calculada; no se resta de la caja.
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 12, marginBottom: 16 }}>
        <MiniKpi label="Caja real hoy (sin impuestos)" value={fmtEntero(flujo.caja)} sub="solo lo registrado: entradas − pagos" color={COLOR_CAJA} />
        <MiniKpi label="Caja con impuestos" value={fmtEntero(flujo.cajaConImp)} sub={`apartando ${fmtEntero(flujo.impPendiente)} estimados para el SAT`} color={flujo.cajaConImp < 0 ? ROJO : COLOR_CAJA_IMP} />
        <MiniKpi label="Inversión inicial calculada" value={fmtEntero(flujo.inversion)} sub={flujo.aportNecesaria > 0.5 ? `${fmtEntero(flujo.aportNecesaria)} puestos cuando faltó dinero · no se resta de la caja` : "aportaciones capturadas · no se resta de la caja"} />
        <MiniKpi label="Por cobrar al cliente" value={fmtEntero(flujo.porCobrar)} sub="facturado sin IVA aún no pagado" />
      </div>

      {(flujo.impReal < 0.5 || flujo.porPagar.n > 0) && (
        <div style={{ display: "grid", gap: 6, padding: "10px 14px", marginBottom: 16, borderRadius: 10, background: "#F7F9F8", border: `1px solid ${C.border}`, fontSize: 12.5, color: C.text2, lineHeight: 1.5 }}>
          {flujo.impReal < 0.5 && (
            <span style={{ display: "flex", gap: 8 }}><IconoEstado nivel="info" size={15} /><span>No hay pagos de impuestos registrados en Gastos: la caja sin impuestos supone que no se ha pagado nada al SAT. Cuando pagues, captúralo como gasto tipo “{GASTO_IMPUESTO}” y las dos cifras se acercan.</span></span>
          )}
          {flujo.porPagar.n > 0 && (
            <span style={{ display: "flex", gap: 8 }}><IconoEstado nivel="aviso" size={15} /><span>{flujo.porPagar.n} gasto{flujo.porPagar.n !== 1 ? "s" : ""} “Por pagar” o “En revisión” por {fmtEntero(flujo.porPagar.monto)} todavía no se resta{flujo.porPagar.n !== 1 ? "n" : ""}: se descuenta{flujo.porPagar.n !== 1 ? "n" : ""} el día que lo{flujo.porPagar.n !== 1 ? "s" : ""} marques como pagado{flujo.porPagar.n !== 1 ? "s" : ""}.</span></span>
          )}
        </div>
      )}

      <SiDejoDeOperar cierre={flujo.cierre} />

      <Tarjeta titulo="Caja día por día" sub="Cada vez que entra o sale dinero · hasta hoy"
        derecha={<Leyenda items={[{ color: COLOR_CAJA, label: "Caja real (sin impuestos)", forma: "area" }, { color: COLOR_CAJA_IMP, label: "Caja con impuestos", forma: "linea" }]} />}
        pie="Pasa el mouse sobre la gráfica para ver lo que entró y salió cada día, y lo que tuviste que poner cuando faltó dinero.">
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={dias} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="cajaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={COLOR_CAJA} stopOpacity={0.16} />
                <stop offset="100%" stopColor={COLOR_CAJA} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid {...CUADRICULA} />
            <XAxis dataKey="fecha" tickFormatter={tickDia} {...EJE_X} interval="preserveStartEnd" minTickGap={56} />
            <YAxis tickFormatter={fmtCorto} {...EJE_Y} />
            <ReferenceLine y={0} stroke="#B8C1BC" />
            <Tooltip content={<TooltipCaja />} cursor={{ stroke: "#B8C1BC", strokeWidth: 1 }} />
            <Area type="stepAfter" dataKey="caja" name="Caja real" stroke={COLOR_CAJA} strokeWidth={2} fill="url(#cajaGrad)" fillOpacity={1} isAnimationActive={false} activeDot={{ r: 5, fill: COLOR_CAJA, stroke: "#FFFFFF", strokeWidth: 2 }} />
            <Line type="stepAfter" dataKey="conImp" name="Caja con impuestos" stroke={COLOR_CAJA_IMP} strokeWidth={2} dot={false} activeDot={{ r: 5, fill: COLOR_CAJA_IMP, stroke: "#FFFFFF", strokeWidth: 2 }} isAnimationActive={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </Tarjeta>

      <div style={card}>
        <div style={{ ...titulo, marginBottom: 4 }}>¿Dónde está tu utilidad?</div>
        <div style={{ ...sub, marginBottom: 10 }}>De la utilidad acumulada a la caja real de hoy, partida por partida. Cuadra al peso.</div>
        {flujo.puente.map(p => (
          <div key={p.label} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "9px 0", borderBottom: `1px solid ${C.borderSoft}`, fontSize: 13, fontWeight: p.total ? 600 : 400, borderTop: p.label === "Caja real hoy" ? `1.5px solid ${C.text}` : undefined }}>
            <span>{p.label}</span>
            {num(p.monto, p.total)}
          </div>
        ))}
      </div>

      <div style={{ ...card, padding: 0, overflow: "hidden" }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...th, textAlign: "left" }}>Corte</th>
                <th style={th}>Cobrado</th><th style={th}>Préstamos y aportaciones</th><th style={th}>Gastos</th>
                <th style={th}>Préstamos y retiros</th><th style={th}>Impuestos registrados</th><th style={th}>Flujo neto</th><th style={th}>Caja al cierre</th><th style={th}>Con impuestos</th>
              </tr>
            </thead>
            <tbody>
              {datos.map(x => (
                <tr key={x.corte} style={{ background: x.enCurso ? "#FCFCFA" : "#FFFFFF" }}>
                  <td style={{ ...td, textAlign: "left" }}>
                    <div style={{ fontWeight: 600 }}>{nombreCorte(x.corte)}{x.enCurso && <span style={{ marginLeft: 8, fontSize: 11, fontWeight: 500, padding: "1px 8px", borderRadius: 999, background: TONOS.aviso.bg, color: TONOS.aviso.color, verticalAlign: "1px" }}>en curso</span>}</div>
                    <div style={sub}>{rangoCorte(x.corte)}</div>
                  </td>
                  <td style={td}>{num(x.cobros)}</td>
                  <td style={td}>{num(x.prestamos + x.aportaciones + x.aportNecesaria)}{x.aportNecesaria > 0.5 && <div style={sub}>{fmtEntero(x.aportNecesaria)} puso el dueño</div>}</td>
                  <td style={td}>{num(x.gastos)}</td>
                  <td style={td}>{num(x.otorgados + x.pagosPrestamo + x.retiros)}</td>
                  <td style={td}>{num(x.impuestos)}</td>
                  <td style={td}>{num(x.neto, true)}</td>
                  <td style={td}>{num(x.caja, true)}</td>
                  <td style={td}>{num(x.cajaConImp)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div style={card}>
        <div style={{ ...titulo, marginBottom: 4 }}>Cuadre con el banco</div>
        <div style={{ ...sub, marginBottom: 10 }}>
          Captura el saldo real del banco de algún día para comparar contra lo calculado, y tus aportaciones o retiros de dinero.
          La diferencia es lo que falta por capturar (comisiones, impuestos reales, gastos no registrados).
        </div>
        {movimientosFaltante ? (
          <div style={{ fontSize: 13, color: "#92400E" }}>Falta crear la tabla de movimientos en Supabase (supabase/movimientos_caja.sql).</div>
        ) : (
          <>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 8, alignItems: "end", marginBottom: 10 }}>
              <Field label="Fecha"><Input type="date" value={form.fecha} onChange={e => setForm(f => ({ ...f, fecha: e.target.value }))} /></Field>
              <Field label="Tipo">
                <select value={form.tipo} onChange={e => setForm(f => ({ ...f, tipo: e.target.value }))} style={{ ...selectStyle, color: C.text }}>
                  {TIPOS_MOVIMIENTO.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </Field>
              <Field label="Monto"><Input type="number" placeholder="0.00" value={form.monto} onChange={e => setForm(f => ({ ...f, monto: e.target.value }))} /></Field>
              <Field label="Notas"><Input placeholder="Opcional" value={form.notas} onChange={e => setForm(f => ({ ...f, notas: e.target.value }))} /></Field>
              <button onClick={guardar} disabled={guardando} style={{ ...btnPrimario, justifyContent: "center", padding: "9px 16px", cursor: guardando ? "not-allowed" : "pointer", opacity: guardando ? 0.7 : 1 }}>
                {guardando ? "Guardando..." : "Agregar"}
              </button>
            </div>
            <ErrBanner msg={err} />
            {flujo.checkpoints.map(x => (
              <div key={x.id} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "9px 0", borderBottom: `1px solid ${C.borderSoft}`, fontSize: 13, flexWrap: "wrap" }}>
                <span>Banco al {x.fecha}: <strong>{fmtEntero(x.monto)}</strong> <span style={sub}>· caja real calculada {fmtEntero(x.calculado)}</span></span>
                <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "2px 9px", borderRadius: 999, fontSize: 12, fontWeight: 500, background: (Math.abs(x.diferencia) < 1 ? TONOS.bien : TONOS.aviso).bg, color: (Math.abs(x.diferencia) < 1 ? TONOS.bien : TONOS.aviso).color }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: (Math.abs(x.diferencia) < 1 ? TONOS.bien : TONOS.aviso).dot }} />
                    {Math.abs(x.diferencia) < 1 ? "Cuadra" : `Diferencia ${fmtEntero(x.diferencia)}`}
                  </span>
                  <button onClick={() => borrar(x)} style={{ fontSize: 12, fontWeight: 500, color: "#B42318", background: "transparent", border: "none", cursor: "pointer", padding: "2px 4px" }}>Eliminar</button>
                </span>
              </div>
            ))}
            {(movimientos || []).filter(x => x.tipo !== "Saldo en banco").sort((a, b) => b.fecha.localeCompare(a.fecha)).map(x => (
              <div key={x.id} style={{ display: "flex", justifyContent: "space-between", gap: 10, padding: "9px 0", borderBottom: `1px solid ${C.borderSoft}`, fontSize: 13 }}>
                <span>{x.tipo} · {x.fecha}{x.notas && <span style={sub}> · {x.notas}</span>}</span>
                <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
                  {num(x.tipo === "Retiro" ? -parseFloat(x.monto) : parseFloat(x.monto))}
                  <button onClick={() => borrar(x)} style={{ fontSize: 12, fontWeight: 500, color: "#B42318", background: "transparent", border: "none", cursor: "pointer", padding: "2px 4px" }}>Eliminar</button>
                </span>
              </div>
            ))}
          </>
        )}
      </div>

      <div style={{ ...card, fontSize: 12, color: C.muted, lineHeight: 1.6 }}>
        <strong style={{ color: C.text, fontWeight: 600 }}>Cómo se calcula.</strong> Caja de hoy = caja anterior + lo que entra − lo que se pagó, día por día.
        Entra: lo que depositó el cliente (el monto cobrado real o el neto de la factura, que ya trae el IVA y descuenta las retenciones), préstamos recibidos y aportaciones.
        Sale: los gastos pagados por su monto (los “Por pagar” o “En revisión” no), préstamos otorgados, pagos de préstamo, impuestos capturados como gasto “{GASTO_IMPUESTO}” y retiros.
        Si un día la caja no alcanzó, el dueño puso la diferencia: la caja vuelve a $0 y lo puesto se suma a la inversión inicial calculada, que se muestra aparte y no se resta.
        La caja con impuestos además aparta, para los meses sin pago capturado, el {((TASA_SAT - RET_ISR_CLIENTE) * 100).toFixed(2)}% de ISR
        (el {TASA_SAT * 100}% menos el {RET_ISR_CLIENTE * 100}% que ya retiene el cliente) y el {IVA_NETO_COBRADO * 100}% de IVA (16% − 4% retenido, menos el IVA de gastos con factura) de lo cobrado,
        que se paga el día 17 del mes siguiente: hoy son {fmtEntero(flujo.impPendiente)}{flujo.impPorPagar > 0.5 ? `, de los cuales ${fmtEntero(flujo.impPorPagar)} vencen el próximo 17` : ""}
        {flujo.impReal > 0.5 ? `; ya se capturaron ${fmtEntero(flujo.impReal)} pagados` : ""}.
      </div>
    </div>
  );
}

// ─── MÓDULO BITÁCORA ──────────────────────────────────────────────────────
// Quién cambió qué y cuándo, con el valor anterior y el nuevo. La escribe la base de datos
// (supabase/bitacora.sql), así que registra los cambios hechos desde cualquier lugar.
const ACCIONES = { INSERT: "Alta", UPDATE: "Cambio", DELETE: "Borrado" };
const NOMBRE_TABLA = { rutas: "Rutas", gastos: "Gastos", ingresos: "Ingresos", prestamos: "Préstamos", clientes: "Clientes", operadores: "Operadores", unidades: "Unidades", maniobras: "Maniobras", movimientos_caja: "Movimientos de caja", alertas_revisadas: "Alertas revisadas", tabulador: "Tabulador" };
const CAMPOS_RESUMEN = ["fecha", "concepto", "factura", "periodo", "nombre", "operador", "cliente_id", "monto", "siniva", "flete_siniva", "tipo_gasto", "tipo", "estatus"];
const LOTE_BITACORA = 300;

function ModBitacora() {
  const [filas, setFilas] = useState(null);
  const [err, setErr] = useState("");
  const [hayMas, setHayMas] = useState(false);
  const [filtros, setFiltros] = useState({ usuario: "", tabla: "", texto: "" });

  const cargar = useCallback(async (antesDe) => {
    let q = sb.from("bitacora").select("*").order("id", { ascending: false }).limit(LOTE_BITACORA);
    if (antesDe) q = q.lt("id", antesDe);
    const { data, error } = await q;
    if (error) { setErr(error.message); setFilas(f => f || []); return; }
    setFilas(f => antesDe ? [...(f || []), ...data] : data);
    setHayMas(data.length === LOTE_BITACORA);
  }, []);
  useEffect(() => { cargar(); }, [cargar]);

  const valor = v => v == null || v === "" ? "—" : typeof v === "object" ? JSON.stringify(v) : String(v);
  const resumen = (x) => {
    if (x.accion === "UPDATE") {
      const cambios = Object.keys(x.despues || {}).filter(k => k !== "created_at" && JSON.stringify(x.antes?.[k]) !== JSON.stringify(x.despues[k]));
      return cambios.length ? cambios.map(k => `${k}: ${valor(x.antes?.[k])} → ${valor(x.despues[k])}`).join(" · ") : "Sin cambios de valor";
    }
    const reg = x.despues || x.antes || {};
    return CAMPOS_RESUMEN.filter(k => reg[k] != null && reg[k] !== "").map(k => `${k}: ${valor(reg[k])}`).join(" · ");
  };
  const usuarios = [...new Set((filas || []).map(x => x.usuario))].sort();
  const tablas = [...new Set((filas || []).map(x => x.tabla))].sort();
  const visibles = (filas || []).filter(x =>
    (!filtros.usuario || x.usuario === filtros.usuario) && (!filtros.tabla || x.tabla === filtros.tabla) &&
    (!filtros.texto || `${x.registro_id} ${resumen(x)}`.toLowerCase().includes(filtros.texto.toLowerCase())));

  if (err && /bitacora/.test(err)) return <div style={{ fontSize: 13, color: "#92400E" }}>Falta activar la bitácora en Supabase (supabase/bitacora.sql).</div>;

  return (
    <div>
      <div style={{ ...cardStyle, display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 14, padding: "12px 14px" }}>
        <select value={filtros.usuario} onChange={e => setFiltros(f => ({ ...f, usuario: e.target.value }))} style={{ ...selectStyle, width: "auto", minWidth: 180 }}>
          <option value="">Todos los usuarios</option>
          {usuarios.map(u => <option key={u} value={u}>{u}</option>)}
        </select>
        <select value={filtros.tabla} onChange={e => setFiltros(f => ({ ...f, tabla: e.target.value }))} style={{ ...selectStyle, width: "auto", minWidth: 160 }}>
          <option value="">Todos los módulos</option>
          {tablas.map(t => <option key={t} value={t}>{NOMBRE_TABLA[t] || t}</option>)}
        </select>
        <input placeholder="Buscar (ID, concepto, monto...)" value={filtros.texto} onChange={e => setFiltros(f => ({ ...f, texto: e.target.value }))} style={{ ...inputStyle, width: "auto", flex: 1, minWidth: 200 }} />
      </div>
      <div style={tablaWrap}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead><tr><Th>Fecha y hora</Th><Th>Usuario</Th><Th>Acción</Th><Th>Módulo</Th><Th>Registro</Th><Th>Detalle</Th></tr></thead>
          <tbody>
            {filas === null ? <Loading /> : visibles.length === 0 ? <EmptyRow cols={6} msg="Sin cambios registrados" /> :
              visibles.map(x => (
                <tr key={x.id}>
                  <Td>{new Date(x.fecha).toLocaleString("es-MX", { dateStyle: "short", timeStyle: "short" })}</Td>
                  <Td bold>{x.usuario}</Td>
                  <Td>{(() => { const t = x.accion === "DELETE" ? TONOS.critico : x.accion === "INSERT" ? TONOS.bien : TONOS.info; return (
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 500, padding: "2px 8px 2px 7px", borderRadius: 999, background: t.bg, color: t.color }}>
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: t.dot }} />{ACCIONES[x.accion] || x.accion}
                    </span>); })()}</Td>
                  <Td>{NOMBRE_TABLA[x.tabla] || x.tabla}</Td>
                  <Td><IdBadge id={x.registro_id} /></Td>
                  <td style={{ padding: "10px 12px", fontSize: 12.5, color: C.text2, borderBottom: `1px solid ${C.borderSoft}`, maxWidth: 520, wordBreak: "break-word", lineHeight: 1.5 }}>{resumen(x)}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {hayMas && (
        <button onClick={() => cargar(filas[filas.length - 1].id)} style={{ ...btnSecundario, marginTop: 12 }}>
          Cargar cambios anteriores
        </button>
      )}
    </div>
  );
}

// ─── MÓDULO ALERTAS ───────────────────────────────────────────────────────
// Notas de lo que hay que revisar. Cada nota lleva al módulo del dato mostrando solo esos
// registros, para que una persona los valide y corrija ahí con los botones normales.
function ModAlertas({ alertas, revisadas, revisadasFaltante, irA, recargar }) {
  const [ocupado, setOcupado] = useState(null);
  const [abiertas, setAbiertas] = useState({});
  const n = v => parseFloat(v) || 0;

  const correr = async (clave, fn) => {
    setOcupado(clave);
    try { await fn(); }
    catch (e) { alert(e.message || "No se pudo guardar"); }
    finally { setOcupado(null); }
  };
  const validar = (clave, nota) => correr(clave, async () => {
    if (!window.confirm(`¿Validar como correcto?\n\n${nota}\n\nLa nota dejará de aparecer mientras estos registros no cambien.`)) return;
    const { error } = await sb.from("alertas_revisadas").insert({ clave, nota });
    if (error) throw error;
    await recargar.revisadas();
  });
  const reabrir = (x) => correr(x.clave, async () => {
    const { error } = await sb.from("alertas_revisadas").delete().eq("clave", x.clave);
    if (error) throw error;
    await recargar.revisadas();
  });

  const MODULO = { gastos: "Gastos", rutas: "Rutas", ingresos: "Ingresos" };
  // Cada nota: texto del enlace, módulo e ids a mostrar; con clave, se puede validar como correcta
  const notasDe = (a) => {
    if (a.tipo === "gastos-fecha") return a.items.map(g => ({ key: g.id, modulo: "gastos", ids: [g.id],
      texto: <>Fecha <strong style={{ color: ROJO }}>{g.fecha || "vacía"}</strong> · {(g.concepto || "").trim() || "Sin concepto"} · {fmtEntero(n(g.monto))}</> }));
    if (a.tipo === "gastos-duplicados") return a.grupos.map(g => { const x = g.registros[0]; return { key: g.clave, modulo: "gastos", ids: g.registros.map(r => r.id), clave: g.clave,
      nota: `Gastos ${x.fecha} · ${(x.concepto || "").trim()} · ${fmtEntero(n(x.monto))} (${g.registros.length} iguales)`,
      texto: <>{g.registros.length}× {(x.concepto || "").trim()} · {fmtEntero(n(x.monto))} · {x.fecha}{x.operador ? ` · ${x.operador}` : ""}</> }; });
    if (a.tipo === "rutas-duplicadas") return a.grupos.map(g => { const x = g.registros[0]; return { key: g.clave, modulo: "rutas", ids: g.registros.map(r => r.id), clave: g.clave,
      nota: `Rutas ${x.fecha} · ${x.operador} · ${x.cliente_id} · ${fmtEntero(n(x.flete_siniva || x.flete))} (${g.registros.length} iguales)`,
      texto: <>{x.fecha} · {x.operador} · {x.cliente_id} · {fmtEntero(n(x.flete_siniva || x.flete))} · {g.registros.length} iguales ({g.registros.map(r => r.id).join(", ")})</> }; });
    if (a.tipo === "facturas-vencidas") return a.items.map(x => ({ key: x.id, modulo: "ingresos", ids: [x.id],
      texto: <>{(x.periodo || x.factura || "").trim()} · facturada el {x.fcarga} · {fmtEntero(n(x.coniva))}</> }));
    if (a.tipo === "falta-facturar") return a.grupos.map(g => ({ key: g.clave, modulo: "ingresos", ids: g.ids, clave: g.clave,
      nota: `Corte ${nombreCorte(g.corte)}: diferencia de ${fmtEntero(g.operado - g.facturas)} entre rutas y facturas`,
      texto: <>Corte {nombreCorte(g.corte)}: operado {fmtEntero(g.operado)}, facturado {fmtEntero(g.facturas)} → faltan <strong>{fmtEntero(g.operado - g.facturas)}</strong> (ver sus facturas)</> }));
    return [];
  };

  const card = { ...cardStyle, padding: "16px 18px", marginBottom: 12 };
  const sub = { fontSize: 12, color: C.muted };
  const enlace = { background: "none", border: "none", padding: 0, cursor: "pointer", color: "#1F5FBF", textDecoration: "underline", textDecorationColor: "rgba(31,95,191,0.3)", textUnderlineOffset: 3, textAlign: "left", fontSize: 13, lineHeight: 1.5, fontFamily: "inherit" };
  const botonChico = { ...btnSecundario, fontSize: 12, padding: "4px 10px", borderRadius: 7, color: C.text2, flexShrink: 0 };
  const MAX_NOTAS = 10;
  const criticas = alertas.filter(a => a.nivel === "critica").length;
  const avisos = alertas.filter(a => a.nivel === "aviso").length;

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12, marginBottom: 16 }}>
        <MiniKpi label="Críticas" value={criticas} sub="atender hoy" color={criticas ? ROJO : C.greenStrong} />
        <MiniKpi label="Avisos" value={avisos} sub="revisar y validar" color={avisos ? "#E39B1B" : C.greenStrong} />
        <MiniKpi label="Validadas como correctas" value={(revisadas || []).length} sub="ya no aparecen" />
      </div>
      <div style={{ fontSize: 13, color: C.muted, marginBottom: 16, lineHeight: 1.55 }}>
        Cada enlace abre el módulo donde está el dato, mostrando solo esos registros. Ahí se revisan y se corrigen con los botones de editar o eliminar.
        Todo cambio queda en la Bitácora con el nombre de quien lo hizo.
      </div>
      {alertas.length === 0 && <div style={{ ...card, display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: C.greenStrong, fontWeight: 500 }}><IconoEstado nivel="bien" />Sin alertas: todo en orden.</div>}
      {alertas.map(a => {
        const notas = notasDe(a);
        const visibles = abiertas[a.id] ? notas : notas.slice(0, MAX_NOTAS);
        const modulo = notas[0]?.modulo;
        return (
          <div key={a.id} style={{ ...card, boxShadow: `inset 3px 0 0 ${NIVEL_ALERTA[a.nivel].punto}, ${SOMBRA}` }}>
            <div style={{ display: "flex", gap: 12 }}>
              <span style={{ marginTop: 1 }}><IconoEstado nivel={a.nivel} /></span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{a.titulo}</div>
                <div style={{ fontSize: 12.5, color: C.muted, marginTop: 2, marginBottom: 4, lineHeight: 1.5 }}>{a.detalle}</div>
                {visibles.map(x => (
                  <div key={x.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: `1px solid ${C.borderSoft}` }}>
                    <button onClick={() => irA(x.modulo, x.ids, a.titulo)} style={enlace}>{x.texto} → {MODULO[x.modulo]}</button>
                    {x.clave && !revisadasFaltante && (
                      <button disabled={!!ocupado} onClick={() => validar(x.clave, x.nota)} style={botonChico}>{ocupado === x.clave ? "..." : "Validado, no es error"}</button>
                    )}
                  </div>
                ))}
                <div style={{ display: "flex", gap: 14, marginTop: 8, flexWrap: "wrap" }}>
                  {notas.length > MAX_NOTAS && (
                    <button onClick={() => setAbiertas(s => ({ ...s, [a.id]: !s[a.id] }))} style={enlace}>{abiertas[a.id] ? "Ver menos" : `Ver las ${notas.length} notas`}</button>
                  )}
                  {notas.length > 1 && modulo && (
                    <button onClick={() => irA(modulo, notas.flatMap(x => x.ids), a.titulo)} style={enlace}>Ver todos en {MODULO[modulo]}</button>
                  )}
                  {a.accion && <button onClick={() => irA(a.accion.modulo)} style={enlace}>{a.accion.label}</button>}
                </div>
              </div>
            </div>
          </div>
        );
      })}
      {revisadasFaltante && (
        <div style={{ ...card, fontSize: 12.5, color: TONOS.aviso.color, background: TONOS.aviso.bg, borderColor: "#F5DDB0" }}>
          Para poder validar notas como correctas falta crear la tabla en Supabase (supabase/alertas_revisadas.sql).
        </div>
      )}
      {(revisadas || []).length > 0 && (
        <div style={card}>
          <div style={{ fontSize: 14, fontWeight: 600, color: C.text, marginBottom: 4 }}>Validadas como correctas</div>
          {[...revisadas].sort((a, b) => (b.created_at || "").localeCompare(a.created_at || "")).map(x => (
            <div key={x.clave} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: `1px solid ${C.borderSoft}`, fontSize: 13 }}>
              <div style={{ minWidth: 0 }}>
                <div>{x.nota || x.clave}</div>
                <div style={sub}>{x.usuario || "—"} · {new Date(x.created_at).toLocaleString("es-MX", { dateStyle: "short", timeStyle: "short" })}</div>
              </div>
              <button disabled={!!ocupado} onClick={() => reabrir(x)} style={botonChico}>Reabrir</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Aviso en Gastos, Rutas o Ingresos cuando se llegó desde una alerta: solo se ven esos registros
function FocoBanner({ foco, n, onQuitar }) {
  if (!foco) return null;
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap", padding: "10px 14px", marginBottom: 14, borderRadius: 10, background: TONOS.aviso.bg, border: "1px solid #F5DDB0", fontSize: 13, color: TONOS.aviso.color }}>
      <span style={{ display: "flex", alignItems: "center", gap: 10 }}><IconoEstado nivel="aviso" size={16} /><span><strong style={{ fontWeight: 600 }}>{foco.titulo}</strong> · mostrando {n} registro{n !== 1 ? "s" : ""} de la alerta. Edítalos o elimínalos con los botones de cada fila.</span></span>
      <button onClick={onQuitar} style={{ ...btnSecundario, padding: "5px 12px", fontSize: 12.5, color: TONOS.aviso.color, borderColor: "#EBCB8E" }}>Ver todos</button>
    </div>
  );
}

// ─── MÓDULO MI CUENTA ─────────────────────────────────────────────────────
// Nombre que se muestra en la app y cambio de contraseña. Las altas y bajas de personas se
// hacen en Supabase → Authentication → Users.
function ModCuenta({ usuario, onNombre }) {
  const [nombre, setNombre] = useState(usuario?.nombre || "");
  const [msgNombre, setMsgNombre] = useState("");
  const [nueva, setNueva] = useState("");
  const [confirma, setConfirma] = useState("");
  const [errClave, setErrClave] = useState("");
  const [msgClave, setMsgClave] = useState("");
  const [guardando, setGuardando] = useState(false);

  const guardarNombre = async () => {
    setGuardando(true); setMsgNombre("");
    const { error } = await sb.auth.updateUser({ data: { nombre: nombre.trim() } });
    setGuardando(false);
    if (error) { setMsgNombre(error.message); return; }
    onNombre(nombre.trim());
    setMsgNombre("✓ Nombre guardado");
  };
  const guardarClave = async () => {
    setErrClave(""); setMsgClave("");
    if (nueva.length < 8) { setErrClave("Usa al menos 8 caracteres"); return; }
    if (nueva !== confirma) { setErrClave("Las contraseñas no coinciden"); return; }
    setGuardando(true);
    const { error } = await sb.auth.updateUser({ password: nueva });
    setGuardando(false);
    if (error) { setErrClave(error.message); return; }
    setNueva(""); setConfirma("");
    setMsgClave("✓ Contraseña actualizada. Úsala la próxima vez que entres.");
  };

  const card = { ...cardStyle, padding: "20px 22px", marginBottom: 16, maxWidth: 560 };
  const titulo = { fontSize: 15, fontWeight: 600, color: C.text, letterSpacing: "-0.01em", marginBottom: 16, paddingBottom: 12, borderBottom: `1px solid ${C.borderSoft}` };
  const boton = { ...btnPrimario, cursor: guardando ? "not-allowed" : "pointer", opacity: guardando ? 0.7 : 1 };

  return (
    <div>
      <div style={card}>
        <div style={titulo}>Tus datos</div>
        <div style={{ display: "grid", gap: 10 }}>
          <Field label="Correo (con el que entras)"><Input value={usuario?.email || ""} disabled /></Field>
          <Field label="Nombre que se muestra"><Input placeholder="Ej. G Romero" value={nombre} onChange={e => setNombre(e.target.value)} /></Field>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 12 }}>
          <button disabled={guardando} onClick={guardarNombre} style={boton}>Guardar nombre</button>
          {msgNombre && <span style={{ fontSize: 12, color: msgNombre.startsWith("✓") ? C.greenStrong : ROJO }}>{msgNombre}</span>}
        </div>
      </div>
      <div style={card}>
        <div style={titulo}>Cambiar contraseña</div>
        <div style={{ display: "grid", gap: 10 }}>
          <Field label="Nueva contraseña"><Input type="password" autoComplete="new-password" value={nueva} onChange={e => setNueva(e.target.value)} /></Field>
          <Field label="Confírmala"><Input type="password" autoComplete="new-password" value={confirma} onChange={e => setConfirma(e.target.value)} /></Field>
        </div>
        <ErrBanner msg={errClave} />
        <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: 12 }}>
          <button disabled={guardando} onClick={guardarClave} style={boton}>Guardar contraseña</button>
          {msgClave && <span style={{ fontSize: 12, color: C.greenStrong }}>{msgClave}</span>}
        </div>
      </div>
      <div style={{ ...card, fontSize: 12, color: C.muted, lineHeight: 1.6 }}>
        Para dar de alta o de baja a una persona: Supabase → Authentication → Users. Cada cambio que alguien hace en la plataforma
        queda en la Bitácora con su correo.
      </div>
    </div>
  );
}

// ─── COPY FIELD ───────────────────────────────────────────────────────────
function CopyField({ value, label }) {
  const [copied, setCopied] = useState(false);
  if (!value) return <span style={{ color: C.muted }}>—</span>;
  const copy = () => {
    navigator.clipboard.writeText(value).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <span style={{ fontFamily: "monospace", fontSize: 12 }}>{value}</span>
      <button onClick={copy} title={`Copiar ${label}`} style={{
        padding: "2px 8px", borderRadius: 6, fontSize: 10, fontWeight: 600,
        cursor: "pointer", border: "1px solid #E3E8E5",
        background: copied ? C.greenSoft : "#FFFFFF",
        color: copied ? C.greenStrong : C.muted,
        transition: "all 0.2s", flexShrink: 0,
      }}>
        {copied ? "✓ Copiado" : "Copiar"}
      </button>
    </div>
  );
}

// ─── SECTION TITLE ────────────────────────────────────────────────────────
function SectionTitle({ children }) {
  return (
    <div style={{
      ...eyebrow, marginBottom: 12, marginTop: 20,
      paddingBottom: 8, borderBottom: `1px solid ${C.border}`,
    }}>
      {children}
    </div>
  );
}

// ─── MINI KPI ─────────────────────────────────────────────────────────────
// El monto va en tinta; solo una cifra negativa (rojo) se pinta. Los demás colores
// se muestran como un punto junto a la etiqueta.
function MiniKpi({ label, value, sub, color }) {
  const negativo = color === ROJO || color === "#C62828";
  return (
    <div style={{ ...cardStyle, padding: "14px 16px", minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 500, color: C.muted, marginBottom: 8, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
        {color && !negativo && <span style={{ width: 7, height: 7, borderRadius: "50%", background: color, flexShrink: 0 }} />}
        {label}
      </div>
      <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", color: negativo ? "#B42318" : C.text, lineHeight: 1.1, marginBottom: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}><MontoGrande value={value} /></div>
      {sub && <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.4 }}>{sub}</div>}
    </div>
  );
}

// ─── MÓDULO CONSULTAS ─────────────────────────────────────────────────────
// Constructor visual de consultas estilo "Minitab" — agrupa, agrega y grafica
const TABLE_SCHEMAS = {
  rutas: { label: "Rutas", fields: [
    { key: "fecha",        label: "Fecha",         type: "date" },
    { key: "cliente_id",   label: "Cliente",       type: "text" },
    { key: "operador",     label: "Operador",      type: "text" },
    { key: "unidad_id",    label: "Unidad",        type: "text" },
    { key: "flete",        label: "Flete",         type: "number", money: true },
    { key: "flete_siniva", label: "Flete sin IVA", type: "number", money: true },
    { key: "flete_coniva", label: "Flete con IVA", type: "number", money: true },
  ]},
  gastos: { label: "Gastos", fields: [
    { key: "fecha",        label: "Fecha",        type: "date" },
    { key: "tipo_gasto",   label: "Tipo gasto",   type: "text" },
    { key: "estatus_pago", label: "Estatus pago", type: "text" },
    { key: "monto",        label: "Monto",        type: "number", money: true },
    { key: "siniva",       label: "Sin IVA",      type: "number", money: true },
    { key: "coniva",       label: "Con IVA",      type: "number", money: true },
    { key: "operador",     label: "Operador",     type: "text" },
    { key: "unidad",       label: "Unidad",       type: "text" },
  ]},
  ingresos: { label: "Ingresos / Facturas", fields: [
    { key: "fcarga",        label: "Fecha de carga", type: "date" },
    { key: "fecha_pago",    label: "Fecha de pago",  type: "date" },
    { key: "fvence",        label: "Fecha vence",    type: "date" },
    { key: "estatus",       label: "Estatus",        type: "text" },
    { key: "tipo",          label: "Tipo",           type: "text" },
    { key: "siniva",        label: "Sin IVA",        type: "number", money: true },
    { key: "coniva",        label: "Con IVA",        type: "number", money: true },
    { key: "monto_cobrado", label: "Monto cobrado",  type: "number", money: true },
    { key: "factura",       label: "Factura",        type: "text" },
    { key: "periodo",       label: "Período",        type: "text" },
  ]},
  operadores: { label: "Operadores", fields: [
    { key: "nombre",   label: "Nombre",   type: "text" },
    { key: "estatus",  label: "Estatus",  type: "text" },
    { key: "unidad",   label: "Unidad",   type: "text" },
    { key: "telefono", label: "Teléfono", type: "text" },
  ]},
  unidades: { label: "Unidades", fields: [
    { key: "economico",   label: "Económico", type: "text" },
    { key: "tipo_unidad", label: "Tipo",      type: "text" },
    { key: "propiedad",   label: "Propiedad", type: "text" },
    { key: "marca",       label: "Marca",     type: "text" },
    { key: "modelo",      label: "Modelo",    type: "text" },
  ]},
  clientes: { label: "Clientes", fields: [
    { key: "nombre", label: "Nombre", type: "text" },
    { key: "rfc",    label: "RFC",    type: "text" },
  ]},
};

const AGG_FUNCS = {
  count:    { label: "Conteo",          needsField: false },
  sum:      { label: "Suma",            needsField: true,  numeric: true },
  avg:      { label: "Promedio",        needsField: true,  numeric: true },
  min:      { label: "Mínimo",          needsField: true,  numeric: true },
  max:      { label: "Máximo",          needsField: true,  numeric: true },
  median:   { label: "Mediana",         needsField: true,  numeric: true },
  std:      { label: "Desv. estándar",  needsField: true,  numeric: true },
  distinct: { label: "Únicos (cuenta)", needsField: true,  numeric: false },
};

const DATE_GRANS = {
  dia:       "Día",
  semana:    "Semana ISO",
  mes:       "Mes",
  trimestre: "Trimestre",
  año:       "Año",
  diaSemana: "Día de la semana",
};

function _agg(vals, fn) {
  if (fn === "count") return vals.length;
  if (fn === "distinct") return new Set(vals.map(v => v == null ? "" : String(v))).size;
  const nums = vals.filter(v => v !== null && v !== undefined && v !== "" && !isNaN(parseFloat(v))).map(v => parseFloat(v));
  if (!nums.length) return 0;
  switch (fn) {
    case "sum":    return nums.reduce((a, b) => a + b, 0);
    case "avg":    return nums.reduce((a, b) => a + b, 0) / nums.length;
    case "min":    return Math.min(...nums);
    case "max":    return Math.max(...nums);
    case "median": {
      const s = [...nums].sort((a, b) => a - b);
      const m = Math.floor(s.length / 2);
      return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
    }
    case "std": {
      if (nums.length < 2) return 0;
      const mean = nums.reduce((a, b) => a + b, 0) / nums.length;
      const variance = nums.reduce((a, b) => a + (b - mean) ** 2, 0) / (nums.length - 1);
      return Math.sqrt(variance);
    }
    default: return 0;
  }
}

function _dateGroup(dateStr, gran) {
  if (!dateStr) return "(sin fecha)";
  const [yy, mm, dd] = String(dateStr).split("-").map(Number);
  if (!yy || !mm || !dd) return "(sin fecha)";
  switch (gran) {
    case "año":       return String(yy);
    case "trimestre": return `${yy}-T${Math.ceil(mm / 3)}`;
    case "mes":       return `${yy}-${String(mm).padStart(2, "0")}`;
    case "semana": {
      const d = new Date(yy, mm - 1, dd);
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() + 4 - (d.getDay() || 7));
      const y0 = new Date(d.getFullYear(), 0, 1);
      const w = Math.ceil((((d - y0) / 86400000) + 1) / 7);
      return `${d.getFullYear()}-W${String(w).padStart(2, "0")}`;
    }
    case "diaSemana": {
      const d = new Date(yy, mm - 1, dd);
      return ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"][d.getDay()];
    }
    case "dia":
    default: return dateStr;
  }
}

function _applyFilter(row, f, schema) {
  const field = schema.fields.find(x => x.key === f.field);
  if (!field) return true;
  const v = row[f.field];
  if (f.op === "between") {
    if (field.type === "date") {
      if (f.from && (v == null || v < f.from)) return false;
      if (f.to   && (v == null || v > f.to))   return false;
      return true;
    }
    const n = parseFloat(v);
    if (isNaN(n)) return false;
    return n >= parseFloat(f.from || -Infinity) && n <= parseFloat(f.to || Infinity);
  }
  const sv = String(v ?? "").toLowerCase();
  const sf = String(f.value ?? "").toLowerCase();
  if (f.op === "eq")       return sv === sf;
  if (f.op === "neq")      return sv !== sf;
  if (f.op === "contains") return sv.includes(sf);
  const n = parseFloat(v), nf = parseFloat(f.value);
  if (f.op === "gt")  return n >  nf;
  if (f.op === "gte") return n >= nf;
  if (f.op === "lt")  return n <  nf;
  if (f.op === "lte") return n <= nf;
  return true;
}

const QUERY_PRESETS = [
  { name: "Gastos por mes y tipo", source: "gastos", groupBy: [{ field: "fecha", gran: "mes" }, { field: "tipo_gasto" }], metrics: [{ agg: "sum", field: "monto" }, { agg: "count" }] },
  { name: "Top operadores por flete", source: "rutas", groupBy: [{ field: "operador" }], metrics: [{ agg: "sum", field: "flete" }, { agg: "count" }, { agg: "avg", field: "flete" }] },
  { name: "Fletes por mes", source: "rutas", groupBy: [{ field: "fecha", gran: "mes" }], metrics: [{ agg: "sum", field: "flete" }, { agg: "count" }] },
  { name: "Cobros por mes", source: "ingresos", groupBy: [{ field: "fecha_pago", gran: "mes" }], metrics: [{ agg: "sum", field: "monto_cobrado" }, { agg: "count" }] },
  { name: "Estadísticas de fletes", source: "rutas", groupBy: [], metrics: [{ agg: "count" }, { agg: "sum", field: "flete" }, { agg: "avg", field: "flete" }, { agg: "median", field: "flete" }, { agg: "min", field: "flete" }, { agg: "max", field: "flete" }, { agg: "std", field: "flete" }] },
];

function ModConsultas({ ingresos, gastos, rutas, operadores, unidades, clientes }) {
  const [source, setSource]   = useState("rutas");
  const [filters, setFilters] = useState([]);
  const [groupBy, setGroupBy] = useState([]);
  const [metrics, setMetrics] = useState([{ agg: "count", field: "" }]);
  const [sortIdx, setSortIdx] = useState(null);
  const [sortDir, setSortDir] = useState("desc");
  const [limit,   setLimit]   = useState(100);
  const [chartType, setChartType] = useState("bar");

  const dataSources = { rutas: rutas || [], gastos: gastos || [], ingresos: ingresos || [], operadores: operadores || [], unidades: unidades || [], clientes: clientes || [] };
  const schema = TABLE_SCHEMAS[source];
  const sourceData = dataSources[source];

  useEffect(() => {
    setFilters([]); setGroupBy([]); setMetrics([{ agg: "count", field: "" }]); setSortIdx(null);
  }, [source]);

  const applyPreset = (p) => {
    setSource(p.source); setFilters([]);
    setTimeout(() => { setGroupBy(p.groupBy); setMetrics(p.metrics); setSortIdx(null); }, 0);
  };

  const moveItem = (arr, idx, dir) => {
    const next = idx + dir;
    if (next < 0 || next >= arr.length) return arr;
    const copy = [...arr];
    [copy[idx], copy[next]] = [copy[next], copy[idx]];
    return copy;
  };

  const moveFilter = (idx, dir) => setFilters(fs => moveItem(fs, idx, dir));
  const moveGroup = (idx, dir) => setGroupBy(gs => moveItem(gs, idx, dir));
  const moveMetric = (idx, dir) => setMetrics(ms => moveItem(ms, idx, dir));

  const result = useMemo(() => {
    if (!schema) return { rows: [], cols: [], total: 0, groupCount: 0 };
    const filtered = sourceData.filter(r => filters.every(f => _applyFilter(r, f, schema)));
    const activeMetrics = metrics.filter(m => m.agg && (AGG_FUNCS[m.agg].needsField ? m.field : true));
    const groupCols = groupBy.map(g => {
      const fd = schema.fields.find(x => x.key === g.field);
      const gLabel = fd?.type === "date" ? ` (${DATE_GRANS[g.gran || "mes"]})` : "";
      return { key: `g_${g.field}_${g.gran || ""}`, label: (fd?.label || g.field) + gLabel, isGroup: true };
    });
    const metricCols = activeMetrics.map((m, i) => {
      const fd = schema.fields.find(x => x.key === m.field);
      const lbl = m.agg === "count" ? "Conteo" : `${AGG_FUNCS[m.agg].label} de ${fd?.label || m.field}`;
      return { key: `m_${i}`, label: lbl, isMetric: true, money: !!fd?.money && ["sum", "avg", "min", "max", "median"].includes(m.agg) };
    });
    if (activeMetrics.length === 0) return { rows: [], cols: groupCols, total: filtered.length, groupCount: groupCols.length };

    let rows;
    if (groupBy.length === 0) {
      const r = {};
      activeMetrics.forEach((m, i) => {
        const vals = m.agg === "count" || m.agg === "distinct"
          ? filtered.map(x => x[m.field])
          : filtered.map(x => x[m.field]);
        r[`m_${i}`] = m.agg === "count" ? filtered.length : _agg(vals, m.agg);
      });
      rows = [r];
    } else {
      const groups = new Map();
      filtered.forEach(row => {
        const keys = groupBy.map(g => {
          const fd = schema.fields.find(x => x.key === g.field);
          if (fd?.type === "date") return _dateGroup(row[g.field], g.gran || "mes");
          return row[g.field] != null && row[g.field] !== "" ? String(row[g.field]) : "(vacío)";
        });
        const ck = keys.join("¦");
        if (!groups.has(ck)) groups.set(ck, { keys, items: [] });
        groups.get(ck).items.push(row);
      });
      rows = Array.from(groups.values()).map(grp => {
        const r = {};
        groupCols.forEach((gc, i) => r[gc.key] = grp.keys[i]);
        activeMetrics.forEach((m, i) => {
          const vals = grp.items.map(x => x[m.field]);
          r[`m_${i}`] = m.agg === "count" ? grp.items.length : _agg(vals, m.agg);
        });
        return r;
      });
    }
    if (sortIdx !== null && metricCols[sortIdx]) {
      const k = metricCols[sortIdx].key;
      rows.sort((a, b) => sortDir === "desc" ? b[k] - a[k] : a[k] - b[k]);
    } else if (groupCols.length > 0) {
      rows.sort((a, b) => String(a[groupCols[0].key]).localeCompare(String(b[groupCols[0].key])));
    }
    return { rows: rows.slice(0, limit), cols: [...groupCols, ...metricCols], total: filtered.length, groupCount: groupCols.length };
  }, [source, sourceData, filters, groupBy, metrics, schema, sortIdx, sortDir, limit]);

  const exportCSV = () => {
    const headers = result.cols.map(c => c.label);
    const lines = [headers.join(","), ...result.rows.map(r => result.cols.map(c => {
      const v = r[c.key];
      const s = v == null ? "" : String(v);
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    }).join(","))];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `consulta_${source}_${Date.now()}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const chartData = result.groupCount === 1 && result.rows.length > 0 && result.rows.length <= 40
    ? result.rows.map(r => {
        const o = { name: String(r[result.cols[0].key]) };
        result.cols.filter(c => c.isMetric).forEach(c => { o[c.label] = r[c.key]; });
        return o;
      }) : null;
  // Orden fijo de colores: la métrica 1 siempre es azul, la 2 naranja, etc.
  const COLORS = SERIES_ORDEN;

  const sectionStyle = { ...cardStyle, padding: "16px 18px", marginBottom: 12 };
  const sectionTitle = { fontSize: 14, fontWeight: 600, color: C.text, letterSpacing: "-0.01em" };
  const addBtn = { ...btnSecundario, padding: "5px 12px", fontSize: 12.5, color: C.green, borderColor: "#B9DCC4" };
  const xBtn = { padding: "4px 9px", border: `1px solid ${C.border}`, background: "#FFFFFF", color: C.muted, borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 500 };

  return (
    <div>
      {/* Presets */}
      <div style={sectionStyle}>
        <div style={{ ...sectionTitle, marginBottom: 10 }}>Consultas rápidas</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {QUERY_PRESETS.map(p => (
            <button key={p.name} onClick={() => applyPreset(p)} style={{ ...btnSecundario, padding: "6px 12px", fontSize: 12.5 }}>{p.name}</button>
          ))}
        </div>
      </div>

      {/* Source */}
      <div style={sectionStyle}>
        <div style={{ ...sectionTitle, marginBottom: 10 }}>1. Tabla origen</div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {Object.entries(TABLE_SCHEMAS).map(([k, s]) => (
            <button key={k} onClick={() => setSource(k)} style={{
              padding: "7px 14px", borderRadius: 8, fontSize: 13, fontWeight: source === k ? 600 : 500,
              background: source === k ? C.greenSoft : "#FFFFFF",
              color: source === k ? C.greenStrong : C.text2,
              border: `1px solid ${source === k ? "#9FCDAF" : "#D8DFDB"}`, cursor: "pointer", fontFamily: "inherit",
            }}>{s.label}</button>
          ))}
        </div>
        <div style={{ fontSize: 12, color: C.muted, marginTop: 10 }}>{sourceData.length.toLocaleString("es-MX")} registro{sourceData.length !== 1 ? "s" : ""} disponible{sourceData.length !== 1 ? "s" : ""}</div>
      </div>

      {/* Filters */}
      <div style={sectionStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
          <div>
            <div style={sectionTitle}>2. Filtros</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>Ordena los filtros con los controles ↑ ↓ para probar consultas más rápido.</div>
          </div>
          <button onClick={() => setFilters(f => [...f, { field: schema.fields[0].key, op: schema.fields[0].type === "date" ? "between" : "contains", value: "" }])} style={addBtn}>+ Filtro</button>
        </div>
        {filters.length === 0 ? (
          <div style={{ fontSize: 12, color: C.muted, fontStyle: "italic" }}>Sin filtros — usando todos los registros</div>
        ) : filters.map((f, idx) => {
          const fd = schema.fields.find(x => x.key === f.field);
          const isDate = fd?.type === "date";
          const isNum = fd?.type === "number";
          const ops = isNum
            ? [["eq", "="], ["neq", "≠"], ["gt", ">"], ["gte", "≥"], ["lt", "<"], ["lte", "≤"], ["between", "entre"]]
            : isDate
            ? [["between", "entre fechas"]]
            : [["contains", "contiene"], ["eq", "igual a"], ["neq", "distinto de"]];
          return (
            <div key={idx} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "center", flexWrap: "wrap", padding: 10, borderRadius: 10, background: "#FAFBFA", border: `1px solid ${C.borderSoft}` }}>
              <div style={{ display: "grid", gap: 4, alignItems: "center" }}>
                <button onClick={() => moveFilter(idx, -1)} disabled={idx === 0} style={{ ...xBtn, padding: "4px 8px", minWidth: 34, opacity: idx === 0 ? 0.4 : 1 }}>↑</button>
                <button onClick={() => moveFilter(idx, 1)} disabled={idx === filters.length - 1} style={{ ...xBtn, padding: "4px 8px", minWidth: 34, opacity: idx === filters.length - 1 ? 0.4 : 1 }}>↓</button>
              </div>
              <select value={f.field} onChange={e => { const nf = e.target.value; const nd = schema.fields.find(x => x.key === nf); setFilters(fs => fs.map((x, i) => i === idx ? { field: nf, op: nd?.type === "date" ? "between" : nd?.type === "number" ? "eq" : "contains", value: "", from: "", to: "" } : x)); }} style={{ ...selectStyle, width: "auto", minWidth: 150 }}>
                {schema.fields.map(fd => <option key={fd.key} value={fd.key}>{fd.label}</option>)}
              </select>
              <select value={f.op} onChange={e => setFilters(fs => fs.map((x, i) => i === idx ? { ...x, op: e.target.value } : x))} style={{ ...selectStyle, width: "auto", minWidth: 140 }}>
                {ops.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
              </select>
              {f.op === "between" ? (
                <>
                  <input type={isDate ? "date" : "number"} placeholder="desde" value={f.from || ""} onChange={e => setFilters(fs => fs.map((x, i) => i === idx ? { ...x, from: e.target.value } : x))} style={{ ...inputStyle, width: 140 }} />
                  <input type={isDate ? "date" : "number"} placeholder="hasta" value={f.to || ""} onChange={e => setFilters(fs => fs.map((x, i) => i === idx ? { ...x, to: e.target.value } : x))} style={{ ...inputStyle, width: 140 }} />
                </>
              ) : (
                <input type={isNum ? "number" : "text"} placeholder="valor" value={f.value || ""} onChange={e => setFilters(fs => fs.map((x, i) => i === idx ? { ...x, value: e.target.value } : x))} style={{ ...inputStyle, width: 180 }} />
              )}
              <button onClick={() => setFilters(fs => fs.filter((_, i) => i !== idx))} style={{ ...xBtn, color: "#B42318" }}>✕</button>
            </div>
          );
        })}
      </div>

      {/* Group by */}
      <div style={sectionStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
          <div>
            <div style={sectionTitle}>3. Agrupar por</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>Reordena dimensiones para cambiar la jerarquía de agrupación.</div>
          </div>
          {groupBy.length < 2 && (
            <button onClick={() => setGroupBy(g => [...g, { field: schema.fields[0].key, gran: "mes" }])} style={addBtn}>+ Dimensión</button>
          )}
        </div>
        {groupBy.length === 0 ? (
          <div style={{ fontSize: 12, color: C.muted, fontStyle: "italic" }}>Sin agrupar — métricas calculadas sobre el total</div>
        ) : groupBy.map((g, idx) => {
          const fd = schema.fields.find(x => x.key === g.field);
          return (
            <div key={idx} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "center", flexWrap: "wrap", padding: 10, borderRadius: 10, background: "#FAFBFA", border: `1px solid ${C.borderSoft}` }}>
              <div style={{ display: "grid", gap: 4, alignItems: "center" }}>
                <button onClick={() => moveGroup(idx, -1)} disabled={idx === 0} style={{ ...xBtn, padding: "4px 8px", minWidth: 34, opacity: idx === 0 ? 0.4 : 1 }}>↑</button>
                <button onClick={() => moveGroup(idx, 1)} disabled={idx === groupBy.length - 1} style={{ ...xBtn, padding: "4px 8px", minWidth: 34, opacity: idx === groupBy.length - 1 ? 0.4 : 1 }}>↓</button>
              </div>
              <select value={g.field} onChange={e => setGroupBy(gs => gs.map((x, i) => i === idx ? { ...x, field: e.target.value } : x))} style={{ ...selectStyle, width: "auto", minWidth: 150 }}>
                {schema.fields.map(fd => <option key={fd.key} value={fd.key}>{fd.label}</option>)}
              </select>
              {fd?.type === "date" && (
                <select value={g.gran || "mes"} onChange={e => setGroupBy(gs => gs.map((x, i) => i === idx ? { ...x, gran: e.target.value } : x))} style={{ ...selectStyle, width: "auto", minWidth: 160 }}>
                  {Object.entries(DATE_GRANS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
                </select>
              )}
              <button onClick={() => setGroupBy(gs => gs.filter((_, i) => i !== idx))} style={{ ...xBtn, color: "#B42318" }}>✕</button>
            </div>
          );
        })}
      </div>

      {/* Metrics */}
      <div style={sectionStyle}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
          <div>
            <div style={sectionTitle}>4. Métricas a calcular</div>
            <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>Arrastra la prioridad de métricas con los botones para ver qué cambia.</div>
          </div>
          <button onClick={() => setMetrics(m => [...m, { agg: "sum", field: "" }])} style={addBtn}>+ Métrica</button>
        </div>
        {metrics.map((m, idx) => {
          const aggDef = AGG_FUNCS[m.agg];
          const fields = aggDef?.numeric ? schema.fields.filter(f => f.type === "number") : schema.fields;
          return (
            <div key={idx} style={{ display: "flex", gap: 8, marginBottom: 8, alignItems: "center", flexWrap: "wrap", padding: 10, borderRadius: 10, background: "#FAFBFA", border: `1px solid ${C.borderSoft}` }}>
              <div style={{ display: "grid", gap: 4, alignItems: "center" }}>
                <button onClick={() => moveMetric(idx, -1)} disabled={idx === 0} style={{ ...xBtn, padding: "4px 8px", minWidth: 34, opacity: idx === 0 ? 0.4 : 1 }}>↑</button>
                <button onClick={() => moveMetric(idx, 1)} disabled={idx === metrics.length - 1} style={{ ...xBtn, padding: "4px 8px", minWidth: 34, opacity: idx === metrics.length - 1 ? 0.4 : 1 }}>↓</button>
              </div>
              <select value={m.agg} onChange={e => setMetrics(ms => ms.map((x, i) => i === idx ? { ...x, agg: e.target.value } : x))} style={{ ...selectStyle, width: "auto", minWidth: 160 }}>
                {Object.entries(AGG_FUNCS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
              {aggDef?.needsField && (
                <>
                  <span style={{ fontSize: 12, color: C.muted }}>de</span>
                  <select value={m.field} onChange={e => setMetrics(ms => ms.map((x, i) => i === idx ? { ...x, field: e.target.value } : x))} style={{ ...selectStyle, width: "auto", minWidth: 140 }}>
                    <option value="">— Campo —</option>
                    {fields.map(fd => <option key={fd.key} value={fd.key}>{fd.label}</option>)}
                  </select>
                </>
              )}
              {metrics.length > 1 && <button onClick={() => setMetrics(ms => ms.filter((_, i) => i !== idx))} style={{ ...xBtn, color: "#B42318" }}>✕</button>}
            </div>
          );
        })}
      </div>

      {/* Results */}
      <div style={{ ...cardStyle, borderTop: `3px solid ${C.green}`, padding: "clamp(14px, 2.5vw, 22px)", marginBottom: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
          <div>
            <div style={{ ...eyebrow, color: C.green, marginBottom: 4 }}>Resultados en tiempo real</div>
            <div style={{ fontSize: "clamp(16px, 2vw, 18px)", fontWeight: 600, letterSpacing: "-0.015em", color: C.text }}>{result.rows.length} fila{result.rows.length !== 1 ? "s" : ""} <span style={{ color: C.muted, fontWeight: 400 }}>· {result.total.toLocaleString("es-MX")} registro{result.total !== 1 ? "s" : ""} antes de agrupar</span></div>
          </div>
          {result.rows.length > 0 && (
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              {chartData && <Segmentos opciones={[["bar", "Barras"], ["line", "Líneas"]]} valor={chartType} onChange={setChartType} />}
              <button onClick={exportCSV} style={btnPrimario}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M8 2v8M4.5 7 8 10.5 11.5 7M2.5 13.5h11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                Exportar CSV
              </button>
            </div>
          )}
        </div>

        {result.rows.length === 0 ? (
          <div style={{ padding: 30, textAlign: "center", color: C.muted, fontSize: 13 }}>
            Configura origen, filtros, agrupación y métricas para ver resultados
          </div>
        ) : (
          <>
            <div style={{ overflowX: "auto", border: `1px solid ${C.border}`, borderRadius: 10, background: "#FFF" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 360 }}>
                <thead>
                  <tr style={{ background: C.head }}>
                    {result.cols.map((c, i) => {
                      const midx = i - result.groupCount;
                      const isSorted = c.isMetric && sortIdx === midx;
                      return (
                        <th key={c.key} onClick={c.isMetric ? () => { if (sortIdx === midx) setSortDir(d => d === "desc" ? "asc" : "desc"); else { setSortIdx(midx); setSortDir("desc"); } } : undefined}
                          style={{ padding: "10px 14px", fontSize: 12, fontWeight: isSorted ? 600 : 500, color: isSorted ? C.text : C.muted, textAlign: c.isMetric ? "right" : "left", borderBottom: `1px solid ${C.border}`, cursor: c.isMetric ? "pointer" : "default", whiteSpace: "nowrap", userSelect: "none" }}>
                          {c.label} {isSorted && (sortDir === "desc" ? "↓" : "↑")}
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {result.rows.map((r, ri) => (
                    <tr key={ri} style={{ background: "#FFF" }}>
                      {result.cols.map(c => {
                        const v = r[c.key];
                        const display = c.isMetric
                          ? (c.money ? fmt(v) : (typeof v === "number" ? v.toLocaleString("es-MX", { maximumFractionDigits: 2 }) : v))
                          : v;
                        return (
                          <td key={c.key} style={{ padding: "10px 14px", textAlign: c.isMetric ? "right" : "left", borderBottom: `1px solid ${C.borderSoft}`, fontWeight: c.isMetric ? 500 : 400, color: c.isMetric ? C.text : C.text2, whiteSpace: "nowrap" }}>{display}</td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {chartData && (() => {
              const metricas = result.cols.filter(c => c.isMetric);
              const esDinero = Object.fromEntries(metricas.map(c => [c.label, !!c.money]));
              const compacto = (v) => { const a = Math.abs(v), s = v < 0 ? "−" : ""; return a >= 1e6 ? `${s}${(a / 1e6).toFixed(1)}M` : a >= 1e3 ? `${s}${Math.round(a / 1e3)}k` : `${s}${Math.round(a * 100) / 100}`; };
              const fmtValor = (v, nombre) => esDinero[nombre] ? fmt(v) : (typeof v === "number" ? v.toLocaleString("es-MX", { maximumFractionDigits: 2 }) : v);
              const tooltip = (
                <Tooltip cursor={chartType === "bar" ? { fill: "rgba(17,26,21,0.04)" } : { stroke: "#B8C1BC", strokeWidth: 1 }}
                  contentStyle={{ ...cajaTooltip, padding: "10px 12px" }} labelStyle={{ fontWeight: 600, color: C.text, marginBottom: 4 }}
                  itemStyle={{ padding: "1px 0", color: C.text }} formatter={(v, nombre) => [fmtValor(v, nombre), nombre]} />
              );
              return (
                <div style={{ marginTop: 16, background: "#FFF", border: `1px solid ${C.border}`, borderRadius: 10, padding: "14px 12px 8px" }}>
                  <div style={{ padding: "0 4px 10px" }}>
                    <Leyenda items={metricas.map((c, i) => ({ color: COLORS[i % COLORS.length], label: c.label, forma: chartType === "bar" ? "barra" : "linea" }))} />
                  </div>
                  <ResponsiveContainer width="100%" height={300}>
                    {chartType === "bar" ? (
                      <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 4 }} barGap={3} barCategoryGap="24%">
                        <CartesianGrid {...CUADRICULA} />
                        <XAxis dataKey="name" {...EJE_X} />
                        <YAxis {...EJE_Y} width={62} tickFormatter={compacto} />
                        {tooltip}
                        {metricas.map((c, i) => (
                          <Bar key={c.key} dataKey={c.label} fill={COLORS[i % COLORS.length]} radius={[4, 4, 0, 0]} maxBarSize={24} isAnimationActive={false} />
                        ))}
                      </BarChart>
                    ) : (
                      <ComposedChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 4 }}>
                        <CartesianGrid {...CUADRICULA} />
                        <XAxis dataKey="name" {...EJE_X} />
                        <YAxis {...EJE_Y} width={62} tickFormatter={compacto} />
                        {tooltip}
                        {metricas.map((c, i) => (
                          <Line key={c.key} type="monotone" dataKey={c.label} stroke={COLORS[i % COLORS.length]} strokeWidth={2} dot={{ r: 4, fill: COLORS[i % COLORS.length], stroke: "#FFFFFF", strokeWidth: 2 }} activeDot={{ r: 5, stroke: "#FFFFFF", strokeWidth: 2 }} isAnimationActive={false} />
                        ))}
                      </ComposedChart>
                    )}
                  </ResponsiveContainer>
                </div>
              );
            })()}

            {result.rows.length === limit && (
              <div style={{ marginTop: 10, fontSize: 11, color: C.muted, textAlign: "center" }}>
                Mostrando primeras {limit} filas. <button onClick={() => setLimit(l => l + 200)} style={{ background: "none", border: "none", color: C.green, fontWeight: 600, cursor: "pointer", fontSize: 12 }}>Mostrar más</button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ─── MÓDULO DASHBOARD ─────────────────────────────────────────────────────
const NIVEL_ALERTA = {
  critica: { bg: "#FEF6F5", borde: "#F7D4D0", texto: "#A3271F", punto: TONOS.critico.dot },
  aviso:   { bg: "#FFFAF0", borde: "#F3E1BC", texto: "#8A4A0B", punto: TONOS.aviso.dot },
  info:    { bg: "#F7F9F8", borde: "#E3E8E5", texto: "#111A15", punto: TONOS.info.dot },
};

function ModDashboard({ ingresos, gastos, rutas, operadores, unidades, clientes, prestamos, estado: estadoD, flujo: flujoD, alertas: alertasD, irA, desde, hasta }) {
  const [cashflowLookback, setCashflowLookback] = useState(30);

  // Mismos cálculos que el estado de resultados (por corte del cliente, 26 al 25), hechos en el componente principal
  const hoyD = new Date().toISOString().slice(0, 10);
  const cerradosD = estadoD.lista.filter(m => m.cerrado);
  const ultCorte = cerradosD[cerradosD.length - 1], antCorte = cerradosD[cerradosD.length - 2];
  const corteActual = estadoD.lista.find(m => m.enCurso);
  const cortesD = estadoD.lista.filter(m => m.corte <= corteDeFecha(hoyD)).slice(-12)
    .map(m => ({ ...m, corto: `${MES_CORTO[+m.corte.slice(5, 7) - 1]} ${m.corte.slice(2, 4)}` }));
  const ing  = useMemo(() => (ingresos || []).filter(r => inRange(r.fcarga, desde, hasta)), [ingresos, desde, hasta]);
  const gas  = useMemo(() => (gastos   || []).filter(r => inRange(r.fecha,  desde, hasta)), [gastos,   desde, hasta]);
  const rut  = useMemo(() => (rutas    || []).filter(r => inRange(r.fecha,  desde, hasta)), [rutas,    desde, hasta]);

  const ingSign        = r => r.tipo === "NC" ? -1 : 1;
  const ingPag         = ing.filter(r => r.estatus === "Pagado");
  const totalSinIvaPag = ingPag.reduce((s, r) => s + ingSign(r) * parseFloat(r.siniva  || 0), 0);
  const totalGas       = gas.reduce((s, r) => s + parseFloat(r.monto || 0), 0);
  const totalFlete     = rut.reduce((s, r) => s + parseFloat(r.flete_siniva || r.flete || 0), 0);

  // Estatus ingresos
  const ingPagados  = ing.filter(r => r.estatus === "Pagado").length;
  const ingActivos  = ing.filter(r => r.estatus === "Activo").length;
  const ingPending  = ing.filter(r => r.estatus === "Pendiente").length;
  const ingVencidos = ing.filter(r => r.estatus === "Vencido").length;

  // Gastos estatus pago
  const gasPagados  = gas.filter(r => r.estatus_pago === "Pagado").length;
  const gasPorPagar = gas.filter(r => r.estatus_pago !== "Pagado").length;

  // Alertas
  const ingVencidosArr = ing.filter(r => r.estatus === "Vencido");
  const gasPorPagarArr = gas.filter(r => r.estatus_pago === "Por pagar" || r.estatus_pago === "En revisión");
  const totalPorCobrar = ingVencidosArr.reduce((s, r) => s + parseFloat(r.coniva || 0), 0);
  const totalPorPagar  = gasPorPagarArr.reduce((s, r) => s + parseFloat(r.monto  || 0), 0);

  // Gastos por tipo
  const gasXTipo    = gas.reduce((acc, r) => { const t = r.tipo_gasto || "Sin tipo"; acc[t] = (acc[t] || 0) + parseFloat(r.monto || 0); return acc; }, {});
  const gasXTipoArr = Object.entries(gasXTipo).sort((a, b) => b[1] - a[1]);

  // Rutas por tipo unidad
  const rutXTipo = rut.reduce((acc, r) => {
    const u = (unidades || []).find(u => u.economico === r.unidad_id);
    const t = u?.tipo_unidad || "Sin tipo";
    acc[t] = (acc[t] || 0) + 1;
    return acc;
  }, {});

  // Top clientes por flete
  const topClientes = Object.entries(
    rut.reduce((acc, r) => {
      const c = r.cliente_id || "Sin cliente";
      acc[c] = (acc[c] || 0) + parseFloat(r.flete_siniva || r.flete || 0);
      return acc;
    }, {})
  ).sort((a, b) => b[1] - a[1]).slice(0, 5);

  // Top operadores por rutas
  const topOperadores = Object.entries(
    rut.reduce((acc, r) => {
      const o = r.operador || "Sin operador";
      if (!acc[o]) acc[o] = { flete: 0, rutas: 0 };
      acc[o].flete += parseFloat(r.flete_siniva || r.flete || 0);
      acc[o].rutas++;
      return acc;
    }, {})
  ).sort((a, b) => b[1].rutas - a[1].rutas).slice(0, 5);

  // Colores validados para daltonismo en conjunto (azul, naranja, aqua)
  const totalsSummaryData = [
    { label: "Fletes sin IVA", value: totalFlete, color: SERIE.azul },
    { label: "Cobrado sin IVA", value: totalSinIvaPag, color: SERIE.aqua },
    { label: "Gastos", value: totalGas, color: SERIE.naranja },
  ];

  const fmtM = (n) => {
    if (n >= 1000000) return "$" + (n / 1000000).toFixed(1) + "M";
    if (n >= 1000)    return "$" + (n / 1000).toFixed(0) + "k";
    return fmt(n);
  };
  // Igual que fmt / fmtM pero con el signo menos antes del $ (−$12k en vez de $-12,000.00)
  const fmtSigno  = (n) => (n < 0 ? "−" : "") + fmt(Math.abs(n));
  const fmtSignoM = (n) => (n < 0 ? "−" : "") + fmtM(Math.abs(n));

  const periodoLabel = desde || hasta ? `${desde || "inicio"} → ${hasta || "hoy"}` : "Todo el período";

  // ── Sub-components ──────────────────────────────────────────────────────

  // Flujo de caja proyectado — fletes cobrados a 30d post-cierre, gastos en su fecha
  // + Modelo de proyección: extiende los próximos 365 días al run-rate de los últimos 60 días
  const CashflowTimeline = () => {
    const fmtDate = (d) => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
    const fmtDateShort = (s) => {
      const [y, m, d] = s.split("-");
      const meses = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
      return `${parseInt(d)}-${meses[parseInt(m)-1]}-${y}`;
    };

    const now = new Date();
    const todayStr = fmtDate(now);

    const proyectarCobro = (fechaStr) => {
      if (!fechaStr) return null;
      const [y, m, d] = fechaStr.split("-").map(Number);
      if (!y || !m || !d) return null;
      let cYear = y, cMonth = m, cDay;
      if (d >= 26)      { cMonth = m + 1; if (cMonth > 12) { cMonth = 1; cYear += 1; } cDay = 10; }
      else if (d <= 10) { cDay = 10; }
      else              { cDay = 25; }
      const cierre = new Date(cYear, cMonth - 1, cDay);
      cierre.setDate(cierre.getDate() + 30);
      return fmtDate(cierre);
    };

    // ── 1. Buckets reales ──────────────────────────────────────────────────
    const realBuckets = new Map();
    const addBucket = (m, fecha, key, val) => {
      if (!m.has(fecha)) m.set(fecha, { in: 0, out: 0 });
      m.get(fecha)[key] += val;
    };

    // Ingresos cobrados → entrada real en fecha_pago (fuente de verdad para saldo)
    const ingSign = (r) => r.tipo === "NC" ? -1 : 1;
    (ingresos || []).filter(r => r.estatus === "Pagado" && r.fecha_pago).forEach(r => {
      const monto = ingSign(r) * parseFloat(r.monto_cobrado || r.coniva || 0);
      if (monto > 0)       addBucket(realBuckets, r.fecha_pago, "in",  monto);
      else if (monto < 0)  addBucket(realBuckets, r.fecha_pago, "out", -monto);
    });

    // Rutas sin cobrar → proyectar solo a fechas futuras (pipeline)
    (rutas || []).forEach(r => {
      const cobro = proyectarCobro(r.fecha);
      if (!cobro || cobro <= todayStr) return;
      const monto = parseFloat(r.flete || r.flete_siniva || 0);
      if (monto > 0) addBucket(realBuckets, cobro, "in", monto);
    });

    // Gastos → salida en su fecha real
    (gastos || []).forEach(g => {
      if (!g.fecha) return;
      const monto = parseFloat(g.monto || 0);
      if (monto > 0) addBucket(realBuckets, g.fecha, "out", monto);
    });

    if (realBuckets.size === 0) {
      return <div style={{ padding: 20, textAlign: "center", color: "#66736C", fontSize: 13 }}>Sin datos suficientes para proyectar el flujo de caja.</div>;
    }

    // ── 2.1 Préstamos registrados ──
    (prestamos || []).filter(p => p.estatus !== "Cancelado").forEach(p => {
      if (p.fecha_recepcion && parseFloat(p.monto_recibido || 0) > 0)
        addBucket(realBuckets, p.fecha_recepcion, "in", parseFloat(p.monto_recibido));
      if (p.fecha_pago && parseFloat(p.monto_pago || 0) > 0)
        addBucket(realBuckets, p.fecha_pago, "out", parseFloat(p.monto_pago));
    });

    // ── 3. Run-rate (ventana configurable de actividad real) ──
    const lookbackDays = cashflowLookback;
    const lookbackDate = new Date(now); lookbackDate.setDate(lookbackDate.getDate() - lookbackDays);
    const lookbackStr = fmtDate(lookbackDate);
    const inWin = (f) => f && f >= lookbackStr && f <= todayStr;

    const histFletes = (rutas || []).filter(r => inWin(r.fecha));
    const histGas    = (gastos || []).filter(g => inWin(g.fecha));
    const histFleteSum = histFletes.reduce((s, r) => s + parseFloat(r.flete || r.flete_siniva || 0), 0);
    const histGastoSum = histGas.reduce((s, g) => s + parseFloat(g.monto || 0), 0);

    // span efectivo: si los datos cubren menos de 60 días, dividir por lo que haya
    const allFechas = (rutas || []).map(r => r.fecha).concat((gastos || []).map(g => g.fecha)).filter(Boolean);
    const oldestStr = allFechas.length > 0 ? allFechas.sort()[0] : todayStr;
    const oldestForRR = oldestStr > lookbackStr ? oldestStr : lookbackStr;
    const spanDays = Math.max(1, Math.ceil((new Date(todayStr + "T12:00:00") - new Date(oldestForRR + "T12:00:00")) / 86400000));

    const avgDailyFlete = histFleteSum / spanDays;
    const avgDailyGasto = histGastoSum / spanDays;
    const avgMonthlyFlete = avgDailyFlete * 30;
    const avgMonthlyGasto = avgDailyGasto * 30;
    const avgMonthlyNeto  = avgMonthlyFlete - avgMonthlyGasto;
    const sostenible = avgMonthlyNeto > 0;

    // ── 4. Generar eventos sintéticos a futuro (continuación al run-rate) ──
    const fullBuckets = new Map();
    for (const [k, v] of realBuckets) fullBuckets.set(k, { in: v.in, out: v.out, isReal: true });

    const horizonDays = 540; // ~18 meses para asegurar capturar PE
    const projStart = new Date(now); projStart.setDate(projStart.getDate() + 1);
    for (let i = 0; i < horizonDays; i++) {
      const d = new Date(projStart); d.setDate(projStart.getDate() + i);
      const dStr = fmtDate(d);
      if (avgDailyGasto > 0) addBucket(fullBuckets, dStr, "out", avgDailyGasto);
      if (avgDailyFlete > 0) {
        const cobro = proyectarCobro(dStr);
        if (cobro) addBucket(fullBuckets, cobro, "in", avgDailyFlete);
      }
    }

    // ── 5. Caja: la real hasta hoy (el mismo cálculo de Flujo de caja) y proyectada desde mañana ──
    // Desde mañana: caja de hoy + lo que se proyecta cobrar − lo que se proyecta gastar
    const cajaHoy = flujoD.caja, conImpHoy = flujoD.cajaConImp;
    const reales = flujoD.serie.map(p => ({ fecha: p.fecha, in: p.entra, out: p.sale, aporte: p.aporte, caja: p.caja, conImp: p.conImp, real: true }));
    if (!reales.length || reales[reales.length - 1].fecha < todayStr)
      reales.push({ fecha: todayStr, in: 0, out: 0, aporte: 0, caja: cajaHoy, conImp: conImpHoy, real: true });
    let cajaP = cajaHoy;
    const seriesAll = [
      ...reales,
      ...Array.from(fullBuckets.keys()).filter(f => f > todayStr).sort().map(fecha => {
        const b = fullBuckets.get(fecha);
        cajaP += b.in - b.out;
        return { fecha, in: b.in, out: b.out, aporte: 0, caja: cajaP, conImp: null, real: false };
      }),
    ];
    const allDates = seriesAll.map(s => s.fecha);

    // ── 6. Próximo cobro ──
    const proxIngreso = (() => { const s = seriesAll.find(x => !x.real && x.in > 0); return s ? { fecha: s.fecha, monto: s.in } : null; })();

    // ── 7. ¿Hasta cuándo alcanza la caja? Primer día proyectado en que quedaría en negativo ──
    const sinCaja = seriesAll.find(s => !s.real && s.caja < 0)?.fecha || null;
    const lastRealDate = Array.from(realBuckets.keys()).sort().pop();
    const sinCajaTipo = !sinCaja ? null : (sinCaja <= lastRealDate ? "comprometido" : "proyectado");
    const diasSinCaja = sinCaja
      ? Math.ceil((new Date(sinCaja + "T12:00:00") - new Date(todayStr + "T12:00:00")) / 86400000)
      : null;
    const porCobrar = (rutas || []).reduce((s, r) => {
      const c = proyectarCobro(r.fecha);
      if (c && c > todayStr) return s + parseFloat(r.flete || r.flete_siniva || 0);
      return s;
    }, 0);

    // ── 8. Recorte de ventana visible: 90 días atrás → día sin caja + 45d, o hoy + 180d ──
    const histStart = new Date(now); histStart.setDate(histStart.getDate() - 90);
    const histStartStr = fmtDate(histStart);
    const winStart = allDates[0] > histStartStr ? allDates[0] : histStartStr;

    let winEnd;
    if (sinCaja) {
      const e = new Date(sinCaja + "T12:00:00"); e.setDate(e.getDate() + 45);
      winEnd = fmtDate(e);
    } else {
      const e = new Date(now); e.setDate(e.getDate() + 180);
      winEnd = fmtDate(e);
    }
    const series = seriesAll.filter(s => s.fecha >= winStart && s.fecha <= winEnd);
    if (series.length === 0) return <div style={{ padding: 20, textAlign: "center", color: "#66736C" }}>Sin datos en la ventana.</div>;

    // ── 9. Datos preparados para Recharts ──
    let boundaryIdx = -1;
    for (let i = 0; i < series.length; i++) if (series[i].fecha <= todayStr) boundaryIdx = i;

    const chartData = series.map((s, i) => ({
      fecha: s.fecha,
      cajaReal: i <= boundaryIdx ? s.caja : null,
      cajaProj: i >= boundaryIdx ? s.caja : null,
      conImp:   s.real ? s.conImp : null,
      caja: s.caja,
      diaIn: s.in,
      diaOut: s.out,
      aporte: s.aporte,
    }));

    const allVals = series.flatMap(s => s.conImp != null ? [s.caja, s.conImp] : [s.caja]);
    const yMax = Math.max(...allVals, 0);
    const yMin = Math.min(...allVals, 0);
    const yRange = (yMax - yMin) || 1;
    const zeroPct = ((yMax - 0) / yRange) * 100;

    const xTickFormatter = (v) => {
      if (!v) return "";
      const [, mm, dd] = v.split("-");
      const meses = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
      return `${parseInt(dd)} ${meses[parseInt(mm)-1]}`;
    };

    const todayInRange = todayStr >= series[0].fecha && todayStr <= series[series.length - 1].fecha;
    const sinCajaInRange = sinCaja && sinCaja >= series[0].fecha && sinCaja <= series[series.length - 1].fecha;

    const CashflowTooltip = ({ active, payload }) => {
      if (!active || !payload || !payload.length) return null;
      const d = payload[0]?.payload;
      if (!d) return null;
      const isFuture = d.fecha > todayStr;
      return (
        <div style={{ ...cajaTooltip, display: "grid", gap: 5, minWidth: 236 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, paddingBottom: 6, marginBottom: 2, borderBottom: `1px solid ${C.borderSoft}` }}>
            <span style={{ fontWeight: 600 }}>{fmtDateShort(d.fecha)}</span>
            {isFuture && <span style={{ fontSize: 11, fontWeight: 500, padding: "1px 7px", borderRadius: 999, background: TONOS.neutro.bg, color: TONOS.neutro.color }}>Proyectado</span>}
          </div>
          {(d.diaIn > 0 || d.diaOut > 0 || d.aporte > 0.5) && (
            <div style={{ display: "grid", gap: 3, paddingBottom: 6, marginBottom: 2, borderBottom: `1px solid ${C.borderSoft}` }}>
              {d.diaIn > 0  && <FilaTooltip label="Entró ese día" valor={`+${fmt(d.diaIn)}`} />}
              {d.diaOut > 0 && <FilaTooltip label="Salió ese día" valor={`−${fmt(d.diaOut)}`} />}
              {d.aporte > 0.5 && <FilaTooltip label="Puso el dueño (faltaba dinero)" valor={`+${fmt(d.aporte)}`} colorValor={TONOS.aviso.color} />}
            </div>
          )}
          <FilaTooltip color={COLOR_CAJA} forma={isFuture ? "punteada" : "area"} label={isFuture ? "Caja proyectada" : "Caja real"} valor={fmtSigno(d.caja)} colorValor={d.caja < 0 ? "#B42318" : undefined} fuerte />
          {d.conImp != null && <FilaTooltip color={COLOR_CAJA_IMP} forma="linea" label="Caja con impuestos" valor={fmtSigno(d.conImp)} colorValor={d.conImp < 0 ? "#B42318" : undefined} />}
        </div>
      );
    };

    const modelo = !sinCaja ? { nivel: "bien", bg: "#F5FAF7", borde: "#CFE6D6" }
      : sostenible ? { nivel: "aviso", bg: "#FFFBF3", borde: "#F3E1BC" }
      : { nivel: "critica", bg: "#FEF7F6", borde: "#F7D4D0" };
    const tile = { ...cardStyle, boxShadow: "none", padding: "14px 16px", minWidth: 0 };
    const tileLabel = { fontSize: 12.5, fontWeight: 500, color: C.muted, marginBottom: 6 };
    const tileValor = { fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", color: C.text, lineHeight: 1.15 };
    const tileSub = { fontSize: 12, color: C.muted, marginTop: 4 };

    // Comparativo: cuánto de lo operado ya se cobró y cuánto cubre lo cobrado de los gastos
    const maxComp = Math.max(...totalsSummaryData.map(d => d.value), 1);
    const pctCobrado = totalFlete > 0 ? totalSinIvaPag / totalFlete : null;
    const cobertura = totalGas > 0 ? totalSinIvaPag / totalGas : null;

    return (
      <div>
        {/* ── Panel de modelo de proyección ── */}
        <div style={{ background: modelo.bg, border: `1px solid ${modelo.borde}`, borderRadius: 12, padding: "16px 18px", marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "stretch", flexWrap: "wrap", gap: 16 }}>
            <div style={{ flex: "1 1 380px", minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10, flexWrap: "wrap" }}>
                <IconoEstado nivel={modelo.nivel} size={20} />
                <span style={{ fontSize: 14, fontWeight: 600, color: C.text }}>Modelo de proyección</span>
                <span style={{ fontSize: 12.5, color: C.muted }}>ritmo de los últimos {spanDays} días</span>
                <span style={{ marginLeft: "auto" }}>
                  <Segmentos chico opciones={[15, 30, 60, 90].map(d => [d, `${d} días`])} valor={cashflowLookback} onChange={setCashflowLookback} />
                </span>
              </div>
              <div style={{ display: "flex", gap: "8px 24px", flexWrap: "wrap", fontSize: 13, color: C.text2 }}>
                <span><span style={{ color: C.muted }}>Fletes promedio</span> <strong style={{ fontWeight: 600, color: C.text }}>{fmtM(avgMonthlyFlete)}/mes</strong></span>
                <span><span style={{ color: C.muted }}>Gastos promedio</span> <strong style={{ fontWeight: 600, color: C.text }}>{fmtM(avgMonthlyGasto)}/mes</strong></span>
                {sostenible ? (
                  <span><span style={{ color: C.muted }}>Resultado neto</span> <strong style={{ fontWeight: 600, color: C.greenStrong }}>+{fmtM(avgMonthlyNeto)}/mes</strong> <span style={{ color: C.muted }}>· la caja crece a este ritmo</span></span>
                ) : (
                  <span><span style={{ color: C.muted }}>Quemando</span> <strong style={{ fontWeight: 600, color: "#B42318" }}>{fmtM(Math.abs(avgMonthlyNeto))}/mes</strong> <span style={{ color: C.muted }}>· gastos mayores que ingresos: ajustar tarifas o reducir costos</span></span>
                )}
              </div>
            </div>
            <div style={{ flex: "0 0 auto", textAlign: "right", borderLeft: `1px solid ${modelo.borde}`, paddingLeft: 20, minWidth: 220, display: "flex", flexDirection: "column", justifyContent: "center" }}>
              {!sinCaja ? (
                <>
                  <div style={{ fontSize: 12, color: C.muted, marginBottom: 3 }}>Al ritmo actual</div>
                  <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", color: C.greenStrong, lineHeight: 1.15 }}>La caja alcanza</div>
                  <div style={{ fontSize: 12.5, color: C.text2, marginTop: 4 }}>sigue positiva en los próximos 6 meses</div>
                </>
              ) : (
                <>
                  <div style={{ fontSize: 12, color: C.muted, marginBottom: 3 }}>
                    La caja se acabaría el {sinCajaTipo === "comprometido" ? "(con lo ya registrado)" : "(proyección)"}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", color: "#B42318", lineHeight: 1.15 }}>{fmtDateShort(sinCaja)}</div>
                  <div style={{ fontSize: 12.5, color: C.text2, marginTop: 4 }}>en {diasSinCaja} día{diasSinCaja === 1 ? "" : "s"} · haría falta aportar o un préstamo</div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* ── KPIs ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12, marginBottom: 16 }}>
          <div style={tile}>
            <div style={tileLabel}>Caja real hoy</div>
            <div style={{ ...tileValor, color: cajaHoy >= 0 ? C.text : "#B42318" }}>{fmtSignoM(cajaHoy)}</div>
            <div style={tileSub}>Con impuestos: <strong style={{ fontWeight: 600, color: conImpHoy < 0 ? "#B42318" : C.text2 }}>{fmtSignoM(conImpHoy)}</strong></div>
            {flujoD.inversion > 0.5 && <div style={tileSub}>Inversión inicial calculada: {fmtM(flujoD.inversion)}</div>}
          </div>
          <div style={tile}>
            <div style={tileLabel}>Si dejo de operar hoy</div>
            <div style={{ ...tileValor, color: flujoD.cierre.sinImp >= 0 ? C.text : "#B42318" }}>{fmtSignoM(flujoD.cierre.sinImp)}</div>
            <div style={tileSub}>Con impuestos: <strong style={{ fontWeight: 600, color: flujoD.cierre.conImp < 0 ? "#B42318" : C.text2 }}>{fmtSignoM(flujoD.cierre.conImp)}</strong></div>
            <div style={tileSub}>caja + lo que te deben − lo que debes</div>
          </div>
          <div style={tile}>
            <div style={tileLabel}>Próximo cobro</div>
            <div style={tileValor}>{proxIngreso ? fmtM(proxIngreso.monto) : "—"}</div>
            <div style={tileSub}>{proxIngreso ? fmtDateShort(proxIngreso.fecha) : "sin pendientes"}</div>
          </div>
          <div style={tile}>
            <div style={tileLabel}>Por cobrar (pipeline real)</div>
            <div style={tileValor}>{fmtM(porCobrar)}</div>
            <div style={tileSub}>fletes ya hechos sin cobrar</div>
          </div>
          {(prestamos || []).filter(p => p.estatus === "Activo").map(p => (
            <div key={p.id} style={tile}>
              <div style={{ ...tileLabel, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>Préstamo · {p.concepto || "Sin concepto"}</div>
              <div style={tileValor}>+{fmtM(p.monto_recibido)}</div>
              <div style={tileSub}>Recibido {p.fecha_recepcion ? fmtDateShort(p.fecha_recepcion) : "—"}</div>
              {p.fecha_pago && <div style={{ fontSize: 12, color: "#A3271F", marginTop: 4 }}>Pago de {fmtM(p.monto_pago)} el {fmtDateShort(p.fecha_pago)}</div>}
            </div>
          ))}
        </div>

        {/* ── Comparativo clave ── */}
        <div style={{ ...cardStyle, boxShadow: "none", padding: "16px 18px", marginBottom: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, flexWrap: "wrap", marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>Comparativo clave</div>
              <div style={{ fontSize: 12.5, color: C.muted, marginTop: 3 }}>Lo operado (fletes), lo que ya entró (cobrado) y lo que salió (gastos), sin IVA</div>
            </div>
            <span style={{ fontSize: 12, color: C.muted, padding: "3px 9px", borderRadius: 999, background: "#F3F5F4", border: `1px solid ${C.border}` }}>{periodoLabel}</span>
          </div>
          <div style={{ display: "grid", gap: 14 }}>
            {totalsSummaryData.map(d => (
              <div key={d.label}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, marginBottom: 6 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: C.text }}>
                    <Muestra color={d.color} />{d.label}
                  </span>
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: C.text, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{fmt(d.value)}</span>
                </div>
                <div style={{ height: 10, borderRadius: 4, background: "#F1F3F2", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${Math.max(1, (d.value / maxComp) * 100)}%`, background: d.color, borderRadius: "0 4px 4px 0" }} />
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 12, marginTop: 16, paddingTop: 14, borderTop: `1px solid ${C.borderSoft}` }}>
            <div>
              <div style={{ fontSize: 12, color: C.muted }}>Cobrado de lo operado</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: C.text, marginTop: 2 }}>{pctTxt(pctCobrado)}</div>
            </div>
            <div>
              <div style={{ fontSize: 12, color: C.muted }}>Lo cobrado cubre los gastos</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: cobertura != null && cobertura < 1 ? "#B42318" : C.text, marginTop: 2 }}>{cobertura == null ? "—" : `${cobertura.toFixed(2)} veces`}</div>
            </div>
            <div>
              <div style={{ fontSize: 12, color: C.muted }}>Cobrado − gastos</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: totalSinIvaPag - totalGas < 0 ? "#B42318" : C.text, marginTop: 2 }}>{fmtSigno(totalSinIvaPag - totalGas)}</div>
            </div>
          </div>
        </div>

        {/* ── Leyenda ── */}
        <div style={{ display: "flex", gap: 12, marginBottom: 6, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
          <Leyenda items={[
            { color: COLOR_CAJA, label: "Caja real (sin impuestos)", forma: "area" },
            { color: COLOR_CAJA_IMP, label: "Caja con impuestos", forma: "linea" },
            { color: COLOR_CAJA, label: "Caja proyectada", forma: "punteada" },
          ]} />
          <span style={{ fontSize: 12, color: C.muted }}>Hasta hoy, lo registrado · desde mañana, proyección</span>
        </div>

        {/* ── Gráfico Recharts ── */}
        <div style={{ width: "100%", height: 340 }}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 28, right: 16, left: 0, bottom: 4 }}>
              <defs>
                <linearGradient id="cajaProyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"                  stopColor={COLOR_CAJA} stopOpacity="0.16" />
                  <stop offset={`${zeroPct}%`}       stopColor={COLOR_CAJA} stopOpacity="0.03" />
                  <stop offset={`${zeroPct}%`}       stopColor="#D93A30" stopOpacity="0.03" />
                  <stop offset="100%"                stopColor="#D93A30" stopOpacity="0.16" />
                </linearGradient>
              </defs>
              <CartesianGrid {...CUADRICULA} />
              <XAxis dataKey="fecha" tickFormatter={xTickFormatter} {...EJE_X} interval="preserveStartEnd" minTickGap={48} />
              <YAxis tickFormatter={fmtCorto} {...EJE_Y} width={66} domain={[yMin, yMax]} />
              <Tooltip content={<CashflowTooltip />} cursor={{ stroke: "#B8C1BC", strokeWidth: 1 }} />
              <ReferenceLine y={0} stroke="#B8C1BC" />
              {todayInRange && (
                <ReferenceLine x={todayStr} stroke={C.text} strokeOpacity={0.45} strokeWidth={1}
                  label={{ value: "Hoy", position: "top", fill: C.text, fontSize: 11, fontWeight: 600 }} />
              )}
              <Area type="stepAfter" dataKey="caja" stroke="none" fill="url(#cajaProyGrad)" connectNulls isAnimationActive={false} />
              <Line type="stepAfter" dataKey="cajaReal" stroke={COLOR_CAJA} strokeWidth={2.5} dot={false} connectNulls={false} name="Caja real" isAnimationActive={false} />
              <Line type="stepAfter" dataKey="cajaProj" stroke={COLOR_CAJA} strokeWidth={2.5} strokeDasharray="5 4" strokeOpacity={0.85} dot={false} connectNulls={false} legendType="none" isAnimationActive={false} />
              <Line type="stepAfter" dataKey="conImp"   stroke={COLOR_CAJA_IMP} strokeWidth={2} dot={false} connectNulls={false} name="Caja con impuestos" isAnimationActive={false} />
              {sinCajaInRange && (
                <ReferenceDot x={sinCaja} y={0} r={6} fill="#D93A30" stroke="#FFFFFF" strokeWidth={2}
                  label={{ value: `Sin caja · ${fmtDateShort(sinCaja)}`, position: "top", fill: "#A3271F", fontSize: 11, fontWeight: 600 }} />
              )}
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* ── Tabla resumen mensual ── */}
        {(() => {
          const monthlyMap = new Map();
          const todayMonth = todayStr.slice(0, 7);
          const peMonth = sinCaja ? sinCaja.slice(0, 7) : null;
          series.forEach(s => {
            const mKey = s.fecha.slice(0, 7);
            if (!monthlyMap.has(mKey)) monthlyMap.set(mKey, { ingresos: 0, gastos: 0, saldoFin: 0 });
            const m = monthlyMap.get(mKey);
            m.ingresos += s.in + (s.aporte || 0);
            m.gastos += s.out;
            m.saldoFin = s.caja;
          });
          const rows = Array.from(monthlyMap.entries()).map(([mKey, m]) => {
            const [yy, mm] = mKey.split("-");
            const monthName = new Date(parseInt(yy), parseInt(mm) - 1, 1).toLocaleString("es-MX", { month: "long" });
            return {
              mKey,
              mes: `${monthName.charAt(0).toUpperCase() + monthName.slice(1)} ${yy}`,
              ingresos: m.ingresos,
              gastos: m.gastos,
              neto: m.ingresos - m.gastos,
              saldoFin: m.saldoFin,
              isFuture: mKey > todayMonth,
              isCurrent: mKey === todayMonth,
              isPE: peMonth === mKey,
            };
          });
          const thM = { padding: "10px 14px", fontSize: 12, fontWeight: 500, color: C.muted, background: C.head, borderBottom: `1px solid ${C.border}`, whiteSpace: "nowrap", textAlign: "right" };
          const pill = (t, texto) => <span style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "2px 8px 2px 7px", borderRadius: 999, fontSize: 12, fontWeight: 500, background: t.bg, color: t.color }}><span style={{ width: 6, height: 6, borderRadius: "50%", background: t.dot }} />{texto}</span>;

          return (
            <div style={{ marginTop: 22 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: C.text }}>Resumen mensual del flujo</div>
                  <div style={{ fontSize: 12.5, color: C.muted, marginTop: 3 }}>Lo que entró, lo que salió y la caja al cierre de cada mes · real y proyectado</div>
                </div>
              </div>
              <div style={{ overflowX: "auto", border: `1px solid ${C.border}`, borderRadius: 10 }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 560 }}>
                  <thead>
                    <tr>
                      <th style={{ ...thM, textAlign: "left" }}>Mes</th>
                      <th style={thM}>Entradas</th>
                      <th style={thM}>Salidas</th>
                      <th style={thM}>Neto del mes</th>
                      <th style={thM}>Caja al cierre</th>
                      <th style={{ ...thM, textAlign: "left" }}>Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, i) => {
                      const bgRow = row.isPE ? "#FEF7F6" : row.isCurrent ? "#FFFBF3" : "#FFFFFF";
                      const marca = row.isPE ? `inset 3px 0 0 ${TONOS.critico.dot}` : row.isCurrent ? `inset 3px 0 0 ${TONOS.aviso.dot}` : "none";
                      const borde = i < rows.length - 1 ? `1px solid ${C.borderSoft}` : "none";
                      const tdM = { padding: "10px 14px", textAlign: "right", borderBottom: borde, whiteSpace: "nowrap", color: row.isFuture ? C.text2 : C.text };
                      return (
                        <tr key={row.mKey} style={{ background: bgRow, boxShadow: marca }}>
                          <td style={{ ...tdM, textAlign: "left", fontWeight: row.isCurrent || row.isPE ? 600 : 500 }}>
                            {row.mes}
                          </td>
                          <td style={tdM}>{row.ingresos > 0 ? fmtM(row.ingresos) : <span style={{ color: C.faint }}>—</span>}</td>
                          <td style={tdM}>{row.gastos > 0 ? fmtM(row.gastos) : <span style={{ color: C.faint }}>—</span>}</td>
                          <td style={{ ...tdM, fontWeight: 600, color: row.neto >= 0 ? C.greenStrong : "#B42318" }}>
                            {row.neto >= 0 ? "+" : ""}{fmtSignoM(row.neto)}
                          </td>
                          <td style={{ ...tdM, fontWeight: 600, color: row.saldoFin >= 0 ? C.text : "#B42318" }}>
                            {fmtSignoM(row.saldoFin)}
                          </td>
                          <td style={{ ...tdM, textAlign: "left" }}>
                            {row.isPE ? pill(TONOS.critico, "Sin caja")
                              : row.isCurrent ? pill(TONOS.aviso, "Mes actual")
                              : row.isFuture ? pill(TONOS.neutro, "Proyectado")
                              : pill(TONOS.info, "Real")}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })()}

        {/* ── Nota del modelo ── */}
        <div style={{ fontSize: 12, color: C.muted, marginTop: 12, padding: "10px 14px", background: "#F7F9F8", border: `1px solid ${C.borderSoft}`, borderRadius: 8, lineHeight: 1.6 }}>
          <strong style={{ color: C.text2, fontWeight: 600 }}>Cómo se calcula:</strong> hasta hoy es la caja real, la misma de Flujo de caja (caja anterior + lo que entra − lo que se pagó;
          si un día no alcanzó, lo que puso el dueño la regresa a $0 y se anota aparte como inversión inicial calculada).
          Desde mañana se proyecta a partir de la caja de hoy: los fletes ya hechos se cobran 30 días después del cierre del período (10 o 25)
          y la operación sigue al ritmo promedio de los últimos {spanDays} días. En la proyección no se agrega dinero del dueño: si la caja baja de $0, ahí faltaría.
        </div>
      </div>
    );
  };

  // ── Presentación ──────────────────────────────────────────────────────
  const tarjeta = { ...cardStyle, padding: "18px 20px", marginBottom: 16 };
  const tituloT = { fontSize: 15, fontWeight: 600, color: C.text, letterSpacing: "-0.01em" };
  const subT = { fontSize: 12.5, color: C.muted, marginTop: 3, lineHeight: 1.5 };
  const opsActivos = (operadores || []).filter(o => o.estatus === "Activo").length;
  // Utilidad por corte: cifras de apoyo (solo cortes cerrados de los 12 visibles)
  const cerrados12 = cortesD.filter(m => m.cerrado);
  const promUtil = cerrados12.length ? cerrados12.reduce((s, m) => s + m.utilNeta, 0) / cerrados12.length : null;
  const mejorC = cerrados12.reduce((b, m) => !b || m.utilNeta > b.utilNeta ? m : b, null);
  const peorC  = cerrados12.reduce((b, m) => !b || m.utilNeta < b.utilNeta ? m : b, null);
  const conPerdida = cerrados12.filter(m => m.utilNeta < 0).length;
  const deltaFact = ultCorte && antCorte?.ingresos ? ultCorte.ingresos / antCorte.ingresos - 1 : null;

  return (
    <div>
      {/* ── Header ── */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 12, flexWrap: "wrap", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.02em", color: C.text, margin: 0 }}>Dashboard VDL</h1>
          <p style={{ fontSize: 13, color: C.muted, margin: "4px 0 0" }}>Métricas de flotilla · {periodoLabel}</p>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {[[rut.length, `ruta${rut.length !== 1 ? "s" : ""} en el período`], [opsActivos, `operador${opsActivos !== 1 ? "es" : ""} activo${opsActivos !== 1 ? "s" : ""}`]].map(([n, t]) => (
            <span key={t} style={{ display: "inline-flex", alignItems: "baseline", gap: 6, padding: "6px 12px", borderRadius: 999, background: "#FFFFFF", border: `1px solid ${C.border}`, fontSize: 12.5, color: C.muted, boxShadow: SOMBRA }}>
              <strong style={{ fontSize: 14, fontWeight: 600, color: C.text }}>{n}</strong>{t}
            </span>
          ))}
        </div>
      </div>

      {/* ── Alertas ── */}
      <div style={tarjeta}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
          <div style={tituloT}>Alertas</div>
          <div style={{ display: "flex", gap: 6 }}>
            {[["critica", "críticas", TONOS.critico], ["aviso", "avisos", TONOS.aviso]].map(([nivel, t, tono0]) => {
              const n = alertasD.filter(a => a.nivel === nivel).length;
              const tono = n ? tono0 : TONOS.neutro;
              return (
                <span key={nivel} style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "2px 9px", borderRadius: 999, fontSize: 12, fontWeight: 500, background: tono.bg, color: tono.color }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: tono.dot }} />
                  {n} {t}
                </span>
              );
            })}
          </div>
        </div>
        {alertasD.length === 0
          ? <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13.5, color: C.greenStrong, fontWeight: 500 }}><IconoEstado nivel="bien" />Sin alertas: todo en orden.</div>
          : <div style={{ display: "grid", gap: 8 }}>
            {alertasD.slice(0, 5).map(a => (
              <div key={a.id} style={{ display: "flex", gap: 12, padding: "10px 12px", borderRadius: 10, background: NIVEL_ALERTA[a.nivel].bg, border: `1px solid ${NIVEL_ALERTA[a.nivel].borde}` }}>
                <span style={{ marginTop: 1 }}><IconoEstado nivel={a.nivel} size={17} /></span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 600, color: C.text }}>{a.titulo}</div>
                  <div style={{ fontSize: 12.5, color: C.muted, marginTop: 2, lineHeight: 1.5 }}>{a.detalle}</div>
                </div>
              </div>
            ))}
          </div>}
        {alertasD.length > 0 && (
          <button onClick={() => irA("alertas")} style={{ ...btnSecundario, marginTop: 12 }}>
            {alertasD.length > 5 ? `Ver las ${alertasD.length} alertas y corregirlas` : "Revisar y corregir en Alertas"}
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        )}
      </div>

      {/* ── PROTAGONISTA: Flujo de caja proyectado · línea de tiempo + tabla mensual ── */}
      <div style={{ ...cardStyle, borderTop: `3px solid ${C.green}`, padding: "clamp(16px, 2.5vw, 24px)", marginBottom: 20 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18, gap: 12, flexWrap: "wrap" }}>
          <div>
            <div style={{ ...eyebrow, color: C.green, marginBottom: 6 }}>Vista CEO · Indicador clave</div>
            <div style={{ fontSize: "clamp(17px, 2.2vw, 20px)", fontWeight: 600, letterSpacing: "-0.02em", color: C.text }}>Flujo de caja y punto de equilibrio</div>
            <div style={{ fontSize: 12.5, color: C.muted, marginTop: 4 }}>
              Fletes facturados al cierre (día 10 / día 25), cobrados 30 días después · Gastos en su fecha real
            </div>
          </div>
        </div>
        <CashflowTimeline />
      </div>

      {/* ── Último corte cerrado, corte en curso y caja ── */}
      {ultCorte && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 12, marginBottom: 20 }}>
          {[
            { label: `Facturado · ${nombreCorte(ultCorte.corte)}`, valor: fmtEntero(ultCorte.ingresos),
              delta: deltaFact, sub: deltaFact != null ? `vs ${nombreCorte(antCorte.corte)}` : "último corte cerrado" },
            { label: `Gastos · ${nombreCorte(ultCorte.corte)}`, valor: fmtEntero(ultCorte.gastos),
              sub: `${pctTxt(ultCorte.ingresos ? ultCorte.gastos / ultCorte.ingresos : null)} de lo facturado`, rojo: ultCorte.gastos > ultCorte.ingresos },
            { label: `Utilidad neta · ${nombreCorte(ultCorte.corte)}`, valor: fmtEntero(ultCorte.utilNeta),
              sub: `Margen ${pctTxt(ultCorte.margen)}${antCorte ? ` (antes ${pctTxt(antCorte.margen)})` : ""}`, rojo: ultCorte.utilNeta < 0 },
            { label: "Caja real hoy", valor: fmtEntero(flujoD.caja),
              sub: `Con impuestos ${fmtEntero(flujoD.cajaConImp)} · por cobrar ${fmtEntero(flujoD.porCobrar)}`, rojo: flujoD.caja < 0 },
            ...(corteActual ? [{ label: `Corte en curso · ${nombreCorte(corteActual.corte)}`, valor: fmtEntero(corteActual.operado),
              sub: `operado según rutas · facturado ${fmtEntero(corteActual.facturas)} · gastos ${fmtEntero(corteActual.gastos)} · cierra en ${Math.max(0, Math.round((new Date(finCorte(corteActual.corte)) - new Date(hoyD)) / 864e5))} días` }] : []),
          ].map(t => (
            <div key={t.label} style={{ ...cardStyle, padding: "16px 18px", minWidth: 0 }}>
              <div style={{ fontSize: 12.5, color: C.muted, fontWeight: 500, marginBottom: 8, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{t.label}</div>
              <div style={{ fontSize: 24, fontWeight: 600, letterSpacing: "-0.025em", color: t.rojo ? "#B42318" : C.text, lineHeight: 1.1, marginBottom: 8 }}>{t.valor}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap", fontSize: 12, color: C.muted, lineHeight: 1.45 }}>
                {t.delta != null && (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 3, padding: "1px 7px", borderRadius: 999, fontSize: 12, fontWeight: 600, background: t.delta >= 0 ? TONOS.bien.bg : TONOS.critico.bg, color: t.delta >= 0 ? TONOS.bien.color : TONOS.critico.color }}>
                    {t.delta >= 0 ? "▲" : "▼"} {Math.abs(Math.round(t.delta * 100))}%
                  </span>
                )}
                <span>{t.sub}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── Utilidad neta por corte ── */}
      {cortesD.length > 0 && (
        <Tarjeta titulo="Utilidad neta por corte" sub="Facturado − gastos − intereses − impuesto · del 26 al 25 · sin IVA. El detalle está en Estado de resultados."
          derecha={<Leyenda items={[{ color: COLOR_INGRESOS, label: "Utilidad" }, { color: ROJO, label: "Pérdida" }, ...(promUtil != null ? [{ color: C.muted, label: "Promedio", forma: "punteada" }] : [])]} />}
          pie="La barra clara es el corte en curso (aún faltan facturas).">
          {cerrados12.length > 0 && (
            <CifrasApoyo items={[
              { label: `Último cerrado · ${nombreCorte(ultCorte.corte)}`, valor: fmtEntero(ultCorte.utilNeta), nota: `margen ${pctTxt(ultCorte.margen)}`, color: ultCorte.utilNeta < 0 ? "#B42318" : undefined },
              { label: "Promedio por corte", valor: fmtEntero(promUtil), nota: `${cerrados12.length} cortes cerrados`, color: promUtil < 0 ? "#B42318" : undefined },
              { label: "Mayor utilidad", valor: fmtEntero(mejorC.utilNeta), nota: nombreCorte(mejorC.corte), color: mejorC.utilNeta < 0 ? "#B42318" : undefined },
              { label: "Menor utilidad", valor: fmtEntero(peorC.utilNeta), nota: `${nombreCorte(peorC.corte)}${conPerdida ? ` · ${conPerdida} con pérdida` : ""}`, color: peorC.utilNeta < 0 ? "#B42318" : undefined },
            ]} />
          )}
          <ResponsiveContainer width="100%" height={250}>
            <ComposedChart data={cortesD} margin={{ top: 12, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid {...CUADRICULA} />
              <XAxis dataKey="corto" {...EJE_X} interval="preserveStartEnd" />
              <YAxis tickFormatter={fmtCorto} {...EJE_Y} />
              <ReferenceLine y={0} stroke="#B8C1BC" />
              {promUtil != null && (
                <ReferenceLine y={promUtil} stroke={C.muted} strokeDasharray="4 4" strokeWidth={1}
                  label={{ value: `Promedio ${fmtCorto(promUtil)}`, position: "insideTopLeft", fill: C.muted, fontSize: 11 }} />
              )}
              <Tooltip content={<TooltipResultados />} cursor={{ fill: "rgba(17,26,21,0.04)" }} />
              <Bar dataKey="utilNeta" radius={[4, 4, 0, 0]} maxBarSize={24} isAnimationActive={false}>
                {cortesD.map(m => <Cell key={m.corte} fill={m.utilNeta < 0 ? ROJO : COLOR_INGRESOS} fillOpacity={m.enCurso ? 0.35 : 1} />)}
              </Bar>
            </ComposedChart>
          </ResponsiveContainer>
        </Tarjeta>
      )}

      {/* ── Top Clientes + Top Operadores ── */}
      {(topClientes.length > 0 || topOperadores.length > 0) && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16, marginBottom: 16 }}>
          {topClientes.length > 0 && (
            <div style={{ ...tarjeta, marginBottom: 0 }}>
              <div style={{ ...tituloT, marginBottom: 2 }}>Top clientes por flete</div>
              <div style={{ ...subT, marginBottom: 16 }}>Flete sin IVA del período y su parte del total</div>
              {topClientes.map(([nombre, monto], i) => {
                const pct = Math.round((monto / topClientes[0][1]) * 100);
                return (
                  <div key={nombre} style={{ marginBottom: i < topClientes.length - 1 ? 14 : 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10, marginBottom: 6 }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 10, minWidth: 0 }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: C.faint, width: 14, flexShrink: 0, fontVariantNumeric: "tabular-nums" }}>{i + 1}</span>
                        <span style={{ fontSize: 13.5, fontWeight: 500, color: C.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{nombre}</span>
                      </div>
                      <span style={{ display: "flex", alignItems: "baseline", gap: 8, flexShrink: 0 }}>
                        <span style={{ fontSize: 12, color: C.muted }}>{totalFlete && monto > 0 && monto / totalFlete < 0.005 ? "<1%" : pctTxt(totalFlete ? monto / totalFlete : null)}</span>
                        <span style={{ fontSize: 13.5, fontWeight: 600, color: C.text, fontVariantNumeric: "tabular-nums" }}>{fmtM(monto)}</span>
                      </span>
                    </div>
                    <div style={{ height: 6, borderRadius: 3, background: "#F1F3F2", overflow: "hidden", marginLeft: 24 }}>
                      <div style={{ height: "100%", width: `${pct}%`, background: i === 0 ? SERIE.azul : "#9EC5F4", borderRadius: 3, transition: "width 0.4s" }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {topOperadores.length > 0 && (
            <div style={{ ...tarjeta, marginBottom: 0 }}>
              <div style={{ ...tituloT, marginBottom: 2 }}>Top operadores por rutas</div>
              <div style={{ ...subT, marginBottom: 16 }}>Rutas del período y flete que generaron</div>
              {topOperadores.map(([nombre, stats], i) => {
                const pct = Math.round((stats.rutas / topOperadores[0][1].rutas) * 100);
                return (
                  <div key={nombre} style={{ marginBottom: i < topOperadores.length - 1 ? 14 : 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10, marginBottom: 6 }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 10, minWidth: 0 }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: C.faint, width: 14, flexShrink: 0, fontVariantNumeric: "tabular-nums" }}>{i + 1}</span>
                        <span style={{ fontSize: 13.5, fontWeight: 500, color: C.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{nombre}</span>
                      </div>
                      <span style={{ display: "flex", alignItems: "baseline", gap: 8, flexShrink: 0 }}>
                        <span style={{ fontSize: 12, color: C.muted }}>{fmtM(stats.flete)}</span>
                        <span style={{ fontSize: 13.5, fontWeight: 600, color: C.text, fontVariantNumeric: "tabular-nums" }}>{stats.rutas} ruta{stats.rutas !== 1 ? "s" : ""}</span>
                      </span>
                    </div>
                    <div style={{ height: 6, borderRadius: 3, background: "#F1F3F2", overflow: "hidden", marginLeft: 24 }}>
                      <div style={{ height: "100%", width: `${pct}%`, background: i === 0 ? SERIE.azul : "#9EC5F4", borderRadius: 3, transition: "width 0.4s" }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── Distribución gastos por tipo ── */}
      {gasXTipoArr.length > 0 && (
        <div style={tarjeta}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, flexWrap: "wrap", marginBottom: 14 }}>
            <div>
              <div style={tituloT}>Distribución de gastos por tipo</div>
              <div style={subT}>{gasXTipoArr.length} tipos · cada tipo conserva su color en toda la app</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 12, color: C.muted }}>Total</div>
              <div style={{ fontSize: 16, fontWeight: 600, color: C.text, letterSpacing: "-0.01em" }}>{fmt(totalGas)}</div>
            </div>
          </div>
          {/* Proporción: una barra delgada con 2px de separación entre tipos */}
          <div style={{ display: "flex", gap: 2, height: 10, borderRadius: 4, overflow: "hidden", marginBottom: 16 }}>
            {gasXTipoArr.map(([tipo, monto]) => (
              <div key={tipo} title={`${tipo}: ${fmt(monto)}`} style={{ width: `${totalGas ? (monto / totalGas) * 100 : 0}%`, background: COLOR_TIPO_GASTO[tipo] || GRIS_SERIE, transition: "width 0.3s" }} />
            ))}
          </div>
          {/* Una sola cuadrícula: todas las barras comparten el mismo largo de escala */}
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 200px) minmax(40px, 1fr) auto auto", alignItems: "center" }}>
            {gasXTipoArr.map(([tipo, monto]) => {
              const pct = totalGas ? monto / totalGas : 0;
              // Sin separación entre columnas para que la línea inferior sea continua; el espacio va como relleno
              const celda = { padding: "8px 12px 8px 0", borderBottom: `1px solid ${C.borderSoft}`, alignSelf: "stretch", display: "flex", alignItems: "center" };
              return (
                <React.Fragment key={tipo}>
                  <span style={{ ...celda, gap: 8, fontSize: 13, color: C.text, minWidth: 0 }}>
                    <Muestra color={COLOR_TIPO_GASTO[tipo] || GRIS_SERIE} />
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{tipo}</span>
                  </span>
                  <span style={celda}>
                    <span style={{ flex: 1, height: 6, borderRadius: 3, background: "#F1F3F2", overflow: "hidden" }}>
                      <span style={{ display: "block", height: "100%", width: `${(monto / gasXTipoArr[0][1]) * 100}%`, background: COLOR_TIPO_GASTO[tipo] || GRIS_SERIE, borderRadius: 3 }} />
                    </span>
                  </span>
                  <span style={{ ...celda, justifyContent: "flex-end", fontSize: 12.5, color: C.muted, fontVariantNumeric: "tabular-nums" }}>{pct > 0 && pct < 0.005 ? "<1%" : `${Math.round(pct * 100)}%`}</span>
                  <span style={{ ...celda, paddingRight: 0, justifyContent: "flex-end", fontSize: 13, fontWeight: 600, color: C.text, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{fmt(monto)}</span>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Resumen por tipo de unidad ── */}
      <div style={{ ...tarjeta, padding: 0, overflow: "hidden" }}>
        <div style={{ padding: "18px 20px 14px" }}>
          <div style={tituloT}>Resumen por tipo de unidad</div>
          <div style={subT}>Rutas, flete y flotilla de cada tipo en el período</div>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr>
                {["Tipo", "Rutas", "Flete total", "Flete prom.", "Operadores", "Propias", "Terceras"].map(h => (
                  <th key={h} style={{ padding: "10px 12px", textAlign: h === "Tipo" ? "left" : "right", fontSize: 12, fontWeight: 500, color: C.muted, background: C.head, borderBottom: `1px solid ${C.border}`, borderTop: `1px solid ${C.border}`, whiteSpace: "nowrap", paddingLeft: h === "Tipo" ? 20 : 12, paddingRight: h === "Terceras" ? 20 : 12 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Object.entries(rutXTipo).sort((a, b) => b[1] - a[1]).map(([tipo, count]) => {
                const rutasTipo = rut.filter(r => {
                  const u = (unidades || []).find(u => u.economico === r.unidad_id);
                  return (u?.tipo_unidad || "Sin tipo") === tipo;
                });
                const fleteT = rutasTipo.reduce((s, r) => s + parseFloat(r.flete || 0), 0);
                const opsTipo = new Set(rutasTipo.map(r => r.operador).filter(Boolean)).size;
                const unisTipo = (unidades || []).filter(u => u.tipo_unidad === tipo);
                const prop = unisTipo.filter(u => u.prop === "Propia").length;
                const terc = unisTipo.filter(u => u.prop === "Tercera").length;
                const celda = { padding: "10px 12px", textAlign: "right", borderBottom: `1px solid ${C.borderSoft}`, color: C.text };
                return (
                  <tr key={tipo}>
                    <td style={{ ...celda, textAlign: "left", paddingLeft: 20 }}><Chip label={tipo} /></td>
                    <td style={celda}>{count}</td>
                    <td style={{ ...celda, fontWeight: 600 }}>{fmt(fleteT)}</td>
                    <td style={celda}>{count > 0 ? fmt(fleteT / count) : "—"}</td>
                    <td style={celda}>{opsTipo}</td>
                    <td style={celda}>{prop}</td>
                    <td style={{ ...celda, paddingRight: 20 }}>{terc}</td>
                  </tr>
                );
              })}
              {Object.keys(rutXTipo).length === 0 && (
                <tr><td colSpan={7} style={{ padding: "28px", textAlign: "center", color: C.muted }}>Sin rutas en este período</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Estatus ingresos + gastos ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16 }}>
        <div style={{ ...tarjeta, marginBottom: 0 }}>
          <div style={{ ...tituloT, marginBottom: 2 }}>Ingresos por estatus</div>
          <div style={{ ...subT, marginBottom: 14 }}>Facturas del período · {ing.length} en total</div>
          <BarraEstatus partes={[
            { label: "Pagadas", n: ingPagados, color: TONOS.bien.dot }, { label: "Activas", n: ingActivos, color: TONOS.info.dot },
            { label: "Pendientes", n: ingPending, color: TONOS.aviso.dot }, { label: "Vencidas", n: ingVencidos, color: TONOS.critico.dot },
          ]} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", gap: 10 }}>
            <MiniKpi label="Pagadas"    value={ingPagados} sub="facturas" color={TONOS.bien.dot} />
            <MiniKpi label="Activas"    value={ingActivos} sub="facturas" color={TONOS.info.dot} />
            <MiniKpi label="Pendientes" value={ingPending}  sub="facturas" color={TONOS.aviso.dot} />
            <MiniKpi label="Vencidas"   value={ingVencidos} sub="facturas" color={ingVencidos ? ROJO : TONOS.critico.dot} />
          </div>
        </div>
        <div style={{ ...tarjeta, marginBottom: 0 }}>
          <div style={{ ...tituloT, marginBottom: 2 }}>Gastos · estatus de pago</div>
          <div style={{ ...subT, marginBottom: 14 }}>Registros del período · {gas.length} en total</div>
          <BarraEstatus partes={[
            { label: "Pagados", n: gasPagados, color: TONOS.bien.dot }, { label: "Por pagar", n: gasPorPagar, color: TONOS.aviso.dot },
          ]} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))", gap: 10 }}>
            <MiniKpi label="Pagados"    value={gasPagados}  sub="registros" color={TONOS.bien.dot} />
            <MiniKpi label="Por pagar"  value={gasPorPagar} sub="registros" color={TONOS.aviso.dot} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── HOOK: detectar móvil ─────────────────────────────────────────────────
function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < breakpoint : false
  );
  useEffect(() => {
    if (typeof window === "undefined") return;
    const handler = () => setIsMobile(window.innerWidth < breakpoint);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, [breakpoint]);
  return isMobile;
}

// ─── ROOT COMPONENT ───────────────────────────────────────────────────────
export default function VDLModulos({ onLogout, usuario, onUsuario }) {
  const nombreUsuario = usuario ? (usuario.nombre || usuario.email.split("@")[0]) : "";
  const iniciales = nombreUsuario.split(/[\s.]+/).map(p => p.replace(/[^\p{L}\d]/gu, "")).filter(Boolean).slice(0, 2).map(p => p[0].toUpperCase()).join("");
  const [mod, setMod] = useState("dashboard");
  // Ir a un módulo; con ids, el módulo muestra solo esos registros (se llega desde una alerta)
  const [foco, setFoco] = useState(null);
  const irA = (modulo, ids, titulo) => { setFoco(ids ? { modulo, ids, titulo } : null); setMod(modulo); };
  const focoDe = (modulo) => foco?.modulo === modulo ? foco : null;
  const chipUsuario = (oscuro) => usuario && (
    <button onClick={() => irA("cuenta")} title={`${usuario.email} · Mi cuenta`} style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0, padding: "3px 12px 3px 3px", borderRadius: 999, border: oscuro ? "1px solid rgba(255,255,255,0.16)" : `1px solid ${C.border}`, background: oscuro ? "rgba(255,255,255,0.06)" : "#FFFFFF", cursor: "pointer", maxWidth: oscuro ? 150 : 260, boxShadow: oscuro ? "none" : "0 1px 0 rgba(16,24,20,0.03)" }}>
      <span style={{ width: 28, height: 28, borderRadius: "50%", background: oscuro ? C.lime : `linear-gradient(135deg, ${C.green}, ${C.greenStrong})`, color: "#fff", fontSize: 11, fontWeight: 600, letterSpacing: "0.02em", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{iniciales}</span>
      <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", minWidth: 0, lineHeight: 1.2 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: oscuro ? "#fff" : C.text, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "100%" }}>{nombreUsuario}</span>
        {!oscuro && <span style={{ fontSize: 11, color: C.muted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: 200 }}>{usuario.email}</span>}
      </span>
    </button>
  );
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");
  const isMobile = useIsMobile(768);
  const [navOpen, setNavOpen] = useState(false);

  // ── Data state — null = loading, [] = empty, [...] = loaded
  const [ingresos,   setIngresos]   = useState(null);
  const [gastos,     setGastos]     = useState(null);
  const [operadores, setOperadores] = useState(null);
  const [rutas,      setRutas]      = useState(null);
  const [unidades,   setUnidades]   = useState(null);
  const [clientes,   setClientes]   = useState(null);
  const [prestamos,  setPrestamos]  = useState(null);
  const [maniobras,  setManiobras]  = useState(null);
  const [maniobrasFaltante, setManiobrasFaltante] = useState(false);
  const [movimientos, setMovimientos] = useState(null);
  const [movimientosFaltante, setMovimientosFaltante] = useState(false);
  const [revisadas, setRevisadas] = useState([]);
  const [revisadasFaltante, setRevisadasFaltante] = useState(false);
  const [tabulador, setTabulador] = useState(null);
  const [tabuladorFaltante, setTabuladorFaltante] = useState(false);

  // ── Fetch all tables ──────────────────────────────────────────────────
  const fetchTable = useCallback(async (table, setter) => {
    const { data, error } = await fetchAll(table);
    if (!error) setter(data || []);
    else console.error(`Error fetching ${table}:`, error.message);
  }, []);

  const reloadUnidades   = useCallback(() => fetchTable("unidades",   setUnidades),   [fetchTable]);
  const reloadOperadores = useCallback(() => fetchTable("operadores", setOperadores), [fetchTable]);
  const reloadRutas      = useCallback(() => fetchTable("rutas",      setRutas),      [fetchTable]);
  const reloadGastos     = useCallback(() => fetchTable("gastos",     setGastos),     [fetchTable]);
  const reloadIngresos   = useCallback(() => fetchTable("ingresos",   setIngresos),   [fetchTable]);
  const reloadClientes   = useCallback(() => fetchTable("clientes",   setClientes),   [fetchTable]);
  const reloadPrestamos  = useCallback(() => fetchTable("prestamos",  setPrestamos),  [fetchTable]);
  // Tabla nueva: si aún no existe en Supabase, seguir con lista vacía en vez de quedarse cargando
  const reloadManiobras  = useCallback(async () => {
    const { data, error } = await fetchAll("maniobras");
    setManiobrasFaltante(!!error);
    setManiobras(error ? [] : (data || []));
    if (error) console.error("Error fetching maniobras:", error.message);
  }, []);
  const reloadMovimientos = useCallback(async () => {
    const { data, error } = await fetchAll("movimientos_caja");
    setMovimientosFaltante(!!error);
    setMovimientos(error ? [] : (data || []));
    if (error) console.error("Error fetching movimientos_caja:", error.message);
  }, []);
  const reloadRevisadas = useCallback(async () => {
    const { data, error } = await fetchAll("alertas_revisadas");
    setRevisadasFaltante(!!error);
    setRevisadas(error ? [] : (data || []));
  }, []);
  const reloadTabulador = useCallback(async () => {
    const { data, error } = await fetchAll("tabulador");
    setTabuladorFaltante(!!error);
    setTabulador(error ? [] : (data || []));
    if (error) console.error("Error fetching tabulador:", error.message);
  }, []);

  // Initial load — fetch everything on mount
  useEffect(() => {
    reloadUnidades();
    reloadOperadores();
    reloadRutas();
    reloadGastos();
    reloadIngresos();
    reloadClientes();
    reloadPrestamos();
    reloadManiobras();
    reloadMovimientos();
    reloadRevisadas();
    reloadTabulador();
  }, []);

  // Alertas: se calculan aquí una vez para el contador del menú, el dashboard y el módulo Alertas
  const hoyG = new Date().toISOString().slice(0, 10);
  const cargado = !!(ingresos && gastos && rutas && prestamos);
  const estadoG = useMemo(() => calcEstadoMensual({ ingresos: ingresos || [], gastos: gastos || [], prestamos: prestamos || [], rutas: rutas || [], maniobras: maniobras || [], hoy: hoyG }), [ingresos, gastos, prestamos, rutas, maniobras, hoyG]);
  const flujoG = useMemo(() => calcFlujoCaja({ estado: estadoG, ingresos: ingresos || [], gastos: gastos || [], prestamos: prestamos || [], movimientos: movimientos || [], hoy: hoyG, rutas: rutas || [], unidades: unidades || [], tabulador: tabulador || [] }), [estadoG, ingresos, gastos, prestamos, movimientos, hoyG, rutas, unidades, tabulador]);
  const alertasG = useMemo(() => cargado
    ? calcAlertas({ estado: estadoG, flujo: flujoG, rutas: rutas || [], gastos: gastos || [], hoy: hoyG, revisadas: new Set(revisadas.map(x => x.clave)) })
    : [], [cargado, estadoG, flujoG, rutas, gastos, hoyG, revisadas]);
  const pendientes = alertasG.filter(a => a.nivel !== "info");

  // ── KPIs ─────────────────────────────────────────────────────────────
  const kpi = useMemo(() => {
    const ingFilt = (ingresos || []).filter(r => inRange(r.fcarga, desde, hasta));
    const gasFilt = (gastos   || []).filter(r => inRange(r.fecha,  desde, hasta));
    const rutFilt = (rutas    || []).filter(r => inRange(r.fecha,  desde, hasta));

    // NC restan, Facturas suman
    const ingSign = r => r.tipo === "NC" ? -1 : 1;

    // Ingresos — totales (todas las facturas del período)
    const ingConIVA  = ingFilt.reduce((s, r) => s + ingSign(r) * parseFloat(r.coniva || 0), 0);
    const ingSinIVA  = ingFilt.reduce((s, r) => s + ingSign(r) * parseFloat(r.siniva || 0), 0);

    // Ingresos — solo Pagadas (para margen e IVA cobrado)
    // Si hay monto_cobrado (pago parcial), usarlo en vez de coniva
    const ingPagadas   = ingFilt.filter(r => r.estatus === "Pagado");
    const efectivoConIVA = (r) => r.monto_cobrado != null && r.monto_cobrado !== ""
      ? parseFloat(r.monto_cobrado)
      : parseFloat(r.coniva || 0);
    const efectivoSinIVA = (r) => {
      const total = parseFloat(r.coniva || 0);
      const pagado = efectivoConIVA(r);
      const factor = total > 0 ? pagado / total : 1;
      return parseFloat(r.siniva || 0) * factor;
    };
    const ingPagConIVA = ingPagadas.reduce((s, r) => s + ingSign(r) * efectivoConIVA(r), 0);
    const ingPagSinIVABruto = ingPagadas.reduce((s, r) => s + ingSign(r) * efectivoSinIVA(r), 0);
    const totalIVA     = ingPagadas.reduce((s, r) =>
      s + ingSign(r) * (efectivoConIVA(r) - efectivoSinIVA(r)), 0);

    // Retención SAT: 2.5% sobre la base sin IVA cobrada
    const retencionSAT = ingPagSinIVABruto * TASA_SAT;
    const ingPagSinIVA = ingPagSinIVABruto - retencionSAT;

    // Gastos
    const gasMonto   = gasFilt.reduce((s, r) => s + parseFloat(r.monto  || 0), 0);
    const gasSinIVA  = gasFilt.reduce((s, r) => s + parseFloat(r.siniva || 0), 0);
    const gasConIVA  = gasFilt.reduce((s, r) => s + parseFloat(r.coniva || 0), 0);

    // Fletes
    const fleteSinIVA = rutFilt.reduce((s, r) => s + parseFloat(r.flete_siniva || r.flete || 0), 0);
    const fleteConIVA = rutFilt.reduce((s, r) => s + parseFloat(r.flete_coniva || 0), 0);

    // Utilidad: solo facturas PAGADAS sin IVA (neto de retención) vs gastos sin IVA
    const util  = ingPagSinIVA - gasSinIVA;
    const pct   = ingPagSinIVA > 0 ? Math.round(util / ingPagSinIVA * 100) : 0;

    return {
      ingConIVA, ingSinIVA, ingPagConIVA, ingPagSinIVA, ingPagSinIVABruto, retencionSAT,
      gasMonto, gasSinIVA, gasConIVA,
      fleteSinIVA, fleteConIVA, totalIVA, util, pct,
      ingN: ingFilt.length, ingPagN: ingPagadas.length,
      gasN: gasFilt.length, rutN: rutFilt.length,
    };
  }, [ingresos, gastos, rutas, desde, hasta]);

  const navIds = ["dashboard", "consultas", "ingresos", "gastos", "clientes", "operadores", "rutas", "unidades"];

  // Sidebar visible en desktop, drawer en móvil
  const sidebarVisible = !isMobile || navOpen;

  const grupoActual = NAV_GROUPS.find(g => g.ids.includes(mod))?.label || "";
  const grupoTitulo = grupoActual.charAt(0) + grupoActual.slice(1).toLowerCase();
  const pad0 = "clamp(14px, 3vw, 32px)";

  return (
    <main style={{ height: "100vh", overflow: "hidden", background: C.bg, display: "flex", fontFamily: "var(--font-sans)", color: C.text, position: "relative" }}>
      {/* TOPBAR móvil */}
      {isMobile && (
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, height: 56, zIndex: 50,
          background: C.sidebar, color: "#fff",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 12px", borderBottom: "1px solid rgba(255,255,255,0.06)",
        }}>
          <button
            onClick={() => setNavOpen(o => !o)}
            aria-label="Menú"
            style={{
              width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center",
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8, cursor: "pointer", color: "#fff",
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d={navOpen ? "M6 6L18 18M6 18L18 6" : "M4 7h16M4 12h16M4 17h16"} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <img src={LOGO_SRC} alt="VDL" style={{ width: 30, height: 30, borderRadius: "50%", objectFit: "cover", boxShadow: "0 0 0 1.5px rgba(116,183,46,0.45)" }} />
            <div style={{ fontSize: 14, fontWeight: 600, letterSpacing: "-0.01em", color: "#fff" }}>Verde Diseño</div>
          </div>
          {chipUsuario(true) || <div style={{ width: 38 }} />}
        </div>
      )}

      {/* OVERLAY del drawer en móvil */}
      {isMobile && navOpen && (
        <div
          onClick={() => setNavOpen(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(11,23,18,0.5)", backdropFilter: "blur(2px)", zIndex: 60 }}
        />
      )}

      {/* SIDEBAR */}
      {sidebarVisible && (
        <aside style={{
          width: isMobile ? 264 : 240,
          height: "100vh", flexShrink: 0, background: C.sidebar, color: "#fff",
          display: "flex", flexDirection: "column",
          position: isMobile ? "fixed" : "relative",
          top: 0, left: 0, zIndex: 70,
          borderRight: "1px solid rgba(255,255,255,0.04)",
          boxShadow: isMobile ? "8px 0 32px rgba(0,0,0,0.3)" : "none",
        }}>
          <div style={{ padding: "18px 16px 16px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
              <img
                src={LOGO_SRC}
                alt="VDL Logo"
                style={{
                  width: 40, height: 40, borderRadius: 10,
                  objectFit: "cover", flexShrink: 0,
                  boxShadow: "0 0 0 1px rgba(255,255,255,0.12)",
                }}
              />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.015em", color: "#fff", lineHeight: 1.2 }}>Verde Diseño</div>
                <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.45)", marginTop: 2 }}>Logistic · Control financiero</div>
              </div>
            </div>
          </div>
          <nav style={{ padding: "10px 0 12px", flex: 1, overflowY: "auto" }}>
            {NAV_GROUPS.map(group => (
              <div key={group.label} style={{ marginBottom: 8 }}>
                <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: "0.09em", color: "rgba(255,255,255,0.32)", padding: "10px 18px 6px" }}>
                  {group.label}
                </div>
                {group.ids.map(id => (
                  <NavItem key={id} id={id} active={mod === id} onClick={() => { setFoco(null); setMod(id); if (isMobile) setNavOpen(false); }}
                    badge={id === "alertas" ? pendientes.length : 0} badgeColor={pendientes.some(a => a.nivel === "critica") ? ROJO : undefined} />
                ))}
              </div>
            ))}
          </nav>
          <div style={{ padding: "12px 12px 14px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 6px" }}>
              {usuario && (
                <button onClick={() => { irA("cuenta"); if (isMobile) setNavOpen(false); }} title={`${usuario.email} · Mi cuenta`} style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, minWidth: 0, background: "transparent", border: "none", padding: 0, cursor: "pointer", textAlign: "left" }}>
                  <span style={{ width: 32, height: 32, borderRadius: "50%", background: "rgba(116,183,46,0.18)", color: "#BFE39A", fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: "inset 0 0 0 1px rgba(116,183,46,0.35)" }}>{iniciales}</span>
                  <span style={{ display: "flex", flexDirection: "column", minWidth: 0, lineHeight: 1.25 }}>
                    <span style={{ fontSize: 13, fontWeight: 500, color: "rgba(255,255,255,0.9)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{nombreUsuario}</span>
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{usuario.email}</span>
                  </span>
                </button>
              )}
              {onLogout && (
                <button
                  onClick={onLogout}
                  title="Cerrar sesión"
                  aria-label="Cerrar sesión"
                  style={{
                    width: 32, height: 32, flexShrink: 0, marginLeft: "auto",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 8, color: "rgba(255,255,255,0.6)", cursor: "pointer",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(217,58,48,0.18)"; e.currentTarget.style.color = "#FF9B92"; e.currentTarget.style.borderColor = "rgba(217,58,48,0.35)"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.color = "rgba(255,255,255,0.6)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M6 2.5H4A1.5 1.5 0 0 0 2.5 4v8A1.5 1.5 0 0 0 4 13.5h2M10.5 11 13.5 8l-3-3M13.5 8H6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
              )}
            </div>
          </div>
        </aside>
      )}

      {/* MAIN */}
      <section style={{ flex: 1, minWidth: 0, height: "100vh", overflowY: "auto", display: "flex", flexDirection: "column", paddingTop: isMobile ? 56 : 0 }}>
        {/* Barra fija: módulo actual y quién está conectado, siempre visible al hacer scroll */}
        {!isMobile && (
          <div style={{ position: "sticky", top: 0, zIndex: 40, flexShrink: 0, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, height: 56, padding: `0 ${pad0}`, background: "rgba(255,255,255,0.9)", backdropFilter: "saturate(1.4) blur(8px)", borderBottom: `1px solid ${C.border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, minWidth: 0 }}>
              <span style={{ color: C.muted }}>{grupoTitulo}</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ color: C.faint, flexShrink: 0 }}><path d="M4.5 2.5 8 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span style={{ fontWeight: 600, color: C.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{MOD_META[mod].title}</span>
            </div>
            {chipUsuario(false)}
          </div>
        )}
        {/* KPIs — 6 métricas claras: Cobrado / Fletes / Gastos × (con IVA · sin IVA) */}
        <div style={{ padding: `20px ${pad0} 0` }}>
          <div style={{ ...cardStyle, overflow: "hidden", marginBottom: 14 }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(165px, 1fr))",
              marginRight: -1, marginBottom: -1,
            }}>
            <KpiCard
              label="Cobrado con IVA"
              value={fmt(kpi.ingPagConIVA)}
              sub={`${kpi.ingPagN} de ${kpi.ingN} facturas pagadas`}
              badge="Entró al banco"
              badgeType="up"
            />
            <KpiCard
              label="Cobrado sin IVA"
              value={fmt(kpi.ingPagSinIVA)}
              sub={`${fmt(kpi.ingPagSinIVABruto)} − 2.5% retención SAT`}
              badge="Neto al bolsillo"
              badgeType="up"
            />
            <KpiCard
              label="Retención SAT (2.5%)"
              value={fmt(kpi.retencionSAT)}
              sub="A pagar al SAT"
              badge="Por enterar"
              badgeType="down"
            />
            <KpiCard
              label="Fletes con IVA"
              value={fmt(kpi.fleteConIVA)}
              sub={`${kpi.rutN} ruta${kpi.rutN !== 1 ? "s" : ""} facturada${kpi.rutN !== 1 ? "s" : ""}`}
              badge="Facturado total"
              badgeType="neu"
            />
            <KpiCard
              label="Fletes sin IVA"
              value={fmt(kpi.fleteSinIVA)}
              sub="Neto, antes de impuestos"
              badge="Facturado total"
              badgeType="neu"
            />
            <KpiCard
              label="Gastos"
              value={fmt(kpi.gasMonto)}
              sub={`${kpi.gasN} registro${kpi.gasN !== 1 ? "s" : ""} de salida`}
              badge="Salió del banco"
              badgeType="down"
            />
            </div>
          </div>
        </div>

        {/* FILTRO FECHA */}
        {(() => {
          const activo = !!(desde || hasta);
          const hoy = new Date();
          const pad = n => String(n).padStart(2, "0");
          const fmt0 = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
          const presets = [
            { label: "Hoy", fn: () => { const d = fmt0(hoy); setDesde(d); setHasta(d); } },
            { label: "Esta semana", fn: () => {
              const dow = hoy.getDay() || 7;
              const mon = new Date(hoy); mon.setDate(hoy.getDate() - dow + 1);
              const sun = new Date(mon); sun.setDate(mon.getDate() + 6);
              setDesde(fmt0(mon)); setHasta(fmt0(sun));
            }},
            { label: "Este mes", fn: () => {
              setDesde(`${hoy.getFullYear()}-${pad(hoy.getMonth()+1)}-01`);
              const last = new Date(hoy.getFullYear(), hoy.getMonth()+1, 0);
              setHasta(fmt0(last));
            }},
            { label: "Mes anterior", fn: () => {
              const first = new Date(hoy.getFullYear(), hoy.getMonth()-1, 1);
              const last  = new Date(hoy.getFullYear(), hoy.getMonth(), 0);
              setDesde(fmt0(first)); setHasta(fmt0(last));
            }},
            { label: "Trimestre", fn: () => {
              const q = Math.floor(hoy.getMonth() / 3);
              setDesde(`${hoy.getFullYear()}-${pad(q*3+1)}-01`);
              const last = new Date(hoy.getFullYear(), q*3+3, 0);
              setHasta(fmt0(last));
            }},
          ];
          const fechaLarga = s => s ? new Date(s + "T12:00:00").toLocaleDateString("es-MX", { day: "numeric", month: "short", year: "numeric" }) : "";
          return (
            <div style={{ padding: `0 ${pad0}` }}>
              <div style={{ ...cardStyle, padding: "10px 12px", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", borderColor: activo ? "#B9DCC4" : C.border }}>
                {/* Ícono + label */}
                <div style={{ display: "flex", alignItems: "center", gap: 7, marginRight: 2, color: activo ? C.green : C.muted }}>
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none"><rect x="1.5" y="3" width="13" height="11.5" rx="2" stroke="currentColor" strokeWidth="1.4"/><path d="M5 1.5v3M11 1.5v3M1.5 7h13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
                  <span style={{ fontSize: 13, fontWeight: 500, whiteSpace: "nowrap" }}>Período</span>
                </div>
                {/* Date range picker */}
                <DateRangePicker desde={desde} hasta={hasta} setDesde={setDesde} setHasta={setHasta} />
                {/* Presets */}
                <div style={{ display: "flex", gap: 2, flexWrap: "wrap", padding: 2, borderRadius: 8, background: "#F3F5F4", border: `1px solid ${C.border}` }}>
                  {presets.map(p => (
                    <button key={p.label} onClick={p.fn} style={{ padding: "4px 10px", borderRadius: 6, fontSize: 12.5, fontWeight: 500, cursor: "pointer", border: "none", background: "transparent", color: C.text2, whiteSpace: "nowrap" }}
                      onMouseEnter={e => { e.currentTarget.style.background = "#FFFFFF"; e.currentTarget.style.boxShadow = "0 1px 2px rgba(16,24,20,0.08)"; }}
                      onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.boxShadow = "none"; }}>
                      {p.label}
                    </button>
                  ))}
                </div>
                <span style={{ fontSize: 12.5, color: activo ? C.greenStrong : C.muted, marginLeft: "auto", fontWeight: activo ? 500 : 400, whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 6 }}>
                  {activo && <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.green }} />}
                  {activo ? `Filtrando ${fechaLarga(desde) || "inicio"} – ${fechaLarga(hasta) || "hoy"}` : "Sin filtro de fecha · mostrando todo"}
                </span>
              </div>
            </div>
          );
        })()}

        {/* MODULE HEADER */}
        <div style={{ padding: `24px ${pad0} 4px` }}>
          <h2 style={{ fontSize: "clamp(20px, 2.4vw, 24px)", fontWeight: 600, color: C.text, letterSpacing: "-0.025em", lineHeight: 1.2 }}>{MOD_META[mod].title}</h2>
          <p style={{ fontSize: 13.5, color: C.muted, marginTop: 4, lineHeight: 1.5 }}>{MOD_META[mod].sub}</p>
        </div>

        {/* MODULE CONTENT */}
        <div style={{ flex: 1, padding: `16px ${pad0} 40px` }}>
          {mod === "dashboard"  && <ModDashboard  ingresos={ingresos || []} gastos={gastos || []} rutas={rutas || []} operadores={operadores || []} unidades={unidades || []} clientes={clientes || []} prestamos={prestamos || []} estado={estadoG} flujo={flujoG} alertas={alertasG} irA={irA} desde={desde} hasta={hasta} />}
          {mod === "resultados" && <ModResultados ingresos={ingresos || []} gastos={gastos || []} prestamos={prestamos || []} rutas={rutas || []} maniobras={maniobras || []} movimientos={movimientos || []} movimientosFaltante={movimientosFaltante} reloadMovimientos={reloadMovimientos} desde={desde} hasta={hasta} unidades={unidades || []} tabulador={tabulador || []} />}
          {mod === "tabulador"  && <ModTabulador data={tabulador} reload={reloadTabulador} tablaFaltante={tabuladorFaltante} clientes={clientes || []} operadores={operadores || []} unidades={unidades || []} rutas={rutas || []} gastos={gastos || []} />}
          {mod === "bitacora"   && <ModBitacora />}
          {mod === "alertas"    && <ModAlertas alertas={alertasG} revisadas={revisadas} revisadasFaltante={revisadasFaltante} irA={irA} recargar={{ revisadas: reloadRevisadas }} />}
          {mod === "cuenta"     && <ModCuenta usuario={usuario} onNombre={nombre => onUsuario && onUsuario(u => ({ ...u, nombre }))} />}
          {mod === "consultas"  && <ModConsultas  ingresos={ingresos || []} gastos={gastos || []} rutas={rutas || []} operadores={operadores || []} unidades={unidades || []} clientes={clientes || []} />}
          {mod === "ingresos"   && <ModIngresos   data={ingresos}   reload={reloadIngresos}   desde={desde} hasta={hasta} foco={focoDe("ingresos")} onQuitarFoco={() => setFoco(null)} />}
          {mod === "gastos"     && <ModGastos     data={gastos}     reload={reloadGastos}     desde={desde} hasta={hasta} rutas={rutas || []} operadores={operadores || []} foco={focoDe("gastos")} onQuitarFoco={() => setFoco(null)} />}
          {mod === "clientes"   && <ModClientes   data={clientes}   reload={reloadClientes} />}
          {mod === "operadores" && <ModOperadores data={operadores} reload={reloadOperadores} unidades={unidades || []} />}
          {mod === "rutas"      && <ModRutas      data={rutas}      reload={reloadRutas}      desde={desde} hasta={hasta} operadores={operadores || []} unidades={unidades || []} clientes={clientes || []} foco={focoDe("rutas")} onQuitarFoco={() => setFoco(null)} />}
          {mod === "maniobras"  && <ModManiobras  data={maniobras}  reload={reloadManiobras}  desde={desde} hasta={hasta} clientes={clientes || []} operadores={operadores || []} tablaFaltante={maniobrasFaltante} />}
          {mod === "unidades"   && <ModUnidades   data={unidades}   reload={reloadUnidades} />}
          {mod === "prestamos"  && <ModPrestamos  data={prestamos}  reload={reloadPrestamos} />}
        </div>
      </section>
    </main>
  );
}
