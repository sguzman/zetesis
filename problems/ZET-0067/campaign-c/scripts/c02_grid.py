#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import product
cases=checks=variable=0
for a,s0,rate,n,T in product([F(0),F(1,2),F(9,10),F(93,100),F(1)],[0,10,100],[0,1,5],[0,1,10],[0,1,2,10,30]):
    S=F(s0); I=F(rate*n)
    for t in range(T): S=a*S+I
    closed=a**T*s0+sum((a**j*I for j in range(T)),F(0))
    assert S==closed
    checks+=1
    if a!=1:
        steady=I/(1-a)
        assert S-steady==a**T*(s0-steady)
        checks+=1
    cases+=1
for a,s0,rate,ns,burn in product([F(0),F(1,2),F(9,10),F(1)],[0,10,100],[0,1,5],[(0,0,0),(1,2,3),(3,2,1),(1,0,4)],[F(0),F(1,2),F(1)]):
    S=F(s0); net=[]
    for n in ns:
        pre=a*S+rate*n; B=pre*burn
        net.append(rate*n-B); S=pre-B
        assert S>=0
        checks+=1
    closed=a**len(ns)*s0+sum((a**(len(ns)-1-j)*v for j,v in enumerate(net)),F(0))
    assert S==closed
    checks+=1
    variable+=1
print(f"constant_cases={cases} variable_cases={variable} assertions={checks}")
