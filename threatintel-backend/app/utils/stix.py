from stix2 import Indicator

def ioc_to_stix(ioc):
    pattern = f"[{ioc['type']}:value = '{ioc['indicator']}']"
    return Indicator(
        name=ioc['indicator'],
        pattern=pattern,
        pattern_type='stix'
    ).serialize()
